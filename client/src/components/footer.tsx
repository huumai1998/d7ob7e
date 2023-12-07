import React from "react";
import { Container } from ".";
import Link from "next/link";
import {
  aboutUs,
  footerCategoriesList,
  footerCustomerServiceList,
} from "@/data";
import { CiFacebook, CiLinkedin, CiYoutube } from "react-icons/ci";

export const Footer = () => {
  return (
    <footer className="bg-slate-700 text-slate-200 text-sm mt-16">
      <Container>
        <div className="flex flex-col md:flex-row justify-between pt-16 pb-8">
          <div className="w-full sm:w-1/2 md:w-1/4 lg:w-1/6 mb-6 flex flex-col gap-2">
            <h3 className="text-base font-bold mb-2">Shop Categories</h3>
            {footerCategoriesList.map(({ id, nameTag, href }) => (
              <Link key={id} href={href}>
                {nameTag}
              </Link>
            ))}
          </div>
          <div className="w-full sm:w-1/2 md:w-1/4 lg:w-1/6 mb-6 flex flex-col gap-2">
            <h3 className="text-base font-bold mb-2">Customer Service</h3>
            {footerCustomerServiceList.map(({ id, nameTag, href }) => (
              <Link key={id} href={href}>
                {nameTag}
              </Link>
            ))}
          </div>
          <div className="w-full md:w-1/3 mb-6 md:mb-0">
            <h3 className="text-base font-bold mb-2">About Us</h3>
            {aboutUs.map(({ id, about, copyRight }) => (
              <div key={id}>
                <p className="mb-2">{about}</p>
                <p>{copyRight}</p>
              </div>
            ))}
          </div>
          <div className="w-full sm:w-1/2 md:w-1/4 lg:w-1/6 mb-6 flex flex-col gap-2">
            <h3 className="text-base font-bold mb-2">Follow Us</h3>
            <div className="flex gap-2">
              <Link href="#" target="_blank">
                <CiFacebook size={30} />
              </Link>
              <Link href="#" target="_blank">
                <CiYoutube size={30} />
              </Link>
              <Link href="#" target="_blank">
                <CiLinkedin size={30} />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};
