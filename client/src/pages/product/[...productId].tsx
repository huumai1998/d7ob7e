import { Container, Layout } from "@/components";
import { ListRating, ProductDetails } from "@/components/product";
import { products } from "@/data";
import { useRouter } from "next/router";
import React from "react";

const Product = () => {
  const router = useRouter();
  const params = router.query.productId;
  console.log("param", params);

  const productsToShow = Array.isArray(params)
    ? params.map((param) => products.find((item) => item.id === param))
    : [products.find((item) => item.id === params)];

  return (
    <>
      {productsToShow.map((product) => (
        <Layout
          key={product?.id}
          title={product?.name}
          description="Product Page"
        >
          <Container>
            <ProductDetails product={product} />
            <div className="flex flex-col mt-20 gap-4">
              <div>Add Rating</div>
              <ListRating product={product} />
            </div>
          </Container>
        </Layout>
      ))}
    </>
  );
};

export default Product;
