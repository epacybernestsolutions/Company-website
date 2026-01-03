import TechnologyLayout from "./TechnologyLayout";

export default function MERNFullStack() {
  return (
    <TechnologyLayout
      title="MERN Full Stack Development"
      subtitle="Modern JavaScript-based full stack development using MongoDB, Express, React, and Node.js."
      points={[
        {
          title: "NoSQL Database Engineering",
          desc: "Design flexible, scalable, and high-performance NoSQL databases.",
          image: "/images/mern-database.png",
          tools: ["MongoDB", "Mongoose", "Aggregation", "Indexing"],
        },
        {
          title: "Backend API Development",
          desc: "Build secure and scalable RESTful APIs using Node.js and Express.",
          image: "/images/mern-backend.png",
          tools: ["Node.js", "Express.js", "REST APIs", "JWT"],
        },
        {
          title: "Modern Frontend Development",
          desc: "Create dynamic, responsive, and component-driven user interfaces.",
          image: "/images/mern-frontend.png",
          tools: ["React", "Redux", "JavaScript", "HTML", "CSS"],
        },
        {
          title: "Deployment & DevOps",
          desc: "Deploy, scale, and monitor MERN applications in production environments.",
          image: "/images/mern-devops.png",
          tools: ["Docker", "CI/CD", "AWS", "Nginx"],
        },
      ]}
    />
  );
}
