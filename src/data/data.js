export const emails = ["Contact@iqbalhossain.codes", "princesourov41@gmail.com"];
export const github = "https://github.com/princesourov";
export const socials = {
  GitHub: github,
  LinkedIn: "https://www.linkedin.com/in/iqbal-hossain-sourov",
  Instagram: "https://www.instagram.com/sourovsphere/",
  Facebook: "https://www.facebook.com/AIHS.PrinceM",
};

export const projects = [
  {
    id: "hisab",
    title: "Hisab",
    category: "Personal finance",
    platform: "Android",
    repo: "Amar-Taka",
    accent: "#a9e1c2",
    ink: "#056649",
    summary: "A single ledger for cash, mobile wallets and money owed.",
    description:
      "Moving money from a bank account to bKash shouldn’t count as spending. I built Hisab to keep transfers, purchases and repayments distinct, with a local ledger that works offline.",
    tech: ["Kotlin", "Room", "ViewModel", "XML"],
    features: [
      "Separate balances for cash, bank accounts and mobile wallets",
      "Budgets, savings goals and recurring entries",
      "Reports by period and category with CSV export",
    ],
    tryIt: "Log a sample bus fare and watch the balance and spending update.",
  },
  {
    id: "nestify",
    title: "Nestify",
    category: "Order management",
    platform: "Android",
    repo: "Nestify",
    accent: "#ffc9a8",
    ink: "#b24118",
    summary: "An order desk for a home décor business, from sale to delivery.",
    description:
      "For a small shop, the details of an order often start in a chat. Nestify brings the items, delivery charge and customer details into one order that the seller can track.",
    tech: ["Kotlin", "Firebase", "Hilt", "RecyclerView"],
    features: [
      "Order entry with item and delivery costs",
      "Order tracking and customer details",
      "Dashboard summaries and investment records",
    ],
    tryIt: "Change the mirror quantity to recalculate the order total.",
  },
  {
    id: "blood",
    title: "KPI Blood Bond",
    category: "Community",
    platform: "Android",
    repo: "Blood-Bond-KPI",
    accent: "#ffb7c6",
    ink: "#ba2442",
    summary: "Find registered donors and share blood requests on campus.",
    description:
      "I built this college project to make donor searches more direct. Students can look up a blood group, see donor profiles and post requests in a shared feed.",
    tech: ["Kotlin", "Firebase", "MVVM", "Hilt"],
    features: [
      "Donor registration with Firebase Authentication",
      "Donor search by blood group",
      "A live feed of requests and personal request history",
    ],
    tryIt: "Choose a blood group to filter the fictional donor list.",
  },
  {
    id: "kotha",
    title: "Kotha",
    category: "Messaging",
    platform: "Android",
    repo: "Kotha",
    accent: "#b0d0ff",
    ink: "#2459ca",
    summary: "A real-time chat app for one-to-one conversations.",
    description:
      "Kotha connects a user directory to private conversations. I worked on synchronizing the two sides of a chat and keeping the latest message easy to find.",
    tech: ["Kotlin", "Firebase", "RecyclerView"],
    features: [
      "Account registration and sign-in",
      "User profiles and conversation history",
      "Real-time messages with latest message previews",
    ],
    tryIt: "Choose a quick reply to add it to the sample conversation.",
  },
  {
    id: "tasks",
    title: "Task Manager",
    category: "Productivity",
    platform: "Android",
    repo: "Task-Manager-App",
    accent: "#cec0ff",
    ink: "#6748be",
    summary: "A lightweight daily planner that works without a connection.",
    description:
      "Task Manager keeps the next deadline visible even when the phone is offline. I used Room for local storage and a RecyclerView list to present tasks by due date.",
    tech: ["Kotlin", "Room", "RecyclerView"],
    features: [
      "Create and edit tasks with deadlines",
      "Due-date ordering and completion status",
      "Local storage and a confirmation before deletion",
    ],
    tryIt: "Check off tasks to change the progress for the day.",
  },
  {
    id: "maiq",
    title: "MAIQ Store",
    category: "E-commerce",
    platform: "Web",
    repo: "maiq-store",
    accent: "#e5d7b9",
    ink: "#755235",
    summary: "A home décor storefront with a companion admin dashboard.",
    description:
      "I built both sides of a home décor store in React. Customers can browse by category and save a wishlist, while the shop can manage products and orders in a separate workspace.",
    tech: ["React", "Vite", "JavaScript"],
    features: [
      "Search, filters and product discovery",
      "Wishlist, shopping cart and cash-on-delivery checkout",
      "Catalog, stock and order management for the seller",
    ],
    tryIt: "Add sample items to see the basket total. No orders are placed.",
  },
  {
    id: "adda-jomuk",
    title: "Adda Jomuk",
    category: "Social & party games",
    platform: "Web",
    repo: "adda-jomuk",
    liveUrl: "https://addajomuk.vercel.app/",
    accent: "#ffdf80",
    ink: "#983145",
    summary: "Bangla party games and a shared live billboard for 2–12 friends.",
    description:
      "I built Adda Jomuk to turn a gathering of friends into an interactive game night. Alongside Bangla party games, a playful poster maker lets friends take over a shared billboard and save or share their posters.",
    tech: ["JavaScript", "Firebase", "HTML5", "CSS3"],
    features: [
      "Truth or Dare, group voting and a five-second challenge",
      "Three extra games: mock court, anonymous replies and humorous sales pitches",
      "Live billboard with photo posters, sharing and a six-post hall of fame",
      "Animated transitions, sound feedback and responsive layouts",
    ],
    tryIt: "Choose a game to see a sample Bangla prompt. This preview does not post to the live billboard.",
  },
];

export const moreWork = [
  [
    "Infinitum Amorem",
    "A shared photo journal for couples to keep memories and important dates together.",
    ["Kotlin", "Firebase", "Glide"],
  ],
  ["Money Tracker", "A personal spending log with charts and category filters.", ["Kotlin", "Room"]],
  [
    "Weather App",
    "An API-driven forecast with temperature, humidity and sunrise times.",
    ["Kotlin", "REST API"],
  ],
];

export const journey = [
  {
    type: "Development",
    title: "Independent Android developer",
    place: "Dhaka, Bangladesh",
    body: "I build and maintain apps for personal finance, order tracking and campus communities.",
    logo: "/favicon.svg",
    url: "#projects",
  },
  {
    type: "Training",
    title: "Android app development",
    place: "Creative IT Institute, Dhaka",
    body: "Industrial attachment focused on Android development with Kotlin.",
    logo: "/institutes/creative-it.webp",
    url: "https://www.creativeitinstitute.com/",
  },
  {
    type: "University",
    title: "B.Sc. in Computer Science & Engineering",
    place: "Bangladesh University of Business and Technology",
    body: "Currently studying at BUBT and participating in the university IT Club.",
    logo: "/institutes/bubt.webp",
    url: "https://www.bubt.edu.bd/",
  },
  {
    type: "Diploma",
    title: "Diploma in Engineering",
    place: "Kurigram Polytechnic Institute",
    body: "Computer Science & Technology",
    logo: "/institutes/kurigram.jpg",
    url: "https://kurigram.polytech.gov.bd/",
  },
];
