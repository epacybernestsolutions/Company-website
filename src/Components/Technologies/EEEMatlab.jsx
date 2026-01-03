import TechnologyLayout from "./TechnologyLayout";

export default function EEEMatlab() {
  return (
    <TechnologyLayout
      title="EEE – MATLAB"
      subtitle="Simulation, modeling, and analysis of electrical engineering systems using MATLAB and Simulink."
      points={[
        {
          title: "Power Systems Analysis",
          desc: "Analyze and simulate power generation, transmission, and distribution systems.",
          image: "/images/eee-power-systems.png",
          tools: ["Load Flow Analysis", "Fault Analysis", "Power System Stability"],
        },
        {
          title: "Control Systems Engineering",
          desc: "Design and analyze control systems for electrical and industrial applications.",
          image: "/images/eee-control-systems.png",
          tools: ["PID Controllers", "State-Space Models", "Control Theory"],
        },
        {
          title: "MATLAB & Simulink Simulation",
          desc: "Model, simulate, and validate electrical systems using MATLAB and Simulink.",
          image: "/images/eee-matlab-simulink.png",
          tools: ["MATLAB", "Simulink", "System Modeling", "Simulation"],
        },
        {
          title: "Academic & Industrial Projects",
          desc: "Develop real-world projects and simulations for academic and industrial use cases.",
          image: "/images/eee-projects.png",
          tools: ["Final-Year Projects", "Industry Simulations", "Research Applications"],
        },
      ]}
    />
  );
}
