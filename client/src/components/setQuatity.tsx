"use client";
import { CartProductType } from "@/types";
import React from "react";
import { Button } from ".";

interface setQtyProps {
  cartCounter?: boolean;
  cartProduct: CartProductType;
  handleQtyIncrease: () => void;
  handleQtyDecrease: () => void;
}

export const SetQuatity: React.FC<setQtyProps> = ({
  cartCounter,
  cartProduct,
  handleQtyIncrease,
  handleQtyDecrease,
}) => {
  return (
    <div className="flex gap-8 items-center">
      {cartCounter ? null : <div className="font-semibold">QUATITY</div>}
      <div>
        <Button>-</Button>
        <div>{cartProduct.quatity}</div>
        <Button>+</Button>
      </div>
    </div>
  );
};
