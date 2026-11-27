import SearchBar from "./components/SearchBar";
import SidebarFooter from "./components/SidebarFooter";

export default function RightSidebar() {
  return (
    <aside className="sticky top-0 h-screen py-2 px-6 overflow-y-auto scrollbar-hide flex flex-col gap-4 pb-20">
      <SearchBar />
      <SidebarFooter />
    </aside>
  );
}
