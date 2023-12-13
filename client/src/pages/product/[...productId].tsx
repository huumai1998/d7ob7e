import { Container, ProductDetails } from "@/components";
import { Layout } from "@/components/layout";
import { dataTest } from "@/data/data-test";
import { useRouter } from "next/router";
import React from "react";

const Product = () => {
  const router = useRouter();
  console.log("param", router.query.productId);
  return (
    <Layout title="Product" description="Product Page">
      <Container>
        <ProductDetails product={dataTest} />
      </Container>
    </Layout>
  );
};

export default Product;
