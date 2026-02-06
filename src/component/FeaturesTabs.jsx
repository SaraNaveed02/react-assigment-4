import { useState } from "react";
import Container from "./Container";
import Button from "./button";
import createImg from "../assets/img6.png";
const tabs = [
  {
    id: "create",
    label: "Create",
    title: "Create",
    heading: "Advanced research software",
    description:
      "Ask the right questions and get the answers you need with the most secure and collaborative survey platform on the market featuring powerful logic, sophisticated analytics, and built-in automation and integration.",
    image: createImg,
  },
  {
    id: "distribute",
    label: "Distribute",
    title: "Distribute",
    heading: "Reach your audience everywhere",
    description:
      "Share surveys across email, social media, and embedded links with powerful targeting tools.",
    image: createImg,
  },
  {
    id: "collect",
    label: "Collect",
    title: "Collect",
    heading: "Gather real-time responses",
    description:
      "Monitor incoming responses with real-time dashboards and smart notifications.",
    image: createImg,
  },
  {
    id: "analyze",
    label: "Analyze",
    title: "Analyze",
    heading: "Turn data into insights",
    description:
      "Use AI-powered analytics to uncover trends and make confident decisions.",
    image: createImg,
  },
];
const FeaturesTabs = () => {
  const [active, setActive] = useState(tabs[0]);

  return (
    <section className="py-24 bg-gray-50">
      <Container>

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-teal-600 font-semibold text-sm tracking-wide">
            BUILT FOR PEOPLE
          </p>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-gray-900">
            Easy for beginners. <span className="font-extrabold">Powerful</span> for experts.
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-10 mt-12 border-b">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActive(tab)}
              className={`
                pb-4 font-semibold transition
                ${
                  active.id === tab.id
                    ? "text-teal-600 border-b-2 border-teal-600"
                    : "text-gray-400 hover:text-gray-600"
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-16 items-center mt-16">

          {/* LEFT */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900">
              {active.title}
            </h3>

            <p className="mt-4 font-semibold text-gray-700">
              {active.heading}
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              {active.description}
            </p>

            <Button className="mt-8">
              Get started for free
            </Button>
          </div>

          {/* RIGHT IMAGE */}
          <div>
            <img
              src={active.image}
              alt="feature"
              className="rounded-2xl shadow-lg w-full"
            />
          </div>

        </div>

      </Container>
    </section>
  );
};

export default FeaturesTabs;

