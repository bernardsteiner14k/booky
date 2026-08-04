import { NavLink } from "react-router-dom";
import { HiOutlineHomeModern } from "react-icons/hi2";
import { HiOutlineUsers } from "react-icons/hi2";
import { HiOutlineCog8Tooth } from "react-icons/hi2";
import { HiOutlineCalendarDays } from "react-icons/hi2";
import { HiOutlineHome } from "react-icons/hi2";

function MainNav() {
  const navlinks =
    "align-center gap-[1.2rem] flex hover:bg-gray-50 hover:rounded-sm text-gray-900 transition-all duration-[0.3s] p-2 active:bg-gray-200 active:rounded-sm active:text-gray-900";
  return (
    <>
      <ul className="flex flex-col gap-[0.8rem]">
        <li>
          {" "}
          <NavLink to="/dashboard" className={navlinks}>
            <HiOutlineHome className="h-6 w-6 " />
            <span>Dashboard</span>
          </NavLink>
        </li>
        <li>
          {" "}
          <NavLink to="/bookings" className={navlinks}>
            <HiOutlineCalendarDays className="h-6 w-6" />
            <span>Bookings</span>
          </NavLink>
        </li>
        <li>
          {" "}
          <NavLink to="/cabins" className={navlinks}>
            <HiOutlineHomeModern className="h-6 w-6" />
            <span>Cabins</span>
          </NavLink>
        </li>
        <li>
          {" "}
          <NavLink to="/settings" className={navlinks}>
            <HiOutlineCog8Tooth className="h-6 w-6" />
            <span>Settings</span>
          </NavLink>
        </li>
        <li>
          {" "}
          <NavLink to="/users" className={navlinks}>
            <HiOutlineUsers className="h-6 w-6" />
            <span>Users</span>
          </NavLink>
        </li>
        <li>
          {" "}
          <NavLink to="/accounts" className={navlinks}>
            Accounts
          </NavLink>
        </li>
      </ul>
    </>
  );
}

export default MainNav;
