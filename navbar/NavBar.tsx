import { Link } from "react-router-dom";
import NavBarItem from "../components/NavBarItem";
import type React from "react";

interface NavBarItemType {
  title: string;
  to: string;
}

interface NavBarProp {
  children?: React.ReactNode;
  logo?: string;
  navBarItems?: NavBarItemType[];
}

const NavBar = ({ children, logo, navBarItems }: NavBarProp) => {
  return (
    <>
      <nav
        className="w-full h-[98px] top-0 z-50 flex justify-between items-center
            sticky shadow-[0_0_4px_0_rgba(0,0,0,0.25)] bg-white px-[200px]"
      >
        <Link to="/">
          <img src={logo} className="w-50" />
        </Link>
        <div className="w-fit flex justify-end gap-25">
          {navBarItems &&
            navBarItems.map((navBarItem) => (
              <NavBarItem
                key={navBarItem.title}
                title={navBarItem.title}
                to={navBarItem.to}
              />
            ))}
        </div>
        {children}
      </nav>
    </>
  );
};

export default NavBar;
