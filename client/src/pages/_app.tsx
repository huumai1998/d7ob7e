import App, { AppContext, AppInitialProps, AppProps } from "next/app";
import "../styles/main.scss";
import { SessionProvider } from "next-auth/react";
import { getCurrentUser } from "@/actions";

export default async function MyApp({
  Component,
  pageProps: { session, ...pageProps },
}: AppProps) {
  const currentUser = await getCurrentUser();

  console.log("user<<<<", currentUser);
  return (
    <>
      <SessionProvider session={session}>
        <Component {...pageProps} />
      </SessionProvider>
    </>
  );
}

MyApp.getInitialProps = async (
  context: AppContext
): Promise<AppInitialProps> => {
  const ctx = await App.getInitialProps(context);

  return { ...ctx };
};
