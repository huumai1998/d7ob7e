import { Container, Layout } from "@/components";
import { CartClient } from "@/components/cart";
import React from "react";

const Cart = () => {
  return (
    <Layout title="Cart" description="Cart Page">
      <div className="pt-8">
        <Container>
          <CartClient />
        </Container>
      </div>
    </Layout>
  );
};

export default Cart;
