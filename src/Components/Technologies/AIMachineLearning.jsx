import TechnologyLayout from "./TechnologyLayout";

export default function AIMachineLearning() {
  return (
    <TechnologyLayout
      title="AI & Machine Learning"
      subtitle="Designing intelligent systems that learn from data and drive real-world decision making."
      points={[
        {
          title: "Machine Learning Algorithms",
          desc: "Build predictive and analytical models using supervised and unsupervised learning techniques.",
          image: "/images/ai-ml-algorithms.png",
          tools: ["Regression", "Classification", "Clustering", "Dimensionality Reduction"],
        },
        {
          title: "AI & ML Frameworks",
          desc: "Develop, train, and evaluate machine learning models using industry-standard frameworks.",
          image: "/images/ai-ml-frameworks.png",
          tools: ["Scikit-learn", "TensorFlow", "PyTorch", "Keras"],
        },
        {
          title: "Applied AI Use Cases",
          desc: "Implement AI-driven solutions for automation, prediction, and intelligent decision systems.",
          image: "/images/ai-ml-usecases.png",
          tools: ["Prediction Systems", "Recommendation Engines", "Automation", "NLP"],
        },
        {
          title: "Model Deployment & MLOps",
          desc: "Deploy, monitor, and scale machine learning models in production environments.",
          image: "/images/ai-ml-deployment.png",
          tools: ["Model Serving", "Monitoring", "CI/CD", "Cloud Deployment"],
        },
      ]}
    />
  );
}
