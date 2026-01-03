import IndustryLayout from "./IndustryLayout";

export default function EducationELearning() {
  return (
    <IndustryLayout
      title="Education & E-Learning Solutions"
      subtitle="Digital platforms for modern education, training, and assessments."
      points={[
        {
          title: "Learning Management Systems (LMS)",
          desc: "Centralized platforms for course delivery, progress tracking, and certifications.",
          image: "/images/industries/education-lms.jpg",
          tools: ["LMS", "Course Management", "Certifications"],
        },
        {
          title: "Virtual Classrooms",
          desc: "Live online classes, recorded sessions, and interactive learning tools.",
          image: "/images/industries/education-virtual.jpg",
          tools: ["Video Conferencing", "Live Classes", "E-Learning"],
        },
        {
          title: "AI-Based Assessments",
          desc: "Automated evaluations, smart grading, and performance analytics.",
          image: "/images/industries/education-ai.jpg",
          tools: ["AI Assessment", "Auto Grading", "Analytics"],
        },
        {
          title: "Student Performance Analytics",
          desc: "Insights into student engagement, learning patterns, and outcomes.",
          image: "/images/industries/education-analytics.jpg",
          tools: ["Learning Analytics", "Reports", "Engagement Metrics"],
        },
      ]}
    />
  );
}
