import TechnologyLayout from "./TechnologyLayout";

export default function IoT() {
  return (
    <TechnologyLayout
      title="Internet of Things (IoT)"
      subtitle="Designing smart, connected systems that integrate devices, data, and cloud platforms."
      points={[
        {
          title: "IoT Hardware & Devices",
          desc: "Work with sensors, microcontrollers, and embedded systems to collect real-world data.",
          image: "/images/iot-hardware.png",
          tools: ["Sensors", "Microcontrollers", "Embedded Systems"],
        },
        {
          title: "IoT Communication Protocols",
          desc: "Enable reliable and secure device communication using industry-standard protocols.",
          image: "/images/iot-protocols.png",
          tools: ["MQTT", "HTTP", "CoAP", "WebSockets"],
        },
        {
          title: "Cloud IoT Platforms",
          desc: "Integrate IoT solutions with cloud platforms for device management and analytics.",
          image: "/images/iot-cloud.png",
          tools: ["AWS IoT", "Azure IoT Hub", "Cloud Analytics"],
        },
        {
          title: "IoT Applications & Use Cases",
          desc: "Develop real-world IoT applications across industries and smart environments.",
          image: "/images/iot-usecases.png",
          tools: ["Smart Homes", "Industrial Automation", "Smart Cities"],
        },
      ]}
    />
  );
}
