export interface Project {
  id: string;
  name: string;
  shortDescription: string;
  image: string;
  techStack: string[];
  description: string;
  liveLink: string;
  githubLink: string;
  challenges: string[];
  improvements: string[];
}

export const projects: Project[] = [
  {
    id: "edunexus",
    name: "EduNexus",
    shortDescription:
      "A team-built school management platform connecting administrators, teachers, students, and parents in one digital ecosystem.",
    image: "/edunexus.png",
    techStack: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "Prisma",
      "Better Auth",
    ],
    description:
      "EduNexus is a team project: a school management platform designed to simplify administration and support academic engagement. It brings together tools for school operations, student progress, attendance, courses, and communication, with dedicated access points for administrators, teachers, and students. The application is built with Next.js and TypeScript, backed by an Express.js API and MongoDB with Prisma, and uses Better Auth for authentication.",
    liveLink: "https://school-management-system-psi-ten.vercel.app/",
    githubLink: "https://github.com/Tah56/school-management-system",
    challenges: [
      "Integrating SSLCommerz payment initiation, success/fail/cancel callbacks, IPN, and server-side validation.",
      "Handling duplicate payments, pending or abandoned sessions, and late-fine calculations reliably.",
      "Building role-based access for administrators, teachers, and students with shared dashboard workflows.",
    ],
    improvements: [
      "Add more detailed reporting and analytics for school administrators.",
      "Expand receipt history, notifications, and academic document workflows.",
    ],
  },
  {
    id: "loop-market",
    name: "Loop Market",
    shortDescription:
      "A sustainable marketplace with a user dashboard and admin panel for buying and selling pre-owned goods.",
    image: "/loop-market.png",
    techStack: [
      "Next.js",
      "JavaScript",
      "Node.js",
      "Express",
      "MongoDB",
    ],
    description:
      "Loop Market is a sustainable marketplace where people can buy and sell pre-owned products in a trusted community. It includes a user dashboard for managing listings, orders, and profile activity, plus an admin panel for overseeing products, users, and overall marketplace operations. Users can browse listings, post items for sale, and complete deals while supporting a more eco-friendly way of shopping. The app is built with a Next.js frontend and a Node.js/Express backend powered by MongoDB.",
    liveLink: "https://loop-market-iota.vercel.app/",
    githubLink: "https://github.com/Tah56/loop-market",
    challenges: [
      "Building a marketplace flow for browsing, filtering, listing, and managing products.",
      "Connecting the Next.js frontend with an Express REST API and MongoDB data.",
      "Building a responsive UI that works well on both mobile and desktop.",
    ],
    improvements: [
      "Improve analytics and reporting inside the admin panel.",
      "Add more dashboard insights for sellers (views, sales, and earnings).",
      "Add order tracking and in-app messaging between buyers and sellers.",
      "Connect a real payment system for secure checkout.",
    ],
  },
  {
    id: "furhome",
    name: "FurHome",
    shortDescription:
      "A pet adoption platform for browsing pets, submitting adoption requests, and managing listings.",
    image:
      "https://via.placeholder.com/1200x600/7C3AED/FFFFFF?text=FurHome+Pet+Adoption",
    techStack: [
      "Next.js",
      "JavaScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
    ],
    description:
      "FurHome is a responsive pet adoption platform built for Bangladesh. Users can search and filter pets, submit adoption requests, list pets for adoption, and manage listings and incoming requests through a dashboard. The application connects a MongoDB database to Node.js REST APIs and implements full CRUD workflows.",
    liveLink: "https://furhome-five.vercel.app",
    githubLink: "https://github.com/Tah56/furhome",
    challenges: [
      "Building clear search and filtering workflows for pets with different species, breeds, locations, and genders.",
      "Creating and managing adoption requests for both adopters and pet owners.",
      "Connecting MongoDB data to REST APIs and keeping responsive UI states consistent.",
      "Implementing protected dashboard workflows and user-facing CRUD operations.",
    ],
    improvements: [
      "Add richer pet profiles and image galleries.",
      "Improve adoption request notifications and status tracking.",
      "Expand moderation tools and profile verification.",
    ],
  },
];

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
