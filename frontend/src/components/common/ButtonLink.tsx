import { Link } from "react-router-dom";

interface Props {
  to: string;
  children: string;
  onClick?: () => void;
  className?: string;
}

function ButtonLink({ to, children, onClick, className }: Props) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`
        inline-flex items-center justify-center 
        px-6 py-2.5 rounded-full 
        bg-base-primary text-base-text-100 
        hover:bg-base-primary-deep 
        text-sm font-semibold
        transition-all duration-200
        cursor-pointer border-none      
        ${className}
      `}
    >
      {children}
    </Link>
  );
}

export default ButtonLink;
