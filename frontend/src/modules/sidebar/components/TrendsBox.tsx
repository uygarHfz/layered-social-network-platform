const TRENDS_DATA = [
  {
    id: 1,
    category: "Türkiye tarihinde gündemde",
    tag: "#React19",
    count: "12.5 B gönderi",
  },
  {
    id: 2,
    category: "Teknoloji · Gündem",
    tag: "NodeJS",
    count: "8,432 gönderi",
  },
];

export default function TrendsBox() {
  return (
    <div className="border border-base-border-subtle rounded-2xl pt-4 flex flex-col bg-base-surface-50/20">
      <h2 className="font-extrabold text-xl mb-4 px-4 text-base-text-50">
        Neler oluyor?
      </h2>

      {TRENDS_DATA.map((trend) => (
        <div
          key={trend.id}
          className="cursor-pointer hover:bg-base-surface-100 px-4 py-3 transition-colors"
        >
          <div className="flex justify-between items-start">
            <p className="text-sm text-base-text-500 font-medium">
              {trend.category}
            </p>
            <button className="text-base-text-500 hover:text-base-primary">
              ...
            </button>
          </div>
          <p className="text-[15px] font-bold text-base-text-50 mt-0.5">
            {trend.tag}
          </p>
          <p className="text-[13px] text-base-text-500 mt-1 font-medium">
            {trend.count}
          </p>
        </div>
      ))}

      <div className="cursor-pointer hover:bg-base-surface-100 px-4 py-4 rounded-b-2xl transition-colors">
        <p className="text-sm text-base-primary font-normal">
          Daha fazla göster
        </p>
      </div>
    </div>
  );
}
