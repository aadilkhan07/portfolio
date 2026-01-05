import { Icons } from "@/components/icons";

export const DATA = {
  name: "Aadil Khan",
  initials: "AK",
  url: "https://aadilkhan.dev",
  location: "Remote",
  description:
    "Android Engineer crafting exceptional mobile experiences with Kotlin and Java. Passionate about clean architecture and AI-powered solutions.",
  about:
    "I am an Android Engineer specialized in Kotlin, Java, and  AI integration. I am dedicated to perpetual skill-building and consistently launching high-impact software that redefines mobile possibilities.",
  avatarUrl: "/AADIL-PFP.jpeg",
  experience: [
    {
      title: "Intern",
      company: "Educator App",
      companyUrl: "https://play.google.com/store/search?q=edutor&c=apps",
      location: "Remote",
      start: "Feb 2025",
      end: "May 2025",
      color: "bg-blue-500",
      logoUrl: "/edutorlogo.webp",
    },
    {
      title: "Intern",
      company: "Just New Designs",
      companyUrl: "",
      location: "Remote",
      start: "Aug 2025",
      end: "Dec 2025",
      color: "bg-purple-500",
      logoUrl: "/logoJND.webp",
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
    "Kotlin",
    "Java",
    "Python",
    "SQL",
    "JavaScript",
    "TypeScript",
    "Android SDK",
    "Android Studio",
    "Jetpack Compose",
    "Retrofit",
    "Dagger/Hilt",
    "Firebase",
    "Gradle",
    "React.js",
    "Node.js",
    "Prometheus",
    "Grafana",
    "Git",
    "PostgreSQL",
    "Docker",
  ],
  contact: {
    email: "shaikhaadilkhan01@gmail.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/aadilkhan07",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/shaikh-aadil-khan-4ab340244",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/aadilkhantwt",
        icon: Icons.x,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: "mailto:shaikhaadilkhan01@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
  projects: [
    {
      title: "Edutor App",
      href: "https://play.google.com/store/search?q=edutor&c=apps",
      dates: "2025",
      active: true,
      description:
        "Edutor App is an AI-powered mobile and web application designed for K-12 education.  helping students learn in a personalized and organized way.",
      technologies: [
        "Kotlin",
        "Android SDK",
        "Jetpack Compose",
        "Retrofit",
        "Dagger/Hilt",
        "AI Integration",
        "Firebase",
      ],
      links: [
        {
          type: "Play Store",
          href: "https://play.google.com/store/search?q=edutor&c=apps",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/edutorlogo.webp",
      video: "",
    },
    {
      title: "I Widgets App",
      href: "https://play.google.com/store/apps/details?id=com.jndapp.i.widgets.pack",
      dates: "2025",
      active: true,
      description:
        "Transform your Android home screen with iWidgets Pro, a premium collection of elegantly designed widgets built for customization and productivity.",
      technologies: ["Kotlin", "Java", "Jetpack Compose","XML", "Firebase"],
      links: [
        {
          type: "Play Store",
          href: "https://play.google.com/store/apps/details?id=com.jndapp.i.widgets.pack",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/iwidgetpic.webp",
      video: "",
    },
    {
      title: "Material Widgets App",
      href: "https://play.google.com/store/apps/details?id=com.jndapp.material.widgets.pack",
      dates: "2025",
      active: true,
      description:
        "This is the Material Expressive Version of the Everything Widgets. Every widget adapts its colors to your wallpaper, and seamlessly adjusts to dark and light mode—making your home screen always feel fresh, dynamic, and uniquely yours.",
      technologies: ["Kotlin", "Java", "Jetpack Compose", "XML","Firebase"],
      links: [
        {
          type: "Play Store",
          href: "https://play.google.com/store/apps/details?id=com.jndapp.material.widgets.pack",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/materialUI.webp",
      video: "",
    },
  ],
} as const;
