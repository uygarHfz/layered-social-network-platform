import { Link } from "react-router-dom";

function Logo() {
  return (
    <div className="px-4 mb-6">
      <Link to="/" className="flex items-center gap-2 group">
        <div className="w-8 h-8 bg-base-primary rounded-lg flex items-center justify-center text-white font-black shadow-lg shadow-base-primary-soft">
          N
        </div>
        <span className="text-xl font-black text-base-text-50 hidden xl:block tracking-tighter italic">
          Node
        </span>
      </Link>
    </div>
  );
}

export default Logo;
