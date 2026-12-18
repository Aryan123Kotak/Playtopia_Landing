// Single event record for Playtopia 2.0 — manage all shared copy here.
export const TICKET_URL = "https://www.tezticket.com/events/PFP/sub_events/430";
export const INSTAGRAM_URL = "https://www.instagram.com/playtopiafest.in";
export const INSTAGRAM_HANDLE = "@playtopiafest.in";

export const EVENT = {
  name: "PLAYTOPIA 2.0",
  version: "2.0",
  tagline: "The Festival of Play",
  day: "Sunday",
  dateFull: "Sunday, 7 February 2027",
  date: "7 February 2027",
  dateDay: "07",
  dateMonth: "February 2027",
  time: "3 PM – 10 PM",
  timeIST: "3 PM – 10 PM IST",
  venue: "Dhruv Global School, Undri, Pune",
  venueShort: "Dhruv Global School, Undri",
  ages: "Recommended for ages 5+",
};

// Image paths. `null` = asset not yet supplied by the event team; the UI
// shows a branded placeholder in its place. Swap null for "/File.png" once
// the approved photo lands in /public.
export const IMAGES = {
  hero: "/Hero_Image.jpg",
  giantJenga: "/Giant Jenga.png",
  giantTwister: "/Twister.png",
  giantConnect4: "/Giant Connect 4.png",
  activityZone: "/Activity Zone.png",
  boardGames: "/Board Games Zone.png",
  grownUpZone: "/Grown-Up Zone Card.jpg", // Zones grid card (adults playing)
  grownUpZoneWide: "/Grown-Up Zone Section.jpg", // dedicated Grown-Up Zone section photo
  instagram: null, // TODO: approved first-edition photo
  sponsors: "/Partners Zone.jpg",
};

// Video assets (muted, autoplay, looping on the site).
export const VIDEOS = {
  highlights: "/playtopia-highlights.mp4",
  highlightsPoster: "/playtopia-highlights-poster.jpg",
};

export const CHAPTERS = [
  { no: "01", title: "Discover", zone: "Board Games Zone", line: "Pick a game you’ve never heard of and see who learns it fastest.", color: "teal" },
  { no: "02", title: "Compete", zone: "Activity Zone", line: "Challenge a friend to a round of Giant Connect 4.", color: "coral" },
  { no: "03", title: "Experience", zone: "Activity Zone", line: "Step onto the Twister mat and become part of the game.", color: "pink" },
];

export const ATTRACTIONS = [
  {
    title: "Giant Jenga",
    line: "That block looks loose. Will the tower still be standing when you let go?",
    tag: "Activity Zone",
    color: "amber",
    img: IMAGES.giantJenga,
  },
  {
    title: "Life-Size Twister",
    line: "Left hand on yellow. Right foot on blue. Now try to keep a straight face.",
    tag: "Activity Zone",
    color: "teal",
    img: IMAGES.giantTwister,
  },
  {
    title: "Giant Connect 4",
    line: "Three in a row and one move to win. Did you spot what your opponent is building?",
    tag: "Activity Zone",
    color: "pink",
    img: IMAGES.giantConnect4,
  },
];

export const ZONES = [
  {
    name: "Activity Zone",
    line: "Pull a block, stretch for a colour or line up four in a row. Try Giant Jenga, Life-Size Twister and Giant Connect 4.",
    color: "coral",
    banners: ["Giant Jenga", "Life-Size Twister", "Giant Connect 4"],
    img: IMAGES.activityZone,
    href: null,
  },
  {
    name: "Board Games Zone",
    line: "Choose from 200+ games, from quick party rounds to strategy games that keep everyone guessing.",
    color: "teal",
    banners: ["200+ Games", "Party Games", "Strategy"],
    img: IMAGES.boardGames,
    href: null,
  },
  {
    name: "Grown-Up Zone",
    line: "Parents, it’s your turn. Bring a teammate and take on a few playful challenges of your own.",
    color: "pink",
    banners: ["Bring a rival", "Find a teammate", "Meet other parents"],
    img: IMAGES.grownUpZone,
    href: "#grown-up-zone",
  },
];

// Grown-Up Zone dedicated section.
export const GROWN_UP = {
  intro: [
    "You’ve spent years cheering from the sidelines. This time, hand the cheering over to the kids. Team up with a friend, challenge another parent or meet someone new over a quick game.",
    "Come as a couple, bring your gang or join in solo. The only question is who’s going to ask for a rematch first.",
  ],
  ways: [
    { title: "Bring a rival", line: "Pick the friend who always claims they let you win. Give them a chance to prove it.", color: "coral", emoji: "🔥" },
    { title: "Find a teammate", line: "Pair up for a challenge and find out who’s better at giving instructions and who’s better at ignoring them.", color: "teal", emoji: "🤝" },
    { title: "Meet the other parents", line: "You know each other from school pick-up. Now find out who gets competitive when the clock starts ticking.", color: "amber", emoji: "⏱" },
  ],
  activities: [
    { title: "Cup Stack Sprint", line: "Build a pyramid of cups and take it back down before your opponent finishes.", color: "teal" },
    { title: "Back-to-Back Sketch", line: "One player describes a picture. The other draws it without seeing it. Compare the results.", color: "coral" },
    { title: "Act It Out", line: "Get your team to guess the phrase before time runs out. No talking allowed.", color: "amber" },
  ],
};

// "More at Playtopia" secondary cards.
export const MORE_AT_PLAYTOPIA = [
  { title: "F1 Simulator", line: "Take the wheel and see who sets the fastest lap in your group.", color: "coral" },
  { title: "Pinball", line: "Keep the ball alive long enough to beat your best score.", color: "teal" },
  { title: "Foosball", line: "Pick a side and see who scores the winning goal.", color: "amber" },
  { title: "Food & Drinks", line: "Grab a bite between rounds while you plan your next move.", color: "lime" },
];

// Optional Sponsors Zone — partner-run stalls between rounds.
export const SPONSORS = {
  title: "Partner Play Zone",
  line: "Stop by our partners’ stalls for hands-on games and quick challenges between rounds.",
  img: IMAGES.sponsors,
  color: "purple",
};

export const PERSONAS = [
  { name: "The Strategist", line: "You’ve already planned your next three turns.", color: "teal", emoji: "♟" },
  { name: "The Competitor", line: "A friendly game still needs a scoreboard.", color: "coral", emoji: "🏆" },
  { name: "The Casual Player", line: "You came for one round. It’s been two hours.", color: "amber", emoji: "🎲" },
  { name: "The Grown-Up", line: "You came with the kids. Now they’re cheering you on.", color: "purple", emoji: "🎯" },
  { name: "The Family", line: "Kids versus parents. Winner picks the next game.", color: "pink", emoji: "👨‍👩‍👧‍👦" },
  { name: "The Explorer", line: "You go straight for the box you’ve never seen before.", color: "lime", emoji: "🔍" },
];

export const COMMUNITIES = [
  { k: "Pune", label: "Undri", color: "teal" },
  { k: "200+", label: "Board games", color: "amber" },
  { k: "All levels", label: "Beginners welcome", color: "lime" },
  { k: "7 hours", label: "Time to play", color: "purple" },
];

// Event-details counters. The first figure is clearly historical (1.0).
export const FOUNDATION = [
  { k: "1,000+", label: "First-edition attendees", color: "coral", historical: true },
  { k: "200+", label: "Board games", color: "teal" },
  { k: "7", label: "Hours of play", color: "purple" },
];
