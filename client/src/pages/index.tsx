import { Container, Layout, MainPage } from "@/components";
import React from "react";
import { getCurrentUser } from "@/actions";

const HomePage: React.FC = () => {
  const currentUser = getCurrentUser();

  console.log("user<<<<", currentUser);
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
