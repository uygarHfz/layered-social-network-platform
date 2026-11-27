import React from "react";

interface Props {
  title: string;
  accent: "primary" | "error";
  children: React.ReactNode;
}

export const PanelSection: React.FC<Props> = ({ title, accent, children }) => (
  <section className="mb-16">
    <div className="flex items-center gap-3 mb-6">
      <div
        className={`w-1 h-7 shadow-sm ${
          accent === "primary" ? "bg-base-primary" : "bg-base-error"
        }`}
      ></div>
      <h2 className="text-md font-black text-base-text-50 tracking-widest uppercase">
        {title}
      </h2>
    </div>

    <div className="bg-base-surface-50 border border-base-border-subtle overflow-hidden shadow-sm">
      {children}
    </div>
  </section>
);
