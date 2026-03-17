#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read the Google Places data
const googleDataPath = path.join(__dirname, 'clinic-photos.json');
const clinicsDataPath = path.join(__dirname, '../src/data/clinics.ts');

if (!fs.existsSync(googleDataPath)) {
  console.error('Google Places data file not found:', googleDataPath);
  process.exit(1);
}

const googleData = JSON.parse(fs.readFileSync(googleDataPath, 'utf8'));
console.log(`Loaded Google Places data for ${googleData.length} clinics`);

// Create a lookup map by clinic ID
const googleDataMap = {};
googleData.forEach(clinic => {
  googleDataMap[clinic.id] = clinic;
});

// Read the original clinics data
const originalClinicsData = fs.readFileSync(clinicsDataPath, 'utf8');

// Update the Clinic interface to include new fields
const updatedInterface = `export interface Clinic {
  id: string;
  name: string;
  state: string;
  city: string;
  lat: number;
  lng: number;
  type: 'fertility_clinic' | 'reproductive_endocrinology' | 'ivf_center' | 'sperm_bank';
  accepts_insurance: boolean;
  payment_options: string[];
  website: string | null;
  phone: string;
  description: string;
  services: string[];
  specialties: string[];
  rating: number;
  review_count: number;
  success_rates: {
    ivf_under_35?: number;
    ivf_35_37?: number;
    ivf_38_40?: number;
    ivf_over_40?: number;
  };
  established_year: number;
  doctors_count: number;
  locations: number;
  // Google Maps data
  photos?: string[];
  googleRating?: number | null;
  googleReviewCount?: number | null;
  googlePhone?: string | null;
  googleAddress?: string | null;
  googleWebsite?: string | null;
  hours?: string | null;
  googleReviews?: Array<{
    author: string;
    rating: number;
    text: string;
    time: string | null;
  }>;
}`;

// Function to inject Google data into a clinic object
function injectGoogleData(clinicText, clinicId) {
  const googleInfo = googleDataMap[clinicId];
  if (!googleInfo) {
    return clinicText;
  }

  // Find the end of the clinic object (before the closing brace)
  const lastCommaIndex = clinicText.lastIndexOf(',');
  const closingBraceIndex = clinicText.lastIndexOf('}');
  
  let insertionPoint = closingBraceIndex;
  
  // Build the Google data fields
  const googleFields = [];
  
  if (googleInfo.photos && googleInfo.photos.length > 0) {
    const photosArray = googleInfo.photos.map(url => `'${url}'`).join(', ');
    googleFields.push(`    photos: [${photosArray}]`);
  }
  
  if (googleInfo.googleRating !== null) {
    googleFields.push(`    googleRating: ${googleInfo.googleRating}`);
  }
  
  if (googleInfo.googleReviewCount !== null) {
    googleFields.push(`    googleReviewCount: ${googleInfo.googleReviewCount}`);
  }
  
  if (googleInfo.phone) {
    googleFields.push(`    googlePhone: '${googleInfo.phone.replace(/'/g, "\\'")}'`);
  }
  
  if (googleInfo.address) {
    googleFields.push(`    googleAddress: '${googleInfo.address.replace(/'/g, "\\'")}'`);
  }
  
  if (googleInfo.website) {
    googleFields.push(`    googleWebsite: '${googleInfo.website.replace(/'/g, "\\'")}'`);
  }
  
  if (googleInfo.hours) {
    const hoursEscaped = googleInfo.hours.replace(/'/g, "\\'").replace(/\n/g, '\\n');
    googleFields.push(`    hours: '${hoursEscaped}'`);
  }
  
  if (googleInfo.reviews && googleInfo.reviews.length > 0) {
    const reviewsArray = googleInfo.reviews.map(review => {
      const textEscaped = (review.text || '').replace(/'/g, "\\'").replace(/\n/g, '\\n');
      return `      {
        author: '${review.author.replace(/'/g, "\\'")}',
        rating: ${review.rating},
        text: '${textEscaped}',
        time: ${review.time ? `'${review.time}'` : 'null'}
      }`;
    }).join(',\n');
    
    googleFields.push(`    googleReviews: [
${reviewsArray}
    ]`);
  }
  
  if (googleFields.length > 0) {
    const googleDataText = ',\n' + googleFields.join(',\n');
    return clinicText.slice(0, insertionPoint) + googleDataText + '\n  ' + clinicText.slice(insertionPoint);
  }
  
  return clinicText;
}

// Process the clinics data
let updatedClinicsData = originalClinicsData;

// Update the interface first
const interfaceRegex = /export interface Clinic \{[\s\S]*?\}/;
updatedClinicsData = updatedClinicsData.replace(interfaceRegex, updatedInterface);

// Process each clinic object
let processedCount = 0;
let updatedCount = 0;

// Find all clinic objects using a more robust regex
const clinicRegex = /{\s*id:\s*'([^']+)',[\s\S]*?^  },?/gm;
let match;

const newClinicsArray = [];
const clinicMatches = [...updatedClinicsData.matchAll(clinicRegex)];

clinicMatches.forEach((match, index) => {
  const clinicId = match[1];
  const clinicText = match[0];
  
  processedCount++;
  
  if (googleDataMap[clinicId]) {
    const updatedClinicText = injectGoogleData(clinicText, clinicId);
    newClinicsArray.push(updatedClinicText);
    updatedCount++;
    console.log(`✓ Updated ${clinicId} with Google data`);
  } else {
    newClinicsArray.push(clinicText);
    console.log(`○ No Google data for ${clinicId}`);
  }
});

// Replace the clinics array in the file
const clinicsArrayStart = updatedClinicsData.indexOf('export const clinics: Clinic[] = [');
const clinicsArrayEnd = updatedClinicsData.lastIndexOf('];');

if (clinicsArrayStart === -1 || clinicsArrayEnd === -1) {
  console.error('Could not find clinics array in file');
  process.exit(1);
}

const beforeArray = updatedClinicsData.slice(0, clinicsArrayStart);
const afterArray = updatedClinicsData.slice(clinicsArrayEnd + 2);

const newArrayContent = newClinicsArray.join('\n').replace(/,$/, ''); // Remove trailing comma from last clinic
const newClinicsData = beforeArray + 'export const clinics: Clinic[] = [\n' + newArrayContent + '\n' + afterArray;

// Write the updated file
const backupPath = clinicsDataPath + '.backup';
fs.writeFileSync(backupPath, originalClinicsData);
fs.writeFileSync(clinicsDataPath, newClinicsData);

console.log(`\n=== SUMMARY ===`);
console.log(`Total clinics processed: ${processedCount}`);
console.log(`Clinics updated with Google data: ${updatedCount}`);
console.log(`Backup saved to: ${backupPath}`);
console.log(`Updated file saved to: ${clinicsDataPath}`);