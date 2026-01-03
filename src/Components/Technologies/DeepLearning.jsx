import TechnologyLayout from "./TechnologyLayout";

export default function DeepLearning() {
  return (
    <TechnologyLayout
      title="Deep Learning"
      subtitle="Building advanced neural network models to solve complex problems in vision, language, and speech."
      points={[
        {
          title: "Neural Network Architectures",
          desc: "Design and train deep neural networks for complex data representations.",
          image: "/images/deep-learning-networks.png",
          tools: ["CNN", "RNN", "Transformers", "Autoencoders"],
        },
        {
          title: "Deep Learning Frameworks",
          desc: "Implement and train deep learning models using industry-standard frameworks.",
          image: "/images/deep-learning-frameworks.png",
          tools: ["TensorFlow", "PyTorch", "Keras"],
        },
        {
          title: "Applied Deep Learning Use Cases",
          desc: "Solve real-world problems using deep learning techniques across multiple domains.",
          image: "/images/deep-learning-usecases.png",
          tools: ["Computer Vision", "Speech Recognition", "Natural Language Processing"],
        },
        {
          title: "Model Optimization & Tuning",
          desc: "Optimize deep learning models for accuracy, performance, and scalability.",
          image: "/images/deep-learning-optimization.png",
          tools: ["Hyperparameter Tuning", "Regularization", "Model Evaluation"],
        },
      ]}
    />
  );
}
