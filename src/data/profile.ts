export const profile = {
  name: "Muhammad Ehtisham",
  firstName: "Muhammad",
  lastName: "Ehtisham",
  role: "iOS Developer",
  location: "Lahore, Pakistan",
  email: "ehtishamsattar888@gmail.com",
  phone: "+92 324 8529976",
  phoneHref: "tel:+923248529976",
  linkedin: "https://www.linkedin.com/in/mohammadehtisham/",
  github: "", // TODO: add GitHub profile URL
  resume: "/resume.pdf",
  tagline:
    "I build production iOS apps in Swift & SwiftUI for a US healthcare product, and take apps from the first line of code to approval on the App Store and Google Play.",
};

export const stats = [
  { value: 2, suffix: "+", label: "Years building production iOS" },
  { value: 2, suffix: "", label: "Live healthcare apps for a US client" },
  { value: 4, suffix: "+", label: "Apps shipped to App Store & Play" },
  { value: 97, suffix: "th", label: "Percentile, HEC test for IT graduates" },
];

export const experience = [
  {
    role: "iOS Developer",
    company: "Softmatic Solutions",
    period: "Sep 2024 — Present",
    badge: "Promoted from Junior",
    points: [
      "One of a 3-person iOS team on two production apps for Amaze Health (US): the patient app and the staff-only Amaze Staff app.",
      "Built and maintained features in Swift and SwiftUI on an MVVM codebase with clean separation of views, view models and services.",
      "Integrated real-time calling with Twilio and Azure Communication Services.",
      "REST integrations with URLSession / Alamofire: request validation, error handling and Codable parsing.",
      "Fixed memory leaks and retain cycles with the Memory Graph Debugger and Instruments, and cut unnecessary SwiftUI re-renders.",
    ],
  },
  {
    role: "iOS Development Intern",
    company: "Softmatic Solutions",
    period: "Jul 2024 — Sep 2024",
    points: [
      "Built a Movie Discovery app (Alamofire, Core Data), an Expense Tracker (CRUD, filtering, sorting) and a real-time Weather app in SwiftUI.",
    ],
  },
  {
    role: "Mobile App Developer",
    company: "Freelance · Fiverr / Upwork",
    period: "2022 — Present",
    points: [
      "Delivered iOS and React Native apps for international clients, from development to release on App Store Connect and Google Play Console.",
      "Managed certificates, provisioning, TestFlight, subscriptions and in-app purchases, and resolved App Review rejections through to approval.",
    ],
  },
];

export type Project = {
  id: "amaze" | "orbpop" | "linguago" | "foodintel";
  title: string;
  kicker: string;
  description: string;
  tags: string[];
  accent: string;
  link?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    id: "amaze",
    title: "Amaze Health",
    kicker: "Healthcare · Production · US client",
    description:
      "Two production apps, one for patients and one for staff. I build features in SwiftUI + MVVM, real-time calling with Twilio & ACS, and keep it fast with Instruments.",
    tags: ["SwiftUI", "MVVM", "Combine", "Twilio", "ACS", "REST"],
    accent: "#34d399",
  },
  {
    id: "orbpop",
    title: "Orb Pop",
    kicker: "Game · iOS + Android",
    description:
      "A bubble-shooter game shipped to both stores. I handled both submissions, the RevenueCat in-app purchase setup and all store listing assets.",
    tags: ["App Store", "Google Play", "RevenueCat", "IAP"],
    accent: "#a78bfa",
  },
  {
    id: "linguago",
    title: "LinguaGo: AI Translator",
    kicker: "AI · App Store",
    description:
      "An AI translator for text, voice and camera input. Built and published to the App Store.",
    tags: ["Swift", "AI", "App Store Connect", "TestFlight"],
    accent: "#60a5fa",
  },
  {
    id: "foodintel",
    title: "FoodIntel",
    kicker: "Health · Google Play",
    description:
      "A food and nutrition insights app. Built and published on Google Play.",
    tags: ["React Native", "Expo", "Google Play Console"],
    accent: "#fb923c",
  },
];

export const otherWork = [
  {
    title: "Devpenn",
    meta: "Final Year Project · 2023–24",
    text: "An EdTech platform on the MERN stack with admin tools for users and courses, and personalised learning for students.",
    tags: ["MongoDB", "Express", "React", "Node"],
  },
  {
    title: "Jobvista",
    meta: "Web platform",
    text: "A recruiter and job-seeker platform built with React, Tailwind, Flask and MongoDB.",
    tags: ["React", "Tailwind", "Flask"],
  },
  {
    title: "The Store",
    meta: "E-commerce",
    text: "A React + Redux store with a cart and checkout flow.",
    tags: ["React", "Redux"],
  },
  {
    title: "SwiftUI Lab",
    meta: "Internship builds",
    text: "Movie Discovery (Alamofire + Core Data), Expense Tracker and a real-time Weather app.",
    tags: ["SwiftUI", "Core Data", "Alamofire"],
  },
];

export const skillRows = [
  ["Swift", "SwiftUI", "UIKit", "Combine", "Core Data", "URLSession", "Alamofire", "Twilio", "Azure Communication Services"],
  ["MVVM", "Clean Architecture", "SOLID", "Xcode", "Instruments", "SPM", "Git", "App Store Connect", "TestFlight", "RevenueCat", "Google Play Console"],
  ["React Native", "Expo", "JavaScript", "MERN", "C", "C++", "SQL"],
];

export const education = [
  { title: "BS Information Technology", place: "Faculty of Computing & IT", period: "2020 — 2024", detail: "CGPA 3.30" },
  { title: "Intermediate", place: "Punjab Group of Colleges, Lahore", period: "2018 — 2020", detail: "90%" },
];

export const award = {
  title: "HEC Centralized Test for IT Graduates 2023",
  detail: "Rank 227 · 97th percentile",
};
