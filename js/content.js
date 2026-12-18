/* ==========================================================================
   ARROW WEBSITE CONTENT FILE
   --------------------------------------------------------------------------
   This is the ONE file to edit when business details change.
   - Leave a value as "" (empty quotes) and that item is hidden on the site.
   - Fill it in, save, push to GitHub, and the live site updates in ~1 minute.
   - Items marked TODO are tracked in WEBSITE-TODO.md.
   ========================================================================== */

window.ARROW = {
  business: {
    name: "Arrow Janitor Service",
    shortName: "Arrow",
    domain: "arrowjanitorservice.com",
    phone: "+1 437 986 3948",
    // Direct lines shown in the contact section and footer (first is also used in the header and the mobile "Call" button)
    phones: [
      { label: "Piyush", number: "+1 437 986 3948" },
      { label: "Kiran", number: "+1 (705) 970-4624" }
    ],
    email: "info@arrowjanitorservice.com",
    address: "155 Sundew Dr, Barrie, ON L4N 9M9",
    hours: "",            // TODO e.g. "Turnovers 7 days a week, 9am to 9pm"
    instagram: "https://www.instagram.com/arrowjanitorservice/",
    facebook: "https://www.facebook.com/profile.php?id=61597438079437",
    linkedin: "",             // TODO add once the LinkedIn page is live
    googleReviewsUrl: "", // TODO link to your Google Business Profile reviews
    // Only switch these to true once they are TRUE and you can show proof.
    insured: false,       // TODO confirm liability insurance, then set true
    bonded: false,        // TODO confirm bonding, then set true
    wsib: false           // TODO confirm WSIB clearance (ask accountant), then set true
  },

  /* Headline numbers. A stat with an empty value is hidden. Never guess these. */
  stats: [
    { value: "", label: "Turnovers completed" },      // TODO
    { value: "", label: "Average guest cleanliness rating" }, // TODO e.g. "4.9★"
    { value: "", label: "Listings we look after" },   // TODO
    { value: "", label: "Average turnaround" }        // TODO e.g. "3.5 hrs"
  ],

  /* Customer testimonials. Add real ones only, with the client's permission.
     Example:
     { quote: "...", name: "Sarah M.", role: "Superhost, 6 listings", location: "Liberty Village", rating: 5 }
  */
  testimonials: [],

  /* Before/after proof of work (old single list, kept for compatibility; use `portfolio` below). */
  beforeAfter: [],

  /* PORTFOLIO slideshow, one tab per service.
     Each slide: { room, img } shows one photo.
     Add before + after (same angle) and the slide becomes a drag-to-compare slider:
     { room: "Kitchen", before: "assets/img/work/kitchen-before.jpg", after: "assets/img/work/kitchen-after.jpg", note: "2 hr 10 min" }
     The current photos are stock images until the team's own job photos arrive. */
  portfolio: [
    { tab: "Residential", slides: [
      { group: "Houses & family homes", room: "Living room", img: "assets/img/stock/home-family-living.jpg" },
      { group: "Condos & apartments", room: "Living room", img: "assets/img/stock/pf-living.jpg" },
      { group: "Houses & family homes", room: "Kitchen", img: "assets/img/stock/svc-residential.jpg" },
      { group: "Condos & apartments", room: "Bathroom", img: "assets/img/stock/pf-bath.jpg" },
      { group: "Rental units", room: "Bedroom", img: "assets/img/stock/svc-midterm.jpg" }
    ]},
    { tab: "Commercial", slides: [
      { group: "Gyms & fitness studios", room: "Cardio floor", img: "assets/img/stock/pf-gym.jpg" },
      { group: "Gyms & fitness studios", room: "Weight room", img: "assets/img/stock/pf-weights.jpg" },
      { group: "Offices", room: "Open-plan office", img: "assets/img/stock/svc-commercial.jpg" },
      { group: "Offices", room: "Washrooms", img: "assets/img/stock/pf-washroom.jpg" }
    ]},
    { tab: "Tourism & short-term", slides: [
      { group: "Cottage turnovers", room: "Guest bedroom", img: "assets/img/stock/svc-turnover.jpg" },
      { group: "Cottage turnovers", room: "Ensuite", img: "assets/img/stock/pf-ensuite.jpg" },
      { group: "Airbnb & short-term rentals", room: "Open-plan living", img: "assets/img/stock/hero-cleaning.jpg" }
    ]},
    { tab: "Move-in, move-out & deep", slides: [
      { group: "Deep cleans", room: "Windows & frames", img: "assets/img/stock/svc-deep.jpg" },
      { group: "Deep cleans", room: "Hard floors", img: "assets/img/stock/pf-floors.jpg" },
      { group: "Move-out cleans", room: "Kitchen reset", img: "assets/img/stock/svc-residential.jpg" }
    ]},
    { tab: "Long-term contracts", slides: [
      { group: "Condo common areas", room: "Lobby & hallways", img: "assets/img/stock/pf-lobby.jpg" },
      { group: "Recurring janitorial", room: "Washrooms", img: "assets/img/stock/pf-washroom.jpg" },
      { group: "Condo amenities", room: "Building gym", img: "assets/img/stock/pf-gym.jpg" }
    ]}
  ],

  /* Extra photo gallery (single photos of finished work). */
  gallery: [],

  /* Leadership. Photos optional (assets/img/...). Blank bios are hidden. */
  team: [
    // TODO Sujan: add last name (shown as "Sujan" until then), bio, photo, LinkedIn
    { name: "Sujan", role: "Chief Executive Officer", bio: "", photo: "", linkedin: "" },
    { name: "Piyush Sivakumar", role: "Executive Director", bio: "", photo: "", linkedin: "" }, // TODO bio + photo
    { name: "Kirandeep Manimaran", role: "Executive Director", bio: "", photo: "", linkedin: "" } // TODO bio + photo
  ],

  /* Where we work. Order = priority (shown as numbered cards, first = home base). */
  serviceAreas: {
    regions: [
      { title: "Barrie & Simcoe County", tag: "Home base", image: "assets/img/stock/area-barrie.jpg",
        blurb: "Our home turf. Fastest response times and same-day availability.",
        places: ["Barrie", "Innisfil & Friday Harbour", "Orillia", "Oro-Medonte", "Springwater", "Bradford", "Angus & Essa"] },
      { title: "Cottage country near Barrie", tag: "Cottages & rentals", image: "assets/img/stock/area-cottage.jpg",
        blurb: "Cottage and short-term rental turnovers, including weekend changeovers.",
        places: ["Wasaga Beach", "Collingwood & Blue Mountain", "Muskoka", "Midland & Georgian Bay", "Lake Simcoe shoreline"] },
      { title: "Downtown Toronto", tag: "Condos & offices", image: "assets/img/stock/area-downtown.jpg",
        blurb: "Condo, rental and commercial cleaning in the downtown core.",
        places: ["King West & Entertainment District", "Financial District", "CityPlace & Fort York", "Liberty Village", "St. Lawrence & Distillery", "Yorkville"] },
      { title: "Greater Toronto Area", tag: "Recurring contracts", image: "assets/img/stock/area-gta.jpg",
        blurb: "Scheduled and recurring work across the surrounding cities.",
        places: ["North York", "Vaughan", "Markham & Richmond Hill", "Newmarket & Aurora", "Mississauga", "Etobicoke", "Scarborough", "Brampton"] }
    ],
    note: "Barrie is home. From here we cover cottage country to the north and Toronto to the south. Outside these areas? Ask us."
  },

  /* Where the quote form sends to. On Netlify this works automatically.
     If you move hosts, set formEndpoint to a Formspree / Web3Forms URL. */
  formEndpoint: "",

  /* PREVIEW-ONLY sample testimonials (made-up names, not real clients).
     They only show while showSamples is true.
     Replace them with real reviews (add to `testimonials` above) before launch. */
  sampleTestimonials: [
    { quote: "We switched to Arrow for our Wasaga rentals before the summer rush. Every changeover was done before check-in, and the photo reports mean I don't have to drive up to check.", name: "Megan T.", role: "Cottage rental owner, 3 properties", location: "Wasaga Beach", rating: 5 },
    { quote: "Reliable is the word. They show up when they say they will, the units look great, and when something was off they told us the same day instead of us hearing it from a tenant.", name: "Daniel R.", role: "Property manager, 40 units", location: "Barrie", rating: 5 },
    { quote: "We manage a handful of furnished condos downtown and needed one team we could count on. Communication is quick and our guest reviews on cleanliness have gone up.", name: "Priya S.", role: "Short-term rental co-host", location: "King West, Toronto", rating: 5 }
  ],

  /* Pre-launch switch: shows the sample testimonials above so you can see the
     design. MUST be false before launch. */
  showSamples: false
};
