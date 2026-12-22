export const experience = [
  {
    date: "11/2026 — Present",
    role: "Software Developer",
    org: "Y Generation Systems · Karachi",
    desc: "Develop a restaurant POS, inventory, and accounts platform using React, Electron, and .NET APIs on SQL Server. Redesigned order booking, payment, order recall, and call-center screens; built inventory and finance reports; added QR-based customer feedback.",
    projects: [
      { title: "Merchant App (Flutter)", desc: "Sales dashboard, order acceptance, and menu management for restaurant owners." },
      { title: "Rider App (Flutter)", desc: "Delivery app with a pickup flow, Google Maps routing, and order notifications." },
      { title: "Waiter Order Taking App (Flutter)", desc: "Tableside ordering with add-ons, sent straight to the kitchen." },
      { title: "Consumer App (Flutter)", desc: "Food ordering app with vouchers, loyalty points, and checkout." },
      { title: "Restaurant Web Ordering (Next.js)", desc: "Contributed a privacy policy page that adapts to each restaurant's domain." },
    ],
  },
  {
    date: "01/2024 — 05/2026",
    role: "React Native Developer",
    org: "Tech Adviser Pvt Ltd · Karachi",
    desc: "Design, develop, and deploy cross-platform mobile applications using Expo and React Native CLI across the full development lifecycle. Integrated REST APIs, managed state with Redux, and tested, debugged, and optimized performance across Android and iOS.",
    projects: [
      { title: "Doctor Appointment App (Expo)", desc: "Booking platform for patients to find doctors, schedule visits, manage profiles, and receive notifications." },
      { title: "Time Management App (CLI)", desc: "Productivity app with task planning, reminders, activity analytics, and custom themes." },
      { title: "PakThekedaar (CLI)", desc: "Construction and contractor marketplace, published on the Google Play Store." },
      { title: "ReveloVox - Stress Checker", desc: "Health and wellness app, published on the Google Play Store." },
      { title: "See Application (Kotlin)", desc: "Native Android app improving accessibility by analyzing eye prescriptions and adjusting font size, brightness, and visual settings." },
    ],
  },
  {
    date: "03/2023 — 12/2023",
    role: "Freelance Mobile App Developer",
    org: "Self-Employed · Karachi",
    desc: "Delivered end-to-end mobile solutions for clients using React Native and native Android, plus various mini-projects covering UI development, API integration, and backend coordination.",
    projects: [
      { title: "Café App", desc: "Food ordering platform for browsing menus and placing pickup/delivery orders." },
      { title: "Barber Appointment App", desc: "Booking system for scheduling and managing appointments." },
    ],
  },
  {
    date: "01/2021 — 05/2022",
    role: "Junior Software Developer — Java/Kotlin",
    org: "Sybrid, A Lakson Group Company · Karachi",
    desc: "Started as an intern and transitioned to full-time, contributing to Store Perfect, a field-force automation app used by Colgate-Palmolive. Maintained and supported the Android application, debugged issues, and developed features using Kotlin and Java in collaboration with senior developers and QA teams.",
  },
];

export const education = [
  {
    date: "Graduated 2021",
    role: "Bachelor of Science: Computer Science",
    org: "Federal Urdu University of Arts, Science & Tech · Karachi",
    desc: "GPA: 3.2",
  },
  {
    date: "2022",
    role: "Android Developer Certification",
    org: "Google / Coursera",
    desc: "Advanced certification covering Jetpack Compose, Kotlin Coroutines, and modern Android architecture.",
  },
  {
    date: "2023",
    role: "React Native Advanced Course",
    org: "Meta / Udemy",
    desc: "Deep dive into performance optimization, native modules, and the New Architecture.",
  },
];

export const skills = [
  { name: "React Native", pct: 65 },
  { name: "Flutter", pct: 70 },
  { name: "TypeScript", pct: 60 },
  { name: "Kotlin", pct: 65 },
  { name: "Jetpack Compose", pct: 70 },
  { name: "Reanimated", pct: 75 },
  { name: "Firebase", pct: 80 },
  { name: "REST APIs", pct: 90 },
  { name: "CI/CD", pct: 70 },
  { name: "Redux", pct: 80 },
  { name: "React.js", pct: 75 },
];

export const stats = [
  { num: "3+", lbl: "Years RN Experience" },
  { num: "10+", lbl: "Completed Projects" },
  { num: "2+", lbl: "Years Kotlin/Android" },
  { num: "8+", lbl: "Happy Clients" },
];

// Born November 1996 (getMonth() is 0-based, so 10 = November)
const today = new Date();
const age = today.getFullYear() - 1996 - (today.getMonth() < 10 ? 1 : 0);

export const personalInfo = [
  { label: "Full Name", value: "Haseeb Mughal" },
  { label: "Age", value: `${age} Years` },
  { label: "Residence", value: "Karachi, Sindh" },
  { label: "Phone", value: "+92 305 2114394" },
  { label: "Nationality", value: "Pakistani" },
  { label: "Email", value: "haseebmughalmsb@gmail.com", href: "mailto:haseebmughalmsb@gmail.com" },
  { label: "Languages", value: "Urdu, English" },
];
