import type { Metadata } from "next";
import FlowProviderWrapper from "./components/FlowProviderWrapper";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flow Discovery Filter Demo",
  description: "Demo of discoveryAuthnExclude feature in Flow React SDK",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <FlowProviderWrapper>{children}</FlowProviderWrapper>
      </body>
    </html>
  );
}
