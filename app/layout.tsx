import type { Metadata } from "next";
import ReduxProvider from "@/store/provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clinic Queue Management",
  description: "Staff login for the clinic queue management system.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
