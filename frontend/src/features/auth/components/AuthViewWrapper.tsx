interface Props {
  title: string;
  description: string;
  children: React.ReactNode;
  footerText?: string;
  footerActionText?: string;
  onFooterAction?: () => void;
}

export const AuthViewWrapper = ({
  title,
  description,
  children,
  footerText,
  footerActionText,
  onFooterAction,
}: Props) => (
  <div className="bg-base-surface-100 border border-base-border-subtle p-10 rounded-2xl w-full shadow-2xl">
    <div className="mb-10">
      <h2 className="text-3xl font-black mb-2 text-base-text-50 tracking-tighter uppercase italic leading-none">
        {title}
      </h2>
      <p className="text-base-text-400 text-sm font-medium leading-relaxed opacity-80">
        {description}
      </p>
    </div>

    {children}

    {footerText && (
      <p className="text-base-text-400 text-sm text-center mt-12 font-bold">
        {footerText}
        <button
          onClick={onFooterAction}
          className="text-base-primary font-black hover:underline ml-1 cursor-pointer transition-all"
        >
          {footerActionText}
        </button>
      </p>
    )}
  </div>
);
