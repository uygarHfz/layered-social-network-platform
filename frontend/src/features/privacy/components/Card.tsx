interface cardProps {
  title: string;
  description: string;
  icon: string;
  bgColor: string;
}
function Card({ title, description, icon, bgColor }: cardProps) {
  return (
    <div className="rounded-2xl overflow-hidden shadow-base-shadow border border-base-border-subtle flex flex-col h-full bg-base-surface-300">
      <div className={`${bgColor} flex justify-center items-center h-48`}>
        <img src={icon} className="w-24 object-contain" alt={title} />
      </div>

      <div className="bg-base-surface-50/50 p-6 grow">
        <h3 className="font-bold text-xl mb-3 text-base-text-50">{title}</h3>
        <p className="text-base-text-400 text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}

export default Card;
