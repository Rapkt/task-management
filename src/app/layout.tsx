import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../Features/NavBar/components/Navbar";
import Footer from "../Features/Footer/components/Footer";
import {ReactNode} from "react";
import {TaskProvider} from "../Shared/context/TaskContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Task Management",
  description: "Capture tasks fast, stay focused on priorities, and keep your workflow clutter-free.",
};
interface RootLayoutProps{
  children: ReactNode;
}

export default function RootLayout({children}:Readonly<RootLayoutProps>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
    <TaskProvider>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </TaskProvider>
    </html>
  );
}