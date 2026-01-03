import IndustryLayout from "./IndustryLayout";

export default function Healthcare() {
  return (
    <IndustryLayout
      title="Healthcare Industry Solutions"
      subtitle="Secure, compliant, and scalable digital solutions for hospitals, clinics, and health-tech platforms."
      points={[
        {
          title: "Hospital Management Systems",
          desc: "Digitized patient records, appointments, billing, and hospital operations.",
          image: "/images/industries/healthcare-hms.jpg",
          tools: ["HMS", "EMR", "Billing", "Patient Records"],
        },
        {
          title: "AI in Healthcare",
          desc: "AI-powered disease prediction, medical imaging, and clinical decision support.",
          image: "/images/industries/healthcare-ai.jpg",
          tools: ["Machine Learning", "Computer Vision", "Predictive Analytics"],
        },
        {
          title: "Healthcare Data Security",
          desc: "HIPAA-compliant systems with secure storage and access control.",
          image: "/images/industries/healthcare-security.jpg",
          tools: ["HIPAA", "Encryption", "Access Control"],
        },
        {
          title: "Telemedicine Platforms",
          desc: "Remote consultations, e-prescriptions, and virtual healthcare services.",
          image: "/images/industries/healthcare-telemedicine.jpg",
          tools: ["Telehealth", "Video Consultation", "Cloud Platforms"],
        },
      ]}
    />
  );
}
