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
      { src: "img/greendale/02-grand-hall.jpg", alt: "The staircase and wood-panelled hall with framed art and hanging greenery at Greendale" },
      { src: "img/greendale/03-lobby-bench.jpg", alt: "A bench and a rearing horse statue in the entrance lobby at Greendale, with rugs on the marble floor" },
      { src: "img/greendale/04-console-table.jpg", alt: "A carved console table under a framed horse artwork on a stone wall at Greendale" },
      { src: "img/greendale/05-lounge-armchairs.jpg", alt: "Two armchairs beside a carved fireplace and a grandfather clock in a lounge at Greendale" },
      { src: "img/greendale/06-rocking-chair.jpg", alt: "A rocking chair in front of a large tapestry beside arched glass doors at Greendale" },
      { src: "img/greendale/07-lounge-chandelier.jpg", alt: "A lounge at Greendale with a chandelier, a white horse statue and rugs" },
      { src: "img/greendale/08-tapestry-fireplace.jpg", alt: "A lounge at Greendale with a tapestry on a stone wall and a marble fireplace" },
      { src: "img/greendale/09-dining-room.jpg", alt: "The dining room at Greendale, with a long table, upholstered chairs and a crystal chandelier" },
      { src: "img/greendale/10-mirrored-fireplace.jpg", alt: "A fireplace topped with an ornate gilt mirror, vases and figurines at Greendale" }
    ],
    bookMessage: "I'd like to book Greendale for a shoot"
  },
  {
    id: "maskn",
    name: "Maskn",
    type: "Shoot location",
    area: "F-10/3",
    city: "Islamabad",
    summary: "Indoor and outdoor shoot location for couple, bridal and model shoots.",
    priceNote: "Inquire on WhatsApp",
    instagram: "masknisb",
    photoCredit: "@masknisb",
    photos: [
      { src: "img/maskn/01-window-table.jpg", alt: "A couple at a decorated table by a bay window at Maskn" },
      { src: "img/maskn/02-window-light.jpg", alt: "A couple beside a wooden door in warm window light at Maskn" },
      { src: "img/maskn/03-bridal-study.jpg", alt: "A bride in red in a dark, curtained room at Maskn" },
      { src: "img/maskn/04-bridal-seat.jpg", alt: "A bride seated in a styled room with curtains and bookshelves at Maskn" },
      { src: "img/maskn/05-lawn.jpg", alt: "A bride seated on the lawn with trees behind at Maskn" }
    ],
    bookMessage: "I'd like to book Maskn for a shoot"
  },
  {
    id: "shutter-studio-9",
    name: "Shutter Studio 9",
    type: "Shoot location",
    city: "Islamabad",
    summary: "Premium shoot locations.",
    priceNote: "Inquire on WhatsApp",
    instagram: "shutterstudio9",
    photoCredit: "@shutterstudio9",
    photos: [
      { src: "img/shutter-studio-9/01-chandelier-balcony.jpg", alt: "A couple on a balcony beside a large chandelier at Shutter Studio 9" },
      { src: "img/shutter-studio-9/02-mirror-room.jpg", alt: "A bride in a room with a gilt mirror and curtains at Shutter Studio 9" },
      { src: "img/shutter-studio-9/03-staircase.jpg", alt: "A couple on a curved staircase with a wrought-iron railing at Shutter Studio 9" },
      { src: "img/shutter-studio-9/04-arches.jpg", alt: "A couple on a balcony between white arches and a chandelier at Shutter Studio 9" }
    ],
    bookMessage: "I'd like to book Shutter Studio 9 for a shoot"
  },
  {
    id: "maqam-e-mansoor",
    name: "Maqam e Mansoor",
    type: "Shoot and event location",
    city: "Islamabad",
    summary: "Premium shoot and event location.",
    priceNote: "Inquire on WhatsApp",
    instagram: "maqamemansoor",
    website: "https://maqamemansoor.com",
    photoCredit: "@maqamemansoor",
    photos: [
      { src: "img/maqam-e-mansoor/01-courtyard.jpg", alt: "Two brides on a swing in a terracotta courtyard with carved jali windows at Maqam e Mansoor" },
      { src: "img/maqam-e-mansoor/02-lit-courtyard.jpg", alt: "A courtyard strung with fairy lights over arches and flowers at Maqam e Mansoor" },
      { src: "img/maqam-e-mansoor/03-water-garden.jpg", alt: "A water channel with floating flowers under a canopy of lights at Maqam e Mansoor" }
    ],
    bookMessage: "I'd like to book Maqam e Mansoor for a shoot"
  },
  {
    id: "marsam-the-studio-space",
    name: "Marsam The Studio Space",
    type: "Studio",
    area: "G-9",
    city: "Islamabad",
    summary: "Multiple themed sets, indoor and outdoor. By appointment.",
    priceNote: "Inquire on WhatsApp",
    instagram: "marsamthestudiospace",
    photoCredit: "@marsamthestudiospace",
    photos: [
      { src: "img/marsam-the-studio-space/01-panelled-set.jpg", alt: "A bride in a panelled room with a carved fireplace at Marsam The Studio Space" },
      { src: "img/marsam-the-studio-space/02-carved-doors.jpg", alt: "A bride in front of carved and painted doors at Marsam The Studio Space" },
      { src: "img/marsam-the-studio-space/03-jali-set.jpg", alt: "A bride seated on a low sofa in front of carved wooden jali screens at Marsam The Studio Space" },
      { src: "img/marsam-the-studio-space/04-jali-standing.jpg", alt: "A bride standing in the jali screen set at Marsam The Studio Space" },
      { src: "img/marsam-the-studio-space/05-arch-set.jpg", alt: "A woman at a rattan bench in front of an arched alcove with curtains at Marsam The Studio Space" }
    ],
    bookMessage: "I'd like to book Marsam The Studio Space for a shoot"
  },
  {
    id: "picture-perfect-islamabad",
    name: "Picture Perfect Islamabad",
    type: "Shoot location",
    area: "G-6/4",
    city: "Islamabad",
    summary: "Versatile photoshoot location.",
    priceNote: "Inquire on WhatsApp",
    instagram: "pictureperfectisl",
    photoCredit: "@pictureperfectisl",
    photos: [
      { src: "img/picture-perfect-islamabad/01-garden-fan.jpg", alt: "A couple in the garden with a large fan headpiece at Picture Perfect Islamabad" },
      { src: "img/picture-perfect-islamabad/02-garden-path.jpg", alt: "A bride on the garden path beside an iron gate and a spiral staircase at Picture Perfect Islamabad" },
      { src: "img/picture-perfect-islamabad/03-cane-sofa.jpg", alt: "A couple on a cane sofa in front of floral curtains at Picture Perfect Islamabad" },
      { src: "img/picture-perfect-islamabad/04-wood-door.jpg", alt: "A couple in a wood-panelled doorway at Picture Perfect Islamabad" },
      { src: "img/picture-perfect-islamabad/05-garden-arch.jpg", alt: "A bride under a leafy garden arch at Picture Perfect Islamabad" }
    ],
    bookMessage: "I'd like to book Picture Perfect Islamabad for a shoot"
  },
  {
    id: "darbar-e-ishq",
    name: "Darbar e Ishq",
    type: "Shoot location",
    area: "Gulberg Greens",
    city: "Islamabad",
    priceNote: "Inquire on WhatsApp",
    instagram: "darbareishq.films",
    photoCredit: "@darbareishq.films",
    photos: [
      { src: "img/darbar-e-ishq/01-gold-staircase.jpg", alt: "A bride on a marble staircase with a gold balustrade at Darbar e Ishq" },
      { src: "img/darbar-e-ishq/02-bridal-portrait.jpg", alt: "A bride in red with layered jewellery in a bright hall at Darbar e Ishq" },
      { src: "img/darbar-e-ishq/03-window-hall.jpg", alt: "A bride in front of a tall window with a chandelier at Darbar e Ishq" },
      { src: "img/darbar-e-ishq/04-terrace.jpg", alt: "A couple on a terrace with white columns at Darbar e Ishq" }
    ],
    bookMessage: "I'd like to book Darbar e Ishq for a shoot"
  },
  {
    id: "villa-157",
    name: "Villa 157",
    type: "Farmhouse",
    area: "Gulberg Greens",
    city: "Islamabad",
    summary: "Farmhouse 157. Farmhouse for shoots and events.",
    priceNote: "Inquire on WhatsApp",
    instagram: "villa.157",
    photoCredit: "@villa.157",
    photos: [
      { src: "img/villa-157/01-candles.jpg", alt: "A bride with candles in a dim room at Villa 157" },
      { src: "img/villa-157/02-carved-chair.jpg", alt: "A bride seated on a carved chair in a dark, ornate room at Villa 157" },
      { src: "img/villa-157/03-sofa.jpg", alt: "A couple on a cream sofa beneath a framed painting at Villa 157" }
    ],
    bookMessage: "I'd like to book Villa 157 for a shoot"
  },
  {
    id: "qazi-farm-house",
    name: "Qazi Farm House",
    type: "Farmhouse",
    area: "Near D-12",
    city: "Islamabad",
    priceNote: "Inquire on WhatsApp",
    instagram: "qazifarmhouse",
    photoCredit: "@qazifarmhouse",
    photos: [
      { src: "img/qazi-farm-house/01-doorway.jpg", alt: "A couple seated in a doorway with string lights at Qazi Farm House" },
      { src: "img/qazi-farm-house/02-mehndi-stage.jpg", alt: "A couple at a pink floral mehndi stage at Qazi Farm House" },
      { src: "img/qazi-farm-house/03-mehndi-lawn.jpg", alt: "A lawn mehndi set-up with floor cushions and hanging marigolds at Qazi Farm House" }
    ],
    bookMessage: "I'd like to book Qazi Farm House for a shoot"
  },
  {
    id: "the-118",
    name: "The 118",
    type: "Photoshoot venue",
    city: "Rawalpindi",
    priceNote: "Inquire on WhatsApp",
    instagram: "theoneoneeightofficial",
    photoCredit: "@theoneoneeightofficial",
    photos: [
      { src: "img/the-118/01-white-facade.jpg", alt: "A couple on the steps of the white colonnaded house at The 118" },
      { src: "img/the-118/02-courtyard.jpg", alt: "A couple in a courtyard with arched windows and potted plants at The 118" }
    ],
    bookMessage: "I'd like to book The 118 for a shoot"
  },
  {
    id: "laa-caasa",
    name: "Laa Caasa",
    type: "Luxury shoot villa",
    area: "Serene City, DHA Phase 3",
    city: "Islamabad",
    summary: "A luxury shoot villa, not a studio.",
    priceNote: "Inquire on WhatsApp",
    instagram: "laa.caasa",
    photoCredit: "@laa.caasa",
    photos: [
      { src: "img/laa-caasa/01-ornate-room.jpg", alt: "A bride seated in a room with a large carved and gilded wall panel at Laa Caasa" },
      { src: "img/laa-caasa/02-garden.jpg", alt: "A couple walking through the villa garden at Laa Caasa" },
      { src: "img/laa-caasa/03-double-height.jpg", alt: "A couple seen from above in a double-height hall with a chandelier at Laa Caasa" },
      { src: "img/laa-caasa/04-terrace.jpg", alt: "A bride standing by a stone urn on the terrace at Laa Caasa" }
    ],
    bookMessage: "I'd like to book Laa Caasa for a shoot"
  },
  {
    id: "the-art-studio",
    name: "The Art Studio",
    type: "Farmhouse",
    city: "Islamabad",
    summary: "A 10 kanal farmhouse. Indoor and outdoor shoot location with custom sets.",
    priceNote: "Inquire on WhatsApp",
    instagram: "theartstudioisb",
    photoCredit: "@theartstudioisb",
    photos: [
      { src: "img/the-art-studio/01-green-panel-set.jpg", alt: "A set with sage-green wall panels, a sideboard and flowering branches at The Art Studio" },
      { src: "img/the-art-studio/02-white-backdrop.jpg", alt: "A group on a white studio backdrop at The Art Studio" },
      { src: "img/the-art-studio/03-lawn.jpg", alt: "A couple on the lawn under tall trees at The Art Studio" },
      { src: "img/the-art-studio/04-red-curtain.jpg", alt: "A couple in front of a deep red curtain at The Art Studio" }
    ],
    bookMessage: "I'd like to book The Art Studio for a shoot"
  },
  {
    id: "rawal-lake",
    name: "Rawal Lake",
    type: "Public spot",
    city: "Islamabad",
    priceNote: "Public spot. No booking charge.",
    photoCredit: ["@abad905", "@usmanmiski"],
    photos: [
      { src: "img/rawal-lake/01-city-lights.jpg", alt: "The city lights across Rawal Lake at dusk, with a tree on the shore" },
      { src: "img/rawal-lake/02-sunset.jpg", alt: "A red and orange sunset reflected on Rawal Lake" }
    ],
    bookMessage: "I'd like to plan a shoot at Rawal Lake"
  },
  {
    id: "saidpur-village",
    name: "Saidpur Village",
    type: "Public spot",
    city: "Islamabad",
    priceNote: "Public spot. No booking charge.",
    photoCredit: ["@rj_rashidjaved1", "@jmohib", "@zainab.jkhan"],
    photos: [
      { src: "img/saidpur-village/01-autumn-street.jpg", alt: "A street in Saidpur Village with autumn trees and the hills behind" },
      { src: "img/saidpur-village/02-paved-lane.jpg", alt: "A paved lane with a chequered stone floor in Saidpur Village" },
      { src: "img/saidpur-village/03-stone-arches.jpg", alt: "A stone wall with arched niches in Saidpur Village" }
    ],
    bookMessage: "I'd like to plan a shoot at Saidpur Village"
  },
  {
    id: "haunted-hills-f6",
    name: "Haunted Hills",
    type: "Public spot",
    area: "F-6",
    city: "Islamabad",
    priceNote: "Public spot. No booking charge.",
    photoCredit: ["@waleedlodhiphotography", "@toshiphotographyofficial", "@shadaburrehman_"],
    photos: [
      { src: "img/haunted-hills-f6/01-stone-path.jpg", alt: "A couple walking along a stone path lined with trees at Haunted Hills" },
      { src: "img/haunted-hills-f6/02-woodland.jpg", alt: "A couple standing on a woodland clearing at Haunted Hills" },
      { src: "img/haunted-hills-f6/03-tree-trunks.jpg", alt: "A man standing between two leaning tree trunks at Haunted Hills" }
    ],
    bookMessage: "I'd like to plan a shoot at Haunted Hills"
  },
  {
    id: "poonch-house",
    name: "Poonch House",
    type: "Public spot",
    area: "Saddar",
    city: "Rawalpindi",
    priceNote: "Public spot. No booking charge.",
    photoCredit: ["@roadsignsandpixels", "@rawalpindians", "@malikkjunaid"],
    photos: [
      { src: "img/poonch-house/01-arched-facade.jpg", alt: "A bride in front of the arched brick facade of Poonch House" },
      { src: "img/poonch-house/02-grounds.jpg", alt: "Poonch House seen across its lawn under tall trees" },
      { src: "img/poonch-house/03-brick-arches.jpg", alt: "A couple in front of weathered brick arches at Poonch House" }
    ],
    bookMessage: "I'd like to plan a shoot at Poonch House"
  }
];

window.BFK_BOOK_WHATSAPP = "923308918913";
