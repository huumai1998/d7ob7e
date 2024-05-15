"use client";
// import { DarkModeBtn } from "@/provider/darkModeBtn";
import Link from "next/link";
// import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { CartCount, Container, UserMenu } from ".";
import { useRouter } from "next/navigation";
// import { CiShoppingCart } from "react-icons/ci";
// import { IoCloseSharp } from "react-icons/io5";

export const Navbar: React.FC = () => {
  const router = useRouter();
  // const [scrolling, setScrolling] = useState(false);
  // const [open, setOpen] = useState(false);
  // const user = "authenticated";
  // const router = useRouter();

  // const links = [
  //   {
  //     id: 1,
  //     link: "about",
  //     href: "/",
  //     className: "hover:text-gray-500",
  //   },

  //   {
  //     id: 2,
  //     link: "about",
  //     href: "#about",
  //     className: "hover:text-gray-500",
  //   },

  //   {
  //     id: 3,
  //     link: "about",
  //     href: "/",
  //     className: "hover:text-gray-500",
  //   },
  // ];

  // useEffect(() => {
  //   const handleScroll = () => {
  //     const scrollTop = window.scrollY;
  //     setScrolling(scrollTop > 50);
  //   };

  //   window.addEventListener("scroll", handleScroll);

  //   return () => {
  //     window.removeEventListener("scroll", handleScroll);
  //   };
  // }, []);

  return (
    <div className="sticky top-0 w-full bg-slate-200 z-30 shadow-sm">
      <div className="py-4 border-b-[1px]">
        <Container>
          <div className="flex items-center justify-between gap-3 md:gap-0">
            <Link href="/" className="font-bold text-2xl">
              E-Shop
            </Link>
            <div className="hidden md:block">Search</div>
            <div className="flex items-center gap-8 md:gap-12">
              <div
                onClick={() => router.push(`/cart`)}
                className="cursor-pointer"
              >
                <CartCount />
              </div>
              <UserMenu />
            </div>
          </div>
        </Container>
      </div>
    </div>
    // <nav
    //   className={`transition duration-300 ease-out fixed top-0 left-0 right-0 z-50 p-4 ${
    //     scrolling ? "custom-bg shadow-lg shadow-black-500/40" : "bg-transparent"
    //   }`}
    // >
    //   <div className="justify-between flex text-center items-center mx-5">
    //     <div className="cursor-pointer" onClick={() => router.push("/")}>
    //       LOGO
    //     </div>
    //     <div className="hidden md:block">
    //       <div className="ml-10 flex items-baseline gap-[3rem]">
    //         {links.map(({ id, link, href, className }) => (
    //           <div key={id} className={className}>
    //             <Link href={href}>{link}</Link>
    //           </div>
    //         ))}
    //       </div>
    //     </div>
    //     <div>
    //       <div className="justify-between flex text-center items-center gap-4">
    //         <DarkModeBtn />
    //         <div className="hidden md:block">
    //           {user ? (
    //             <>
    //               <Button>
    //                 Login <CiLogin size="25" />
    //               </Button>
    //             </>
    //           ) : (
    //             <>
    //               <div className="justify-between flex text-center items-center gap-3">
    //                 {" "}
    //                 <div className="">Hello Huu </div>
    //                 <Button>
    //                   <CiLogout size="25" />
    //                 </Button>
    //               </div>
    //             </>
    //           )}
    //         </div>

    //         <div className="md:hidden cursor-pointer">
    //           {" "}
    //           {!open ? (
    //             <GiHamburgerMenu onClick={() => setOpen(true)} size={20} />
    //           ) : (
    //             <>
    //               <IoCloseSharp onClick={() => setOpen(false)} size={20} />
    //             </>
    //           )}
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    //   {open && (
    //     <div className="md:hidden">
    //       <div className="nav-custom p-6 absolute left-0 z-10 mt-4 w-full  origin-top-right rounded-md py-3 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
    //         <div className="" aria-current="page">
    //           {links.map(({ id, link, href, className }) => (
    //             <div key={id} className={className}>
    //               <Link href={href}>{link}</Link>
    //             </div>
    //           ))}
    //         </div>
    //         <div className="border-t border-gray-700 pb-3 pt-4">
    //           {user ? (
    //             <>
    //               <Button>
    //                 Login <CiLogin size="25" />
    //               </Button>
    //             </>
    //           ) : (
    //             <>
    //               <div>
    //                 <p>Hello Huu </p>
    //               </div>
    //               <Button>
    //                 <CiLogout size="25" />
    //               </Button>
    //             </>
    //           )}
    //         </div>
    //       </div>
    //     </div>
    //   )}
    // </nav>
  );
};
