#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read the API key
const apiKeyPath = path.join(process.env.HOME, '.config/google/places-api-key.json');
let apiKey;
try {
  const keyData = JSON.parse(fs.readFileSync(apiKeyPath, 'utf8'));
  apiKey = keyData.api_key || keyData.key; // Handle both formats
} catch (error) {
  console.error('Failed to read API key from ~/.config/google/places-api-key.json');
  process.exit(1);
}

// Import clinics data
const clinicsPath = path.join(__dirname, '../src/data/clinics.ts');
const clinicsData = fs.readFileSync(clinicsPath, 'utf8');

// Extract clinics array - simple regex approach
const clinics = [];
const clinicMatches = clinicsData.matchAll(/{\s*id:\s*'([^']+)',\s*name:\s*'([^']+)',\s*state:\s*'([^']+)',\s*city:\s*'([^']+)',/g);

for (const match of clinicMatches) {
  clinics.push({
    id: match[1],
    name: match[2],
    state: match[3],
    city: match[4]
  });
}

console.log(`Found ${clinics.length} clinics to process`);

// Rate limiting
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Results storage
const results = [];
let apiCallCount = 0;
const MAX_API_CALLS = 100;

async function searchPlace(clinic) {
  if (apiCallCount >= MAX_API_CALLS) {
    console.log(`Reached maximum API calls limit (${MAX_API_CALLS})`);
    return null;
  }

  const query = `${clinic.name} ${clinic.city} ${clinic.state} fertility clinic`;
  console.log(`Searching for: ${query}`);

  try {
    const response = await fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'places.id,places.displayName,places.photos,places.rating,places.userRatingCount,places.formattedAddress,places.nationalPhoneNumber,places.websiteUri,places.reviews,places.regularOpeningHours'
      },
      body: JSON.stringify({
        textQuery: query
      })
    });

    apiCallCount++;
    
    if (!response.ok) {
      console.error(`API error for ${clinic.name}: ${response.status} ${response.statusText}`);
      return null;
    }

    const data = await response.json();
    
    if (!data.places || data.places.length === 0) {
      console.log(`No places found for ${clinic.name}`);
      return null;
    }

    const place = data.places[0]; // Use the first result
    console.log(`Found place: ${place.displayName?.text || 'Unknown'}`);

    // Extract photo URLs using skipHttpRedirect=true
    const photoUrls = [];
    if (place.photos && place.photos.length > 0) {
      const photosToFetch = Math.min(place.photos.length, 3); // Max 3 photos
      
      for (let i = 0; i < photosToFetch; i++) {
        if (apiCallCount >= MAX_API_CALLS) break;
        
        const photo = place.photos[i];
        const photoUrl = `https://places.googleapis.com/v1/${photo.name}/media?maxHeightPx=800&maxWidthPx=1200&skipHttpRedirect=true&key=${apiKey}`;
        
        try {
          // Get the actual photo URL via JSON response
          const photoResponse = await fetch(photoUrl);
          apiCallCount++;
          
          if (photoResponse.ok) {
            const photoData = await photoResponse.json();
            if (photoData.photoUri) {
              photoUrls.push(photoData.photoUri);
              console.log(`  Photo ${i + 1}: ✓`);
            } else {
              console.log(`  Photo ${i + 1}: ✗ (no photoUri)`);
            }
          } else {
            console.log(`  Photo ${i + 1}: ✗ (${photoResponse.status})`);
          }
        } catch (error) {
          console.log(`  Photo ${i + 1}: ✗ (error: ${error.message})`);
        }
        
        await delay(1100); // Rate limit: slightly over 1 second
      }
    }

    // Parse opening hours
    let hours = null;
    if (place.regularOpeningHours && place.regularOpeningHours.weekdayDescriptions) {
      hours = place.regularOpeningHours.weekdayDescriptions.join('\n');
    }

    // Extract reviews (limit to first 3)
    const reviews = [];
    if (place.reviews && place.reviews.length > 0) {
      const reviewsToInclude = Math.min(place.reviews.length, 3);
      for (let i = 0; i < reviewsToInclude; i++) {
        const review = place.reviews[i];
        reviews.push({
          author: review.authorAttribution?.displayName || 'Anonymous',
          rating: review.rating || 0,
          text: review.text?.text || '',
          time: review.publishTime || null
        });
      }
    }

    return {
      id: clinic.id,
      placeId: place.id,
      name: place.displayName?.text || clinic.name,
      photos: photoUrls,
      googleRating: place.rating || null,
      googleReviewCount: place.userRatingCount || null,
      phone: place.nationalPhoneNumber || null,
      address: place.formattedAddress || null,
      website: place.websiteUri || null,
      hours: hours,
      reviews: reviews
    };

  } catch (error) {
    console.error(`Error fetching data for ${clinic.name}:`, error.message);
    return null;
  }
}

// Main processing loop
async function processAllClinics() {
  console.log('Starting clinic photo fetch...');
  console.log(`API calls limit: ${MAX_API_CALLS}`);
  
  for (const clinic of clinics) {
    if (apiCallCount >= MAX_API_CALLS) {
      console.log(`Stopping due to API call limit`);
      break;
    }
    
    console.log(`\nProcessing ${clinic.name} (${apiCallCount + 1}/${MAX_API_CALLS} calls)`);
    
    const result = await searchPlace(clinic);
    if (result) {
      results.push(result);
      console.log(`  ✓ ${result.photos.length} photos, rating: ${result.googleRating || 'N/A'}`);
    } else {
      console.log(`  ✗ No data found`);
    }
    
    // Rate limiting between clinics
    await delay(1100);
  }

  // Save results
  const outputPath = path.join(__dirname, 'clinic-photos-fixed.json');
  fs.writeFileSync(outputPath, JSON.stringify(results, null, 2));
  
  console.log(`\n=== SUMMARY ===`);
  console.log(`Processed: ${results.length}/${clinics.length} clinics`);
  console.log(`API calls used: ${apiCallCount}/${MAX_API_CALLS}`);
  console.log(`Results saved to: ${outputPath}`);
  
  // Stats
  const withPhotos = results.filter(r => r.photos.length > 0);
  const withRatings = results.filter(r => r.googleRating);
  const totalPhotos = results.reduce((sum, r) => sum + r.photos.length, 0);
  
  console.log(`Clinics with photos: ${withPhotos.length}`);
  console.log(`Clinics with ratings: ${withRatings.length}`);
  console.log(`Total photos: ${totalPhotos}`);
}

processAllClinics().catch(console.error);