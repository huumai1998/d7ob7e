import { products } from "@/data";
import React from "react";
import { ProductCart } from "..";

export const Product = () => {
  return (
    <div
      className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 
                2xl:grid-cols-6 gap-8"
    >
      {products.map((product: any) => {
        return <ProductCart key={product.id} data={product} />;
      })}
    </div>
  );
};
