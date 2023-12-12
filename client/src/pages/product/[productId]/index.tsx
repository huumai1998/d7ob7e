import { Layout } from "@/components/layout";
import React from "react";

interface IPrams {
  productId?: string;
}

const Product = ({ params }: { params: IPrams }) => {
  console.log("param", params);
  return (
    <Layout title="Product" description="Product Page">
      <div>Product Page</div>
    </Layout>
  );
};

export default Product;
