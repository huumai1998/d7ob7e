"use client";
import { useTheme } from "next-themes";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FaRegMoon } from "react-icons/fa6";
import { IoIosSunny } from "react-icons/io";
// import { Moon, Sun } from "../../public";

export const DarkModeBtn = () => {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, systemTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const currentTheme = theme === "system" ? systemTheme : theme;
  return (
    <>
      <div className="theme-container">
        {currentTheme === "light" ? (
          <>
            <div className="themeChange" onClick={() => setTheme("dark")}>
              {/* <BsCloudMoonFill /> */}
              <FaRegMoon />
            </div>
          </>
        ) : (
          <>
            <div className="themeChange" onClick={() => setTheme("light")}>
              <IoIosSunny />
            </div>
          </>
        )}
      </div>
    </>
  );
};
