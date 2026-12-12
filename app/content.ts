const projects = [
  {
    demo: true,
    live: "",
    title: "School Management System",
    stack: "Java · Swing · JDBC · H2",
    description:
      "A desktop app for registering students and managing school records.",
    repo: "https://github.com/boss-vinci" + "/SchoolManagementSystem",
  },
  {
    demo: false,
    live: "#home",
    title: "Personal Portfolio",
    stack: "Next.js · TypeScript · Three.js",
    description:
      "The site you’re exploring, with a custom 3D sculpture and a private enquiry form.",
    repo:
      process.env.NEXT_PUBLIC_PORTFOLIO_REPO ??
      "https://github.com/boss-vinci/Portfolio",
  },
];
export const defaults = {
  title: "Web & App Developer | Digital Experience Creator",
  available: true,
  resume: "",
  projects,
  bio: "I’m Vincent, a software engineering student at NIIT in Port Harcourt. Building a school management system taught me how a simple registration form connects to a database. Now I’m exploring how motion, typography and responsive layouts can make everyday tasks feel intuitive.\n\nI’m working towards building full-stack products for businesses and brands, from the first sketch to the final release.",
  skills: [
    ["Languages", "HTML5, CSS, JavaScript, TypeScript, Java, Python"],
    [
      "Web & mobile",
      "React, Next.js, Tailwind CSS, Node.js, React Native, Expo",
    ],
    ["Design & motion", "Figma, Photoshop, Framer Motion, Three.js"],
    ["Development", "Git, GitHub, VS Code, Vercel, Maven, JDBC, H2"],
  ],
};
export type Content = typeof defaults;
