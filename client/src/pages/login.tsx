import { Container, FormWrap, Layout } from "@/components";
import { LoginForm } from "@/components/form";
import React from "react";

const Login = () => {
  return (
    <Layout title="Login" description="Login">
      <div className="pt-8">
        <Container>
          <FormWrap>
            <LoginForm />
          </FormWrap>
        </Container>
      </div>
    </Layout>
  );
};

export default Login;
