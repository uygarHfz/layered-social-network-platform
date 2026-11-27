import { Link, useLocation } from "react-router-dom";
import {
  HomeIcon,
  UserGroupIcon,
  BookmarkIcon,
  UserIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import { useAuth } from "../../../features/auth/hooks/useAuth";

export const SidebarNav = () => {
  const { pathname } = useLocation();
  const { loading, isAdmin } = useAuth();

  const navItems = [
    { label: "Anasayfa", path: "/", Icon: HomeIcon },
    { label: "Kaydedilenler", path: "/saved-posts", Icon: BookmarkIcon },
    { label: "Topluluklar", path: "/communities", Icon: UserGroupIcon },
    { label: "Mesajlar", path: "/messages", Icon: UserIcon },
    { label: "Profilim", path: "/profile", Icon: UserIcon },
    {
      label: "Admin Paneli",
      path: "/panel",
      Icon: ShieldCheckIcon,
      isAdminOnly: true,
    },
  ];

  const filteredNavItems = navItems.filter((item) => {
    if (item.isAdminOnly) {
      return isAdmin;
    }
    return true;
  });

  if (loading) return null;

  return (
    <nav className="flex flex-col gap-1">
      {filteredNavItems.map(({ label, path, Icon }) => {
        const isActive = pathname === path;

        return (
          <Link
            key={path}
            to={path}
            title={label}
            className={`flex items-center justify-center xl:justify-start gap-0 xl:gap-3 px-2 xl:px-4 py-3 rounded-xl transition-all group ${
              isActive
                ? "bg-base-surface-100 text-base-primary"
                : "hover:bg-base-surface-50 text-base-text-100"
            }`}
          >
            <Icon
              className={`w-6 h-6 shrink-0 transition-colors ${
                isActive
                  ? "text-base-primary"
                  : "text-base-text-400 group-hover:text-base-primary"
              }`}
            />
            <span
              className={`text-[15px] hidden xl:block tracking-tight ${
                isActive ? "font-black" : "font-semibold"
              }`}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
};
