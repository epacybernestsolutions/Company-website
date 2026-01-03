import TechnologyLayout from "./TechnologyLayout";

export default function ECEMatlab() {
  return (
    <TechnologyLayout
      title="ECE – MATLAB"
      subtitle="Modeling, simulation, and analysis of signal processing and communication systems using MATLAB."
      points={[
        {
          title: "Digital Signal Processing (DSP)",
          desc: "Analyze and process signals using digital techniques and algorithms.",
          image: "/images/ece-dsp.png",
          tools: ["Filters", "FFT", "Signal Analysis", "DSP Algorithms"],
        },
        {
          title: "Communication Systems",
          desc: "Model and simulate analog and digital communication systems.",
          image: "/images/ece-communication.png",
          tools: ["Analog Communication", "Digital Communication", "Modulation Techniques"],
        },
        {
          title: "MATLAB Toolboxes & Simulation",
          desc: "Design and simulate ECE systems using MATLAB and specialized toolboxes.",
          image: "/images/ece-matlab.png",
          tools: ["MATLAB", "Signal Processing Toolbox", "Communication Toolbox"],
        },
        {
          title: "Academic & Research Projects",
          desc: "Develop practical simulations and projects for academic and research applications.",
          image: "/images/ece-projects.png",
          tools: ["Research Projects", "Academic Simulations", "System Modeling"],
        },
      ]}
    />
  );
}
