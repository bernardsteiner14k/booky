import Logo from "./Logo";
import MainNav from "./MainNav";

function Sidebar() {
  return (
    <aside className="bg-gray-100 border-r border-gray-200 p-6 text-md grid row-span-full">
      <nav className="flex flex-col gap-[0.8rem]">
        <Logo />
        <MainNav />
      </nav>
    </aside>
  );
}

export default Sidebar;
