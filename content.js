/* =====================================================================
   YOUR BAND'S CONTENT
   ---------------------------------------------------------------------
   This is the only file you need to edit. Change the text between the
   quotes, save, and refresh the page in your browser.

   A few rules so nothing breaks:
   - Keep the quotes around text:          name: "The Band",
   - Keep the comma at the end of a line.
   - Lists live inside [ square brackets ], one item per { curly braces }.
   - To hide a whole section, delete it or set it to null:  press: null,
   - In longer text you can use **bold**, *italic* and [a link](https://...)

   Pictures go in the /images folder. Point to them like "images/gallery/01.jpg".
   ===================================================================== */

window.BAND = {

  /* ---------- Basics ---------- */
  name: "Static Harbour",
  tagline: "Loud, warm guitar music from Copenhagen.",
  location: "Copenhagen, Denmark",

  // Used by Google and by link previews on Facebook, Messenger, Slack etc.
  description: "Static Harbour is a four-piece indie rock band from Copenhagen. New album Low Tide Radio out now.",
  // Your website's address once it's online (no slash at the end). Needed for link-preview images.
  siteUrl: "https://www.example.com",
  // Image shown when someone shares your link. 1200x630 works best.
  shareImage: "images/hero.jpg",

  // Language/region for dates, e.g. "en-GB", "da-DK", "de-DE", "en-US".
  locale: "en-GB",


  /* ---------- Look and feel ----------
     preset: "midnight" (pink + yellow ink on deep blue)
             "newsprint" (red + blue ink on grey paper, light)
             "moss"      (coral + ice blue on dark green)
     Or set your own colors below (hex codes). Leave them "" to use the preset.
     mode: "dark" or "light", tells the site whether your background is dark or light.
     duotone: true prints photos in your two ink colors, like a gig poster.
              Gallery photos show their real colors when hovered or opened. */
  theme: {
    preset: "midnight",
    duotone: true,
    colors: {
      background: "",
      text: "",
      ink1: "",
      ink2: "",
      mode: "",
    },
  },


  /* ---------- Top of the page ---------- */
  hero: {
    image: "images/hero.jpg",
    imageAlt: "Static Harbour on stage at Pumpehuset",
    buttons: [
      { label: "Listen to Low Tide Radio", href: "#music" },
      { label: "See tour dates", href: "#shows" },
    ],
  },


  /* ---------- Music ---------- */
  music: {
    heading: "Music",

    // Your newest or most important release, shown big.
    featured: {
      title: "Low Tide Radio",
      type: "Album",
      year: 2026,
      cover: "images/releases/release-1.jpg",
      description: "Ten songs recorded live to tape over one cold week in a boathouse on Refshaleøen. Our loudest record, and our most honest one.",
      // Paste a Spotify, YouTube, Bandcamp, SoundCloud or Apple Music link to show a player.
      // Spotify example:  "https://open.spotify.com/album/YOUR_ALBUM_ID"
      // Bandcamp: use the "src" from Bandcamp's Share/Embed code (it contains EmbeddedPlayer).
      embed: "",
      links: [
        { label: "Spotify", url: "https://open.spotify.com/" },
        { label: "Apple Music", url: "https://music.apple.com/" },
        { label: "Bandcamp", url: "https://bandcamp.com/" },
        { label: "Buy vinyl", url: "https://bandcamp.com/" },
      ],
    },

    // Older releases. Newest first.
    releases: [
      {
        title: "Breakwater",
        type: "Single",
        year: 2025,
        cover: "images/releases/release-2.jpg",
        links: [
          { label: "Spotify", url: "https://open.spotify.com/" },
          { label: "Bandcamp", url: "https://bandcamp.com/" },
        ],
      },
      {
        title: "Small Hours",
        type: "EP",
        year: 2023,
        cover: "images/releases/release-3.jpg",
        links: [
          { label: "Spotify", url: "https://open.spotify.com/" },
          { label: "Bandcamp", url: "https://bandcamp.com/" },
        ],
      },
    ],

    // YouTube videos. "youtube" is the ID at the end of the link:
    // https://www.youtube.com/watch?v=THIS_PART  -> youtube: "THIS_PART"
    // "thumbnail" is optional; YouTube's own thumbnail is used if you leave it out.
    videos: [
      { title: "Breakwater (official video)", youtube: "YOUR_VIDEO_ID", thumbnail: "images/video-1.jpg" },
      { title: "Live at Pumpehuset, full set", youtube: "YOUR_VIDEO_ID", thumbnail: "images/video-2.jpg" },
    ],
  },


  /* ---------- Shows ----------
     Dates as "YYYY-MM-DD". Shows are sorted automatically and move to
     "Past shows" the day after they happen. */
  shows: {
    heading: "Shows",
    showPast: true,
    emptyText: "No shows announced right now. Follow us on Instagram to hear about new dates first.",
    list: [
      { date: "2027-01-23", city: "Aarhus", venue: "Radar", tickets: "https://example.com/tickets" },
      { date: "2027-02-06", city: "Copenhagen", venue: "Pumpehuset", tickets: "https://example.com/tickets", soldOut: true },
      { date: "2027-02-13", city: "Malmö", venue: "Plan B", tickets: "https://example.com/tickets", note: "with Northern Wires" },
      { date: "2027-03-05", city: "Berlin", venue: "Badehaus", tickets: "https://example.com/tickets" },
      { date: "2027-03-06", city: "Hamburg", venue: "Molotow", tickets: "https://example.com/tickets" },
      { date: "2026-08-15", city: "Copenhagen", venue: "Haven Festival" },
      { date: "2026-06-21", city: "Odense", venue: "Posten" },
    ],
  },


  /* ---------- About / history ---------- */
  about: {
    heading: "About us",
    paragraphs: [
      "Static Harbour started in 2017 in a rehearsal room under a bike shop in Nørrebro. Ida and Jonas had played in school bands together; Malte answered a note on the noticeboard at Sound Station, and Sofie joined a year later after filling in for a single gig and never leaving.",
      "The band built its sound on small stages across Denmark: long, loud songs with big choruses and quiet middles. The first EP, *Small Hours*, was recorded in a weekend and sold out its vinyl run at the release show.",
      "In 2026 the band released its debut album, **Low Tide Radio**, recorded live to tape with producer Karen Holm. The record took them on their first European tour.",
    ],
    // Milestones, oldest first. Leave the list empty [] to hide it.
    timeline: [
      { year: "2017", text: "Band forms in Nørrebro. First gig at Mayhem." },
      { year: "2019", text: "Wins a regional band competition." },
      { year: "2023", text: "Debut EP Small Hours." },
      { year: "2025", text: "Signs with Harbour Lights Records." },
      { year: "2026", text: "Debut album Low Tide Radio and first European tour." },
    ],
    members: [
      { name: "Ida Larsen", role: "Vocals, guitar", photo: "images/members/member-1.jpg" },
      { name: "Jonas Holt", role: "Guitar, synths", photo: "images/members/member-2.jpg" },
      { name: "Malte Berg", role: "Bass", photo: "images/members/member-3.jpg" },
      { name: "Sofie Dahl", role: "Drums", photo: "images/members/member-4.jpg" },
    ],
  },


  /* ---------- Press quotes (optional) ---------- */
  press: [
    { quote: "A band that sounds like it means every note.", source: "Music Magazine" },
    { quote: "The most exciting live act in Copenhagen right now.", source: "City Newspaper" },
  ],


  /* ---------- Gallery ----------
     Any size works; the layout adjusts. Keep files under ~500 KB each
     so the page loads fast (export at around 1600 px wide). */
  gallery: {
    heading: "Photos",
    images: [
      { src: "images/gallery/01.jpg", alt: "The band on a red-lit stage", caption: "Pumpehuset, Copenhagen. Photo: Name Surname" },
      { src: "images/gallery/02.jpg", alt: "Portrait of Ida", caption: "Ida before soundcheck" },
      { src: "images/gallery/03.jpg", alt: "Blue stage lights over the crowd", caption: "Radar, Aarhus" },
      { src: "images/gallery/04.jpg", alt: "Stage lights out of focus", caption: "" },
      { src: "images/gallery/05.jpg", alt: "Spotlight on the stage", caption: "Haven Festival 2026" },
      { src: "images/gallery/06.jpg", alt: "Crowd with hands in the air", caption: "Release show for Low Tide Radio" },
      { src: "images/gallery/07.jpg", alt: "Portrait of Jonas", caption: "" },
      { src: "images/gallery/08.jpg", alt: "Crowd under purple lights", caption: "Plan B, Malmö" },
      { src: "images/gallery/09.jpg", alt: "A single spotlight", caption: "" },
    ],
  },


  /* ---------- Contact ---------- */
  contact: {
    heading: "Contact",
    intro: "For bookings, press and everything else, write to the right person below and we'll get back to you within a few days.",
    people: [
      { label: "Booking", name: "Anna Friis, North Booking", email: "booking@example.com", phone: "+45 12 34 56 78" },
      { label: "Press", name: "Mads Kjær", email: "press@example.com" },
      { label: "Everything else", email: "hello@example.com" },
    ],
    // Link to a press kit (PDF, Google Drive folder, Dropbox...). Leave "" to hide.
    pressKit: "",

    // Contact form. Create a free form at https://formspree.io and paste its URL here,
    // e.g. "https://formspree.io/f/abcdwxyz". Leave "" to hide the form.
    formEndpoint: "",
  },


  /* ---------- Social links ----------
     Shown in the contact section and the footer. Add or remove as you like. */
  social: [
    { label: "Instagram", url: "https://instagram.com/" },
    { label: "TikTok", url: "https://tiktok.com/" },
    { label: "YouTube", url: "https://youtube.com/" },
    { label: "Spotify", url: "https://open.spotify.com/" },
    { label: "Facebook", url: "https://facebook.com/" },
  ],


  /* ---------- Words used by the site itself ----------
     Translate these if your site is in another language. */
  labels: {
    menu: "Menu",
    close: "Close",
    listen: "Listen",
    tickets: "Tickets",
    soldOut: "Sold out",
    pastShows: "Past shows",
    upcoming: "Upcoming",
    discography: "Earlier releases",
    videos: "Videos",
    playVideo: "Play video",
    timeline: "Timeline",
    members: "The band",
    pressKit: "Download press kit",
    follow: "Follow us",
    formName: "Your name",
    formEmail: "Your email",
    formMessage: "Message",
    formSend: "Send message",
    formSending: "Sending…",
    formSent: "Message sent. We'll get back to you soon.",
    formError: "Your message couldn't be sent. Please email us directly instead.",
    backToTop: "Back to top",
  },
};
