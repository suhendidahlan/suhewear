import type { Metadata } from "next";
import localFont from "next/font/local";
import Footer1 from "@/components/pageComponent/footer/footer1";
import "./globals.css";
import { redirect } from "next/navigation";
import Footer2 from "@/components/pageComponent/footer/footer2";

// const font = Roboto({
//   subsets: ["latin"],
//   weight: ["100", "300", "400", "500", "700", "900"],
//   variable: "--font-roboto-mono",
// });
const font = localFont({
  src: [
    {
      path: "./fonts/Poppins-Regular.woff",
      weight: "100 500",
      style: "normal",
    },
  ],
});

export const metadata: Metadata = {
  title: "SUHE Wear Official Store",
  description: "SUHE Wear Official Store and Custom",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={font.className}>
        {children}
        <Footer1 />
      </body>
    </html>
  );
}
