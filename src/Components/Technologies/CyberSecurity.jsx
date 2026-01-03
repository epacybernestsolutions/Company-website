import TechnologyLayout from "./TechnologyLayout";

export default function CyberSecurity() {
  return (
    <TechnologyLayout
      title="Cyber Security"
      subtitle="Protecting systems, networks, and data from modern cyber threats and security risks."
      points={[
        {
          title: "Cyber Security Fundamentals",
          desc: "Understand core security principles, networking concepts, and encryption techniques.",
          image: "/images/cyber-security-basics.png",
          tools: ["Networking", "Encryption", "Access Control", "Security Principles"],
        },
        {
          title: "Threat Detection & Prevention",
          desc: "Identify, analyze, and mitigate cyber threats using proactive security strategies.",
          image: "/images/cyber-threat-detection.png",
          tools: ["Penetration Testing", "SOC", "Vulnerability Assessment", "Incident Response"],
        },
        {
          title: "Compliance & Risk Management",
          desc: "Ensure systems meet regulatory standards and manage organizational security risks.",
          image: "/images/cyber-compliance.png",
          tools: ["ISO 27001", "GDPR", "Risk Assessment", "Security Audits"],
        },
        {
          title: "Security Tools & Technologies",
          desc: "Implement enterprise-grade tools to monitor, protect, and secure digital infrastructure.",
          image: "/images/cyber-security-tools.png",
          tools: ["Firewalls", "SIEM", "IDS/IPS", "Endpoint Security"],
        },
      ]}
    />
  );
}
