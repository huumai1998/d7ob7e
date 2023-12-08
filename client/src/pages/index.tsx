import { Container, MainPage } from "@/components";
import { Layout } from "@/components/layout";
import React from "react";

const HomePage: React.FC = () => {
  return (
    <>
      <Layout title="Home Page" description="This is home pages">
        <div className="p-8">
          <Container>
            <MainPage />
          </Container>
        </div>
      </Layout>
    </>
  );
};

export default HomePage;
