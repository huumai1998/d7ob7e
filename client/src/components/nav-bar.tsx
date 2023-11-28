"use client";
import { DarkModeBtn } from "@/provider/darkModeBtn";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Button } from ".";
import { CiLogin, CiLogout } from "react-icons/ci";

export const Navbar: React.FC = () => {
  const [scrolling, setScrolling] = useState(false);
  const user = "authenticated";
  const router = useRouter();

  const links = [
    {
      id: 1,
      link: "about",
      href: "/",
    },

    {
      id: 2,
      link: "about",
      href: "#about",
    },

    {
      id: 3,
      link: "about",
      href: "/",
    },
  ];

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
      className={`transition duration-300 ease-out fixed top-0 left-0 right-0 z-50 p-4 ${
        scrolling ? "custom-bg shadow-lg shadow-black-500/40" : "bg-transparent"
      }`}
    >
      <div className="justify-around flex text-center items-center">
        <div className="cursor-pointer" onClick={() => router.push("/")}>
          LOGO
        </div>
        <div className="justify-between flex text-center items-center gap-5">
          {links.map(({ id, link, href }) => (
            <div key={id}>
              <Link href={href}>{link}</Link>
            </div>
          ))}
        </div>
        <div>
          <div className="justify-between flex text-center items-center gap-5">
            <DarkModeBtn />
            {user ? (
              <>
                <Button>
                  Login <CiLogin size="25" />
                </Button>
              </>
            ) : (
              <>
                <Button>
                  Logout <CiLogout size="25" />
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
