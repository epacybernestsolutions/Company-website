import TechnologyLayout from "./TechnologyLayout";

export default function CloudComputing() {
  return (
    <TechnologyLayout
      title="Cloud Computing"
      subtitle="Designing scalable, secure, and high-availability cloud infrastructure for modern applications."
      points={[
        {
          title: "Cloud Service Models",
          desc: "Design and deploy applications using various cloud service models.",
          image: "/images/cloud-models.png",
          tools: ["IaaS", "PaaS", "SaaS"],
        },
        {
          title: "Cloud Platforms & Providers",
          desc: "Build and manage cloud solutions across leading cloud platforms.",
          image: "/images/cloud-providers.png",
          tools: ["AWS", "Microsoft Azure", "Google Cloud Platform"],
        },
        {
          title: "Cloud DevOps & Automation",
          desc: "Automate infrastructure and deployment pipelines for cloud-native applications.",
          image: "/images/cloud-devops.png",
          tools: ["CI/CD", "Docker", "Kubernetes", "Infrastructure as Code"],
        },
        {
          title: "Cloud Security & Governance",
          desc: "Implement security, compliance, and monitoring best practices in cloud environments.",
          image: "/images/cloud-security.png",
          tools: ["IAM", "Monitoring", "Compliance", "Cloud Security"],
        },
      ]}
    />
  );
}
