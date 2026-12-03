export const siteConfig = {
    name: "Niklas Krogell",
    title: "Niklas Krogell | Software Developer",
    description: "My personal portfolio website showcasing my work and projects.",
    // url: "https://niklaskrogell.com",

    author: {
        name: "Niklas Krogell",
        github: "https://github.com/NiklasKrogell",
        linkedin: "https://www.linkedin.com/in/niklas-krogell-39b9b720b/",
        email: "niklas.krogell@gmail.com",
    },

    defaultlocale: "fi",
    locales: ["fi", "en"],

    nav: [
        { label: "Projektit", href: "/projects" },
        { label: "Blogi", href: "/blog" },
        { label: "Tietoa minusta", href: "/about" },
    ]
} as const;
