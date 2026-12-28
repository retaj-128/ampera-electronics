/* ==========================================================================
   Ampera Electronics - product catalogue
   Plain data only. Every page that needs products reads this global.
   ========================================================================== */

const CATEGORIES = [
  {
    slug: "audio",
    name: "Audio",
    blurb: "Headphones, earbuds and speakers",
    image: "images/headphones.webp",
    alt: "Over-ear wireless headphones"
  },
  {
    slug: "computers",
    name: "Computers",
    blurb: "Laptops, tablets, monitors and keyboards",
    image: "images/laptop.webp",
    alt: "Open laptop with a bright screen"
  },
  {
    slug: "mobile",
    name: "Mobile",
    blurb: "Phones, watches and power banks",
    image: "images/phone.webp",
    alt: "Smartphone standing upright"
  },
  {
    slug: "accessories",
    name: "Accessories",
    blurb: "The small things that finish the setup",
    image: "images/camera.webp",
    alt: "Compact action camera with a large lens"
  }
];

const PRODUCTS = [
  {
    id: "aurora-anc",
    name: "Aurora ANC Headphones",
    category: "audio",
    price: 5450,
    oldPrice: 6200,
    rating: 4.8,
    reviews: 126,
    badge: "Best seller",
    stock: 12,
    image: "images/headphones.webp",
    alt: "Aurora over-ear noise cancelling headphones in matte black",
    short: "Over-ear headphones with adaptive noise cancelling, a 40-hour battery and memory-foam cups that stay comfortable on long study nights.",
    description: [
      "Aurora is the pair we hand to people who commute, study in noisy rooms or share a flat with someone who likes the television loud. Four microphones read the room around you and cancel the low, steady noise that makes concentration hard, while voices and doorbells still come through.",
      "The cups use memory foam under a soft protein-leather cover, and the headband spreads its weight instead of pressing on one spot. A full charge runs for 40 hours with cancelling on, and ten minutes on USB-C gives you another five."
    ],
    specs: [
      ["Driver", "40 mm dynamic"],
      ["Battery life", "40 hours with ANC on"],
      ["Charging", "USB-C, 10 min for 5 hours"],
      ["Connectivity", "Bluetooth 5.3 and 3.5 mm cable"],
      ["Microphones", "4-mic array with voice pickup"],
      ["Weight", "265 g"]
    ],
    features: ["Adaptive noise cancelling", "40-hour battery", "Folds flat for a bag"],
    reviewList: [
      { name: "Mariam H.", date: "Nov 2026", rating: 5, text: "I wear them for four hours of lectures and forget they are on. The cancelling handles the bus perfectly." },
      { name: "Omar S.", date: "Oct 2026", rating: 4, text: "Sound is warm and clear. Only note is the case is sold separately, which I did not expect." }
    ]
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds Pro",
    category: "audio",
    price: 2890,
    oldPrice: null,
    rating: 4.6,
    reviews: 208,
    badge: "New",
    stock: 24,
    image: "images/earbuds.webp",
    alt: "Pulse Buds Pro true wireless earbuds resting in their charging case",
    short: "Small in-ear buds with active noise cancelling, seven hours per charge and a case that adds another three rounds.",
    description: [
      "Pulse Buds Pro are built for pockets. The buds are light enough to forget during a workout and sealed enough to keep the noise of a gym out, and the case tops them up three times before it needs a cable.",
      "Touch controls cover play, pause, calls and transparency mode, so you can order a coffee without taking a bud out."
    ],
    specs: [
      ["Driver", "11 mm dynamic"],
      ["Battery life", "7 hours, 30 hours with case"],
      ["Noise cancelling", "Active, 3 levels"],
      ["Water resistance", "IPX4"],
      ["Connectivity", "Bluetooth 5.3, multipoint"],
      ["Weight", "4.6 g per bud"]
    ],
    features: ["Active noise cancelling", "30 hours with the case", "Two devices at once"],
    reviewList: [
      { name: "Nour A.", date: "Dec 2026", rating: 5, text: "Pairing with my laptop and phone at the same time works exactly as advertised. No more re-pairing between lectures." },
      { name: "Hana K.", date: "Nov 2026", rating: 4, text: "Great for the price. The touch controls take a few days to learn." }
    ]
  },
  {
    id: "bassline-speaker",
    name: "Bassline Portable Speaker",
    category: "audio",
    price: 2150,
    oldPrice: 2400,
    rating: 4.5,
    reviews: 94,
    badge: "Sale",
    stock: 18,
    image: "images/speaker.webp",
    alt: "Bassline portable Bluetooth speaker in dark grey",
    short: "A 20 W speaker that survives the beach, the shower and the balcony, with 18 hours of playback on one charge.",
    description: [
      "Bassline is the speaker that goes where the party goes. It is sealed against dust and water to IP67, so a splash or a drop of sand is not a problem, and the rubber base keeps it still on a table.",
      "Two Bassline speakers can be paired for stereo, and the 3.5 mm input means an older laptop or a friend's phone still works."
    ],
    specs: [
      ["Output", "20 W stereo"],
      ["Battery life", "18 hours at half volume"],
      ["Water resistance", "IP67 dust and water"],
      ["Connectivity", "Bluetooth 5.2, 3.5 mm in"],
      ["Charging", "USB-C"],
      ["Weight", "690 g"]
    ],
    features: ["IP67 dust and water rating", "18-hour battery", "Pair two for stereo"],
    reviewList: [
      { name: "Youssef T.", date: "Nov 2026", rating: 5, text: "Took it to the beach twice and it still sounds the same. Loud enough for a small group." },
      { name: "Salma R.", date: "Sep 2026", rating: 4, text: "Bass is honest for the size. I wish it came in more colours." }
    ]
  },
  {
    id: "vega-14",
    name: "Vega 14 Ultrabook",
    category: "computers",
    price: 34900,
    oldPrice: 38500,
    rating: 4.7,
    reviews: 61,
    badge: "Sale",
    stock: 6,
    image: "images/laptop.webp",
    alt: "Vega 14 ultrabook laptop open on a desk",
    short: "A 1.29 kg laptop with a 14-inch 2.8K screen, 16 GB of memory and enough battery for a full day of classes.",
    description: [
      "Vega 14 is the laptop for people who carry their work between rooms. It weighs 1.29 kg, opens with one finger and has a keyboard that is comfortable for long typing sessions.",
      "The 2.8K screen is bright enough for a lecture hall and covers the full sRGB range, so photos and designs look the way they should. Sixteen gigabytes of memory keeps a browser with thirty tabs, a code editor and a video call running without complaint."
    ],
    specs: [
      ["Processor", "10-core, 4.6 GHz boost"],
      ["Memory", "16 GB LPDDR5"],
      ["Storage", "512 GB NVMe SSD"],
      ["Display", "14 inch 2.8K, 90 Hz"],
      ["Battery life", "Up to 12 hours"],
      ["Weight", "1.29 kg"]
    ],
    features: ["14-inch 2.8K display", "16 GB memory", "Charges over USB-C"],
    reviewList: [
      { name: "Ahmed M.", date: "Dec 2026", rating: 5, text: "Runs Visual Studio and a browser all day and the fan barely starts. Battery lasts my whole campus day." },
      { name: "Dina F.", date: "Oct 2026", rating: 4, text: "Screen is excellent. Only two USB-C ports, so budget for a hub." }
    ]
  },
  {
    id: "slate-11",
    name: "Slate 11 Tablet",
    category: "computers",
    price: 15400,
    oldPrice: null,
    rating: 4.5,
    reviews: 43,
    badge: null,
    stock: 9,
    image: "images/tablet.webp",
    alt: "Slate 11 tablet showing a blue home screen",
    short: "An 11-inch 120 Hz tablet for notes, reading and streaming, with stylus support and an 8000 mAh battery.",
    description: [
      "Slate 11 is the page you take to class instead of a stack of notebooks. The 120 Hz screen makes handwriting with a stylus feel close to paper, and the 11-inch size still fits in a small bag.",
      "The battery holds up through a day of notes and a film on the way home, and the four speakers are loud enough to share a video without headphones."
    ],
    specs: [
      ["Display", "11 inch 2K, 120 Hz"],
      ["Memory", "8 GB"],
      ["Storage", "256 GB, microSD up to 1 TB"],
      ["Battery", "8000 mAh"],
      ["Stylus", "Supported, sold separately"],
      ["Weight", "480 g"]
    ],
    features: ["120 Hz display", "Stylus support", "Four speakers"],
    reviewList: [
      { name: "Farah N.", date: "Nov 2026", rating: 5, text: "Replaced all my notebooks. Handwriting is smooth and the screen is easy on the eyes at night." },
      { name: "Karim E.", date: "Nov 2026", rating: 4, text: "Great tablet. The stylus should really be in the box at this price." }
    ]
  },
  {
    id: "frame-27",
    name: "Frame 27 Monitor",
    category: "computers",
    price: 9800,
    oldPrice: null,
    rating: 4.6,
    reviews: 77,
    badge: null,
    stock: 11,
    image: "images/monitor.webp",
    alt: "Frame 27 inch monitor with a blue desktop on screen",
    short: "A 27-inch QHD monitor at 165 Hz with a height-adjustable stand and full sRGB coverage for design work.",
    description: [
      "Frame 27 gives a laptop a real desk. The QHD panel is sharp enough to read two documents side by side, and 165 Hz makes scrolling and dragging windows feel smooth rather than smeared.",
      "The stand moves up, down, forward and into portrait, and the panel takes a VESA mount if you prefer an arm. Colour covers the full sRGB range, which matters if you edit photos for a living or for marks."
    ],
    specs: [
      ["Panel", "27 inch IPS, QHD 2560x1440"],
      ["Refresh rate", "165 Hz, 1 ms"],
      ["Colour", "99% sRGB"],
      ["Ports", "2x HDMI 2.0, DisplayPort 1.4"],
      ["Stand", "Height, tilt, pivot, VESA 100x100"],
      ["Extras", "Flicker-free, low blue light"]
    ],
    features: ["165 Hz QHD panel", "Height-adjustable stand", "99% sRGB colour"],
    reviewList: [
      { name: "Mostafa L.", date: "Dec 2026", rating: 5, text: "Colours matched my laptop after one calibration. The stand adjustment is genuinely useful." },
      { name: "Rana B.", date: "Sep 2026", rating: 4, text: "Speakers are missing, but the panel is excellent for the price." }
    ]
  },
  {
    id: "nimbus-68",
    name: "Nimbus 68 Keyboard",
    category: "computers",
    price: 3750,
    oldPrice: null,
    rating: 4.7,
    reviews: 158,
    badge: "Best seller",
    stock: 21,
    image: "images/keyboard.webp",
    alt: "Nimbus 68 mechanical keyboard with dark grey keycaps",
    short: "A compact 68-key mechanical keyboard with hot-swappable switches, a gasket mount and three ways to connect.",
    description: [
      "Nimbus 68 keeps the keys you use and drops the ones you do not, which leaves room on the desk for the mouse to come closer. The gasket mount gives a soft, even press instead of a hard bottom-out on every key.",
      "Switches pull out without soldering, so the feel can change later without buying another board. It connects over 2.4 GHz, Bluetooth or a cable, and the 4000 mAh battery lasts weeks of normal use."
    ],
    specs: [
      ["Layout", "68 keys, compact"],
      ["Switches", "Hot-swappable, 5-pin"],
      ["Mount", "Gasket"],
      ["Connectivity", "2.4 GHz, Bluetooth, USB-C"],
      ["Battery", "4000 mAh"],
      ["Keycaps", "Double-shot PBT"]
    ],
    features: ["Hot-swappable switches", "Three connection modes", "PBT keycaps"],
    reviewList: [
      { name: "Ziad A.", date: "Dec 2026", rating: 5, text: "Typing on it all day for a month and no fatigue. Bluetooth switching between laptop and tablet works instantly." },
      { name: "Menna S.", date: "Oct 2026", rating: 4, text: "Sounds great out of the box. Takes a little time to get used to the missing arrow cluster." }
    ]
  },
  {
    id: "orbit-12",
    name: "Orbit 12 Phone",
    category: "mobile",
    price: 21500,
    oldPrice: 23400,
    rating: 4.4,
    reviews: 312,
    badge: "Sale",
    stock: 14,
    image: "images/phone.webp",
    alt: "Orbit 12 smartphone with a blue wallpaper",
    short: "A 6.5-inch AMOLED phone with a 50 MP camera, 67 W fast charging and a battery that lasts two days of light use.",
    description: [
      "Orbit 12 is a sensible phone rather than a showpiece. The AMOLED screen is bright enough to read outdoors, and 120 Hz keeps scrolling smooth without draining the battery.",
      "The 50 MP main camera holds detail in low light, and 67 W charging takes the battery from empty to half in about fifteen minutes. Two years of system updates are included."
    ],
    specs: [
      ["Display", "6.5 inch AMOLED, 120 Hz"],
      ["Main camera", "50 MP with OIS"],
      ["Battery", "5000 mAh"],
      ["Charging", "67 W wired"],
      ["Storage", "256 GB"],
      ["Updates", "2 years of system updates"]
    ],
    features: ["120 Hz AMOLED screen", "67 W fast charging", "50 MP camera"],
    reviewList: [
      { name: "Hassan R.", date: "Dec 2026", rating: 5, text: "Battery genuinely gets me through a full day of maps and calls. Charging is very fast." },
      { name: "Layla M.", date: "Nov 2026", rating: 4, text: "Camera is good in daylight. Night shots need a steady hand." }
    ]
  },
  {
    id: "aero-watch-s5",
    name: "Aero Watch S5",
    category: "mobile",
    price: 7200,
    oldPrice: null,
    rating: 4.5,
    reviews: 88,
    badge: "New",
    stock: 16,
    image: "images/watch.webp",
    alt: "Aero Watch S5 smartwatch with a blue watch face",
    short: "A 1.85-inch AMOLED smartwatch with two-week battery life, built-in GPS and a 5 ATM water rating.",
    description: [
      "Aero Watch S5 tracks the things that are easy to ignore: steps, sleep and heart rate, with GPS for runs and rides without carrying a phone.",
      "The AMOLED screen stays readable in sunlight, and the battery runs about fourteen days with normal use, so charging becomes a fortnightly habit rather than a nightly one."
    ],
    specs: [
      ["Display", "1.85 inch AMOLED"],
      ["Battery life", "Up to 14 days"],
      ["Water resistance", "5 ATM"],
      ["GPS", "Built-in, dual band"],
      ["Sports modes", "110"],
      ["Compatibility", "Android and iOS"]
    ],
    features: ["Two-week battery", "Built-in GPS", "Sleep and heart-rate tracking"],
    reviewList: [
      { name: "Nada H.", date: "Dec 2026", rating: 5, text: "Two weeks between charges is real. Sleep tracking matches what I feel in the morning." },
      { name: "Tarek G.", date: "Dec 2026", rating: 4, text: "GPS locks quickly. The app could be clearer about workout history." }
    ]
  },
  {
    id: "volt-20k",
    name: "Volt 20K Power Bank",
    category: "mobile",
    price: 1450,
    oldPrice: null,
    rating: 4.3,
    reviews: 240,
    badge: null,
    stock: 40,
    image: "images/powerbank.webp",
    alt: "Volt 20K power bank with four charge indicator lights",
    short: "A 20,000 mAh power bank with 65 W output, enough to charge a laptop and a phone at the same time.",
    description: [
      "Volt 20K charges a laptop, a phone and earbuds together. The 65 W USB-C port is fast enough for a thin laptop, and the 20,000 mAh capacity is roughly four phone charges.",
      "Four lights show the remaining charge at a glance, and pass-through charging means it can fill itself and your phone overnight from one socket."
    ],
    specs: [
      ["Capacity", "20,000 mAh"],
      ["Output", "65 W max, USB-C PD"],
      ["Ports", "2x USB-C, 1x USB-A"],
      ["Pass-through", "Yes"],
      ["Weight", "420 g"],
      ["Extras", "Airline safe"]
    ],
    features: ["65 W laptop charging", "Three devices at once", "Airline safe capacity"],
    reviewList: [
      { name: "Amr D.", date: "Nov 2026", rating: 5, text: "Charged my laptop through a whole study session in a cafe with no sockets. Worth the weight in the bag." },
      { name: "Sara I.", date: "Oct 2026", rating: 4, text: "Heavy but it does the job. The lights are easy to read." }
    ]
  },
  {
    id: "glide-mouse",
    name: "Glide Wireless Mouse",
    category: "accessories",
    price: 1180,
    oldPrice: null,
    rating: 4.4,
    reviews: 132,
    badge: null,
    stock: 33,
    image: "images/mouse.webp",
    alt: "Glide wireless mouse in matte black with a blue scroll wheel",
    short: "A 62 g wireless mouse with silent switches, an 8000 DPI sensor and 70 hours of use per charge.",
    description: [
      "Glide is quiet enough for a library and light enough to carry every day. The silent switches remove the click that makes people look up in a shared room.",
      "It pairs with two devices and switches with a button on the base, and the 70-hour battery means charging it is a monthly chore rather than a weekly one."
    ],
    specs: [
      ["Sensor", "8000 DPI optical"],
      ["Buttons", "6, silent switches"],
      ["Connectivity", "2.4 GHz and Bluetooth"],
      ["Battery", "70 hours"],
      ["Weight", "62 g"],
      ["Charging", "USB-C"]
    ],
    features: ["Silent switches", "70-hour battery", "Two devices at once"],
    reviewList: [
      { name: "Rami K.", date: "Nov 2026", rating: 5, text: "Silent clicks are a gift in a shared study room. Light enough that my wrist stopped complaining." },
      { name: "Aya M.", date: "Sep 2026", rating: 4, text: "Comfortable for small hands. The software is basic but you do not need it." }
    ]
  },
  {
    id: "lumen-m4",
    name: "Lumen M4 Action Cam",
    category: "accessories",
    price: 27900,
    oldPrice: null,
    rating: 4.6,
    reviews: 39,
    badge: null,
    stock: 5,
    image: "images/camera.webp",
    alt: "Lumen M4 action camera with a large glass lens",
    short: "A 4K60 action camera with electronic stabilisation, a 2.4-inch touchscreen and a waterproof body to 10 metres.",
    description: [
      "Lumen M4 is for the trips where a phone should stay in a pocket. It records 4K at 60 frames per second and smooths out running, cycling and swimming without an extra gimbal.",
      "The body is waterproof to ten metres without a case, the touchscreen works with wet fingers, and the battery swaps out in seconds on a cold mountain."
    ],
    specs: [
      ["Video", "4K at 60 fps, 2.7K at 120 fps"],
      ["Stabilisation", "Electronic, horizon lock"],
      ["Waterproof", "10 m without a case"],
      ["Screen", "2.4 inch touchscreen"],
      ["Battery", "1350 mAh, swappable"],
      ["Mount", "Standard two-prong"]
    ],
    features: ["4K60 video", "Waterproof to 10 m", "Horizon-lock stabilisation"],
    reviewList: [
      { name: "Bassel F.", date: "Dec 2026", rating: 5, text: "Footage from a bike ride came out steadier than my phone on a gimbal. Battery swaps are quick." },
      { name: "Mai W.", date: "Nov 2026", rating: 4, text: "Great in daylight, softer in low light. The touchscreen works with wet hands, which is rare." }
    ]
  }
];
