"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, ReactNode } from "react";

interface NavbarStyleProps {
  children: ReactNode;
}

const NavbarStyle: React.FC<NavbarStyleProps> = ({ children }) => {
  const pathname = usePathname();
  const [bgColor, setBgColor] = useState<string>(
    "bg-white text-black "
  );

  useEffect(() => {
    if (pathname !== "/") {
      setBgColor("bg-white text-black border-b");
    } else {
      setBgColor("bg-white text-black");
    }
  }, [pathname]);

  return (
    <header className={`w-screen h-16 fixed top-0 z-30 px-6  ${bgColor}`}>
      {children}
    </header>
  );
};

export default NavbarStyle;
