import IndustryLayout from "./IndustryLayout";

export default function Manufacturing() {
  return (
    <IndustryLayout
      title="Manufacturing Industry Solutions"
      subtitle="Industry 4.0 solutions for smart factories and optimized production."
      points={[
        {
          title: "Smart Manufacturing",
          desc: "IoT-enabled factory monitoring, automation, and real-time production insights.",
          image: "/images/industries/manufacturing-smart.jpg",
          tools: ["Industry 4.0", "IoT", "Automation"],
        },
        {
          title: "Predictive Maintenance",
          desc: "AI-driven predictive models to minimize downtime and equipment failure.",
          image: "/images/industries/manufacturing-maintenance.jpg",
          tools: ["Machine Learning", "Predictive Analytics", "Sensors"],
        },
        {
          title: "Supply Chain Systems",
          desc: "End-to-end supply chain visibility, procurement, and logistics optimization.",
          image: "/images/industries/manufacturing-supplychain.jpg",
          tools: ["Supply Chain", "ERP", "Logistics"],
        },
        {
          title: "Quality Control & Inspection",
          desc: "Automated inspection systems with analytics for quality assurance.",
          image: "/images/industries/manufacturing-quality.jpg",
          tools: ["Computer Vision", "Quality Analytics", "Automation"],
        },
      ]}
    />
  );
}
