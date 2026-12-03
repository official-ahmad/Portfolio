import { SiCisco, SiFreecodecamp, SiMeta } from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

export const CERTIFICATIONS = [
  {
    company: "Google",
    title: "Generative AI",
    year: "2025",
    logo: FcGoogle,
    color: "#4285F4",
    link: "https://www.coursera.org/account/accomplishments/certificate/3V9Z5Y6J7X8F",
    image: "",
  },
  {
    company: "Meta",
    title: "MERN Stack",
    year: "2025",
    logo: SiMeta,
    color: "#0866FF",
    link: "https://www.coursera.org/account/accomplishments/certificate/3V9Z5Y6J7X8F",
    image: "",
  },
  {
    company: "Ideoversity",
    title: "MERN Stack",
    year: "2024",
    logo: "/Ideoverrsty-logo.png",
    color: "#F59E0B",
    link: "",
    image: "",
  },
  {
    company: "Cisco",
    title: "Introduction to Cybersecurity",
    year: "2026",
    logo: SiCisco,
    color: "#1BA0D7",
    link: "",
    image: "/cisco.png",
  },
  {
    company: "AWS",
    title: "DevOps",
    year: "2026",
    logo: FaAws,
    color: "#FF9900",
    link: "",
    image: "/aws.png",
  },
  {
    company: "freeCodeCamp",
    title: "JavaScript Developer",
    year: "2025",
    logo: SiFreecodecamp,
    color: "#0A0A23",
    link: "https://www.freecodecamp.org/certification/ahmadali516605/javascript-algorithms-and-data-structures",
    image: "/freecodecamp.png", // paste certificate image URL here
  },
];

export default CERTIFICATIONS;
