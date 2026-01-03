import TechnologyLayout from "./TechnologyLayout"

export default function PythonFullStack() {
  return (
    <TechnologyLayout
      title="Python Full Stack Development"
      subtitle="End-to-end web application development using Python, Django/Flask, and modern frontend frameworks."
      points={[
        {
          title: "Backend Development",
          desc: "Build scalable server-side applications and secure APIs.",
          image: "/images/backend.png",
          tools: ["Python", "Django", "Flask", "REST APIs", "JWT"],
        },
        {
          title: "Frontend Development",
          desc: "Create responsive and interactive user interfaces.",
          image: "/images/frontend.png",
          tools: ["HTML", "CSS", "JavaScript", "React"],
        },
        {
          title: "Database Management",
          desc: "Design and manage efficient databases for applications.",
          image: "/images/database.png",
          tools: ["MySQL", "PostgreSQL", "MongoDB"],
        },
        {
          title: "Deployment & DevOps",
          desc: "Deploy, scale, and monitor applications in production.",
          image: "/images/deployment.png",
          tools: ["Docker", "CI/CD", "AWS", "Nginx"],
        },
      ]}
    />
  )
}
