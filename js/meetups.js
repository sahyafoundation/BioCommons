/*
  iNaturalist Kerala meetups, 2026. Used by the home page ("Road to Thrissur") and the meetups archive page.

  To add a meetup: copy one block, give it a new "id", and put its photos in
  assets/meetups/<id>/ (big photos) and assets/meetups/<id>/thumb/ (small copies),
  then list them in js/meetup-photos.js.
  "lat" and "lng" are the GPS point shown on the map.
*/
window.MEETUPS = [
  {
    id: "kozhikode",
    no: 1,
    place: "Kozhikode",
    title: "Kozhikode District Meetup",
    date: "Sunday, 8 November 2026",
    shortDate: "8 Nov 2026",
    time: "10:00 AM – 3:00 PM",
    venue: "Malabar Botanical Garden and Institute for Plant Sciences, Kozhikode",
    lat: 11.237995135196359, lng: 75.82791113000668,
    organisers: "ELATHAND with iNat Kerala Community and Sahya Digital Conservation Foundation",
    summary: "A district meetup of iNaturalist users with talks, thematic discussions, a nature walk and a community bioblitz.",
    cover: "inat-kerala-kozikkode-meet-group-photo.jpg"
  },
  {
    id: "kottayam",
    no: 2,
    place: "Kottayam",
    title: "Kottayam Meetup at State of the Map Kerala 2026",
    date: "Sunday, 15 November 2026 (Day 2)",
    shortDate: "15 Nov 2026",
    time: "Technical Session 2 – Track C, 11:30 AM – 1:00 PM",
    venue: "Mahatma Gandhi University, Athirampuzha, Kottayam",
    lat: 9.65986928358449, lng: 76.53097558156543,
    organisers: "Part of State of the Map Kerala 2026 – From Letters to Roads, the OpenStreetMap conference",
    summary: "Part of State of the Map Kerala 2026 – From Letters to Roads, the OpenStreetMap conference hosted at Mahatma Gandhi University. The meetup brought iNaturalist users, naturalists and open-knowledge communities together to talk about documenting Kerala’s biodiversity.",
    cover: "inat-kottayam-meetup-group-photo-02.jpg"
  },
  {
    id: "kannur",
    no: 3,
    place: "Kannur",
    title: "iNat Keralam Kannur Edition Meetup",
    date: "Saturday, 21 November 2026",
    shortDate: "21 Nov 2026",
    time: "9:00 AM – 4:00 PM",
    venue: "Neeliyarkottam Sacred Grove, Mangattuparamba, Kannur (1.5 km west of Dharmashala junction on the Kannur–Taliparamba route)",
    lat: 11.98537331693392, lng: 75.36413257919646,
    organisers: "Walk With VC community",
    summary: "A day of nature walking, biodiversity documentation on iNaturalist, and talks at the Neeliyarkottam Sacred Grove.",
    cover: "kannur-meet-group-photo.jpg"
  },
  {
    id: "kasaragod",
    no: 4,
    place: "Kasaragod",
    title: "Kasaragod iNaturalist Meet 2026",
    date: "Sunday, 29 November 2026",
    shortDate: "29 Nov 2026",
    time: "9:00 AM – 3:00 PM",
    venue: "Biodiversity Study Centre, Kidoor Bird Village, Kasaragod",
    lat: 12.629160679892623, lng: 74.97436636810868,
    organisers: "Kidoor Birders",
    summary: "The first Kasaragod iNaturalist Meet, hosted by Kidoor Birders at Kidoor Bird Village.",
    cover: "kidoor-inat-meet-group-photo.jpg"
  },
  {
    id: "thrissur",
    no: 5,
    upcoming: true,
    place: "Thrissur",
    title: "iNaturalist Kerala Community Meetup · BioCommons 2026",
    date: "12 & 13 December 2026",
    shortDate: "12–13 Dec 2026",
    venue: "College of Forestry, Kerala Agricultural University, Vellanikkara, Thrissur",
    lat: 10.547772631134551, lng: 76.27927212698617,
    organisers: "Sahya Digital Conservation Foundation, College of Forestry (KAU), Wikimedia Biodiversity Taskforce and iNaturalist Kerala Community",
    summary: "The state-level meetup of the iNaturalist Kerala community, held with BioCommons 2026."
  }
];
