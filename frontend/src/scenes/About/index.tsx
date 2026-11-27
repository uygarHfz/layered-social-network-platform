import { AboutHero } from "../../features/About/components/AboutHero";
import AboutParts from "../../features/About/components/AboutParts";
import { aboutData } from "../../features/About/constants/about";
function About() {
  return (
    <div className="w-full bg-base-bg min-h-screen">
      <AboutHero />
      <div className="flex flex-col">
        {aboutData.map((section, index) => (
          <AboutParts
            key={index}
            title={section.title}
            description={section.description}
            image={section.image}
            bgColor={section.bgColor}
          />
        ))}
      </div>{" "}
    </div>
  );
}

export default About;
