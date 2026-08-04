import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

function AppLayout() {
  return (
    <div className="grid grid-cols-[250px_1fr] h-screen grid-rows-[auto_1fr]">
      <Header />
      <Sidebar />
      <main className="bg-gray-50 pt-16 pl-16 pr-24">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
