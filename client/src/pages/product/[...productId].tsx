import { Container, Layout } from "@/components";
import { ListRating, ProductDetails } from "@/components/product";
import { dataTest } from "@/data/data-test";
import { useRouter } from "next/router";
import React from "react";

const Product = () => {
  const router = useRouter();
  const params = router.query.productId;
  console.log("param", params);
  return (
    <>
      {params && (
        <Layout title={dataTest.name} description="Product Page">
          <Container>
            <ProductDetails product={dataTest} />
            <div className="flex flex-col mt-20 gap-4">
              <div>Add Rating</div>
              <ListRating product={dataTest} />
            </div>
          </Container>
        </Layout>
      )}
    </>
  );
};

export default Product;
