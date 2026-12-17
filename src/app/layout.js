import { Geist, Geist_Mono } from "next/font/google";
import App_Provider from "@/provider/app_provider";

import '@mantine/core/styles.css';
import "@/style/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Navbar Demo",
  description: "Deploybyme",
};

export const viewport = {
  width: 'device-width',
  initialScale: 1.0,
  maximumScale: 1.0,
  userScalable: 'no',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <App_Provider>
          {children}
        </App_Provider>
      </body>
    </html>
  );
}
