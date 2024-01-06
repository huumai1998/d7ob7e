"use client";
import { Rating } from "@mui/material";
// import Image from "next/image";
import React, { useCallback, useEffect, useState } from "react";
import { Button, SetQuatity } from "..";
import { CartContextType, CartProductType, SelectedImgType } from "@/types";
import { formatPrice, productRating } from "@/utils";
import SetColor from "../setColor";
import { ProductImage } from ".";
import { useCart } from "@/hooks";
import { MdCheckCircle } from "react-icons/md";
import { useRouter } from "next/navigation";
interface ProductDetailsProps {
  product: any;
}

const Horizontal = () => {
  return <hr className="w-[40%] my-2" />;
};

export const ProductDetails: React.FC<ProductDetailsProps> = ({ product }) => {
  const { handleAddProductToCart, cartProducts } = useCart();
  const [isProductInCart, setIsProductInCart] = useState(false);

  const [cartProduct, setCartProduct] = useState<CartProductType>({
    id: product.id,
    name: product.name,
    description: product.description,
    category: product.category,
    brand: product.brand,
    selectedImg: { ...product.images[0] },
    quatity: 1,
    price: product.price,
  });
  const router = useRouter();

  useEffect(() => {
    setIsProductInCart(false);

    if (cartProducts) {
      const existingIndex = cartProducts.findIndex(
        (item) => item.id === product.id
      );

      if (existingIndex > -1) {
        setIsProductInCart(true);
      }
    }
  }, [cartProducts]);

  // handle Color Selection
  const handleColorSelect = useCallback((value: SelectedImgType) => {
    setCartProduct((prev) => {
      return { ...prev, selectedImg: value };
    });
  }, []);

  // handle Quatity in/decrease
  const handleQtyIncrease = useCallback(() => {
    if (cartProduct.quatity === 10) {
      return;
    }

    setCartProduct((prev) => {
      return { ...prev, quatity: ++prev.quatity };
    });
  }, [cartProduct]);

  const handleQtyDecrease = useCallback(() => {
    if (cartProduct.quatity === 1) {
      return;
    }

    setCartProduct((prev) => {
      return { ...prev, quatity: --prev.quatity };
    });
  }, [cartProduct]);

  console.log(cartProducts);

  return (
    <div className="grid gird-cols-1 md:grid-cols-2 gap-12">
      <ProductImage
        cartProduct={cartProduct}
        product={product}
        handleColorSelect={handleColorSelect}
      />
      <div className="flex py-5 flex-col gap-1 text-slate-500 text-sm">
        <h2 className="text-3xl font-medium text-slate-700">{product.name}</h2>
        <div className="flex items-center gap-3">
          <Rating value={productRating(product)} readOnly />
          <div>{product.reviews.length} reviews</div>
        </div>
        <Horizontal />
        <div className="flex gap-2">
          <span className="font-semibold">PRICE: </span>
          {formatPrice(product.price)}
        </div>
        <Horizontal />
        <div className="text-justify">{product.description}</div>
        <Horizontal />
        <div className="flex gap-2">
          <span className="font-semibold">BRAND: </span>
          {product.category}
        </div>
        <Horizontal />
        <div className={product.inStock ? "text-teal-400" : "text-rose-400"}>
          {product.inStock ? "In Stock" : "Out of Stock"}
        </div>
        <Horizontal />
        {isProductInCart ? (
          <>
            <p className="mb-2 flex text-slate-500 items-center gap-1">
              <MdCheckCircle className="text-teal-400" />
              <span>Product added to cart</span>
            </p>
            <div className="max-w-[300px]">
              <Button
                label="View Cart"
                outline
                onClick={() => {
                  router.push("/cart");
                }}
              />
            </div>
            <div className="max-w-[300px]">
              <Button
                label="Buy Again"
                onClick={() => setIsProductInCart(false)}
              />
            </div>
          </>
        ) : (
          <>
            <SetColor
              cartProduct={cartProduct}
              images={product.images}
              handColorSelect={handleColorSelect}
            />
            <Horizontal />
            <SetQuatity
              cartProduct={cartProduct}
              handleQtyIncrease={handleQtyIncrease}
              handleQtyDecrease={handleQtyDecrease}
            />
            <Horizontal />
            <div className="max-w-[300px]">
              <Button
                label="Add To Cart"
                onClick={() => handleAddProductToCart(cartProduct)}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};
