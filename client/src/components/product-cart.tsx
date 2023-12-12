"use client";
import { TruncateText, formatPrice } from "@/utils";
import { Rating } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

interface ProducCartProps {
  data: any;
}

export const ProductCart: React.FC<ProducCartProps> = ({ data }) => {
  const router = useRouter();

  const handleProduct = () => {
    if(data.id !)
  }
  const productRating =
    data.reviews.reduce((acc: number, item: any) => item.rating + acc, 0) /
    data.reviews.length;
  return (
    <>
      <div
        onClick={() => router.push(`/product/${data.id}`)}
        className="col-span-1 cursor-pointer 
      border-[1.2px] border-slate-200 bg-slate-50
      rounded-sm p-2 transition hover:scale-105 text-center text-sm"
      >
        <div
          className="flex flex-col items-center w-full
        gap-1"
        >
          <div className="aspect-square overflow-hidden relative w-full">
            <Image
              alt={data.name}
              src={data.images[0].image}
              fill
              className="w-full h-full object-contain"
            />
          </div>
          <div className="mt-4">{TruncateText(data.name)}</div>
          <div>
            <Rating value={productRating} readOnly />
          </div>
          <div>{data.reviews.length} reviews</div>
          <div className="font-semibold">{formatPrice(data.price)}</div>
        </div>
      </div>
    </>
  );
};
