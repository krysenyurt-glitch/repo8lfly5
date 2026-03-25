import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meta Support",
  description: "Meta account restriction appeal",
  icons: {
    icon: "/img/ic_logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className="min-h-full flex flex-col"
        style={{
          backgroundColor: "#F5F6F6",
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
          margin: 0,
          padding: 0,
        }}
      >
        {children}
      </body>
    </html>
  );
}
