// @ts-ignore Next.js handles global CSS imports without TypeScript declarations.

import "./site.css";
import type { Metadata } from "next";

import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";

import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";

export const metadata: Metadata = {
  title: "VISION — Run your church the smart way",
  description:
    "VISION is the all-in-one church management & community platform purpose-built for African churches: members, QR attendance, dedicated giving accounts, messaging, branded member app, and Live Studio.",
};

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`font-jakarta min-h-screen flex flex-col`}>{children}</div>
  );
}
