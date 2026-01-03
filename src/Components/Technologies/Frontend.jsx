import TechnologyLayout from "./TechnologyLayout";

export default function Frontend() {
  return (
    <TechnologyLayout
      title="Frontend Development"
      subtitle="Designing high-performance, accessible, and visually engaging user interfaces for modern web applications."
      points={[
        {
          title: "Modern Frontend Frameworks",
          desc: "Build scalable and component-driven applications using modern frontend frameworks.",
          image: "/images/frontend-frameworks.png",
          tools: ["React", "Vue.js", "Angular"],
        },
        {
          title: "Core Web Technologies",
          desc: "Develop fast, standards-compliant interfaces using core web technologies.",
          image: "/images/frontend-core.png",
          tools: ["HTML5", "CSS3", "JavaScript (ES6+)"],
        },
        {
          title: "UI/UX & Accessibility",
          desc: "Create intuitive, accessible, and visually polished user experiences.",
          image: "/images/frontend-uiux.png",
          tools: ["Accessibility (WCAG)", "Animations", "Responsive Design"],
        },
        {
          title: "Performance & Optimization",
          desc: "Optimize frontend applications for speed, SEO, and best practices.",
          image: "/images/frontend-optimization.png",
          tools: ["SEO", "Lazy Loading", "Code Splitting", "Web Performance"],
        },
      ]}
    />
  );
}
