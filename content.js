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
  name: "KROGH",
  tagline: "Dansk, Ungt, Pop/Rock/Indie.",
  location: "København, Danmark",

  // Used by Google and by link previews on Facebook, Messenger, Slack etc.
  description: "Vi er KROGH. Vores musik kombinerer funk & rocket guitar med stærke vokaler og en vanvttig rytmesektion.",
  // Your website's address once it's online (no slash at the end). Needed for link-preview images.
  siteUrl: "https://www.KROGHMUSIC.com",
  // Image shown when someone shares your link. 1200x630 works best.
  shareImage: "images/hero.jpg",

  // Language/region for dates, e.g. "en-GB", "da-DK", "de-DE", "en-US".
  locale: "da-DK",


  /* ---------- Look and feel ----------
     preset: "midnight" (pink + yellow ink on deep blue)
             "newsprint" (red + blue ink on grey paper, light)
             "moss"      (coral + ice blue on dark green)
     Or set your own colors below (hex codes). Leave them "" to use the preset.
     mode: "dark" or "light", tells the site whether your background is dark or light.
     duotone: true prints photos in your two ink colors, like a gig poster.
              Gallery photos show their real colors when hovered or opened. */
  theme: {
    preset: "moss",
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
    imageAlt: "KROGH skaber en fest!",
    buttons: [
      { label: "Lyt til KROGH", href: "#music" },
      { label: "Følg os på Sociale Medier", href: "#social" },
    ],
  },


  /* ---------- Music ---------- */
  music: {
    heading: "Musik",

    // Your newest or most important release, shown big.
    featured: {
      title: "Lyt til KROGH",
      type: "SINGLE",
      year: 2026,
      cover: "images/releases/release-vmd.jpg",
      description: "Vis Mig Hvordan Man Drømmer",
      // Paste a Spotify, YouTube, Bandcamp, SoundCloud or Apple Music link to show a player.
      // Spotify example:  "https://open.spotify.com/album/YOUR_ALBUM_ID"
      // Bandcamp: use the "src" from Bandcamp's Share/Embed code (it contains EmbeddedPlayer).
      embed: "",
      links: [
        { label: "Spotify", url: "https://open.spotify.com/track/5WzPMsYRTT7szbJGHxk6jS?si=d962e4cbbd6c4e77" },
        { label: "Apple Music", url: "https://music.apple.com/dk/album/vis-mig-hvordan-man-dr%C3%B8mmer-single/6824456198?l=da" },
        { label: "YouTube", url: "https://youtu.be/lF4UMpjSMD0?si=WYgq7By_kpmd2J8j"},
      ],
    },

    // Older releases. Newest first.
    releases: [
      {
        title: "Silhouette of Love",
        type: "EP",
        year: 2026,
        cover: "images/releases/release-sol.JPEG",
        links: [
          { label: "Spotify", url: "https://open.spotify.com/album/5kpAPDF2Y2I23qx3srMduz?si=uZua6DonTCS3UvgUL6a4IA" },
          { label: "Apple Music", url: "https://music.apple.com/dk/album/silhouette-of-love-ep/1889451167?l=da" },
          { label: "YouTube", url: "https://youtube.com/playlist?list=OLAK5uy_kvGsyK3qR_KF2pYh-BMF3gGEkpAzOVac4&si=USsGhAbebjh-zBkE"},
        ],
      },
      {
        title: "Got to Have You",
        type: "Single",
        year: 2025,
        cover: "images/releases/release-ghy.png",
        links: [
          { label: "Spotify", url: "https://open.spotify.com/album/5OrccJ5NKt8wkQ1tf6fsEq?si=bEf13hsYR36WM48fufNT2A" },
          { label: "Apple Music", url: "https://music.apple.com/dk/album/got-to-have-you/1839439569?i=1839439576&l=da" },
          { label: "YouTube", url: "https://youtu.be/wDbN-n1Riy4?si=2i--HFwL4u9shEXi"},
        ],
      },
      {
        title: "Pullin' Me Down",
        type: "Single",
        year: 2025,
        cover: "images/releases/release-pmd.png",
        links: [
          { label: "Spotify", url: "https://open.spotify.com/album/7mQe8JVjb6dTzMaYUsqlSa?si=eRraOKsMQ6CIcWeW_I3gEA" },
          { label: "Apple Music", url: "https://music.apple.com/dk/album/pullin-me-down/1827918650?i=1827918654&l=da" },
          { label: "YouTube", url: "https://youtu.be/bD-k702GN-s?si=PlmnAvyUHETvC1yO"},
        ],
      },
      {
        title: "It Didn't Matter",
        type: "Single",
        year: 2025,
        cover: "images/releases/release-idm.png",
        links: [
          { label: "Spotify", url: "https://open.spotify.com/track/06gZQRRZHIrornNc2kYREE?si=8d4596c77fd748e7" },
          { label: "Apple Music", url: "https://music.apple.com/dk/album/it-didnt-matter-single/1818309897?l=da" },
          { label: "YouTube", url: "https://youtube.com/playlist?list=OLAK5uy_lVg2_QF7ZXJ06GA-lnMAg7MTgTmZVRhN8&si=RtjlcOAWGqMUxRTK"},
        ],
      },
    ],

    // YouTube videos. "youtube" is the ID at the end of the link:
    // https://www.youtube.com/watch?v=THIS_PART  -> youtube: "THIS_PART"
    // "thumbnail" is optional; YouTube's own thumbnail is used if you leave it out.
    videos: [
      { title: "Out of That Town (Official Music Video)", youtube: "ltB3BD69n1OvYlN8", thumbnail: "images/video-1.png" },
    ],
  },


  /* ---------- About / history ---------- */
  about: {
    heading: "Om KROGH",
    paragraphs: [
      "KROGH stiftedes i 2022 i Sofus kælder, hvor vi sang gennem guitarforstærkere og spillede covernumre af alle vores idoler. Sofus og Mathias havde allerede spillet musik sammen i flere år, og tænkte derfor om de ikke nok skulle udvide bandet. Jonathan fra gymnasiet sprang på med det samme, og Albert blev indlemmet et år senere fordi der manglede en bassist inden én koncert. Fra den første dag vidste vi Albert var den helt rigtige.",
      "Bandets erfaring er bygget på små scener i og omkring København: barer, koncerter, foreninger, private begivenheder m.m. Vores første sang, *It Didn't Matter*, mastereret af **Flemming Razz Rasmussen** slog alle vores forventninger og havde ramt +1000 afsplininger inden for 2 dage. Sidenhen har vi udgivet flere singler og en EP, og udvidet vores repertoire med flere originale sange. Vi har spillet mange koncerter efterhånden, og herfra fået en masse erfaring med livemusik, og hvordan man skaber en festlig stemning. Vi elsker at interagere med publikum og skabe en unik oplevelse hver gang.",
      "I 2026 udgav vi vores første danske hit, **Vis Mig Hvordan Man Drømmer**, optaget i et skur uden mikrfoner til trommer of lydisolering. Sangen har derfor fået sin helt egen vibe efter at være blevet mixet af Noah Engberg & Daniel Joy.",
    ],
    // Milestones, oldest first. Leave the list empty [] to hide it.
    timeline: [
      { year: "2022", text: "KROGH stiftes i Sofus kælder." },
      { year: "2023", text: "Første koncert i Ganløse." },
      { year: "2025", text: "Debut single It Didn't Matter." },
      { year: "2026", text: "Første EP - Silhouette of Love." },
      { year: "2026", text: "Dansk sang - Vis Mig Hvordan Man Drømmer." },
      { year: "2028", text: "Åbner Orange Scene." },
    ],
    members: [
      { name: "Sofus Kroghly", role: "Vocals", photo: "images/members/sofus.JPG" },
      { name: "Mathias Fehrend", role: "Guitar", photo: "images/members/mathias.JPG" },
      { name: "Jonathan Efland", role: "Drums", photo: "images/members/jonathan.JPG" },
      { name: "Albert Fobian", role: "Bass", photo: "images/members/albert.jpg" },
    ],
  },


  /* ---------- Press quotes (optional) ---------- */
  press: [
    { quote: "De åbner orange scene om 1,5 år.", source: "Katrine" },
  ],


  /* ---------- Gallery ----------
     Any size works; the layout adjusts. Keep files under ~500 KB each
     so the page loads fast (export at around 1600 px wide). */
  gallery: {
    heading: "Fotos",
    images: [
      { src: "images/gallery/01.JPEG", alt: "", caption: "KROGH efter koncert" },
      { src: "images/gallery/02.JPG", alt: "", caption: "It Didn't Matter for tredje gang..." },
      { src: "images/gallery/03.JPEG", alt: "", caption: "BTS fra musikvideo" },
      { src: "images/gallery/04.JPEG", alt: "", caption: "Kræmmermarked fra Ganløse" },
      { src: "images/gallery/05.JPEG", alt: "", caption: "" },
      { src: "images/gallery/06.JPEG", alt: "", caption: "" },
      { src: "images/gallery/07.JPG", alt: "", caption: "" },
      { src: "images/gallery/08.JPEG", alt: "", caption: "" },
      { src: "images/gallery/09.JPEG", alt: "", caption: "" },
    ],
  },


  /* ---------- Contact ---------- */
  contact: {
    heading: "Kontakt",
    intro: "For Booking, kontakt el.lign, vær sød at kontakt os via. E-mail eller telefon, og vi vender tilbage hurtigst muligt.",
    people: [
      { label: "Kontakt", name: "KROGH", email: "kroghmusic1@gmail.com", phone: "+45 20 13 78 52" },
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
    { label: "Instagram", url: "https://www.instagram.com/kroghmusic?utm_source=ig_web_button_share_sheet&cnvx=ZDNlZDc0MzIxNw==" },
    { label: "TikTok", url: "https://www.tiktok.com/@krogh.music?is_from_webapp=1&sender_device=pc" },
    { label: "Facebook", url: "https://www.facebook.com/kroghmusic1" },
    { label: "Spotify", url: "https://open.spotify.com/track/5WzPMsYRTT7szbJGHxk6jS?si=d962e4cbbd6c4e77" },
    { label: "Apple Music", url: "https://music.apple.com/dk/album/vis-mig-hvordan-man-dr%C3%B8mmer-single/6824456198?l=da" },
  ],


  /* ---------- Words used by the site itself ----------
     Translate these if your site is in another language. */
  labels: {
    menu: "Menu",
    close: "Luk",
    listen: "Lyt",
    tickets: "Billetter",
    soldOut: "Udsolgt",
    pastShows: "Tidligere shows",
    upcoming: "Upcoming",
    discography: "Tidligere udgivelser",
    videos: "Videoer",
    playVideo: "Afspil video",
    timeline: "Tidslinje",
    members: "Medlemmer",
    pressKit: "Download press kit",
    follow: "Følg os",
    formName: "Your name",
    formEmail: "Your email",
    formMessage: "Message",
    formSend: "Send message",
    formSending: "Sending…",
    formSent: "Message sent. We'll get back to you soon.",
    formError: "Your message couldn't be sent. Please email us directly instead.",
    backToTop: "Tilbage til toppen",
  },
};
