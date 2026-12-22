import pakThekedaarImg from "../assets/pakthekedaarImg.png";
import reveloVoxImg from "../assets/ReveloVoxImg.png";
import seeImg from "../assets/see.png";
import ygenLogo from "../assets/ygen.png";
import eatxImg from "../assets/Eatx_Project.png";
import merchantImg from "../assets/eatxmerchant.webp";
import riderImg from "../assets/rider.webp";

// Show the whole logo instead of cropping it to fill the frame.
const logoStyle = { objectFit: "contain", background: "#fff" };

export const categories = ["All", "Mobile Apps", "Web Apps", "Android Native", "UI Design"];

export const projects = [
  {
    id: "Pakthekedaar",
    title: "PakThekedaar",
    company: "Tech Adviser Pvt Ltd",
    category: "Mobile Apps",
    summary:
      "Pakistan's digital marketplace for building materials and industrial supplies.",
    description:
      "PakThekedaar is a smart procurement platform that simplifies how contractors, builders, homeowners, and industrial buyers source construction materials and tools. Browse and request quotations for steel, cement, tiles, plumbing, electrical items, paints, chemicals, hardware, safety gear, and industrial tools — all in one app. Built with React Native and Redux, backed by a REST API layer for catalog, quotation, and order management.",
    tags: ["React Native", "JavaScript", "Redux", "REST API"],
    image: pakThekedaarImg,
    github: "",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.pakthekedaar",
  },
  {
    id: "ReveloVox",
    title: "ReveloVox — Stress Checker",
    company: "Tech Adviser Pvt Ltd",
    category: "Mobile Apps",
    summary:
      "Discover your emotional balance with ReveloVox, your personal AI-powered stress level detector.",
    description:
      "ReveloVox is an innovative app that uses AI to help you understand and manage your stress levels. By analyzing your voice patterns and other biometric data, it provides insights into your emotional state and offers personalized recommendations for stress reduction. Built in TypeScript on React Native, with Gemini AI driving the analysis layer and Firebase handling auth and result history.",
    tags: ["React Native", "TypeScript", "Firebase", "Gemini AI"],
    image: reveloVoxImg,
    github: "",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.stresschecker",
  },
  {
    id: "See",
    title: "See — Adapt Your Screen",
    company: "Native Android",
    category: "Android Native",
    summary:
      "An accessibility app that uses AI to optimize screen settings for better readability and less eye strain.",
    description:
      "Struggling to read small text, adjust to bright screens, or see content clearly? See is an accessibility tool designed to make your device screen easier to read and more comfortable to use. Whether you're shopping on Amazon, watching a series on Netflix, or scrolling social media, See helps your device adapt to you. Built natively in Kotlin with Jetpack Compose and Firebase.",
    tags: ["Native Android", "Kotlin", "Firebase", "Jetpack Compose"],
    image: seeImg,
    github: "",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.techadwiser.see",
  },
  {
    id: "EatX By Y Generation Systems",
    title: "EatX By Y Generation Systems",
    company: "Y Generation Systems",
    category: "Web Apps",
    summary:
      "A web platform for running restaurants: point of sale, inventory, accounts, and reporting.",
    description:
      "A React web app that restaurants use for order booking, payments, inventory, and accounts, also packaged with Electron for POS terminals. It runs on .NET APIs and SQL Server. I redesigned the order booking, payment, order recall, and call-center screens, built inventory and finance reports, worked on the inventory dashboard and its APIs, and added QR-based customer feedback on receipts.",
    tags: ["React.js", "Electron", ".NET", "SQL Server"],
    image: eatxImg,
    imageStyle: { objectFit: "contain", aspectRatio: "auto" },
    github: "",
    playStoreUrl: "",
    liveUrl: "",
  },
  {
    id: "Merchant-App",
    title: "Merchant App",
    company: "Y Generation Systems",
    category: "Mobile Apps",
    summary:
      "A restaurant owner's app for tracking sales, orders, and branch performance from a phone.",
    description:
      "A Flutter app that gives restaurant owners a live view of their business, connected to the company's POS platform. The dashboard shows sales KPIs, charts, top products, and top customers, with date and branch filters. Merchants can also accept or decline orders and manage their menu. I redesigned the dashboard and order screens, added skeleton loading, and fixed reporting and order-status issues.",
    tags: ["Flutter", "Dart", "GetX", "REST API"],
    image: merchantImg,
        imageStyle: { objectFit: "cover", aspectRatio: "auto" },
    github: "",
    playStoreUrl: "",
    liveUrl: "",
  },
  {
    id: "Rider-App",
    title: "Rider App",
    company: "Y Generation Systems",
    category: "Mobile Apps",
    summary:
      "A delivery app that takes riders from order assignment to pickup and drop-off.",
    description:
      "A Flutter app for restaurant delivery riders. Riders receive assigned orders, accept them, follow a pickup flow, and see the route from the restaurant to the customer on Google Maps. It also includes order history and a performance screen with charts. I worked on the redesigned interface, the pickup flow and slide-to-confirm action, the maps integration, and order notifications.",
    tags: ["Flutter", "Dart", "Bloc", "Google Maps"],
    image: riderImg,
    imageStyle: { objectFit: "cover", aspectRatio: "auto" },
    github: "",
    playStoreUrl: "",
    liveUrl: "",
  },
  {
    id: "Waiter-Order-Taking-App",
    title: "Waiter Order Taking App",
    company: "Y Generation Systems",
    category: "Mobile Apps",
    summary:
      "A tableside ordering app that lets waiters send orders straight to the kitchen.",
    description:
      "A Flutter app for dine-in service, connected to the restaurant POS. Waiters pick a table, build an order with add-ons, send it to the kitchen, and review order history and details. I fixed problems with sending orders to the kitchen and improved the order cards, add-on display, order numbering, and order history.",
    tags: ["Flutter", "Dart", "GetX", "REST API"],
    image: ygenLogo,
    imageStyle: logoStyle,
    github: "",
    playStoreUrl: "",
    liveUrl: "",
  },
  {
    id: "Consumer-App",
    title: "Consumer App",
    company: "Y Generation Systems",
    category: "Mobile Apps",
    summary:
      "A food ordering app for restaurant customers, with vouchers and loyalty points.",
    description:
      "A Flutter app that lets customers choose a branch, browse the menu, customize items, and place orders. It includes a cart with vouchers and loyalty points, delivery addresses, checkout, order history, rewards, and feedback. I redesigned the app's screens from onboarding to checkout and fixed layout, loading, and performance issues.",
    tags: ["Flutter", "Dart", "GetX", "REST API"],
    image: ygenLogo,
    imageStyle: logoStyle,
    github: "",
    playStoreUrl: "",
    liveUrl: "",
  },
  {
    id: "Web-Ordering",
    title: "Restaurant Web Ordering",
    company: "Y Generation Systems",
    category: "Web Apps",
    summary:
      "An online ordering website that serves multiple restaurant brands from one codebase.",
    description:
      "A Next.js website where customers order online, with each restaurant's branding and menu loaded from its domain. I contributed a dynamic privacy policy page that adapts to the restaurant being viewed, linked it from the footer, and fixed configuration errors in the local setup.",
    tags: ["Next.js", "TypeScript", "Redux", "REST API"],
    image: ygenLogo,
    imageStyle: logoStyle,
    github: "",
    playStoreUrl: "",
    liveUrl: "",
  },
  {
    id: "Doctor-Appointment-App",
    title: "Appoint Me",
    company: "Tech Adviser Pvt Ltd",
    category: "Mobile Apps",
    summary:
      "A mobile app that allows users to book appointments with doctors, view their medical history, and receive reminders for upcoming appointments.",
    description:
      "A complete healthcare booking experience built with React Native. Patients can search for doctors by specialty, view live availability, book or reschedule appointments, and keep a running history of their visits. Push notifications handle appointment reminders, and Firebase powers authentication and real-time slot syncing so two patients can never claim the same slot.",
    tags: ["React Native", "JavaScript", "Firebase"],
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHUVuR4n-IHW2oIIIF1XWuLViFGM982n5WQ-ZcfMIs3tQlt20iGvPFKSA&s=10",
    github: "",
    playStoreUrl: "",
    liveUrl: "",
  },
  {
    id: "Time-Management-App",
    title: "Time Management App",
    company: "Tech Adviser Pvt Ltd",
    category: "Mobile Apps",
    summary:
      "A productivity app for planning tasks, tracking focus sessions, and reviewing where the day actually went.",
    description:
      "A productivity companion built with Expo and React Native. Users plan their day into time blocks, run focus sessions with a built-in timer, and review weekly analytics showing how their hours were distributed across projects. State is managed with Redux and synced through a REST API so plans follow the user across devices.",
    tags: ["React Native", "Expo", "Redux", "REST API"],
    image:
      "https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=800&q=80",
    github: "",
    playStoreUrl: "",
    liveUrl: "",
  },
  {
    id: "Gofit",
    title: "Gofit",
    company: "Personal Project",
    category: "Mobile Apps",
    summary:
      "A fitness app that lets you book an appointment with any gym in your area.",
    description:
      "Gofit is a comprehensive fitness app that allows users to book appointments with gyms in their area, track their workouts, and monitor their progress over time. Written in TypeScript with Firebase for authentication, gym listings, and booking records.",
    tags: ["React Native", "TypeScript", "Firebase"],
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_-0sf3U2NFU_HbUwVEP5FTxT9K4gMvaNW6MJrrGeThA&s=10",
    github: "",
    playStoreUrl: "",
    liveUrl: "",
  },
  {
    id: "Cafe-App",
    title: "Café App",
    company: "Freelance",
    category: "Mobile Apps",
    summary:
      "A food ordering app for a local café — browse the menu, customize items, and place orders from the table.",
    description:
      "A freelance build for a local café. Customers browse a live menu, customize drinks and meals, add them to a cart, and place an order without waiting for a server. The kitchen side receives orders in real time. Built end to end with React Native and Firebase, including the menu CMS the owner uses to update pricing.",
    tags: ["React Native", "Firebase", "UI Design"],
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
    github: "",
    playStoreUrl: "",
    liveUrl: "",
  },
  {
    id: "Barber-Appointment-App",
    title: "Barber Appointment App",
    company: "Freelance",
    category: "Mobile Apps",
    summary:
      "A scheduling app for barbershops — pick a barber, pick a slot, get a reminder.",
    description:
      "A scheduling app built for a barbershop chain. Clients choose a branch, pick a specific barber, and book an open slot; the shop gets a daily agenda view. Includes reminder notifications to cut down on no-shows, and a simple admin screen for managing barber availability.",
    tags: ["React Native", "Redux", "REST API"],
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80",
    github: "",
    playStoreUrl: "",
    liveUrl: "",
  },
  {
    id: "Store-Perfect",
    title: "Store Perfect",
    company: "Sybrid — A Lakson Group",
    category: "Android Native",
    summary:
      "Field-force automation app used by Colgate-Palmolive sales teams across their retail network.",
    description:
      "An enterprise field-force automation app used by Colgate-Palmolive representatives to log store visits, capture shelf data, and sync orders from the field. I maintained and supported the Android application, debugged production issues, and developed new features in Kotlin and Java alongside senior developers and QA teams.",
    tags: ["Native Android", "Kotlin", "Java", "Enterprise"],
    image:
      "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=800&q=80",
    github: "",
    playStoreUrl: "",
    liveUrl: "",
  },
];
