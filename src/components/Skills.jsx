import React from "react";
import {
  SiReact,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiNodedotjs,
  SiDocker,
  SiExpress,
  SiMongodb,
  SiGit,
  SiGithub,
  SiRender,
  SiVercel,
} from "react-icons/si";
import { TbBrandVscode } from "react-icons/tb";
import "./Skills.css";

const TECH = [
  { icon: SiReact, name: "React", color: "#61DAFB" },
  { icon: SiHtml5, name: "HTML5", color: "#E34F26" },
  { icon: SiCss, name: "CSS3", color: "#1572B6" },
  { icon: SiJavascript, name: "JavaScript", color: "#F7DF1E" },
  { icon: SiNodedotjs, name: "Node.js", color: "#5FA04E" },
  { icon: SiDocker, name: "Docker", color: "#2496ED" },
  { icon: SiExpress, name: "Express", color: "#E5E7EB" },
  { icon: SiMongodb, name: "MongoDB", color: "#47A248" },
  { icon: SiGit, name: "Git", color: "#F05032" },
  { icon: SiGithub, name: "GitHub", color: "#FFFFFF" },
  { icon: TbBrandVscode, name: "VS Code", color: "#007ACC" },
  { image: "/oracle-symbol.png", name: "Oracle", color: "#F80000" },
  { icon: SiRender, name: "Render", color: "#46E3B7" },
  { icon: SiVercel, name: "Vercel", color: "#FFFFFF" },
];

const Skills = () => (
  <section id="skills">
    <div className="section-title">
      <span className="tag">Expertise</span>
      <h2>What I use</h2>
    </div>
    <div className="skills-marquee">
      <div className="skills-track">
        {[...TECH, ...TECH].map(({ icon, image, name, color }, i) => (
          <div
            className="skills-card"
            key={`${name}-${i}`}
            style={{ "--icon-color": color }}
          >
            <div className="skills-logo">
              {image ? (
                <img className="skills-logo-image" src={image} alt="" />
              ) : (
                React.createElement(icon, { size: 36, color })
              )}
            </div>
            <span className="skills-name">{name}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
