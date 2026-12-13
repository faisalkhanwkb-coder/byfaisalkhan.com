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
  },
  {
    id: "aramesh",
    name: "Aramesh",
    type: "Garden",
    area: "F-10/2",
    city: "Islamabad",
    maps: "https://maps.app.goo.gl/ZeyTY1YfJejk1Jev7?g_st=ic",
    rates: [
      { price: "20k", label: "per shoot" }
    ],
    instagram: "aramesh.isb",
    photoCredit: "@aramesh.isb",
    photos: [
      { src: "img/aramesh/01-garden-swing.jpg", alt: "A white cushioned swing under trees in the garden at Aramesh" },
      { src: "img/aramesh/02-white-bridge.jpg", alt: "A white arched bridge decorated with flowers on the lawn at Aramesh" },
      { src: "img/aramesh/03-gazebo.jpg", alt: "A white draped gazebo with a seating bench on the lawn at Aramesh" },
      { src: "img/aramesh/04-lawn-table.jpg", alt: "A round table and white wrought-iron chairs on the lawn at Aramesh, with trees and a house behind" },
      { src: "img/aramesh/05-stone-steps.jpg", alt: "Stone garden steps lined with pink roses at Aramesh" },
      { src: "img/aramesh/06-drawing-room.jpg", alt: "The drawing room at Aramesh, with a chandelier, sofas and framed artwork" }
    ],
    bookMessage: "I'd like to book Aramesh for a shoot"
  },
  {
    id: "greendale",
    name: "Greendale",
    type: "Farmhouse",
    area: "Saddar",
    city: "Rawalpindi",
    maps: "https://maps.app.goo.gl/Jx9hwv9eJHMPimgx8?g_st=ic",
    summary: "Antique vehicles available.",
    rates: [
      { price: "15k", label: "1 hour" },
      { price: "+5k", label: "each extra hour" }
    ],
    instagram: "greendale73",
    photoCredit: "@greendale73",
    photos: [
      { src: "img/greendale/01-wooden-staircase.jpg", alt: "The wooden staircase with wrought-iron railing, chandelier and tapestry at Greendale" },
      { src: "img/greendale/02-grand-hall.jpg", alt: "The staircase and wood-panelled hall with framed art and hanging greenery at Greendale" }
    ],
    bookMessage: "I'd like to book Greendale for a shoot"
  }
];

window.BFK_BOOK_WHATSAPP = "923308918913";
