import TechnologyLayout from "./TechnologyLayout";

export default function AWS() {
  return (
    <TechnologyLayout
      title="Amazon Web Services (AWS)"
      subtitle="Building scalable, secure, and highly available cloud solutions using Amazon Web Services."
      points={[
        {
          title: "Compute Services",
          desc: "Deploy and manage scalable compute resources for cloud applications.",
          image: "/images/aws-compute.png",
          tools: ["EC2", "Lambda", "Auto Scaling", "Elastic Beanstalk"],
        },
        {
          title: "Storage & Databases",
          desc: "Store, manage, and retrieve data using highly durable and scalable storage services.",
          image: "/images/aws-storage.png",
          tools: ["S3", "RDS", "DynamoDB", "EBS"],
        },
        {
          title: "Networking & Content Delivery",
          desc: "Design secure networks and deliver content globally with low latency.",
          image: "/images/aws-networking.png",
          tools: ["VPC", "CloudFront", "Route 53", "Elastic Load Balancing"],
        },
        {
          title: "Security, Monitoring & Governance",
          desc: "Implement security best practices and monitor cloud infrastructure at scale.",
          image: "/images/aws-security.png",
          tools: ["IAM", "CloudWatch", "CloudTrail", "AWS Security Hub"],
        },
      ]}
    />
  );
}
