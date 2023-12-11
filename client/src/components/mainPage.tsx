import React from "react";
import { About, Banner } from ".";
import { products } from "@/data";
import { TruncateText } from "@/utils";

export const MainPage = () => {
  return (
    <>
      <div>
        <Banner />
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 
        2xl:grid-cols-6 gap-8"
        >
          {products.map((product: any) => {
            return <div key={product.id}>{TruncateText(product.name)}</div>;
          })}
        </div>
      </div>
    </>
  );
};
