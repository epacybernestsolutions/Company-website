import TechnologyLayout from "./TechnologyLayout";

export default function JavaFullStack() {
  return (
    <TechnologyLayout
      title="Java Full Stack Development"
      subtitle="Enterprise-grade full stack solutions using Java, modern frontend frameworks, and cloud-ready architectures."
      points={[
        {
          title: "Java Backend Engineering",
          desc: "Build robust, secure, and scalable backend services using Java enterprise frameworks.",
          image: "/images/java-backend.png",
          tools: ["Java", "Spring Boot", "Hibernate", "REST APIs"],
        },
        {
          title: "Modern Frontend Engineering",
          desc: "Develop responsive, interactive, and scalable user interfaces for enterprise applications.",
          image: "/images/java-frontend.png",
          tools: ["React", "Angular", "HTML", "CSS"],
        },
        {
          title: "Enterprise Database Systems",
          desc: "Design, optimize, and manage enterprise-grade relational database systems.",
          image: "/images/java-database.png",
          tools: ["Oracle", "MySQL", "PostgreSQL"],
        },
        {
          title: "Microservices & DevOps",
          desc: "Build cloud-native microservices and deploy applications using modern DevOps practices.",
          image: "/images/java-devops.png",
          tools: ["Microservices", "Docker", "CI/CD", "Kubernetes"],
        },
      ]}
    />
  );
}
