import { Link } from "react-router-dom";

interface Props {
  to: string;
  children: string;
  onClick?: () => void;
  className?: string;
}

function TextLink({ to, children, onClick, className }: Props) {
  return (
    <Link
      to={to}
      className={`
        text-base-text-400 hover:text-base-primary
        text-sm font-bold tracking-tight
        transition-all duration-200 ease-in-out
        cursor-pointer
        ${className}
      `}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}

export default TextLink;
