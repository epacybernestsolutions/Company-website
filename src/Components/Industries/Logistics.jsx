import IndustryLayout from "./IndustryLayout";

export default function Logistics() {
  return (
    <IndustryLayout
      title="Logistics & Supply Chain Solutions"
      subtitle="Technology-driven logistics management, tracking, and supply chain optimization."
      points={[
        {
          title: "Fleet Management",
          desc: "Real-time vehicle tracking, route optimization, and fuel efficiency monitoring.",
          image: "/images/industries/logistics-fleet.jpg",
          tools: ["Fleet Tracking", "Route Optimization", "GPS"],
        },
        {
          title: "Warehouse Management Systems",
          desc: "Automated inventory control, storage optimization, and warehouse analytics.",
          image: "/images/industries/logistics-warehouse.jpg",
          tools: ["WMS", "Inventory Automation", "Barcoding"],
        },
        {
          title: "Supply Chain Analytics",
          desc: "Data-driven demand forecasting and end-to-end supply chain visibility.",
          image: "/images/industries/logistics-analytics.jpg",
          tools: ["Supply Chain Analytics", "Forecasting", "BI Tools"],
        },
        {
          title: "IoT-Based Shipment Tracking",
          desc: "Real-time tracking and monitoring of shipments across the supply chain.",
          image: "/images/industries/logistics-iot.jpg",
          tools: ["IoT Sensors", "Real-Time Tracking", "RFID"],
        },
      ]}
    />
  );
}
