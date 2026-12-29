import type { CVItem, ProfileCardProps, GitHubProps } from "@/types/data";
import { Link } from "react-router-dom";

export const profileCardProps: ProfileCardProps[] = [
  {
    name: "Oliver Niemi",
    title: "Computer Science Student",
    handle: "BousilDev",
    status: "Online",
    contactText: "Contact Me",
    email: "contact.bousildev@gmail.com",
    avatarUrl:
      "https://raw.githubusercontent.com/BousilDev/BousilDev.github.io/main/client/src/assets/image.png",
    iconUrl: "https://github.githubassets.com/favicons/favicon.svg",
    grainUrl: "",
  },
];

export const CVData: CVItem[] = [
  {
    header: "Education",
    content: (
      <p>
        Currently studying 1st year of Master's programme in Quantum-Aware
        Software Systems with minor in Space Sciences and Technology at Aalto
        University.
        <br></br>
        <br></br>
        Bachelor of Science (Technology) Aalto University 2023–2026 : Major in
        Computer Science, Minor in Quantum Technology.
      </p>
    ),
  },
  {
    header: "Experience",
    content: (
      <p>
        Customer service and IT help experience from summer jobs. Personal
        projects can be found from{" "}
        <Link
          to="https://github.com/BousilDev"
          className="font-medium text-primary underline underline-offset-4 hover:text-primary/80 transition-colors"
        >
          my Github
        </Link>{" "}
        or below.
      </p>
    ),
  },
  {
    header: "Skills",
    content:
      "Scala, C/C++, Python, JS/TS (Node, React), Java, SQL, Docker, Kubernetes, Helm, AWS, Google Cloud, MongoDB",
  },
  {
    header: "Languages",
    content: "English (Professional), Finnish (Native), Swedish (Basic)",
  },
  {
    header: "Hobbies",
    content:
      "Video Games, Golf, Video Editing (DaVinci Resolve) & Cinema, Piano, Interest in variety of sports",
  },
];

export const githubProps: GitHubProps = {
  show: true,
  repoUrl: "https://github.com/BousilDev",
};
