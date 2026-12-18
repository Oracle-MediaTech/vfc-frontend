import "./site.css";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-mono",
});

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
    <div className={`${jakarta.variable} ${jetbrainsMono.variable} min-h-screen flex flex-col`}>
      {children}
    </div>
  );
}
