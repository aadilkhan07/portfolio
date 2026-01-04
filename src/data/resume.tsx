import { Icons } from "@/components/icons";

export const DATA = {
  name: "Saeed Saiyed",
  initials: "SS",
  url: "https://webmind.buzz",
  location: "Remote",
  description: "Learning and building. Always exploring new tech to create cool things.",
  about:"I'm a full-stack developer who loves building cool stuff with MERN, Next.js, and AI tools. Always learning, always shipping awesome projects.",
  avatarUrl: "/pfp.jpg",
  experience: [
    {
      title: "Freelance Full-Stack Developer",
      company: "Antarnaa",
      companyUrl: "https://antarnaa.com",
      location: "Remote",
      start: "Mar 2025",
      end: "Sep 2025",
      color: "bg-blue-500",
    },
  ],
  education: [
    {
      school: "Hemchandracharya North Gujarat University",
      degree: "BCA",
      subtitle: "Computer Applications",
      start: "2022",
      end: "2025",
      logoUrl: "/collegesvg.jpeg", // Replace with your university logo if available
      note: "",
    },
    // Example for dropped out:
    // {
    //   school: "Mumbai University",
    //   degree: "Electronics & Telecommunication",
    //   subtitle: "",
    //   start: "2022",
    //   end: "2025",
    //   logoUrl: "/mumbai.png",
    //   note: "(Dropped out)",
    // },
  ],
  skills: [
    "MongoDB",
    "Express.js",
    "React.js",
    "Node.js",
    "Next.js",
    "LangChain",
    "VectorDB",
    "TailwindCSS",
    "Typescript",
    "Git"
  ],
  contact: {
    email: "saeedsaiyed518@gmail.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/saeedsaiyed01",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/saeed-saiyed-62ba9a253/",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/saeedsaiyedtwt",
        icon: Icons.x,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: "mailto:saeedsaiyed518@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
  projects: [
    {
      title: "Clipbox",
      href: "https://tryclipbox.vercel.app/",
      dates: "2026",
      active: true,
      description:
        "A modern, full-stack video processing application built with React, Next.js, Node.js, and TypeScript. Transform your videos with custom backgrounds, aspect ratios, zoom levels, and border radius effects through an intuitive web interface.",
      technologies: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
        "Next.js",
        "Multer",
        "ffmpeg",
        "Redis" ,
      ],
      links: [
        {
          type: "Clipbox",
          href: "https://tryclipbox.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/clipbox.png",
      video: "",
    },
    {
      title: "WebMind",
      href: "https://webmind.buzz",
      dates: "2025",
      active: true,
      description:
        "AI-powered platform built with MERN stack, LangChain, and VectorDB. Designed for seamless knowledge management and smart search.",
      technologies: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
        "Next.js",
        "LangChain",
        "VectorDB",
        "TailwindCSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://webmind.buzz",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/saeedsaiyed01/WebMind",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "https://web-mind.vercel.app/video.mp4",
    },
    {
      title: "PayLink",
      href: "https://payment-app--nine.vercel.app/",
      dates: "2025",
      active: true,
      description:
        "A payment application built with the MERN stack, featuring SVG-based captcha and PDF generation for receipts.",
      technologies: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
        "svg-captcha",
        "pdfkit",
      ],
      links: [
        {
          type: "Website",
          href: "https://payment-app--nine.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/payment.jpg",
      video: "",
    },
   
    
  ],
} as const;
