"use client";

import SkillCard from '../cards/skillCard';

interface Props {
  className?: string;
  onClose: () => void;
}
const skills = [
  {
    title: "Amazon Web Services (AWS)",
    description: "Cloud computing services to help host and manage applications with high scalability.",
    icon: "aws.webp",
  },
  {
    title: "Node.js",
    description: "JavaScript runtime for building scalable and fast server-side applications.",
    icon: "nodejs.webp",
  },
  {
    title: "React.js",
    description: "A JavaScript library for building user interfaces, focusing on component-based architecture.",
    icon: "reactjs.webp",
  },
  {
    title: "Express.js",
    description: "Web application framework for Node.js, designed for building robust APIs.",
    icon: "expressjs.webp",
  },
  {
    title: "NestJS",
    description: "A framework for building efficient, scalable Node.js applications with TypeScript support.",
    icon: "nestjs.webp",
  },
  {
    title: "Git",
    description: "Version control system for tracking changes in code, supporting collaboration in development.",
    icon: "git.webp",
  },
  {
    title: "Redux.js",
    description: "State management library for JavaScript apps, especially with React.",
    icon: "reduxjs.webp",
  },
  {
    title: "HTML5",
    description: "The latest version of HTML for building structured web pages with multimedia support.",
    icon: "html5.webp",
  },
  {
    title: "PostgreSQL",
    description: "Open-source relational database management system known for its reliability and scalability.",
    icon: "postgresql.webp",
  },
  {
    title: "REST APIs",
    description: "Designing and implementing RESTful APIs to enable communication between systems.",
    icon: "restapis.webp",
  },
  {
    title: "SQL",
    description: "Structured Query Language used to manage and manipulate relational databases.",
    icon: "sql.webp",
  },
  {
    title: "Cascading Style Sheets (CSS)",
    description: "Style sheet language used to define the look and layout of web pages.",
    icon: "css.webp",
  },
  {
    title: "Prisma ORM",
    description: "Object-relational mapping tool for working with databases in Node.js.",
    icon: "prisma.webp",
  },
  {
    title: "Next.js",
    description: "React framework for building server-side rendered and static web applications.",
    icon: "nextjs.webp",
  },
  {
    title: "Microsoft SQL Server",
    description: "Relational database management system by Microsoft, known for enterprise-level applications.",
    icon: "mssql.webp",
  },
  {
    title: "ASP.NET Web API",
    description: "Framework for building APIs and web services in .NET.",
    icon: "aspnetwebapi.webp",
  },
  {
    title: "TypeScript",
    description: "Superset of JavaScript that adds static typing for more robust code.",
    icon: "typescript.webp",
  },
  {
    title: "AngularTS",
    description: "A framework for building dynamic web applications using TypeScript and Angular.",
    icon: "angularts.webp",
  },
  {
    title: ".NET Framework",
    description: "A framework for building and running Windows-based applications and web services.",
    icon: "dotnet.webp",
  },
];

export const SkillsModalWindow: React.FC<Props> = ({ className, onClose }) => {
  return (
    <SkillCard skills={skills} onClose={onClose} className={className} />
  );
};

export default SkillsModalWindow;
