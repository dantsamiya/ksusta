import { Link } from "@tanstack/react-router";
import { AlignCenter } from "lucide-react";
import { Button } from "./ui/button";
import UserMenu from "./user-menu";
import { useState } from "react";

export default function Header() {
  const [openNav, setOpenNav] = useState(false);

  const links = [
    { to: "/", label: "Home" },
    { to: "/dashboard", label: "Dashboard" },
    { to: "/todos", label: "Todos" },
    { to: "/student", label: "Students" },
    { to: "/department", label: "Department" },
    { to: "/courses", label: "Courses" },
  ] as const;

  return (
    <header className="bg-gray-300 shadow-lg p-4">
      <div className="flex flex-row items-center justify-between px-2 py-1">
        <Button variant={"ghost"} onClick={() => setOpenNav(!openNav)}>
          <AlignCenter />
        </Button>

        <div className="flex items-center gap-2">
          <UserMenu />
        </div>
      </div>
      <div className="flex justify-center">
        {openNav && (
          <nav className="flex flex-col gap-4 text-lg">
            {links.map(({ to, label }) => {
              return (
                <Link
                  className="hover:bg-gray-500 p-2 rounded-"
                  key={to}
                  to={to}
                  onClick={() => setOpenNav(false)}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
