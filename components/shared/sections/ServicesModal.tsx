"use client";

import ServiceCard from "../cards/serviceCard";

interface Props {
  className?: string;
  onClose: () => void;
}
const services = [
  {
    title: "Web Application development",
    description: "Building responsive and robust web applications tailored to your needs.",
    icon: "web-dev.svg",
  },
  {
    title: "API and microservices development",
    description: "Designing and implementing scalable APIs and microservices architectures.",
    icon: "api.svg",
  },
  {
    title: "UI/UX interfaces",
    description: "Creating intuitive and engaging user interfaces and experiences.",
    icon: "ui-ux.svg",
  },
  {
    title: "Integration with third-party services",
    description: "Seamlessly connecting your app with external platforms and services.",
    icon: "integration.svg",
  },
];

export const ServicesModalWindow: React.FC<Props> = ({ className, onClose }) => {
  return (
    <ServiceCard className={className} services={services} onClose={onClose}/>
  );
};

export default ServicesModalWindow;
