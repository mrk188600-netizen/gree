import { Geist, Geist_Mono } from "next/font/google";

import "@/styles/globals.css";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import AuthProvider from "@/contexts/AuthProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const NAV_LINKS = [
  { label: "Dashboard", href: "/" },
  { label: "Donations", href: "/donations" },
  { label: "Requests", href: "/requests" },
  { label: "Logistics", href: "/logistics" },
];

export const metadata = {
  title: "GreenChain | Food-Waste Redistribution",
  description:
    "Operational console for tracking donations, requests, and logistics.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-800`}
      >
        <AuthProvider>
          {/* Top Navigation */}
          

          {/* Main Layout */}
          <div className="flex min-h-screen">
            {/* Sidebar (hidden on small screens) */}

            {/* Main content area */}
            <main className="flex-1 p-4 lg:p-6">{children}</main>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
