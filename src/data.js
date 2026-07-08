import portfolio from "./assets/project-portfolio.png";
import fashion from "./assets/project-fashion.png";
import realestate from "./assets/project-realestate.png";
import management from "./assets/project-management.png";
import necklace from "./assets/project-necklace.png";
import pet from "./assets/project-pet.png";

export const projects = [
  { no: "01", title: "Portflio", tags: ["UI-UX Designer", "Product Design"], img: portfolio },
  { no: "02", title: "fashion App", tags: ["UI-UX Designer", "Product Design"], img: fashion },
  { no: "03", title: "Real State web", tags: ["UI-UX Designer", "Product Design"], img: realestate },
  { no: "03", title: "Mangement Web", tags: ["Ui Design", "Prototyping"], img: management },
  { no: "04", title: "fashion App", tags: ["UI-UX Designer", "Product Design"], img: necklace },
  { no: "06", title: "Pet App", tags: ["UI-UX Designer", "Product Design"], img: pet },
];

import skFigma from "./assets/skill-figma.png";
import skXd from "./assets/skill-xd.png";
import skAe from "./assets/skill-ae.png";
import skPs from "./assets/skill-ps.png";
import skHtml from "./assets/skill-html.png";
import skCss from "./assets/skill-css.png";

export const skills = [
  { name: "figma", label: "figma", icon: skFigma },
  { name: "xd", label: "Xd", icon: skXd },
  { name: "ae", label: "Af effects", icon: skAe },
  { name: "ps", label: "Photoshop", icon: skPs },
  { name: "html", label: "html5", icon: skHtml },
  { name: "css", label: "Css3", icon: skCss },
];

export const services = [
  {
    no: "01",
    title: "User Experience (UX)",
    body: "A dedicated UI/UX designer passionate about creating captivating digital experiences. With a keen eye for detail and a love for problem-solving,",
    bullets: ["Persona", "Persona", "Persona", "Persona"],
  },
  { no: "02", title: "Front-End Development" },
  { no: "03", title: "User Experience (UX)" },
  { no: "04", title: "Website Optimization" },
  { no: "05", title: "User Interface (UI) Design" },
];
