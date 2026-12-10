/*
  COMMUNITY PARTNERS — edit this list to add or change partners on the website.

  For each partner:
    1. Put their logo file in the  assets/partners/  folder (at the top of the site)
       (PNG, JPG or SVG; transparent or white background works best).
    2. Add one line below, inside the square brackets, like this:

       { name: "Organisation Name", logo: "../assets/partners/logo-file.png", url: "https://their-website.org" },

  - "logo" is optional: without it the partner's name is shown as a text tile.
  - "url" is optional: without it the tile is not a link.
  - "dark: true" gives the tile a dark background (for logos made on black).
  - Partners appear in the order listed.
*/

window.BIOCOMMONS_PARTNERS = [
  { name: "Department of Forestry, Sir Syed College, Taliparamba", logo: "../assets/partners/sir-syed-college-forestry.png", url: "https://sirsyedcollege.ac.in/departments/forestry/profile" },
  { name: "NeophyteID", logo: "../assets/partners/neophyteid.png", url: "https://www.neophyteid.in", dark: true },
  { name: "ELATHAND", logo: "../assets/partners/elathand.jpg", url: "https://www.elathand.in/en" },
  { name: "Panangad Grama Panchayat · Vayalada BioBlitz", logo: "../assets/partners/panangad-grama-panchayat.png" },
  { name: "Good Earth Organisation (GEO)", logo: "../assets/partners/good-earth-organisation.png" },
  { name: "Wetland Learning Centre", logo: "../assets/partners/wetland-learning-centre.jpg" },
  { name: "Kole Birders Collective", logo: "../assets/partners/save-kole.png", url: "https://kole.org.in" },
  { name: "Wikimedians of Kerala User Group", logo: "../assets/partners/wikimedians-of-kerala.svg" },
  { name: "Kerala Biodiversity Monitoring Network" },
  { name: "Backyard Bioblitz", logo: "../assets/partners/backyard-bioblitz.jpg" },
  { name: "Wiki Loves Birds India", logo: "../assets/partners/wiki-loves-birds-india.png" },
  { name: "LUCA Science Portal", logo: "../assets/partners/luca.png", url: "https://www.luca.co.in" },
  { name: "Micro Cosmos Kerala", logo: "../assets/partners/micro-cosmos-kerala.jpg" },
  { name: "Palmroots", logo: "../assets/partners/palmroots.png", url: "https://www.palmroots.org" },
  { name: "OpenDataKerala", logo: "../assets/partners/opendatakerala.png", url: "https://opendatakerala.org/" },
  { name: "Pathanamthitta Birders", logo: "../assets/partners/pathanamthitta-birders.png" },
  { name: "AASTRO Kerala", logo: "../assets/partners/aastro-kerala.png" },
  { name: "The Naturalist School", logo: "../assets/partners/the-naturalist-school.png" },
  { name: "Ferns Nature Conservation Society", logo: "../assets/partners/ferns-nature-conservation-society.png" },
  { name: "WalkWithVC Community", logo: "../assets/partners/walkwithvc-community.jpg" },
];

// Empty "coming soon" tiles shown after the partners above (0 = none).
window.BIOCOMMONS_PARTNER_SLOTS = 0;
