import { MainPage } from "@/components";
import { Layout } from "@/components/layout";
import React from "react";

const HomePage: React.FC = () => {
  return (
    <>
      <Layout title="Home Page" description="This is home pages">
        <div className="m-0 max-w-7xl p-0 box-border overflow-hidden scroll-smooth">
          <MainPage />
          <MainPage />
          <MainPage />
          <MainPage />
        </div>
      </Layout>
    </>
  );
};

export default HomePage;
