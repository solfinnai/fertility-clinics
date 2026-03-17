#!/usr/bin/env node

import fs from 'fs';
import path from 'path';

// Read the API key
const apiKeyPath = path.join(process.env.HOME, '.config/google/places-api-key.json');
const keyData = JSON.parse(fs.readFileSync(apiKeyPath, 'utf8'));
const apiKey = keyData.api_key || keyData.key;

async function testPhotoFetch() {
  const query = "UCSF Fertility Center San Francisco CA fertility clinic";
  
  console.log(`Testing photo fetch for: ${query}`);
  
  try {
    const response = await fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'places.id,places.displayName,places.photos,places.rating,places.userRatingCount'
      },
      body: JSON.stringify({
        textQuery: query
      })
    });

    if (!response.ok) {
      console.error(`API error: ${response.status} ${response.statusText}`);
      return;
    }

    const data = await response.json();
    
    console.log('\nFull API Response:');
    console.log(JSON.stringify(data, null, 2));
    
    if (data.places && data.places.length > 0) {
      const place = data.places[0];
      console.log(`\nPlace: ${place.displayName?.text}`);
      
      if (place.photos && place.photos.length > 0) {
        console.log(`Found ${place.photos.length} photos:`);
        
        for (let i = 0; i < Math.min(place.photos.length, 2); i++) {
          const photo = place.photos[i];
          console.log(`\nPhoto ${i + 1}:`);
          console.log(`Name: ${photo.name}`);
          console.log(`Width: ${photo.widthPx}, Height: ${photo.heightPx}`);
          
          // Test the correct photo URL format
          const photoUrl = `https://places.googleapis.com/v1/${photo.name}/media?maxHeightPx=800&maxWidthPx=1200&key=${apiKey}`;
          console.log(`Photo URL: ${photoUrl}`);
          
          try {
            const photoResponse = await fetch(photoUrl, { method: 'HEAD' });
            console.log(`Photo URL test: ${photoResponse.status} ${photoResponse.statusText}`);
            
            if (photoResponse.ok) {
              console.log(`✓ Photo URL works!`);
            } else {
              console.log(`✗ Photo URL failed`);
              
              // Try with skipHttpRedirect to get JSON response
              const jsonUrl = `${photoUrl}&skipHttpRedirect=true`;
              const jsonResponse = await fetch(jsonUrl);
              if (jsonResponse.ok) {
                const jsonData = await jsonResponse.json();
                console.log('JSON response:', JSON.stringify(jsonData, null, 2));
              }
            }
          } catch (error) {
            console.log(`Photo URL error:`, error.message);
          }
        }
      } else {
        console.log('No photos found for this place');
      }
    } else {
      console.log('No places found');
    }
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

testPhotoFetch();