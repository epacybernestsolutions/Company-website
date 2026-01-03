import TechnologyLayout from "./TechnologyLayout";

export default function EmbeddedSystems() {
  return (
    <TechnologyLayout
      title="Embedded Systems"
      subtitle="Designing reliable, real-time, and low-level systems that integrate hardware and software."
      points={[
        {
          title: "Microcontrollers & Embedded Hardware",
          desc: "Develop applications for microcontrollers and embedded hardware platforms.",
          image: "/images/embedded-hardware.png",
          tools: ["Arduino", "ARM", "Microcontrollers", "Embedded Boards"],
        },
        {
          title: "Embedded Programming",
          desc: "Write efficient and reliable low-level code for embedded systems.",
          image: "/images/embedded-programming.png",
          tools: ["C", "C++", "Embedded C", "Memory Management"],
        },
        {
          title: "Real-Time Operating Systems (RTOS)",
          desc: "Design and implement real-time systems with deterministic behavior.",
          image: "/images/embedded-rtos.png",
          tools: ["RTOS", "Task Scheduling", "Inter-Process Communication"],
        },
        {
          title: "Embedded Applications & Domains",
          desc: "Apply embedded systems across critical and industry-specific domains.",
          image: "/images/embedded-applications.png",
          tools: ["Automotive Systems", "Medical Devices", "Industrial Control"],
        },
      ]}
    />
  );
}
