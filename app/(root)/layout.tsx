import Header from "@/components/ui/landing/Header";
import Footer from "@/components/ui/layout/Footer";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
    title: {
        template: "Snipkit",
        default: "Snipkit - Beautifully designed components for your Next.js projects",
    }
}

export default function HomeLayout({children} : {children: React.ReactNode}) {
    return (
        <>
        <Header />
        <main className="relative w-full pt-0 md:pt-0"> 
            {children}
        </main>
        <Footer />
        </>
    )
}

