import Card from "./Card";
import { PRIVACY_RESOURCES } from "../constants/privacy";

export const ResourceSection = () => (
  <div className="max-w-6xl mx-auto px-10 py-20">
    <div className="flex items-center gap-6 mb-16">
      <h1 className="text-4xl font-black text-base-text-50 tracking-tighter uppercase">
        Kaynaklar
      </h1>
      <div className="h-0.5 flex-1 bg-base-border-subtle rounded-full opacity-50" />
    </div>

    <div className="grid md:grid-cols-3 gap-10">
      {PRIVACY_RESOURCES.map((item, index) => (
        <Card key={index} {...item} />
      ))}
    </div>
  </div>
);
