import TechnologyLayout from "./TechnologyLayout";

export default function AIDataScience() {
  return (
    <TechnologyLayout
      title="AI & Data Science"
      subtitle="Extracting actionable insights and intelligence from structured and unstructured data using advanced analytics."
      points={[
        {
          title: "Data Analysis & Processing",
          desc: "Clean, analyze, and transform large datasets to uncover meaningful insights.",
          image: "/images/data-analysis.png",
          tools: ["Python", "Pandas", "NumPy", "Data Cleaning"],
        },
        {
          title: "Data Visualization & Reporting",
          desc: "Visualize complex data and communicate insights through interactive dashboards.",
          image: "/images/data-visualization.png",
          tools: ["Matplotlib", "Power BI", "Tableau", "Seaborn"],
        },
        {
          title: "Machine Learning Models",
          desc: "Build predictive models using supervised and unsupervised learning techniques.",
          image: "/images/data-ml.png",
          tools: ["Supervised Learning", "Unsupervised Learning", "Model Evaluation"],
        },
        {
          title: "Business Intelligence & Analytics",
          desc: "Enable data-driven decision making through advanced business intelligence solutions.",
          image: "/images/business-intelligence.png",
          tools: ["Decision Analytics", "KPIs", "Reporting", "Data Strategy"],
        },
      ]}
    />
  );
}
