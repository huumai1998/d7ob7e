import { Container, FormWrap, Layout } from "@/components";
import { RegisterForm } from "@/components/form";
import React from "react";

const Register = () => {
  return (
    <Layout title="Register" description="Register">
      <div className="pt-8">
        <Container>
          <FormWrap>
            <RegisterForm />
          </FormWrap>
        </Container>
      </div>
    </Layout>
  );
};

export default Register;

// have to be done next week
