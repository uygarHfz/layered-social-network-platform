import { PrivacyHero } from "../../features/privacy/components/PrivacyHero";
import { ResourceSection } from "../../features/privacy/components/ResourceSection";

function Privacy() {
  return (
    <div className="w-full bg-base-bg min-h-screen">
      <PrivacyHero />
      <ResourceSection />
    </div>
  );
}

export default Privacy;
