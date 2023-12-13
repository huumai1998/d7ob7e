import { Container, ProductDetails } from "@/components";
import { Layout } from "@/components/layout";
import { dataTest } from "@/data/data-test";
import React from "react";

interface IPrams {
  productId?: string;
}

const Product = ({ params }: { params: IPrams }) => {
  console.log("param", params);
  return (
    <Layout title="Product" description="Product Page">
      <Container>
        <ProductDetails product={dataTest} />
      </Container>
    </Layout>
  );
};

export default Product;
