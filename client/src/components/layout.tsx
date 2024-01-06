import React from "react";
import Head from "next/head";
import { Footer, Navbar } from ".";
import { Provider } from "@/provider/themeProvider";
import { Poppins } from "next/font/google";
import { CartProvider } from "@/provider";
import { Toaster } from "react-hot-toast";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "700"] });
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
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Head>
      <div className={`${poppins.className}`}>
        <Toaster
          toastOptions={{
            style: {
              background: "rgb(51 65 85)",
              color: "#fff",
            },
          }}
        />
        <CartProvider>
          <div className="flex flex-col min-h-screen">
            <Provider>
              {" "}
              <Navbar />
              <main className="flex-grow">{children}</main>
              <Footer />
            </Provider>
          </div>
        </CartProvider>
      </div>
    </>
  );
};
