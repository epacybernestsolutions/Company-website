import TechnologyLayout from "./TechnologyLayout";

export default function VLSI() {
  return (
    <TechnologyLayout
      title="VLSI Design"
      subtitle="Designing and verifying high-performance integrated circuits and semiconductor systems."
      points={[
        {
          title: "RTL Design & HDL Programming",
          desc: "Develop and implement digital circuit designs using hardware description languages.",
          image: "/images/vlsi-rtl.png",
          tools: ["Verilog", "VHDL", "RTL Design", "Digital Logic"],
        },
        {
          title: "Physical Design & Layout",
          desc: "Transform RTL designs into manufacturable silicon layouts.",
          image: "/images/vlsi-physical.png",
          tools: ["Floorplanning", "Placement", "Routing", "Timing Analysis"],
        },
        {
          title: "Verification & Testing",
          desc: "Ensure design correctness through functional and timing verification techniques.",
          image: "/images/vlsi-verification.png",
          tools: ["Simulation", "Functional Verification", "Testbenches", "Timing Closure"],
        },
        {
          title: "Industry Tools & EDA Platforms",
          desc: "Work with industry-standard EDA tools used in semiconductor design workflows.",
          image: "/images/vlsi-tools.png",
          tools: ["Cadence", "Synopsys", "Mentor Graphics"],
        },
      ]}
    />
  );
}
