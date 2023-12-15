"use client";
import { Rating } from "@mui/material";
import Image from "next/image";
import React from "react";
import { Button } from ".";
interface ProductDetailsProps {
  product: any;
}

const Horizontal = () => {
  return <hr className="w-[40%] my-2" />;
};

export const ProductDetails: React.FC<ProductDetailsProps> = ({ product }) => {
  const productRating =
    product.reviews.reduce((acc: number, item: any) => item.rating + acc, 0) /
    product.reviews.length;
  return (
    <div className="grid gird-cols-1 md:grid-cols-2 gap-12">
      <div>
        {" "}
        {/* <Image
          alt={product.name}
          src={product.images[0].image}
          fill
          className="w-full h-full object-contain"
        /> */}
      </div>
      <div className="flex flex-col gap-1 text-slate-500 text-sm">
        <h2 className="text-3xl font-medium text-slate-700">{product.name}</h2>
        <div className="flex items-center gap-3">
          <Rating value={productRating} readOnly />
          <div>{product.reviews.length} reviews</div>
        </div>
        <Horizontal />
        <div className="text-justify">{product.description}</div>
        <Horizontal />
        <div className="flex gap-2">
          <span className="font-semibold">BRAND: </span>
          {product.category}
        </div>
        <div className={product.inStock ? "text-teal-400" : "text-rose-400"}>
          {product.inStock ? product.inStock + " items left" : "Out of Stock"}
        </div>
        <Horizontal />
        <div>Color:</div>
        <Horizontal />
        <div>Quatity:</div>
        <Horizontal />
        <div>
          <Button>Add to Cart</Button>
        </div>
      </div>
    </div>
  );
};
