"use strict";
/* =====================================================================
   Roboot House Expectation 3D — JS/main.js
   The glue for index.html + Style/Style.css. Plain script, no modules,
   no build step, works from file:// with the three.js UMD global.
   Data, formulas and numbers are the same as the previous app.js.
   ===================================================================== */

/* ========== 1) Demo data: 120 units, estimated prices for display only ========== */
const DEMO_LISTINGS = [
  {
    id: "L001",
    city: "Alexandria",
    district: "Agami",
    area: 85,
    bedrooms: 2,
    bathrooms: 1,
    floor: 1,
    floorText: "1st",
    condition: "Needs renovation",
    asking: 1600000,
  },
  {
    id: "L002",
    city: "Alexandria",
    district: "Agami",
    area: 100,
    bedrooms: 2,
    bathrooms: 1,
    floor: 11,
    floorText: "11th",
    condition: "Good",
    asking: 2050000,
  },
  {
    id: "L003",
    city: "Alexandria",
    district: "Agami",
    area: 150,
    bedrooms: 4,
    bathrooms: 2,
    floor: 12,
    floorText: "12th",
    condition: "Very good",
    asking: 2825000,
  },
  {
    id: "L004",
    city: "Alexandria",
    district: "Asafra",
    area: 80,
    bedrooms: 2,
    bathrooms: 1,
    floor: 11,
    floorText: "11th",
    condition: "Good",
    asking: 1425000,
  },
  {
    id: "L005",
    city: "Alexandria",
    district: "Asafra",
    area: 110,
    bedrooms: 2,
    bathrooms: 2,
    floor: 8,
    floorText: "8th",
    condition: "Very good",
    asking: 2050000,
  },
  {
    id: "L006",
    city: "Alexandria",
    district: "Asafra",
    area: 150,
    bedrooms: 3,
    bathrooms: 2,
    floor: 9,
    floorText: "9th",
    condition: "Excellent",
    asking: 2425000,
  },
  {
    id: "L007",
    city: "Alexandria",
    district: "Montaza",
    area: 85,
    bedrooms: 2,
    bathrooms: 1,
    floor: 11,
    floorText: "11th",
    condition: "Good",
    asking: 2525000,
  },
  {
    id: "L008",
    city: "Alexandria",
    district: "Montaza",
    area: 95,
    bedrooms: 2,
    bathrooms: 2,
    floor: 7,
    floorText: "7th",
    condition: "Very good",
    asking: 3175000,
  },
  {
    id: "L009",
    city: "Alexandria",
    district: "Montaza",
    area: 150,
    bedrooms: 4,
    bathrooms: 3,
    floor: 10,
    floorText: "10th",
    condition: "Very good",
    asking: 4175000,
  },
  {
    id: "L010",
    city: "Alexandria",
    district: "Borg El Arab",
    area: 80,
    bedrooms: 1,
    bathrooms: 1,
    floor: 11,
    floorText: "11th",
    condition: "Very good",
    asking: 950000,
  },
  {
    id: "L011",
    city: "Alexandria",
    district: "Borg El Arab",
    area: 140,
    bedrooms: 3,
    bathrooms: 2,
    floor: 2,
    floorText: "2nd",
    condition: "Good",
    asking: 1500000,
  },
  {
    id: "L012",
    city: "Alexandria",
    district: "Borg El Arab",
    area: 190,
    bedrooms: 5,
    bathrooms: 4,
    floor: 2,
    floorText: "2nd",
    condition: "Excellent",
    asking: 1900000,
  },
  {
    id: "L013",
    city: "Alexandria",
    district: "San Stefano",
    area: 105,
    bedrooms: 2,
    bathrooms: 1,
    floor: 8,
    floorText: "8th",
    condition: "Excellent",
    asking: 4325000,
  },
  {
    id: "L014",
    city: "Alexandria",
    district: "San Stefano",
    area: 110,
    bedrooms: 3,
    bathrooms: 2,
    floor: 7,
    floorText: "7th",
    condition: "Very good",
    asking: 4025000,
  },
  {
    id: "L015",
    city: "Alexandria",
    district: "San Stefano",
    area: 125,
    bedrooms: 2,
    bathrooms: 2,
    floor: 9,
    floorText: "9th",
    condition: "Excellent",
    asking: 4950000,
  },
  {
    id: "L016",
    city: "Alexandria",
    district: "Smouha",
    area: 95,
    bedrooms: 2,
    bathrooms: 2,
    floor: 1,
    floorText: "1st",
    condition: "Very good",
    asking: 3000000,
  },
  {
    id: "L017",
    city: "Alexandria",
    district: "Smouha",
    area: 95,
    bedrooms: 3,
    bathrooms: 2,
    floor: 3,
    floorText: "3rd",
    condition: "Very good",
    asking: 2575000,
  },
  {
    id: "L018",
    city: "Alexandria",
    district: "Smouha",
    area: 190,
    bedrooms: 4,
    bathrooms: 3,
    floor: 10,
    floorText: "10th",
    condition: "Excellent",
    asking: 4700000,
  },
  {
    id: "L019",
    city: "Alexandria",
    district: "Sidi Gaber",
    area: 95,
    bedrooms: 2,
    bathrooms: 1,
    floor: 12,
    floorText: "12th",
    condition: "Very good",
    asking: 2400000,
  },
  {
    id: "L020",
    city: "Alexandria",
    district: "Sidi Gaber",
    area: 120,
    bedrooms: 3,
    bathrooms: 3,
    floor: 12,
    floorText: "12th",
    condition: "Very good",
    asking: 3200000,
  },
  {
    id: "L021",
    city: "Alexandria",
    district: "Sidi Gaber",
    area: 130,
    bedrooms: 3,
    bathrooms: 1,
    floor: 7,
    floorText: "7th",
    condition: "Very good",
    asking: 3175000,
  },
  {
    id: "L022",
    city: "Alexandria",
    district: "Cleopatra",
    area: 75,
    bedrooms: 2,
    bathrooms: 1,
    floor: 10,
    floorText: "10th",
    condition: "Excellent",
    asking: 2125000,
  },
  {
    id: "L023",
    city: "Alexandria",
    district: "Cleopatra",
    area: 105,
    bedrooms: 2,
    bathrooms: 2,
    floor: 1,
    floorText: "1st",
    condition: "Very good",
    asking: 2950000,
  },
  {
    id: "L024",
    city: "Alexandria",
    district: "Cleopatra",
    area: 240,
    bedrooms: 5,
    bathrooms: 4,
    floor: 6,
    floorText: "6th",
    condition: "Very good",
    asking: 5400000,
  },
  {
    id: "L025",
    city: "Alexandria",
    district: "Laurent",
    area: 100,
    bedrooms: 2,
    bathrooms: 2,
    floor: 10,
    floorText: "10th",
    condition: "Excellent",
    asking: 2425000,
  },
  {
    id: "L026",
    city: "Alexandria",
    district: "Laurent",
    area: 240,
    bedrooms: 5,
    bathrooms: 4,
    floor: 7,
    floorText: "7th",
    condition: "Good",
    asking: 5425000,
  },
  {
    id: "L027",
    city: "Alexandria",
    district: "Laurent",
    area: 240,
    bedrooms: 5,
    bathrooms: 4,
    floor: 8,
    floorText: "8th",
    condition: "Excellent",
    asking: 5575000,
  },
  {
    id: "L028",
    city: "Alexandria",
    district: "Moharam Bek",
    area: 95,
    bedrooms: 3,
    bathrooms: 2,
    floor: 12,
    floorText: "12th",
    condition: "Very good",
    asking: 1525000,
  },
  {
    id: "L029",
    city: "Alexandria",
    district: "Moharam Bek",
    area: 130,
    bedrooms: 2,
    bathrooms: 1,
    floor: 4,
    floorText: "4th",
    condition: "Very good",
    asking: 2325000,
  },
  {
    id: "L030",
    city: "Alexandria",
    district: "Moharam Bek",
    area: 175,
    bedrooms: 4,
    bathrooms: 3,
    floor: 9,
    floorText: "9th",
    condition: "Very good",
    asking: 2750000,
  },
  {
    id: "L031",
    city: "Alexandria",
    district: "Miami",
    area: 80,
    bedrooms: 2,
    bathrooms: 2,
    floor: 0,
    floorText: "Ground",
    condition: "Good",
    asking: 1350000,
  },
  {
    id: "L032",
    city: "Alexandria",
    district: "Miami",
    area: 90,
    bedrooms: 3,
    bathrooms: 2,
    floor: 8,
    floorText: "8th",
    condition: "Excellent",
    asking: 1900000,
  },
  {
    id: "L033",
    city: "Alexandria",
    district: "Miami",
    area: 90,
    bedrooms: 2,
    bathrooms: 2,
    floor: 0,
    floorText: "Ground",
    condition: "Good",
    asking: 1600000,
  },
  {
    id: "L034",
    city: "Giza",
    district: "Abu Rawash",
    area: 75,
    bedrooms: 2,
    bathrooms: 1,
    floor: 7,
    floorText: "7th",
    condition: "Very good",
    asking: 1800000,
  },
  {
    id: "L035",
    city: "Giza",
    district: "Abu Rawash",
    area: 125,
    bedrooms: 2,
    bathrooms: 1,
    floor: 11,
    floorText: "11th",
    condition: "Good",
    asking: 2900000,
  },
  {
    id: "L036",
    city: "Giza",
    district: "Abu Rawash",
    area: 190,
    bedrooms: 5,
    bathrooms: 4,
    floor: 8,
    floorText: "8th",
    condition: "Very good",
    asking: 4675000,
  },
  {
    id: "L037",
    city: "Giza",
    district: "Imbaba",
    area: 150,
    bedrooms: 3,
    bathrooms: 2,
    floor: 4,
    floorText: "4th",
    condition: "Excellent",
    asking: 2150000,
  },
  {
    id: "L038",
    city: "Giza",
    district: "Imbaba",
    area: 175,
    bedrooms: 4,
    bathrooms: 4,
    floor: 0,
    floorText: "Ground",
    condition: "Excellent",
    asking: 1975000,
  },
  {
    id: "L039",
    city: "Giza",
    district: "Imbaba",
    area: 210,
    bedrooms: 5,
    bathrooms: 4,
    floor: 12,
    floorText: "12th",
    condition: "Excellent",
    asking: 2500000,
  },
  {
    id: "L040",
    city: "Giza",
    district: "Dokki",
    area: 80,
    bedrooms: 1,
    bathrooms: 1,
    floor: 3,
    floorText: "3rd",
    condition: "Good",
    asking: 3375000,
  },
  {
    id: "L041",
    city: "Giza",
    district: "Dokki",
    area: 110,
    bedrooms: 3,
    bathrooms: 2,
    floor: 12,
    floorText: "12th",
    condition: "Very good",
    asking: 4325000,
  },
  {
    id: "L042",
    city: "Giza",
    district: "Dokki",
    area: 130,
    bedrooms: 3,
    bathrooms: 1,
    floor: 1,
    floorText: "1st",
    condition: "Good",
    asking: 5275000,
  },
  {
    id: "L043",
    city: "Giza",
    district: "Sheikh Zayed",
    area: 80,
    bedrooms: 2,
    bathrooms: 2,
    floor: 3,
    floorText: "3rd",
    condition: "Very good",
    asking: 3250000,
  },
  {
    id: "L044",
    city: "Giza",
    district: "Sheikh Zayed",
    area: 110,
    bedrooms: 2,
    bathrooms: 2,
    floor: 3,
    floorText: "3rd",
    condition: "Very good",
    asking: 4325000,
  },
  {
    id: "L045",
    city: "Giza",
    district: "Sheikh Zayed",
    area: 160,
    bedrooms: 4,
    bathrooms: 4,
    floor: 0,
    floorText: "Ground",
    condition: "Very good",
    asking: 5750000,
  },
  {
    id: "L046",
    city: "Giza",
    district: "Sheikh Zayed",
    area: 190,
    bedrooms: 4,
    bathrooms: 4,
    floor: 9,
    floorText: "9th",
    condition: "Good",
    asking: 7175000,
  },
  {
    id: "L047",
    city: "Giza",
    district: "Agouza",
    area: 85,
    bedrooms: 2,
    bathrooms: 2,
    floor: 4,
    floorText: "4th",
    condition: "Very good",
    asking: 3350000,
  },
  {
    id: "L048",
    city: "Giza",
    district: "Agouza",
    area: 105,
    bedrooms: 3,
    bathrooms: 1,
    floor: 3,
    floorText: "3rd",
    condition: "Very good",
    asking: 3925000,
  },
  {
    id: "L049",
    city: "Giza",
    district: "Agouza",
    area: 110,
    bedrooms: 2,
    bathrooms: 1,
    floor: 10,
    floorText: "10th",
    condition: "Excellent",
    asking: 4250000,
  },
  {
    id: "L050",
    city: "Giza",
    district: "Omraniya",
    area: 90,
    bedrooms: 2,
    bathrooms: 2,
    floor: 1,
    floorText: "1st",
    condition: "Very good",
    asking: 1350000,
  },
  {
    id: "L051",
    city: "Giza",
    district: "Omraniya",
    area: 130,
    bedrooms: 3,
    bathrooms: 2,
    floor: 9,
    floorText: "9th",
    condition: "Excellent",
    asking: 2250000,
  },
  {
    id: "L052",
    city: "Giza",
    district: "Omraniya",
    area: 160,
    bedrooms: 3,
    bathrooms: 2,
    floor: 10,
    floorText: "10th",
    condition: "Very good",
    asking: 2300000,
  },
  {
    id: "L053",
    city: "Giza",
    district: "Mohandessin",
    area: 75,
    bedrooms: 2,
    bathrooms: 1,
    floor: 7,
    floorText: "7th",
    condition: "Excellent",
    asking: 4325000,
  },
  {
    id: "L054",
    city: "Giza",
    district: "Mohandessin",
    area: 80,
    bedrooms: 2,
    bathrooms: 2,
    floor: 2,
    floorText: "2nd",
    condition: "Very good",
    asking: 4650000,
  },
  {
    id: "L055",
    city: "Giza",
    district: "Mohandessin",
    area: 85,
    bedrooms: 2,
    bathrooms: 2,
    floor: 0,
    floorText: "Ground",
    condition: "Needs renovation",
    asking: 4450000,
  },
  {
    id: "L056",
    city: "Giza",
    district: "Mohandessin",
    area: 160,
    bedrooms: 4,
    bathrooms: 2,
    floor: 10,
    floorText: "10th",
    condition: "Excellent",
    asking: 8075000,
  },
  {
    id: "L057",
    city: "Giza",
    district: "Haram",
    area: 75,
    bedrooms: 1,
    bathrooms: 1,
    floor: 10,
    floorText: "10th",
    condition: "Very good",
    asking: 1450000,
  },
  {
    id: "L058",
    city: "Giza",
    district: "Haram",
    area: 90,
    bedrooms: 2,
    bathrooms: 2,
    floor: 1,
    floorText: "1st",
    condition: "Very good",
    asking: 1625000,
  },
  {
    id: "L059",
    city: "Giza",
    district: "Haram",
    area: 100,
    bedrooms: 3,
    bathrooms: 3,
    floor: 12,
    floorText: "12th",
    condition: "Very good",
    asking: 1775000,
  },
  {
    id: "L060",
    city: "Giza",
    district: "Hadayek El Ahram",
    area: 80,
    bedrooms: 2,
    bathrooms: 2,
    floor: 5,
    floorText: "5th",
    condition: "Excellent",
    asking: 1800000,
  },
  {
    id: "L061",
    city: "Giza",
    district: "Hadayek El Ahram",
    area: 125,
    bedrooms: 3,
    bathrooms: 2,
    floor: 8,
    floorText: "8th",
    condition: "Excellent",
    asking: 2325000,
  },
  {
    id: "L062",
    city: "Giza",
    district: "Hadayek El Ahram",
    area: 160,
    bedrooms: 4,
    bathrooms: 3,
    floor: 9,
    floorText: "9th",
    condition: "Very good",
    asking: 2775000,
  },
  {
    id: "L063",
    city: "Giza",
    district: "Faisal",
    area: 90,
    bedrooms: 2,
    bathrooms: 1,
    floor: 9,
    floorText: "9th",
    condition: "Excellent",
    asking: 1625000,
  },
  {
    id: "L064",
    city: "Giza",
    district: "Faisal",
    area: 110,
    bedrooms: 3,
    bathrooms: 3,
    floor: 3,
    floorText: "3rd",
    condition: "Good",
    asking: 2150000,
  },
  {
    id: "L065",
    city: "Giza",
    district: "Faisal",
    area: 125,
    bedrooms: 2,
    bathrooms: 2,
    floor: 5,
    floorText: "5th",
    condition: "Good",
    asking: 2200000,
  },
  {
    id: "L066",
    city: "Giza",
    district: "6th of October - Hosary",
    area: 110,
    bedrooms: 3,
    bathrooms: 3,
    floor: 7,
    floorText: "7th",
    condition: "Excellent",
    asking: 2875000,
  },
  {
    id: "L067",
    city: "Giza",
    district: "6th of October - Hosary",
    area: 110,
    bedrooms: 2,
    bathrooms: 1,
    floor: 6,
    floorText: "6th",
    condition: "Good",
    asking: 2900000,
  },
  {
    id: "L068",
    city: "Giza",
    district: "6th of October - Hosary",
    area: 125,
    bedrooms: 3,
    bathrooms: 3,
    floor: 0,
    floorText: "Ground",
    condition: "Very good",
    asking: 2900000,
  },
  {
    id: "L069",
    city: "Cairo",
    district: "Fifth Settlement",
    area: 75,
    bedrooms: 2,
    bathrooms: 1,
    floor: 0,
    floorText: "Ground",
    condition: "Very good",
    asking: 3100000,
  },
  {
    id: "L070",
    city: "Cairo",
    district: "Fifth Settlement",
    area: 90,
    bedrooms: 3,
    bathrooms: 2,
    floor: 0,
    floorText: "Ground",
    condition: "Good",
    asking: 3650000,
  },
  {
    id: "L071",
    city: "Cairo",
    district: "Fifth Settlement",
    area: 100,
    bedrooms: 3,
    bathrooms: 2,
    floor: 12,
    floorText: "12th",
    condition: "Very good",
    asking: 4550000,
  },
  {
    id: "L072",
    city: "Cairo",
    district: "Fifth Settlement",
    area: 240,
    bedrooms: 5,
    bathrooms: 4,
    floor: 5,
    floorText: "5th",
    condition: "Very good",
    asking: 8875000,
  },
  {
    id: "L073",
    city: "Cairo",
    district: "Rehab",
    area: 175,
    bedrooms: 4,
    bathrooms: 2,
    floor: 2,
    floorText: "2nd",
    condition: "Good",
    asking: 5625000,
  },
  {
    id: "L074",
    city: "Cairo",
    district: "Rehab",
    area: 175,
    bedrooms: 4,
    bathrooms: 4,
    floor: 8,
    floorText: "8th",
    condition: "Excellent",
    asking: 5625000,
  },
  {
    id: "L075",
    city: "Cairo",
    district: "Rehab",
    area: 240,
    bedrooms: 5,
    bathrooms: 4,
    floor: 1,
    floorText: "1st",
    condition: "Good",
    asking: 7025000,
  },
  {
    id: "L076",
    city: "Cairo",
    district: "Zamalek",
    area: 80,
    bedrooms: 2,
    bathrooms: 1,
    floor: 11,
    floorText: "11th",
    condition: "Very good",
    asking: 7800000,
  },
  {
    id: "L077",
    city: "Cairo",
    district: "Zamalek",
    area: 80,
    bedrooms: 2,
    bathrooms: 2,
    floor: 4,
    floorText: "4th",
    condition: "Excellent",
    asking: 7600000,
  },
  {
    id: "L078",
    city: "Cairo",
    district: "Zamalek",
    area: 90,
    bedrooms: 2,
    bathrooms: 1,
    floor: 12,
    floorText: "12th",
    condition: "Excellent",
    asking: 8850000,
  },
  {
    id: "L079",
    city: "Cairo",
    district: "Zamalek",
    area: 100,
    bedrooms: 2,
    bathrooms: 1,
    floor: 9,
    floorText: "9th",
    condition: "Excellent",
    asking: 10100000,
  },
  {
    id: "L080",
    city: "Cairo",
    district: "Shorouk",
    area: 100,
    bedrooms: 2,
    bathrooms: 1,
    floor: 0,
    floorText: "Ground",
    condition: "Very good",
    asking: 2200000,
  },
  {
    id: "L081",
    city: "Cairo",
    district: "Shorouk",
    area: 140,
    bedrooms: 3,
    bathrooms: 3,
    floor: 1,
    floorText: "1st",
    condition: "Needs renovation",
    asking: 3075000,
  },
  {
    id: "L082",
    city: "Cairo",
    district: "Shorouk",
    area: 210,
    bedrooms: 5,
    bathrooms: 4,
    floor: 4,
    floorText: "4th",
    condition: "Excellent",
    asking: 4425000,
  },
  {
    id: "L083",
    city: "Cairo",
    district: "Obour",
    area: 80,
    bedrooms: 1,
    bathrooms: 1,
    floor: 2,
    floorText: "2nd",
    condition: "Very good",
    asking: 1800000,
  },
  {
    id: "L084",
    city: "Cairo",
    district: "Obour",
    area: 85,
    bedrooms: 3,
    bathrooms: 2,
    floor: 5,
    floorText: "5th",
    condition: "Excellent",
    asking: 2000000,
  },
  {
    id: "L085",
    city: "Cairo",
    district: "Obour",
    area: 85,
    bedrooms: 2,
    bathrooms: 1,
    floor: 8,
    floorText: "8th",
    condition: "Very good",
    asking: 2000000,
  },
  {
    id: "L086",
    city: "Cairo",
    district: "Maadi",
    area: 75,
    bedrooms: 2,
    bathrooms: 1,
    floor: 5,
    floorText: "5th",
    condition: "Good",
    asking: 2975000,
  },
  {
    id: "L087",
    city: "Cairo",
    district: "Maadi",
    area: 80,
    bedrooms: 2,
    bathrooms: 2,
    floor: 12,
    floorText: "12th",
    condition: "Very good",
    asking: 3375000,
  },
  {
    id: "L088",
    city: "Cairo",
    district: "Maadi",
    area: 90,
    bedrooms: 3,
    bathrooms: 3,
    floor: 6,
    floorText: "6th",
    condition: "Needs renovation",
    asking: 3325000,
  },
  {
    id: "L089",
    city: "Cairo",
    district: "Maadi",
    area: 110,
    bedrooms: 3,
    bathrooms: 3,
    floor: 5,
    floorText: "5th",
    condition: "Very good",
    asking: 4850000,
  },
  {
    id: "L090",
    city: "Cairo",
    district: "Mokattam",
    area: 75,
    bedrooms: 1,
    bathrooms: 1,
    floor: 5,
    floorText: "5th",
    condition: "Very good",
    asking: 2025000,
  },
  {
    id: "L091",
    city: "Cairo",
    district: "Mokattam",
    area: 100,
    bedrooms: 2,
    bathrooms: 1,
    floor: 3,
    floorText: "3rd",
    condition: "Good",
    asking: 2550000,
  },
  {
    id: "L092",
    city: "Cairo",
    district: "Mokattam",
    area: 125,
    bedrooms: 3,
    bathrooms: 3,
    floor: 8,
    floorText: "8th",
    condition: "Very good",
    asking: 2825000,
  },
  {
    id: "L093",
    city: "Cairo",
    district: "Mokattam",
    area: 150,
    bedrooms: 3,
    bathrooms: 3,
    floor: 1,
    floorText: "1st",
    condition: "Good",
    asking: 3075000,
  },
  {
    id: "L094",
    city: "Cairo",
    district: "Beit Al Watan",
    area: 100,
    bedrooms: 3,
    bathrooms: 3,
    floor: 5,
    floorText: "5th",
    condition: "Good",
    asking: 3850000,
  },
  {
    id: "L095",
    city: "Cairo",
    district: "Beit Al Watan",
    area: 120,
    bedrooms: 3,
    bathrooms: 2,
    floor: 8,
    floorText: "8th",
    condition: "Excellent",
    asking: 4600000,
  },
  {
    id: "L096",
    city: "Cairo",
    district: "Beit Al Watan",
    area: 120,
    bedrooms: 3,
    bathrooms: 3,
    floor: 7,
    floorText: "7th",
    condition: "Excellent",
    asking: 4425000,
  },
  {
    id: "L097",
    city: "Cairo",
    district: "Beit Al Watan",
    area: 160,
    bedrooms: 4,
    bathrooms: 3,
    floor: 12,
    floorText: "12th",
    condition: "Very good",
    asking: 5225000,
  },
  {
    id: "L098",
    city: "Cairo",
    district: "Hadayek El Kobba",
    area: 75,
    bedrooms: 2,
    bathrooms: 1,
    floor: 1,
    floorText: "1st",
    condition: "Very good",
    asking: 1725000,
  },
  {
    id: "L099",
    city: "Cairo",
    district: "Hadayek El Kobba",
    area: 110,
    bedrooms: 2,
    bathrooms: 2,
    floor: 12,
    floorText: "12th",
    condition: "Very good",
    asking: 2200000,
  },
  {
    id: "L100",
    city: "Cairo",
    district: "Hadayek El Kobba",
    area: 190,
    bedrooms: 5,
    bathrooms: 4,
    floor: 5,
    floorText: "5th",
    condition: "Very good",
    asking: 3950000,
  },
  {
    id: "L101",
    city: "Cairo",
    district: "Helwan",
    area: 75,
    bedrooms: 2,
    bathrooms: 2,
    floor: 1,
    floorText: "1st",
    condition: "Excellent",
    asking: 1150000,
  },
  {
    id: "L102",
    city: "Cairo",
    district: "Helwan",
    area: 75,
    bedrooms: 2,
    bathrooms: 1,
    floor: 12,
    floorText: "12th",
    condition: "Very good",
    asking: 1100000,
  },
  {
    id: "L103",
    city: "Cairo",
    district: "Helwan",
    area: 90,
    bedrooms: 2,
    bathrooms: 2,
    floor: 3,
    floorText: "3rd",
    condition: "Very good",
    asking: 1325000,
  },
  {
    id: "L104",
    city: "Cairo",
    district: "Helwan",
    area: 190,
    bedrooms: 4,
    bathrooms: 2,
    floor: 5,
    floorText: "5th",
    condition: "Very good",
    asking: 2325000,
  },
  {
    id: "L105",
    city: "Cairo",
    district: "Shubra El Kheima",
    area: 80,
    bedrooms: 3,
    bathrooms: 3,
    floor: 2,
    floorText: "2nd",
    condition: "Excellent",
    asking: 1250000,
  },
  {
    id: "L106",
    city: "Cairo",
    district: "Shubra El Kheima",
    area: 90,
    bedrooms: 2,
    bathrooms: 2,
    floor: 6,
    floorText: "6th",
    condition: "Needs renovation",
    asking: 1375000,
  },
  {
    id: "L107",
    city: "Cairo",
    district: "Shubra El Kheima",
    area: 105,
    bedrooms: 2,
    bathrooms: 1,
    floor: 5,
    floorText: "5th",
    condition: "Good",
    asking: 1650000,
  },
  {
    id: "L108",
    city: "Cairo",
    district: "Shubra El Kheima",
    area: 105,
    bedrooms: 2,
    bathrooms: 2,
    floor: 0,
    floorText: "Ground",
    condition: "Good",
    asking: 1500000,
  },
  {
    id: "L109",
    city: "Cairo",
    district: "Nasr City",
    area: 80,
    bedrooms: 1,
    bathrooms: 1,
    floor: 4,
    floorText: "4th",
    condition: "Very good",
    asking: 2450000,
  },
  {
    id: "L110",
    city: "Cairo",
    district: "Nasr City",
    area: 80,
    bedrooms: 2,
    bathrooms: 2,
    floor: 11,
    floorText: "11th",
    condition: "Good",
    asking: 2400000,
  },
  {
    id: "L111",
    city: "Cairo",
    district: "Nasr City",
    area: 110,
    bedrooms: 3,
    bathrooms: 1,
    floor: 6,
    floorText: "6th",
    condition: "Very good",
    asking: 3050000,
  },
  {
    id: "L112",
    city: "Cairo",
    district: "Nasr City",
    area: 190,
    bedrooms: 4,
    bathrooms: 2,
    floor: 7,
    floorText: "7th",
    condition: "Excellent",
    asking: 5200000,
  },
  {
    id: "L113",
    city: "Cairo",
    district: "Heliopolis",
    area: 75,
    bedrooms: 2,
    bathrooms: 2,
    floor: 11,
    floorText: "11th",
    condition: "Excellent",
    asking: 2975000,
  },
  {
    id: "L114",
    city: "Cairo",
    district: "Heliopolis",
    area: 80,
    bedrooms: 1,
    bathrooms: 1,
    floor: 0,
    floorText: "Ground",
    condition: "Very good",
    asking: 3075000,
  },
  {
    id: "L115",
    city: "Cairo",
    district: "Heliopolis",
    area: 100,
    bedrooms: 2,
    bathrooms: 1,
    floor: 5,
    floorText: "5th",
    condition: "Excellent",
    asking: 4075000,
  },
  {
    id: "L116",
    city: "Cairo",
    district: "Heliopolis",
    area: 190,
    bedrooms: 5,
    bathrooms: 4,
    floor: 0,
    floorText: "Ground",
    condition: "Very good",
    asking: 6600000,
  },
  {
    id: "L117",
    city: "Cairo",
    district: "Downtown",
    area: 75,
    bedrooms: 1,
    bathrooms: 1,
    floor: 2,
    floorText: "2nd",
    condition: "Needs renovation",
    asking: 3550000,
  },
  {
    id: "L118",
    city: "Cairo",
    district: "Downtown",
    area: 80,
    bedrooms: 1,
    bathrooms: 1,
    floor: 1,
    floorText: "1st",
    condition: "Good",
    asking: 4350000,
  },
  {
    id: "L119",
    city: "Cairo",
    district: "Downtown",
    area: 90,
    bedrooms: 2,
    bathrooms: 1,
    floor: 10,
    floorText: "10th",
    condition: "Excellent",
    asking: 4600000,
  },
  {
    id: "L120",
    city: "Cairo",
    district: "Downtown",
    area: 210,
    bedrooms: 4,
    bathrooms: 4,
    floor: 7,
    floorText: "7th",
    condition: "Very good",
    asking: 9625000,
  },
];
/* ========== 2) Game rules ========== */
const CONFIG = {
  startingCoins: 100, // starting balance
  winnerBonus: 25, // bonus coins if your bid was the closest

  // Score bands: relative error <= max earns the points
  bands: [
    {
      max: 0.005,
      points: 200,
      label: "Exact hit (double points)",
      cls: "full",
    },
    { max: 0.03, points: 100, label: "Within 3%", cls: "full" },
    { max: 0.08, points: 50, label: "Within 8%", cls: "half" },
    { max: Infinity, points: 10, label: "Participation only", cls: "part" },
  ],

  // Condition factor: affects the owner's secret price
  conditionFactor: {
    Excellent: 1.0,
    "Very good": 0.99,
    Good: 0.97,
    "Needs renovation": 0.94,
  },

  // Difficulty: owner strategy + discount band + randomness size + bot accuracy
  difficulties: {
    easy: {
      label: "Beginner",
      ownerStrategy: "lenient",
      band: [0.94, 0.98],
      noise: 0.005,
      botNoise: 0.045,
    },
    normal: {
      label: "Intermediate",
      ownerStrategy: "balanced",
      band: [0.88, 0.96],
      noise: 0.015,
      botNoise: 0.025,
    },
    hard: {
      label: "Pro",
      ownerStrategy: "strict",
      band: [0.82, 0.92],
      noise: 0.025,
      botNoise: 0.012,
    },
  },

  ownerStrategies: {
    lenient: {
      label: "Lenient",
      note: "Accepts a small discount off the asking price",
    },
    balanced: { label: "Balanced", note: "Typical market discount" },
    strict: {
      label: "Strict",
      note: "Discounts heavily and sticks to the price",
    },
  },

  // Ranks: bought with coins; each one raises the share of coins earned
  ranks: [
    { id: "bronze", label: "Bronze", ico: "🥉", cost: 0, coinBonus: 0 },
    { id: "silver", label: "Silver", ico: "🥈", cost: 400, coinBonus: 0.05 },
    { id: "gold", label: "Gold", ico: "🥇", cost: 1200, coinBonus: 0.1 },
    {
      id: "platinum",
      label: "Platinum",
      ico: "💎",
      cost: 2600,
      coinBonus: 0.15,
    },
  ],

  // Upgrades: each one unlocks a piece of information or a feature
  upgrades: [
    {
      id: "condition",
      ico: "🔍",
      label: "Condition report",
      cost: 60,
      desc: "Reveals the house condition score (0-100) and the factor the owner uses.",
    },
    {
      id: "market",
      ico: "📊",
      label: "Market report",
      cost: 120,
      desc: "Reveals the average price per m² in the district versus the price per m² of this house.",
    },
    {
      id: "owner",
      ico: "🗂️",
      label: "Owner profile",
      cost: 200,
      desc: "Reveals the owner strategy, discount range and the effect of the number of bidders.",
    },
    {
      id: "radar",
      ico: "📡",
      label: "Rival radar",
      cost: 320,
      desc: "Reveals each visitor bot strategy and estimate range before you place your bid.",
    },
    {
      id: "haggle",
      ico: "🤝",
      label: "Negotiation expert",
      cost: 500,
      desc: "Boosts the coins you earn from every round by 25%.",
    },
  ],
};

/* ========== 3) Seeded randomness and market stats ========== */

// Simple random generator (mulberry32): same seed = exactly the same round
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const condF = (c) => CONFIG.conditionFactor[c] || 1;

const Market = {
  _district: {},
  _city: {},
  init() {
    const acc = {};
    for (const l of DEMO_LISTINGS) {
      const psm = l.asking / l.area;
      acc[l.district] = acc[l.district] || { sum: 0, n: 0, city: l.city };
      acc[l.district].sum += psm;
      acc[l.district].n += 1;
      acc[l.city] = acc[l.city] || { sum: 0, n: 0 };
      acc[l.city].sum += psm;
      acc[l.city].n += 1;
    }
    for (const k in acc) {
      const o = acc[k];
      const avg = o.sum / o.n;
      if (o.city) this._district[k] = { psm: avg, count: o.n, city: o.city };
      else this._city[k] = { psm: avg, count: o.n };
    }
  },
  districtStats(district) {
    return this._district[district] || { psm: 0, count: 0 };
  },
  cityStats(city) {
    return this._city[city] || { psm: 0, count: 0 };
  },

  // Similarity between two houses: compare within the same district only; closer area and room count weigh more
  similarity(a, b) {
    if (a.district !== b.district) return 0;
    const areaDiff = Math.abs(a.area - b.area) / Math.max(a.area, b.area);
    const w =
      Math.exp(-1.6 * areaDiff) *
      (1 - 0.12 * Math.abs(a.bedrooms - b.bedrooms));
    return Math.max(0, w);
  },

  // Estimate the expected asking price as a similarity-weighted average (nearest neighbours, fixed weights)
  estimateByComps(listing) {
    let num = 0,
      den = 0;
    for (const l of DEMO_LISTINGS) {
      if (l.id === listing.id) continue;
      const w = this.similarity(l, listing);
      if (w <= 0) continue;
      const psmAdj = condF(listing.condition) / condF(l.condition);
      num += w * (l.asking / l.area) * listing.area * psmAdj;
      den += w;
    }
    if (den > 0) return num / den;
    // Not enough similar houses in the same district: fall back to the city average
    const c = this.cityStats(listing.city);
    return listing.area * c.psm * condF(listing.condition);
  },
};
Market.init();
/* ========== 4) Visitor bot strategies ========== */

// Each bot tries to guess the secret price the owner will accept.
// They differ in how they estimate and in what they assume about the owner's discount.
function jitter(rng, amount) {
  return (rng() * 2 - 1) * amount;
}

const BOT_ARCHETYPES = [
  {
    id: "psm",
    name: "Price-per-m² Bot",
    emoji: "📐",
    short: "Price per m²",
    desc: "Takes the district average price per m² × the house area + a condition adjustment, then takes off 7% as its guess of the owner discount.",
    guess(ctx) {
      const d = Market.districtStats(ctx.listing.district);
      const c = Market.cityStats(ctx.listing.city);
      const psm = d.count >= 3 ? d.psm : c.psm;
      const value = ctx.listing.area * psm * condF(ctx.listing.condition);
      return value * 0.93 * (1 + jitter(ctx.rng, ctx.noise));
    },
  },
  {
    id: "comps",
    name: "Comps Bot",
    emoji: "🧮",
    short: "Comps average",
    desc: "Takes a similarity-weighted average of the closest comparable deals (same district / area / rooms) and takes off 9%.",
    guess(ctx) {
      const est = Market.estimateByComps(ctx.listing);
      return est * 0.91 * (1 + jitter(ctx.rng, ctx.noise));
    },
  },
  {
    id: "undercut",
    name: "Undercut Bot",
    emoji: "🔻",
    short: "Bold discount",
    desc: "Uses the same market estimate and takes off another 15% — it tries to win by lowballing: it wins when the owner is strict and loses when the owner is lenient.",
    guess(ctx) {
      const est = Market.estimateByComps(ctx.listing);
      return est * 0.85 * (1 + jitter(ctx.rng, ctx.noise * 1.4));
    },
  },
  {
    id: "random",
    name: "Random Bot",
    emoji: "🎲",
    short: "Random",
    desc: "Throws a random number between 70% and 105% of the asking price. No analysis at all — just random search.",
    guess(ctx) {
      return ctx.listing.asking * (0.7 + 0.35 * ctx.rng());
    },
  },
  {
    id: "optimist",
    name: "Optimist Bot",
    emoji: "☀️",
    short: "Optimistic",
    desc: "Assumes the owner will not discount anything, so it bids close to the asking price — the weakest strategy when the owner is strict.",
    guess(ctx) {
      return ctx.listing.asking * (0.99 + jitter(ctx.rng, 0.02));
    },
  },
];
/* ========== 5) Owner agent (perceive -> decide -> act) ========== */

class OwnerAgent {
  constructor(rng) {
    this.rng = rng;
    this.name = "Owner Robot";
    this.last = null; // last decision it made
  }

  // 1) Perceive: gather what it needs from the world
  perceive(world) {
    return {
      asking: world.listing.asking,
      condition: world.listing.condition,
      conditionFactor: condF(world.listing.condition),
      bidders: world.guesses.length, // actual number of bidders
      difficulty: world.difficulty,
      guesses: world.guesses.map((g) => ({
        id: g.id,
        name: g.name,
        price: g.price,
      })),
    };
  }

  // 2) Decide: secret price + ranking of the bids
  decide(p) {
    const diff =
      CONFIG.difficulties[p.difficulty] || CONFIG.difficulties.normal;
    const strat = diff.ownerStrategy;
    const [lo, hi] = diff.band;

    const discount = lo + (hi - lo) * this.rng(); // discount ratio the owner decided on
    const demand = 1 + 0.012 * (p.bidders - 5); // demand factor: more bidders = higher price
    const mood = 1 + jitter(this.rng, diff.noise); // owner mood (seeded randomness)
    const raw = p.asking * discount * p.conditionFactor * demand * mood;
    const reserve = Math.round(raw / 5000) * 5000; // secret price rounded to the nearest 5000

    const ranked = p.guesses
      .map((g) => ({ ...g, err: Math.abs(g.price - reserve) / reserve }))
      .sort((a, b) => a.err - b.err);

    return {
      strategy: strat,
      discount,
      demand,
      mood,
      reserve,
      ranked,
      bidders: p.bidders,
    };
  }

  // 3) Act: announce the secret price and pick the winner
  act(d) {
    this.last = { ...d, winnerId: d.ranked[0] ? d.ranked[0].id : null };
    return this.last;
  }

  run(world) {
    return this.act(this.decide(this.perceive(world)));
  }
}
/* ========== 6) Scoring and state ========== */

function scoreGuess(guess, reserve) {
  const err = Math.abs(guess - reserve) / reserve;
  const band = CONFIG.bands.find((b) => err <= b.max);
  return { err, points: band.points, label: band.label, cls: band.cls };
}

const SAVE_KEY = "robot-house-3d-v1";

const state = {
  coins: CONFIG.startingCoins,
  rank: "bronze",
  rounds: 0,
  wins: 0,
  bestErr: null,
  owned: {}, // upgrade ids the player bought
  difficulty: "normal",
  botsCount: 4,
  round: null,
};

function saveState() {
  try {
    localStorage.setItem(
      SAVE_KEY,
      JSON.stringify({
        coins: state.coins,
        rank: state.rank,
        rounds: state.rounds,
        wins: state.wins,
        bestErr: state.bestErr,
        owned: state.owned,
        difficulty: state.difficulty,
        botsCount: state.botsCount,
      }),
    );
  } catch (e) {
    /* storage can be blocked on file:// — the game carries on */
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return;
    const s = JSON.parse(raw);
    if (typeof s.coins === "number" && s.coins >= 0) state.coins = s.coins;
    if (CONFIG.ranks.some((r) => r.id === s.rank)) state.rank = s.rank;
    if (typeof s.rounds === "number") state.rounds = s.rounds;
    if (typeof s.wins === "number") state.wins = s.wins;
    if (typeof s.bestErr === "number") state.bestErr = s.bestErr;
    if (s.owned && typeof s.owned === "object") state.owned = s.owned;
    if (CONFIG.difficulties[s.difficulty]) state.difficulty = s.difficulty;
    if (s.botsCount >= 3 && s.botsCount <= 5) state.botsCount = s.botsCount;
  } catch (e) {
    /* ignore a broken save: start fresh */
  }
}

const fmt = (n) => Math.round(n).toLocaleString("en-US");
const pct = (x, d) => (x * 100).toFixed(d === undefined ? 1 : d) + "%";
const rankOf = (id) => CONFIG.ranks.find((r) => r.id === id) || CONFIG.ranks[0];

function coinBonusMult() {
  const r = rankOf(state.rank).coinBonus;
  const h = state.owned.haggle ? 0.25 : 0;
  return 1 + r + h;
}

/* ========== 7) Small DOM helpers ========== */
const $ = (sel) => document.querySelector(sel);
const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html !== undefined) n.innerHTML = html;
  return n;
};

let toastTimer = null;
function toast(msg) {
  const t = $("#toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

const COND_SCORE = {
  Excellent: 95,
  "Very good": 82,
  Good: 68,
  "Needs renovation": 45,
};

/* The game talks to the 3D scene only through this hook. To use the team's
   JS/scene.js: delete the SCENE3D section at the bottom of this file and load
   scene.js before main.js — it sets window.Scene3D and nothing else changes. */
const Scene = {
  init: (c) => window.Scene3D && window.Scene3D.init(c),
  setRound: (l, s) => window.Scene3D && window.Scene3D.setRound(l, s),
  setView: (v) => window.Scene3D && window.Scene3D.setView(v),
  setTagText: (t) => window.Scene3D && window.Scene3D.setTagText(t),
};

/* ========== 8) Rendering ========== */
function bandNote() {
  const b = CONFIG.bands;
  return (
    "Points: exact hit (" +
    pct(b[0].max) +
    ") = " +
    b[0].points +
    " · within " +
    pct(b[1].max, 0) +
    " = " +
    b[1].points +
    " · within " +
    pct(b[2].max, 0) +
    " = " +
    b[2].points +
    " · otherwise " +
    b[3].points
  );
}

function renderHud() {
  const r = rankOf(state.rank);
  $("#hudCoin").textContent = fmt(state.coins);
  $("#hudRank").textContent = r.label;
  $("#hudRankIco").textContent = r.ico;
  $("#hudWins").textContent = state.wins;
  $("#hudRounds").textContent = state.rounds;
  $("#bandNote").textContent = bandNote();
}

/* ---------- A new round: house, bots, bid panel ---------- */
function newRound(announce) {
  const qs = new URLSearchParams(location.search);
  const seedParam = qs.get("seed");
  const seed = seedParam
    ? Number(seedParam)
    : (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0;
  const rng = mulberry32(seed);

  const listing = DEMO_LISTINGS[Math.floor(rng() * DEMO_LISTINGS.length)];
  const diff = CONFIG.difficulties[state.difficulty];

  const bots = BOT_ARCHETYPES.slice(0, state.botsCount).map((a) => {
    const g = a.guess({ listing, rng, noise: diff.botNoise });
    return {
      id: a.id,
      name: a.name,
      emoji: a.emoji,
      short: a.short,
      desc: a.desc,
      price: Math.max(50000, Math.round(g / 5000) * 5000),
    };
  });

  // The owner's own random stream, seeded per round, so the secret price of a round is reproducible
  state.round = {
    listing,
    bots,
    rng,
    seed,
    ownerSeed: (seed ^ 0x9e3779b9) >>> 0,
    resolved: false,
    result: null,
    playerGuess: null,
  };

  $("#resultWrap").classList.add("hidden");
  $("#guessInput").value = "";
  $("#guessInput").disabled = false;
  $("#submitBtn").disabled = false;
  $("#submitBtn").textContent = "Place your bid 🤖";
  $("#ownerLine").textContent =
    "My style: " +
    CONFIG.ownerStrategies[diff.ownerStrategy].label +
    " — I have a secret price worked out from the asking price. Place your bid and I will say who got closest.";

  renderHouse();
  renderBots();
  renderHints();
  renderHud();
  renderShop();
  if (announce) toast(announce);
  try {
    $("#guessInput").focus({ preventScroll: true });
  } catch (e) {}
}

/* ---------- House card, quick buttons, 3D scene ---------- */
function renderHouse() {
  const l = state.round.listing;
  $("#houseCity").textContent = l.city;
  $("#houseDistrict").textContent = l.district;
  $("#houseSub").textContent = "Unit " + l.id + " · " + l.city + " · demo data";

  const feats = [
    ["Area", fmt(l.area) + " m²"],
    ["Bedrooms", l.bedrooms],
    ["Bathrooms", l.bathrooms],
    ["Floor", l.floorText],
    ["Condition", l.condition],
    ["Price per m²", fmt(l.asking / l.area)],
  ];
  const box = $("#features");
  box.innerHTML = "";
  feats.forEach(([k, v]) => {
    const f = el("div", "feat");
    f.appendChild(el("span", "k", k));
    f.appendChild(el("span", "v", String(v)));
    box.appendChild(f);
  });

  $("#asking").textContent = fmt(l.asking) + " EGP";

  const quick = $("#quickRow");
  quick.innerHTML = "";
  [-12, -8, -5, -3, -1].forEach((p) => {
    const b = el("button", null, "−" + Math.abs(p) + "%");
    b.type = "button";
    b.title = "Bid " + Math.abs(p) + "% under the asking price";
    b.onclick = () => {
      $("#guessInput").value =
        Math.round((l.asking * (1 + p / 100)) / 5000) * 5000;
      $("#guessInput").focus();
    };
    quick.appendChild(b);
  });

  Scene.setRound(l, state.round.seed);
  Scene.setTagText("🏠 " + l.district + " · " + l.city);
}

/* ---------- Visitor bot cards ---------- */
function renderBots() {
  const r = state.round;
  const box = $("#botsList");
  box.innerHTML = "";
  r.bots.forEach((b) => {
    const card = el("div", "bot");
    card.dataset.bot = b.id;
    const top = el("div", "top");
    top.appendChild(el("span", "ava", b.emoji));
    top.appendChild(el("span", "nm", b.name));
    card.appendChild(top);
    card.appendChild(el("div", "st", b.desc));
    const gs = el("div", "gs");
    gs.appendChild(el("small", null, "Bid"));
    gs.appendChild(el("b", null, "?"));
    card.appendChild(gs);
    box.appendChild(card);
  });
}

/* ---------- Intel bought in the shop, shown before you bid ---------- */
function renderHints() {
  const r = state.round,
    l = r.listing;
  const diff = CONFIG.difficulties[state.difficulty];
  const hints = [];

  if (state.owned.condition) {
    hints.push(
      "🔍 <b>Condition report:</b> condition score " +
        (COND_SCORE[l.condition] || 70) +
        "/100 → condition factor in the owner calculation <b>" +
        condF(l.condition).toFixed(2) +
        "</b>",
    );
  }
  if (state.owned.market) {
    const d = Market.districtStats(l.district);
    const psm = l.asking / l.area;
    const cmp = d.psm ? Math.round((psm / d.psm - 1) * 100) : 0;
    hints.push(
      "📊 <b>Market report:</b> average price per m² in " +
        l.district +
        " = <b>" +
        fmt(d.psm) +
        "</b> EGP (" +
        d.count +
        " units) · this house <b>" +
        fmt(psm) +
        "</b> EGP/m² (" +
        (cmp >= 0 ? "higher" : "lower") +
        " than the district by " +
        Math.abs(cmp) +
        "%)",
    );
  }
  if (state.owned.owner) {
    const st = CONFIG.ownerStrategies[diff.ownerStrategy];
    const bidders = 1 + r.bots.length;
    hints.push(
      "🗂️ <b>Owner profile:</b> strategy <b>" +
        st.label +
        "</b> (" +
        st.note +
        ") · accepts <b>" +
        Math.round(diff.band[0] * 100) +
        "% – " +
        Math.round(diff.band[1] * 100) +
        "%</b> of the asking price · " +
        bidders +
        " bidders → demand factor <b>" +
        (1 + 0.012 * (bidders - 5)).toFixed(3) +
        "</b>",
    );
  }
  if (state.owned.radar) {
    const est = Market.estimateByComps(l);
    const d = Market.districtStats(l.district);
    const psmVal =
      l.area *
      (d.count >= 3 ? d.psm : Market.cityStats(l.city).psm) *
      condF(l.condition);
    const n = diff.botNoise;
    const ranges = {
      random: [
        l.asking * 0.7,
        l.asking * 1.05,
        "random 70%–105% of the asking price",
      ],
      optimist: [l.asking * 0.97, l.asking * 1.01, "close to the asking price"],
      psm: [
        psmVal * 0.93 * (1 - n),
        psmVal * 0.93 * (1 + n),
        "price per m² × area − 7%",
      ],
      comps: [est * 0.91 * (1 - n), est * 0.91 * (1 + n), "comps average − 9%"],
      undercut: [
        est * 0.85 * (1 - n * 1.4),
        est * 0.85 * (1 + n * 1.4),
        "comps average − 15%",
      ],
    };
    const bits = r.bots.map((b) => {
      const g = ranges[b.id];
      return (
        b.emoji +
        " " +
        b.name +
        ": " +
        g[2] +
        " → <b>" +
        fmt(g[0]) +
        " – " +
        fmt(g[1]) +
        "</b>"
      );
    });
    hints.push("📡 <b>Rival radar:</b><br>" + bits.join("<br>"));
  }

  const box = $("#hints");
  box.innerHTML = "";
  if (!hints.length) {
    box.appendChild(
      el(
        "div",
        "hint",
        "💡 You have " +
          fmt(state.coins) +
          " coins. The shop sells <b>intel</b> that narrows down the owner's secret price before you bid.",
      ),
    );
  } else {
    hints.forEach((h) => box.appendChild(el("div", "hint", h)));
  }
}

/* ---------- Placing the bid: the owner agent runs here ---------- */
function submitGuess() {
  const r = state.round;
  if (!r || r.resolved) return;

  const raw = ($("#guessInput").value || "").trim();
  const price = Number(raw);
  if (!raw || !isFinite(price) || price <= 0) {
    toast("Enter a valid price in EGP first 🙂");
    return;
  }

  // perceive -> decide -> act, on this round's owner seed
  const owner = new OwnerAgent(mulberry32(r.ownerSeed));
  const world = {
    listing: r.listing,
    difficulty: state.difficulty,
    guesses: [
      { id: "player", name: "You", price },
      ...r.bots.map((b) => ({ id: b.id, name: b.name, price: b.price })),
    ],
  };
  const decision = owner.run(world);

  const sc = scoreGuess(price, decision.reserve);
  const won = decision.winnerId === "player";
  const coins =
    Math.round(sc.points * coinBonusMult()) + (won ? CONFIG.winnerBonus : 0);

  state.coins += coins;
  state.rounds += 1;
  if (won) state.wins += 1;
  if (state.bestErr === null || sc.err < state.bestErr) state.bestErr = sc.err;
  saveState();

  r.resolved = true;
  r.playerGuess = price;
  r.result = {
    decision,
    points: sc.points,
    coins,
    won,
    band: sc.label,
    cls: sc.cls,
    err: sc.err,
    price,
  };

  $("#guessInput").disabled = true;
  $("#submitBtn").disabled = true;
  $("#submitBtn").textContent = "Bid placed ✔";

  renderBots();
  renderResult();
  renderHud();
  renderShop();
}

/* ---------- Result panel ---------- */
function renderResult() {
  const r = state.round,
    res = r.result,
    d = res.decision;
  const winnerName =
    d.winnerId === "player"
      ? "You"
      : (r.bots.find((b) => b.id === d.winnerId) || {}).name || "—";
  const errColor =
    res.err <= 0.03
      ? "var(--green)"
      : res.err <= 0.08
        ? "var(--gold)"
        : "var(--red)";
  const rows = d.ranked
    .map((g, i) => {
      const gs = scoreGuess(g.price, d.reserve);
      const cls = (
        (g.id === "player" ? "me " : "") + (i === 0 ? "first" : "")
      ).trim();
      return (
        '<tr class="' +
        cls +
        '"><td>' +
        (i + 1) +
        "</td>" +
        "<td>" +
        (g.id === "player" ? "👤 You" : g.name) +
        "</td>" +
        "<td>" +
        fmt(g.price) +
        "</td><td>" +
        pct(g.err) +
        "</td>" +
        "<td>" +
        gs.points +
        ' <span class="band ' +
        gs.cls +
        '">' +
        gs.label +
        "</span></td></tr>"
      );
    })
    .join("");

  const html =
    '<div class="res-head">' +
    '<div><div class="res-big ' +
    (res.won ? "win" : "loss") +
    '">' +
    (res.won ? "You won the round 👑" : "Winner: " + winnerName) +
    "</div>" +
    '<div class="res-sub">Owner secret price: <b>' +
    fmt(d.reserve) +
    " EGP</b> · strategy " +
    CONFIG.ownerStrategies[d.strategy].label +
    " (discount " +
    pct(1 - d.discount) +
    " off the asking price) · " +
    d.bidders +
    " bidders</div></div>" +
    '<div class="res-big" style="color:var(--gold)">+' +
    fmt(res.coins) +
    " 🪙</div></div>" +
    '<div class="res-grid">' +
    '<div class="res-cell"><span class="k">Your bid</span><span class="v">' +
    fmt(res.price) +
    "</span></div>" +
    '<div class="res-cell"><span class="k">Error vs the secret price</span><span class="v" style="color:' +
    errColor +
    '">' +
    pct(res.err) +
    "</span></div>" +
    '<div class="res-cell"><span class="k">Points</span><span class="v">' +
    res.points +
    ' <span class="band ' +
    res.cls +
    '">' +
    res.band +
    "</span></span></div>" +
    "</div>" +
    '<table class="rank"><thead><tr><th>#</th><th>Bidder</th><th>Bid (EGP)</th><th>Error</th><th>Points</th></tr></thead>' +
    "<tbody>" +
    rows +
    "</tbody></table>" +
    '<div class="nextbar"><button id="nextBtn">Next round ➜</button>' +
    '<button id="shopBtn" class="ghost">Go to the shop 🛒</button></div>';

  const panel = $("#resultPanel");
  panel.innerHTML = html;
  $("#resultWrap").classList.remove("hidden");
  $("#nextBtn").onclick = () =>
    newRound("New house! Same difficulty, new bidders.");
  $("#shopBtn").onclick = () => openDrawer("shopDrawer");

  revealBots();
  $("#ownerLine").textContent =
    "I accepted " +
    fmt(d.reserve) +
    " EGP. The closest bid was " +
    (d.winnerId === "player" ? "yours 👏" : "from " + winnerName) +
    ".";
}

function revealBots() {
  const r = state.round;
  if (!r || !r.resolved) return;
  const d = r.result.decision;
  r.bots.forEach((b) => {
    const card = document.querySelector('.bot[data-bot="' + b.id + '"]');
    if (!card) return;
    const g = d.ranked.find((x) => x.id === b.id);
    card.querySelector(".gs b").textContent = fmt(b.price) + " EGP";
    if (g) card.querySelector(".gs small").textContent = "Error " + pct(g.err);
    if (d.winnerId === b.id) card.classList.add("win");
  });
}

/* ---------- Shop: upgrades and ranks ---------- */
function renderShop() {
  const grid = $("#shopGrid");
  grid.innerHTML = "";
  CONFIG.upgrades.forEach((u) => {
    const owned = !!state.owned[u.id];
    const item = el("div", "item" + (owned ? " owned" : ""));
    const row = el("div", "row1");
    row.appendChild(el("span", "ic", u.ico));
    row.appendChild(el("h3", null, u.label));
    item.appendChild(row);
    item.appendChild(el("p", null, u.desc));
    const btn = el("button", "buy", owned ? "Owned ✔" : fmt(u.cost) + " 🪙");
    btn.type = "button";
    btn.disabled = owned || state.coins < u.cost;
    btn.onclick = () => buyUpgrade(u);
    item.appendChild(btn);
    grid.appendChild(item);
  });

  const rankGrid = $("#rankGrid");
  rankGrid.innerHTML = "";
  const cur = CONFIG.ranks.findIndex((r) => r.id === state.rank);
  CONFIG.ranks.forEach((r, i) => {
    const item = el("div", "item rank-item" + (i === cur ? " current" : ""));
    const row = el("div", "row1");
    row.appendChild(el("span", "ic", r.ico));
    row.appendChild(el("h3", null, r.label + " rank"));
    item.appendChild(row);
    item.appendChild(
      el(
        "p",
        null,
        "Rank bonus: " +
          (r.coinBonus > 0
            ? "+" + Math.round(r.coinBonus * 100) + "% more coins every round"
            : "no bonus") +
          (i === 0 ? " · starting rank" : ""),
      ),
    );
    let label,
      disabled = true;
    if (i < cur) label = "Done ✔";
    else if (i === cur) label = "Your current rank";
    else if (i === cur + 1) {
      label = fmt(r.cost) + " 🪙";
      disabled = state.coins < r.cost;
    } else label = "Unlocks after " + CONFIG.ranks[i - 1].label;
    const btn = el("button", "buy", label);
    btn.type = "button";
    btn.disabled = disabled;
    if (i === cur + 1) btn.onclick = () => buyRank(r);
    item.appendChild(btn);
    rankGrid.appendChild(item);
  });
}

function buyUpgrade(u) {
  if (state.owned[u.id] || state.coins < u.cost) return;
  state.coins -= u.cost;
  state.owned[u.id] = true;
  saveState();
  toast("You bought " + u.label + " ✔");
  renderHud();
  renderShop();
  renderHints();
}

function buyRank(r) {
  const cur = CONFIG.ranks.findIndex((x) => x.id === state.rank);
  const idx = CONFIG.ranks.findIndex((x) => x.id === r.id);
  if (idx !== cur + 1 || state.coins < r.cost) return;
  state.coins -= r.cost;
  state.rank = r.id;
  saveState();
  toast("Congrats! You reached rank " + r.label + " " + r.ico);
  renderHud();
  renderShop();
}

/* ---------- Drawers ---------- */
function openDrawer(id) {
  document
    .querySelectorAll(".drawer.open")
    .forEach((d) => d.classList.remove("open"));
  const d = document.getElementById(id);
  if (d) d.classList.add("open");
}
function closeDrawers() {
  document
    .querySelectorAll(".drawer.open")
    .forEach((d) => d.classList.remove("open"));
}

/* ========== 9) Wiring ========== */
function wire() {
  $("#submitBtn").addEventListener("click", submitGuess);
  $("#guessInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") submitGuess();
  });
  $("#difficulty").addEventListener("change", (e) => {
    state.difficulty = e.target.value;
    saveState();
    newRound(
      "Difficulty changed to " +
        CONFIG.difficulties[state.difficulty].label +
        " — new round.",
    );
  });
  $("#botsCount").addEventListener("change", (e) => {
    state.botsCount = Number(e.target.value);
    saveState();
    newRound(state.botsCount + " visitor bots — new round.");
  });
  $("#shopOpen").addEventListener("click", () => openDrawer("shopDrawer"));
  $("#aiOpen").addEventListener("click", () => openDrawer("aiDrawer"));
  document
    .querySelectorAll("[data-close]")
    .forEach((b) => b.addEventListener("click", closeDrawers));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawers();
  });
  document.querySelectorAll(".viewbtns button").forEach((b) => {
    b.addEventListener("click", () => {
      document
        .querySelectorAll(".viewbtns button")
        .forEach((x) => x.classList.remove("on"));
      b.classList.add("on");
      Scene.setView(b.dataset.view);
    });
  });
}

/* =====================================================================
   SECTION: 3D SCENE (inline for now). This whole block lifts out into
   JS/scene.js unchanged — it sets window.Scene3D and main.js uses it.
   Houses are built in code from their specs (area, bedrooms, floor,
   condition) on the bundled three.js UMD global: no CDN, no models.
   ===================================================================== */
window.Scene3D =
  window.Scene3D ||
  (function () {
    // no three.js on the page: the game still runs, only the 3D view is missing
    if (!window.THREE)
      return {
        init() {},
        setRound() {},
        setView() {},
        setTagText() {},
        ready: false,
      };
    let renderer,
      scene,
      camera,
      canvas,
      street = null,
      house = null,
      glowA = null,
      glowB = null;
    let ready = false,
      dirty = true,
      lastT = 0,
      W = 1,
      H = 1;
    const FRONT_Z = 6.4; // facade line of the row facing the street
    const cam = {
      target: new THREE.Vector3(0, 3, 0),
      theta: Math.PI + 0.22,
      phi: 1.33,
      radius: 26,
      minR: 9,
      maxR: 70,
      goal: null,
      lastInput: 0,
    };
    const PALETTE = {
      Excellent: {
        wall: 0xf6e8ca,
        trim: 0xfffaf0,
        roof: 0xe0d2b4,
        glass: 0xffd79a,
        patch: 0xeadcc0,
        glow: 1.0,
      },
      "Very good": {
        wall: 0xe8d9b8,
        trim: 0xf7efdd,
        roof: 0xd2c3a3,
        glass: 0xf7c983,
        patch: 0xdccdaa,
        glow: 0.85,
      },
      Good: {
        wall: 0xd6c6a6,
        trim: 0xe6dbc2,
        roof: 0xc2b394,
        glass: 0xd8a868,
        patch: 0xc9b995,
        glow: 0.55,
      },
      "Needs renovation": {
        wall: 0xa89c8a,
        trim: 0xbcb2a2,
        roof: 0x968b7a,
        glass: 0x33414f,
        patch: 0x7d7364,
        glow: 0.12,
      },
    };
    const NEIGHBOURS = [
      0xd8c9ad, 0xbfae90, 0xc9b79c, 0x9fa6a8, 0xd6b49a, 0xa9b0a2, 0xc4a98c,
      0xb9b3a6,
    ];
    const pal = (c) => PALETTE[c] || PALETTE["Good"];
    const mats = new Map();
    function mat(color, opts) {
      const key = color + "|" + JSON.stringify(opts || {});
      if (mats.has(key)) return mats.get(key);
      const m = new THREE.MeshLambertMaterial(
        Object.assign({ color: color, flatShading: true }, opts || {}),
      );
      mats.set(key, m);
      return m;
    }
    function box(w, h, d, m, x, y, z) {
      const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
      o.position.set(x, y, z);
      return o;
    }
    function cyl(r, h, m, x, y, z, seg) {
      const o = new THREE.Mesh(
        new THREE.CylinderGeometry(r, r, h, seg || 10),
        m,
      );
      o.position.set(x, y, z);
      return o;
    }

    // one house from its specs
    function buildHouse(l, opt) {
      const p = pal(l.condition),
        g = new THREE.Group(),
        rnd = mulberry32(opt.seed || 12345);
      const w = Math.min(14, Math.max(7, Math.sqrt(l.area) * 0.8)); // facade width
      const d = Math.min(13, Math.max(6.5, Math.sqrt(l.area) * 0.74)); // depth
      const st = l.floor >= 8 ? 4 : l.floor >= 4 ? 3 : 2,
        sh = 2.9,
        hh = st * sh;
      const trim = mat(p.trim),
        roof = mat(p.roof),
        frame = mat(0x4a4234);
      const glass = mat(p.glass, {
        emissive: p.glass,
        emissiveIntensity: p.glow * 0.45,
      });
      g.add(box(w + 0.7, 0.45, d + 0.7, mat(0x8e8578), 0, 0.22, 0)); // plinth
      const nWin = Math.max(2, Math.min(5, (l.bedrooms || 2) + 1));
      const ww = Math.min(1.05, ((w - 1.2) / nWin) * 0.68),
        wh = 1.12,
        nSide = d > 7 ? 2 : 1;
      for (let i = 0; i < st; i++) {
        const y0 = 0.45 + i * sh,
          wy = y0 + sh * 0.58;
        g.add(box(w, sh, d, mat(p.wall), 0, y0 + sh / 2, 0));
        g.add(box(w + 0.16, 0.16, d + 0.16, trim, 0, y0 + sh - 0.08, 0));
        for (let k = 0; k < nWin; k++) {
          const x = ((nWin === 1 ? 0.5 : k / (nWin - 1)) - 0.5) * (w - 1.1);
          g.add(box(ww + 0.26, wh + 0.26, 0.06, frame, x, wy, d / 2 + 0.02));
          g.add(
            box(ww + 0.1, 0.08, 0.1, trim, x, wy - wh / 2 - 0.1, d / 2 + 0.08),
          );
          g.add(box(ww, wh, 0.1, glass, x, wy, d / 2 + 0.06));
          g.add(box(0.06, wh, 0.12, trim, x, wy, d / 2 + 0.08));
        }
        for (let k = 0; k < nSide; k++) {
          const z = ((k + 1) / (nSide + 1) - 0.5) * d;
          g.add(box(0.06, wh * 1.05, ww * 1.05, frame, w / 2 + 0.02, wy, z));
          g.add(box(0.1, wh * 0.8, ww * 0.75, glass, w / 2 + 0.06, wy, z));
        }
      }
      if (l.condition === "Excellent" || l.condition === "Very good") {
        // balcony
        const by = 0.45 + sh * 1.05,
          bw = Math.min(w * 0.5, 3.2);
        g.add(box(bw, 0.16, 1.15, trim, -w * 0.16, by, d / 2 + 0.55));
        for (let k = 0; k <= 6; k++)
          g.add(
            box(
              0.06,
              0.85,
              0.06,
              trim,
              -w * 0.16 - bw / 2 + (bw / 6) * k,
              by + 0.5,
              d / 2 + 1.1,
            ),
          );
        g.add(box(bw, 0.08, 0.08, trim, -w * 0.16, by + 0.9, d / 2 + 1.1));
      }
      const dh = 2.15; // door, step, canopy
      g.add(
        box(1.45, dh + 0.16, 0.1, trim, w * 0.24, 0.45 + dh / 2, d / 2 + 0.04),
      );
      g.add(
        box(
          1.25,
          dh,
          0.12,
          mat(0x5a4634),
          w * 0.24,
          0.45 + dh / 2,
          d / 2 + 0.07,
        ),
      );
      g.add(box(1.95, 0.14, 0.9, mat(0x9c9384), w * 0.24, 0.52, d / 2 + 0.5));
      g.add(
        box(2.35, 0.12, 1.0, trim, w * 0.24, 0.45 + dh + 0.35, d / 2 + 0.45),
      );
      const ry = 0.45 + hh,
        ph = 0.55; // parapet, tank, dish
      g.add(box(w + 0.2, ph, 0.16, trim, 0, ry + ph / 2, d / 2 + 0.02));
      g.add(box(w + 0.2, ph, 0.16, trim, 0, ry + ph / 2, -d / 2 - 0.02));
      g.add(box(0.16, ph, d + 0.2, trim, w / 2 + 0.02, ry + ph / 2, 0));
      g.add(box(0.16, ph, d + 0.2, trim, -w / 2 - 0.02, ry + ph / 2, 0));
      g.add(box(w, 0.12, d, roof, 0, ry + 0.06, 0));
      g.add(cyl(0.75, 1.5, mat(0xd8dde4), -w * 0.24, ry + 0.85, -d * 0.18));
      const dish = cyl(
        0.55,
        0.1,
        mat(0xc9ced6),
        w * 0.28,
        ry + 0.55,
        d * 0.1,
        12,
      );
      dish.rotation.set(-0.9, 0.4, 0);
      g.add(
        dish,
        box(0.07, 0.5, 0.07, mat(0x8a8f98), w * 0.28, ry + 0.28, d * 0.1),
      );
      if (l.condition === "Needs renovation") {
        // stains and debris
        for (let i = 0; i < 3; i++) {
          const pw = 1.2 + rnd() * 1.8,
            phh = 0.8 + rnd() * 1.6;
          g.add(
            box(
              pw,
              phh,
              0.06,
              mat(p.patch),
              (rnd() - 0.5) * (w - pw - 0.4),
              0.45 + rnd() * (hh - phh - 0.4) + phh / 2,
              d / 2 + 0.02,
            ),
          );
        }
        g.add(box(1.4, 0.18, 0.9, mat(0x6d6357), w * 0.1, ry + 0.2, -d * 0.2));
      } else if (l.condition === "Excellent") {
        // roof plants
        for (let i = 0; i < 3; i++) {
          const bush = new THREE.Mesh(
            new THREE.IcosahedronGeometry(0.42, 0),
            mat(0x4e7d4a),
          );
          bush.position.set(-w / 2 + 0.7 + i * 0.9, ry + 0.45, -d / 2 + 0.7);
          g.add(bush);
        }
      }
      const shadow = new THREE.Mesh(
        new THREE.CircleGeometry(Math.max(w, d) * 0.78, 22),
        new THREE.MeshBasicMaterial({
          color: 0x1a1c26,
          transparent: true,
          opacity: 0.22,
          depthWrite: false,
        }),
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = 0.02;
      shadow.scale.set(1, 0.85, 1);
      g.add(shadow);
      if (opt.highlight) {
        // gold rings on the house on offer
        glowA = new THREE.Mesh(
          new THREE.TorusGeometry(Math.max(w, d) * 0.5 + 1.9, 0.1, 6, 48),
          new THREE.MeshBasicMaterial({
            color: 0xf7bd4b,
            transparent: true,
            opacity: 0.9,
          }),
        );
        glowB = new THREE.Mesh(
          new THREE.TorusGeometry(Math.max(w, d) * 0.5 + 2.9, 0.05, 6, 48),
          new THREE.MeshBasicMaterial({
            color: 0xffd98a,
            transparent: true,
            opacity: 0.35,
          }),
        );
        [glowA, glowB].forEach((r, i) => {
          r.rotation.x = -Math.PI / 2;
          r.position.y = i ? 0.27 : 0.3;
          g.add(r);
        });
      }
      g.userData = { w: w, d: d, h: hh };
      return g;
    }

    // street and neighbourhood
    function buildStreet(seed, list, curW) {
      const g = new THREE.Group(),
        rnd = mulberry32(seed ^ 0x9e3779b9);
      const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(300, 300),
        mat(0x5e5342),
      );
      ground.rotation.x = -Math.PI / 2;
      g.add(ground);
      g.add(box(180, 0.12, 7.6, mat(0x24272e), 0, 0.06, 0)); // asphalt
      g.add(box(180, 0.2, 2.6, mat(0x6b665a), 0, 0.1, FRONT_Z - 1.3)); // sidewalks
      g.add(box(180, 0.2, 2.6, mat(0x6b665a), 0, 0.1, -FRONT_Z + 1.3));
      g.add(box(180, 0.3, 0.22, mat(0x8f8a7c), 0, 0.15, 3.9)); // kerbs
      g.add(box(180, 0.3, 0.22, mat(0x8f8a7c), 0, 0.15, -3.9));
      for (let i = -16; i <= 16; i++)
        if (i) g.add(box(3.2, 0.04, 0.16, mat(0xd9d3bf), i * 5.2, 0.14, 0));

      // a neighbour is tinted so the row reads as separate houses
      const paint = (nb, i) =>
        nb.traverse((o) => {
          if (
            o.isMesh &&
            o.material &&
            o.material.color &&
            !o.material.transparent &&
            o.material.emissive &&
            o.material.emissive.getHex() === 0
          ) {
            o.material = o.material.clone();
            o.material.color.lerp(
              new THREE.Color(NEIGHBOURS[i % NEIGHBOURS.length]),
              0.22,
            );
          }
        });
      let idx = 0;
      [-1, 1].forEach((side) => {
        let x = side * (curW / 2 + 3.4);
        for (let k = 0; k < 3; k++) {
          const nb = buildHouse(list[idx++ % list.length], {
            seed: seed + idx * 131,
          });
          nb.position.set(
            x + (side * nb.userData.w) / 2,
            0,
            FRONT_Z + nb.userData.d / 2,
          );
          nb.rotation.y = Math.PI;
          paint(nb, idx);
          g.add(nb);
          x += side * (nb.userData.w + 2.0);
        }
      });
      [-46, -28, 28, 46].forEach((bx, k) => {
        // opposite side of the road
        const nb = buildHouse(list[(idx + k * 3) % list.length], {
          seed: seed + 900 + k * 61,
        });
        nb.position.set(bx, 0, -(FRONT_Z + nb.userData.d / 2));
        paint(nb, idx + k);
        g.add(nb);
      });
      [
        [-16, 5.2, 1.0],
        [18, 5.2, 1.1],
        [9, 5.2, 0.85],
        [-9, -5.2, 0.95],
        [6, -5.2, 0.9],
      ].forEach(([px, pz, s]) => {
        const t = new THREE.Group(); // trees
        t.add(box(0.26 * s, 2.8 * s, 0.26 * s, mat(0x5a4331), 0, 1.4 * s, 0));
        const c1 = new THREE.Mesh(
          new THREE.IcosahedronGeometry(1.55 * s, 0),
          mat(0x3f6b3a),
        );
        c1.position.y = 3.4 * s;
        const c2 = new THREE.Mesh(
          new THREE.IcosahedronGeometry(1.0 * s, 0),
          mat(0x4c7c44),
        );
        c2.position.set(0.85 * s, 2.9 * s, 0.45 * s);
        t.add(c1, c2);
        t.position.set(px, 0.2, pz);
        g.add(t);
      });
      [-6, 7, -22, 24].forEach((px) => {
        // street lamps
        const t = new THREE.Group();
        t.add(box(0.15, 5.6, 0.15, mat(0x2f333c), 0, 2.8, 0));
        t.add(box(1.4, 0.12, 0.12, mat(0x2f333c), 0.65, 5.6, 0));
        t.add(
          box(
            0.45,
            0.14,
            0.28,
            mat(0xffe6b8, { emissive: 0xffd08a, emissiveIntensity: 1.6 }),
            1.25,
            5.5,
            0,
          ),
        );
        t.position.set(px, 0.2, 4.9);
        g.add(t);
      });
      [
        [-7.5, 2.4, 0x8c3b3b, 0],
        [11, -2.4, 0x2f4a6b, 1],
        [-25, -2.4, 0x4a4f5a, 1],
      ].forEach(([px, pz, col, flip]) => {
        const c = new THREE.Group(); // parked cars
        c.add(box(3.9, 0.75, 1.75, mat(col), 0, 0.62, 0));
        c.add(
          box(
            2.1,
            0.62,
            1.6,
            mat(0x1b1f28, { transparent: true, opacity: 0.92 }),
            -0.15,
            1.22,
            0,
          ),
        );
        [
          [-1.25, 0.85],
          [1.25, 0.85],
          [-1.25, -0.85],
          [1.25, -0.85],
        ].forEach(([wx, wz]) => {
          const wl = cyl(0.34, 0.22, mat(0x14161c), wx, 0.34, wz);
          wl.rotation.x = Math.PI / 2;
          c.add(wl);
        });
        c.position.set(px, 0.1, pz);
        c.rotation.y = flip ? Math.PI : 0;
        g.add(c);
      });
      [
        [-58, 14],
        [-72, -16],
        [58, 14],
        [74, -18],
        [-40, 26],
        [42, 26],
      ].forEach(([bx, bz]) => {
        const bh = 8 + rnd() * 14; // distant blocks
        g.add(
          box(
            16 + rnd() * 10,
            bh,
            14 + rnd() * 8,
            mat(0x3a4460),
            bx,
            bh / 2,
            bz,
          ),
        );
      });
      for (let i = 0; i < 18; i++) {
        // far skyline
        const bw = 5 + rnd() * 9,
          bh = 9 + rnd() * 26;
        g.add(
          box(
            bw,
            bh,
            7 + rnd() * 6,
            mat(0x2b3552),
            (rnd() - 0.5) * 190,
            bh / 2,
            -40 - rnd() * 40,
          ),
        );
      }
      return g;
    }

    // camera
    function applyCamera() {
      const sp = Math.sin(cam.phi);
      camera.position.set(
        cam.target.x + cam.radius * sp * Math.sin(cam.theta),
        cam.target.y + cam.radius * Math.cos(cam.phi),
        cam.target.z + cam.radius * sp * Math.cos(cam.theta),
      );
      camera.lookAt(cam.target);
      dirty = true;
    }

    // distance at which the house fills the middle of the screen (measured by projection)
    function frameRadius(u, pos) {
      const hw = u.w / 2 + 0.6,
        hd = u.d / 2 + 0.6,
        hh = u.h + 0.6,
        v = new THREE.Vector3();
      let r = Math.max(11, Math.max(u.w, u.d) * 1.2);
      for (let i = 0; i < 26; i++) {
        cam.radius = r;
        applyCamera();
        let minX = 1e9,
          maxX = -1e9,
          minY = 1e9,
          maxY = -1e9;
        for (let k = 0; k < 8; k++) {
          v.set(
            k & 1 ? hw : -hw,
            k & 2 ? hh : 0,
            (k & 4 ? hd : -hd) + pos.z,
          ).project(camera);
          minX = Math.min(minX, v.x);
          maxX = Math.max(maxX, v.x);
          minY = Math.min(minY, v.y);
          maxY = Math.max(maxY, v.y);
        }
        if ((maxX - minX) / 2 <= 0.46 && (maxY - minY) / 2 <= 0.5) break;
        r *= 1.055;
      }
      return r;
    }

    const VIEWS = {
      street: { theta: Math.PI, phi: 1.4, k: 1.0 },
      side: { theta: Math.PI - 0.92, phi: 1.3, k: 0.98 },
      top: { theta: Math.PI - 0.5, phi: 0.94, k: 1.06 },
      reset: { theta: Math.PI + 0.22, phi: 1.33, k: 1.0 },
    };

    function setView(name) {
      const v = VIEWS[name] || VIEWS.reset;
      if (!house) return;
      cam.goal = {
        theta: v.theta,
        phi: v.phi,
        t: 0,
        radius: Math.min(
          cam.maxR,
          frameRadius(house.userData, house.position) * v.k,
        ),
      };
      cam.lastInput = performance.now();
    }

    function resize() {
      if (!renderer) return;
      const r = canvas.getBoundingClientRect();
      W = Math.max(1, Math.round(r.width));
      H = Math.max(1, Math.round(r.height));
      renderer.setSize(W, H, false);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
      if (house) {
        cam.radius = frameRadius(house.userData, house.position);
        applyCamera();
      }
      dirty = true;
    }

    // a new round: rebuild the street around the house on offer
    function setRound(listing, seed) {
      if (!ready) return;
      [street, house].forEach((g) => {
        if (g) {
          scene.remove(g);
          g.traverse((o) => o.isMesh && o.geometry.dispose());
        }
      });
      street = house = glowA = glowB = null;
      const others = DEMO_LISTINGS.filter((x) => x.id !== listing.id) // neighbours of similar size
        .sort(
          (a, b) =>
            Math.abs(a.area - listing.area) - Math.abs(b.area - listing.area),
        )
        .slice(0, 10);
      const start = Math.floor(((seed % 100000) / 100000) * others.length),
        list = [];
      for (let i = 0; i < 8; i++)
        list.push(others[(start + i * 3) % others.length]);
      street = buildStreet(
        seed,
        list,
        Math.min(14, Math.max(7, Math.sqrt(listing.area) * 0.8)),
      );
      scene.add(street);
      house = buildHouse(listing, { seed: seed, highlight: true });
      const u = house.userData;
      house.position.set(0, 0, FRONT_Z + u.d / 2);
      house.rotation.y = Math.PI;
      scene.add(house);
      cam.target.set(
        0,
        Math.min(4.2, Math.max(1.8, u.h * 0.42)),
        house.position.z,
      );
      cam.minR = Math.max(7, Math.max(u.w, u.d) * 0.9);
      cam.theta = Math.PI + 0.22;
      cam.phi = 1.33;
      cam.goal = null;
      cam.radius = frameRadius(u, house.position);
      applyCamera();
    }

    // drag to orbit, wheel or pinch to zoom
    function bindControls() {
      const pts = new Map(),
        stage = document.getElementById("stage");
      let dragging = false,
        lx = 0,
        ly = 0,
        pinch = 0;
      canvas.addEventListener("pointerdown", (e) => {
        canvas.setPointerCapture(e.pointerId);
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        dragging = true;
        lx = e.clientX;
        ly = e.clientY;
        cam.goal = null;
        cam.lastInput = performance.now();
        if (stage) stage.classList.add("dragging");
      });
      canvas.addEventListener("pointermove", (e) => {
        if (!pts.has(e.pointerId)) return;
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        cam.lastInput = performance.now();
        if (pts.size >= 2) {
          const a = [...pts.values()],
            dist = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y);
          if (pinch) {
            cam.radius = Math.min(
              cam.maxR,
              Math.max(cam.minR, cam.radius * (pinch / dist)),
            );
            applyCamera();
          }
          pinch = dist;
          return;
        }
        if (!dragging) return;
        cam.theta =
          Math.PI +
          Math.max(
            -0.92,
            Math.min(0.92, cam.theta - Math.PI - (e.clientX - lx) * 0.0045),
          );
        cam.phi = Math.min(
          1.42,
          Math.max(0.42, cam.phi - (e.clientY - ly) * 0.0038),
        );
        lx = e.clientX;
        ly = e.clientY;
        applyCamera();
      });
      const up = (e) => {
        pts.delete(e.pointerId);
        if (pts.size < 2) pinch = 0;
        if (!pts.size) {
          dragging = false;
          if (stage) stage.classList.remove("dragging");
        }
      };
      canvas.addEventListener("pointerup", up);
      canvas.addEventListener("pointercancel", up);
      canvas.addEventListener(
        "wheel",
        (e) => {
          e.preventDefault();
          cam.goal = null;
          cam.lastInput = performance.now();
          cam.radius = Math.min(
            cam.maxR,
            Math.max(cam.minR, cam.radius * (1 + e.deltaY * 0.0012)),
          );
          applyCamera();
        },
        { passive: false },
      );
      window.addEventListener("resize", resize);
    }

    // frame loop: preset glide, slow idle drift, ring pulse, render
    function tick(t) {
      requestAnimationFrame(tick);
      if (!ready) return;
      const dt = Math.min(0.05, (t - lastT) / 1000 || 0.016);
      lastT = t;
      if (cam.goal) {
        cam.goal.t = Math.min(1, cam.goal.t + dt * 1.6);
        const k = 0.14 + (1 - Math.pow(1 - cam.goal.t, 3)) * 0.3;
        cam.theta += (cam.goal.theta - cam.theta) * k;
        cam.phi += (cam.goal.phi - cam.phi) * k;
        cam.radius += (cam.goal.radius - cam.radius) * k;
        applyCamera();
        if (cam.goal.t >= 1) cam.goal = null;
      } else if (
        t - cam.lastInput > 9000 &&
        !document.querySelector(".drawer.open") &&
        document.querySelector("#resultWrap.hidden")
      ) {
        cam.theta += dt * 0.045;
        applyCamera();
      }
      if (glowA) {
        const p = 1 + Math.sin(t * 0.0022) * 0.035;
        glowA.scale.set(p, p, 1);
        glowB.scale.set(2 - p, 2 - p, 1);
        glowB.material.opacity = 0.22 + (0.18 * (Math.sin(t * 0.0022) + 1)) / 2;
        dirty = true;
      }
      if (dirty) {
        renderer.render(scene, camera);
        dirty = false;
        updateTag();
      }
    }

    // the label that floats above the house
    function updateTag() {
      const tag = document.getElementById("houseTag");
      if (!tag || !house) return;
      const v = new THREE.Vector3(0, house.userData.h + 2.2, 0).project(camera);
      const px = (v.x * 0.5 + 0.5) * W,
        py = (-v.y * 0.5 + 0.5) * H,
        pad = W < 900 ? 20 : 300;
      if (v.z > 1 || px < pad || px > W - pad || py < 80) {
        tag.style.opacity = "0";
        return;
      }
      tag.style.opacity = "1";
      tag.style.left = px + "px";
      tag.style.top = py + "px";
    }

    function sky() {
      const c = document.createElement("canvas");
      c.width = 4;
      c.height = 256;
      const ctx = c.getContext("2d"),
        g = ctx.createLinearGradient(0, 0, 0, 256);
      [
        [0, "#0d1530"],
        [0.34, "#1d2a52"],
        [0.62, "#4a3f6b"],
        [0.82, "#a25c52"],
        [0.93, "#d07f4c"],
        [1, "#e8a463"],
      ].forEach(([at, col]) => g.addColorStop(at, col));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 4, 256);
      const tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;
      return tex;
    }

    function init(canvasEl) {
      if (ready || !window.THREE || !canvasEl) return;
      canvas = canvasEl;
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.setClearColor(0x1d2a52, 1);
      scene = new THREE.Scene();
      scene.background = sky();
      scene.fog = new THREE.Fog(0x3a3450, 42, 135);
      camera = new THREE.PerspectiveCamera(42, 1, 0.5, 400);
      scene.add(new THREE.HemisphereLight(0x93aede, 0x4a3f31, 0.62));
      const sun = new THREE.DirectionalLight(0xffd2a0, 1.15);
      sun.position.set(-24, 18, -26);
      scene.add(sun);
      resize();
      bindControls();
      ready = true;
      tick(0);
    }

    return {
      init: init,
      setRound: setRound,
      setView: setView,
      resize: resize,
      setTagText: (t) => {
        const tag = document.getElementById("houseTag");
        if (tag) tag.textContent = t;
      },
      get ready() {
        return ready;
      },
    };
  })();
/* ========== 10) Boot ========== */
function start() {
  // #toast sits inside the sliding #aiDrawer in the HTML; a fixed element inside a
  // transformed parent is positioned against the drawer, so it moves to <body> here.
  const t = document.getElementById("toast");
  if (t && t.parentElement !== document.body) document.body.appendChild(t);

  Scene.init(document.getElementById("scene"));
  loadState();
  $("#difficulty").value = state.difficulty;
  $("#botsCount").value = String(state.botsCount);
  wire();
  newRound();
}

// diagnostics hook for testing and demos (not part of gameplay)
window.__GAME__ = {
  state,
  CONFIG,
  DEMO_LISTINGS,
  Market,
  BOT_ARCHETYPES,
  OwnerAgent,
  scoreGuess,
  mulberry32,
  condF,
  newRound,
  submit: submitGuess,
  renderHud,
  renderShop,
  renderHints,
  saveState,
  openDrawer,
  closeDrawers,
  reset() {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch (e) {}
    location.reload();
  },
};

if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", start);
else start();
