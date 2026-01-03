import IndustryLayout from "./IndustryLayout";

export default function RealEstate() {
  return (
    <IndustryLayout
      title="Real Estate Technology Solutions"
      subtitle="Digital platforms for property management, sales, and customer engagement."
      points={[
        {
          title: "Property Portals",
          desc: "Advanced property listing platforms with smart search, filters, and location insights.",
          image: "/images/industries/realestate-portals.jpg",
          tools: ["Property Listings", "Search Filters", "Maps Integration"],
        },
        {
          title: "CRM Systems",
          desc: "End-to-end client management, lead tracking, and sales automation.",
          image: "/images/industries/realestate-crm.jpg",
          tools: ["CRM", "Lead Management", "Automation"],
        },
        {
          title: "Virtual Property Tours",
          desc: "Immersive AR/VR-based property walkthroughs and 3D visualization.",
          image: "/images/industries/realestate-virtual.jpg",
          tools: ["AR/VR", "3D Tours", "Visualization"],
        },
        {
          title: "Market & Data Analytics",
          desc: "Actionable insights on market trends, pricing, and investment opportunities.",
          image: "/images/industries/realestate-analytics.jpg",
          tools: ["Data Analytics", "Market Insights", "BI Tools"],
        },
      ]}
    />
  );
}
