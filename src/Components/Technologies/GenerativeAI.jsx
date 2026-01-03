import TechnologyLayout from "./TechnologyLayout";

export default function GenerativeAI() {
  return (
    <TechnologyLayout
      title="Generative AI"
      subtitle="Building intelligent systems that generate text, images, and creative content using advanced AI models."
      points={[
        {
          title: "Large Language Models (LLMs)",
          desc: "Design and integrate large-scale language models for text generation and understanding.",
          image: "/images/generative-llm.png",
          tools: ["GPT", "LLaMA", "Transformers", "Fine-Tuning"],
        },
        {
          title: "Prompt Engineering",
          desc: "Craft effective prompts to control and optimize AI-generated outputs.",
          image: "/images/prompt-engineering.png",
          tools: ["Prompt Design", "Few-Shot Learning", "Chain-of-Thought"],
        },
        {
          title: "Generative AI Applications",
          desc: "Develop real-world applications powered by generative AI models.",
          image: "/images/generative-applications.png",
          tools: ["Chatbots", "Content Generation", "Code Assistants"],
        },
        {
          title: "Responsible & Ethical AI",
          desc: "Ensure safe, transparent, and responsible development of generative AI systems.",
          image: "/images/ai-ethics.png",
          tools: ["AI Ethics", "Bias Mitigation", "Model Governance"],
        },
      ]}
    />
  );
}
