import React from "react";
import { Container } from ".";
import Link from "next/link";
import {
  aboutUs,
  footerCategoriesList,
  footerCustomerServiceList,
} from "@/data";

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
          <div className="w-full sm:w-1/2 md:w-1/4 lg:w-1/6 mb-6 flex flex-col gap-2">
            <h3 className="text-base font-bold mb-2">About Us</h3>
            {aboutUs.map(({ id, about }) => (
              <div key={id}>{about}</div>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
};
