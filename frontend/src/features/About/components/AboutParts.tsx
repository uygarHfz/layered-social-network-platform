interface AboutPartsProps {
  title: string;
  description: string;
  image: string;
  bgColor?: string;
  buttonText?: string;
}

function AboutParts({
  title,
  description,
  image,
  bgColor = "bg-base-surface-100",
}: AboutPartsProps) {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between py-20 px-6 max-w-7xl mx-auto gap-12">
      <div className="w-full md:w-1/2 space-y-8">
        <h2 className="text-5xl md:text-7xl font-black text-base-text-50 tracking-tighter uppercase leading-none">
          {title}
        </h2>
        <p className="text-lg md:text-xl text-base-text-200 leading-relaxed max-w-md">
          {description}
        </p>
      </div>

      <div className="w-full md:w-1/2 flex justify-center md:justify-end">
        <div
          className={`relative ${bgColor} rounded-[3rem] w-full max-w-125 aspect-square flex items-center justify-center overflow-hidden shadow-base-shadow border border-base-border-default`}
        >
          <img
            src={image}
            alt={title}
            className="w-[88%] h-[88%] object-cover rounded-[2.5rem] shadow-xl border border-base-border-strong"
          />
        </div>
      </div>
    </section>
  );
}

export default AboutParts;
