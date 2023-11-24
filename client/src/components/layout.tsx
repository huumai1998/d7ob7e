// components/Layout.tsx
import React from "react";
import Head from "next/head";
import { Navbar } from ".";
import { Provider } from "@/provider/themeProvider";

interface LayoutProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  title = "Default Title",
  description = "Default Description",
  children,
}) => {
  return (
    <div>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Head>
      <Provider>
        {" "}
        <Navbar />
        {children}
      </Provider>
    </div>
  );
};
