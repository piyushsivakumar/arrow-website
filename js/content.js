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
    name: "Arrow Janitorial Services",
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

  /* Before/after proof of work. Put photos in assets/img/ and list them here.
     Example:
     { before: "assets/img/kingwest-before.jpg", after: "assets/img/kingwest-after.jpg",
       title: "1-bed condo turnover", location: "King West", time: "2 hr 40 min" }
  */
  beforeAfter: [],

  /* Extra photo gallery (single photos of finished work). */
  gallery: [],

  /* Leadership. Photos optional (assets/img/...). Blank bios are hidden. */
  team: [
    // TODO Sujan: add last name (shown as "Sujan" until then), bio, photo, LinkedIn
    { name: "Sujan", role: "Chief Executive Officer", bio: "", photo: "", linkedin: "" },
    { name: "Piyush Sivakumar", role: "Executive Director", bio: "", photo: "", linkedin: "" }, // TODO bio + photo
    { name: "Kirandeep Manimaran", role: "Executive Director", bio: "", photo: "", linkedin: "" } // TODO bio + photo
  ],

  /* Where we work. Order = priority. */
  serviceAreas: {
    core: ["Toronto (Downtown, Midtown, East & West End)", "North York", "Etobicoke", "Scarborough", "Mississauga", "Vaughan", "Markham", "Richmond Hill", "Brampton", "Oakville"],
    extended: ["Niagara-on-the-Lake & Niagara Falls", "Prince Edward County", "Blue Mountains & Collingwood", "Muskoka", "Wasaga Beach", "Kawarthas"],
    note: "Outside these areas? Ask us. We take on recurring contracts across Ontario."
  },

  /* Where the quote form sends to. On Netlify this works automatically.
     If you move hosts, set formEndpoint to a Formspree / Web3Forms URL. */
  formEndpoint: "",

  /* Pre-launch switch: shows clearly-labelled sample cards in the testimonial
     and proof sections so you can see the design. MUST be false before launch. */
  showSamples: false
};
