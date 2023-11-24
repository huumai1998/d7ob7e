"use client";
import { DarkModeBtn } from "@/provider/darkModeBtn";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export const Navbar: React.FC = () => {
  const [scrolling, setScrolling] = useState(false);
  const user = "authenticated";
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setScrolling(scrollTop > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 p-4 ${
        scrolling ? "custom-bg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto">
        <p className="cursor-pointer" onClick={() => router.push("/")}>
          My Navbar
        </p>
        <div>
          <DarkModeBtn />
        </div>
      </div>
    </nav>
  );
};
