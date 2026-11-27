export default function SidebarFooter() {
  const links = [
    { title: "Hakkımızda", href: "/about-us" },
    { title: "Gizlilik Politikası", href: "/privacy" },
  ];

  return (
    <nav className="flex flex-wrap gap-x-3 gap-y-1 px-4 mt-4 select-none">
      {links.map((link) => (
        <a
          key={link.title}
          href={link.href}
          className="text-sm text-base-text-500 hover:text-base-text-300 hover:underline decoration-base-text-500 underline-offset-2 transition-colors font-medium tracking-tight"
        >
          {link.title}
        </a>
      ))}

      <div className="w-full mt-2">
        <span className="text-sm text-base-text-500 font-bold opacity-70">
          © 2026 Node INC.
        </span>
      </div>
    </nav>
  );
}
