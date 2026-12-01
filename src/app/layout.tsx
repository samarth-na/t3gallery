import "../styles/globals.css";
import "@uploadthing/react";
import { TopNav } from "./_component/TopNav";
import { ClerkProvider } from "@clerk/nextjs";

import { type Metadata } from "next";
import { Space_Grotesk, Fraunces } from "next/font/google";
import { NextSSRPlugin } from "@uploadthing/react/next-ssr-plugin";
import { extractRouterConfig } from "uploadthing/server";
import { ourFileRouter } from "./api/uploadthing/core";
import React from "react";

export const metadata: Metadata = {
    title: "T3gallery",
    // description: '',
    icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    variable: "--font-space-grotesk",
});

const fraunces = Fraunces({
    subsets: ["latin"],
    variable: "--font-fraunces",
    display: "swap",
});

export default function RootLayout({
    children,
    modal,
}: Readonly<{ children: React.ReactNode; modal: React.ReactNode }>) {
    return (
        <ClerkProvider>
            <html lang="en">
                <NextSSRPlugin
                    /**
                     * The `extractRouterConfig` will extract **only** the route configs
                     * from the router to prevent additional information from being
                     * leaked to the client. The data passed to the client is the same
                     * as if you were to fetch `/api/uploadthing` directly.
                     */
                    routerConfig={extractRouterConfig(ourFileRouter)}
                />
                <body
                    className={`font-sans ${spaceGrotesk.variable} ${fraunces.variable}`}
                >
                    <TopNav />
                    {children}
                    {modal}
                    <div id="modal-root" />
                </body>
            </html>
        </ClerkProvider>
    );
}
