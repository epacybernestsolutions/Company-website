import IndustryLayout from "./IndustryLayout";

export default function TravelHospitality() {
  return (
    <IndustryLayout
      title="Travel & Hospitality Solutions"
      subtitle="Smart digital solutions for travel agencies, hotels, and tourism platforms."
      points={[
        {
          title: "Online Booking Platforms",
          desc: "Hotel, travel, and ticket booking systems with real-time availability.",
          image: "/images/industries/travel-booking.jpg",
          tools: ["Booking Engine", "Payment Gateway", "Reservation Systems"],
        },
        {
          title: "Customer Experience Platforms",
          desc: "Personalized recommendations, reviews, and seamless guest experiences.",
          image: "/images/industries/travel-experience.jpg",
          tools: ["Personalization", "AI Recommendations", "Customer Engagement"],
        },
        {
          title: "CRM & Loyalty Systems",
          desc: "Guest management, CRM integration, and loyalty program automation.",
          image: "/images/industries/travel-crm.jpg",
          tools: ["CRM", "Loyalty Programs", "Guest Management"],
        },
        {
          title: "Travel Data & Analytics",
          desc: "Insights into travel trends, customer behavior, and business performance.",
          image: "/images/industries/travel-analytics.jpg",
          tools: ["Data Analytics", "BI Tools", "Trend Analysis"],
        },
      ]}
    />
  );
}
