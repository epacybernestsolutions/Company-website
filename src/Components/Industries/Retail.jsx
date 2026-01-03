import IndustryLayout from "./IndustryLayout";

export default function Retail() {
  return (
    <IndustryLayout
      title="Retail Sector Solutions"
      subtitle="Smart retail technology to enhance customer experience and optimize operations."
      points={[
        {
          title: "E-Commerce Platforms",
          desc: "Scalable online stores with secure payment gateways and omnichannel support.",
          image: "/images/industries/retail-ecommerce.jpg",
          tools: ["E-Commerce", "Payment Gateway", "Omnichannel"],
        },
        {
          title: "Inventory Management",
          desc: "Real-time stock tracking, demand forecasting, and supply optimization.",
          image: "/images/industries/retail-inventory.jpg",
          tools: ["Inventory Control", "Forecasting", "ERP"],
        },
        {
          title: "Customer Analytics",
          desc: "AI-driven insights into customer behavior and purchasing patterns.",
          image: "/images/industries/retail-analytics.jpg",
          tools: ["AI Analytics", "Customer Insights", "CRM"],
        },
        {
          title: "POS Systems",
          desc: "Integrated point-of-sale, billing, and retail management solutions.",
          image: "/images/industries/retail-pos.jpg",
          tools: ["POS", "Billing", "Retail Software"],
        },
      ]}
    />
  );
}
