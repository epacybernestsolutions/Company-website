import IndustryLayout from "./IndustryLayout";

export default function Robotics() {
  return (
    <IndustryLayout
      title="Robotics & Automation Solutions"
      subtitle="Advanced robotics and intelligent automation for modern industries."
      points={[
        {
          title: "Industrial Robotics",
          desc: "Automation solutions for manufacturing, assembly lines, and material handling.",
          image: "/images/industries/robotics-industrial.jpg",
          tools: ["Industrial Robots", "Automation", "PLC"],
        },
        {
          title: "AI-Powered Robotics",
          desc: "Robotics systems enhanced with computer vision and autonomous intelligence.",
          image: "/images/industries/robotics-ai.jpg",
          tools: ["Computer Vision", "AI", "Autonomous Systems"],
        },
        {
          title: "Embedded Systems Integration",
          desc: "Seamless hardware-software integration for robotic control systems.",
          image: "/images/industries/robotics-embedded.jpg",
          tools: ["Embedded Systems", "Microcontrollers", "RTOS"],
        },
        {
          title: "Research & Innovation",
          desc: "Robotics research, prototyping, and innovation-driven development.",
          image: "/images/industries/robotics-research.jpg",
          tools: ["R&D", "Prototyping", "Innovation Labs"],
        },
      ]}
    />
  );
}
