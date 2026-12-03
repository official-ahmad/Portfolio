export const PROJECTS = [
  {
    title: "Rental Property Management",
    desc: "A rental platform for publishing property listings and managing tenant records.",
    tags: ["React", "Node", "Express", "MongoDB"],
    category: "Full Stack",
    featured: true,
    image: "/rentify.png",
    link: "https://www.rentify.software/",
    sourceLinks: [
      {
        label: "Frontend",
        link: "https://github.com/official-ahmad/Rental-Management-Front-End-",
      },
    ],
  },
  {
    title: "SkillHub",
    desc: "A platform for connecting learners with skill development resources and courses.",
    tags: ["React", "Node", "Express", "MongoDB"],
    category: "Full Stack",
    featured: true,
    image: "/skillhub.png",
    link: "https://auskillhub.tech/",
    sourceLinks: [
      {
        label: "Frontend",
        link: "https://github.com/official-ahmad/Skill-Hub",
      },
    ],
  },
  {
    title: "Student Management System",
    desc: "A student management app for organizing student records and academic performance.",
    tags: ["React", "Node", "Express", "MongoDB"],
    category: "Full Stack",
    featured: true,
    image: "/student.png",
    link: "https://student-grading-front-end.vercel.app/",
    sourceLinks: [
      {
        label: "Frontend",
        link: "https://github.com/official-ahmad/Student-Grading-FrontEnd",
      },
      {
        label: "Backend",
        link: "https://github.com/official-ahmad/Student-Grading-BackEnd",
      },
    ],
  },
  {
    title: "Client Registration API",
    desc: "A REST API for client registration with request validation and authentication.",
    tags: ["Node", "Express", "MongoDB"],
    category: "APIs",
    featured: true,
    image: "/Client.png",
    link: "https://client-registry-services.vercel.app/",
    sourceLinks: [
      {
        label: "Frontend",
        link: "https://github.com/official-ahmad/Client-registry-FrontEnd",
      },
      {
        label: "Backend",
        link: "https://github.com/official-ahmad/Client-registry-BackEnd",
      },
    ],
  },

  {
    title: "MERN E-commerce Store",
    desc: "A MERN storefront that loads product data asynchronously from an API.",
    tags: ["React", "Node", "Express", "MongoDB"],
    category: "Full Stack",
    featured: true,
    image: "/daraz.png",
    link: "https://daraz-phi.vercel.app/",
    sourceLinks: [
      {
        label: "Frontend",
        link: "https://github.com/official-ahmad/Daraz",
      },
      {
        label: "Backend",
        link: "https://github.com/official-ahmad/Daraz-BackEnd",
      },
    ],
  },

  {
    title: "News API",
    desc: "A REST API that gathers news headlines from multiple sources.",
    tags: ["Node", "Express", "MongoDB"],
    category: "APIs",
    featured: true,
    image: "/news.png",
    link: "https://news-api-gray.vercel.app/",
    sourceLinks: [
      {
        label: "API",
        link: "https://github.com/official-ahmad/News-API",
      },
      {
        label: "Server",
        link: "https://github.com/official-ahmad/News-Server",
      },
    ],
  },
  {
    title: "VideoGraph Template",
    desc: "A sleek, dark-themed responsive portfolio built with modern CSS.",
    tags: ["HTML", "CSS", "JS"],
    category: "Templates",
    image: "/videograph.png",
    link: "https://react-videograph.vercel.app/",
  },
  {
    title: "Acme Blog Template",
    desc: "A minimalist blog template with a focus on readability.",
    tags: ["JS", "HTML", "CSS", "React"],
    category: "Templates",
    image: "/acme.png",
    link: "https://acme-three-blue.vercel.app/",
  },
  {
    title: "Imagine Business Template",
    desc: "A professional business landing page template designed for startups.",
    tags: ["JS", "HTML", "CSS", "React"],
    category: "Templates",
    image: "/imagine.png",
    link: "https://imagine-repo.vercel.app/",
  },

  {
    title: "Moto-Bike Tracker API",
    desc: "A RESTful API for tracking moto-bike locations and movements.",
    tags: ["Node", "Express", "MongoDB"],
    category: "Full Stack",
    image: "/Moto.png",
    link: "https://moto-bike-tracker-api.vercel.app/",
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);
