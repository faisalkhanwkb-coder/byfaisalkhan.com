/* Shoot locations directory. Add a new object to BFK_LOCATIONS to list another venue.
   Do not put owner names or phone numbers here — clients book through byfaisalkhan. */
window.BFK_LOCATIONS = [
  {
    id: "palmhouse",
    name: "Palmhouse",
    type: "Garden",
    area: "Gulberg Greens",
    city: "Islamabad",
    rates: [
      { price: "15k", label: "1 hour" },
      { price: "25k", label: "2 hours" }
    ],
    instagram: "palmhousepk",
    website: "https://palmhouse.pk",
    photoCredit: "@palmhousepk",
    photos: [
      {
        src: "img/palmhouse/01-canopy-garden.jpg",
        alt: "The Canopy Garden at Palmhouse, seen from above — a shade sail and lawn ringed by tall palms"
      },
      {
        src: "img/palmhouse/02-lounge.jpg",
        alt: "Sofas and armchairs beneath a shade sail on the Palmhouse lawn, ringed by palms"
      },
      {
        src: "img/palmhouse/03-lawn.jpg",
        alt: "The open lawn at Palmhouse, with shade sails, daybeds and tall palms beyond"
      },
      {
        src: "img/palmhouse/04-hammock.jpg",
        alt: "A hammock strung between palm trunks at the edge of the Palmhouse lawn"
      },
      {
        src: "img/palmhouse/05-bench.jpg",
        alt: "A curved timber bench beneath leaning palms at Palmhouse"
      }
    ],
    bookMessage: "I'd like to book Palmhouse for a shoot"
  },
  {
    id: "kashan-e-syed",
    name: "Kashan e Syed",
    type: "Farmhouse",
    area: "DHA 1",
    city: "Rawalpindi",
    hours: "7am to 11pm",
    maps: "https://www.google.com/maps/place/Kashan+e+Syed+House/@33.540121,73.086974,17z",
    rates: [
      { price: "20k", label: "per shoot" }
    ],
    photos: [],
    bookMessage: "I'd like to book Kashan e Syed for a shoot (20k)"
  }
];

window.BFK_BOOK_WHATSAPP = "923308918913";
