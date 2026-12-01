import type { Metadata, Viewport } from "next";
import { Chakra_Petch, Space_Grotesk } from "next/font/google";
import { headers } from "next/headers";
import type { ReactNode } from "react";
import StoryblokProvider from "../lib/StoryblokProvider";
import "../styles/main.scss";

// Self-hosted via next/font: Turbopack drops remote CSS @import url(...)
// from bundled styles, so fonts can't be loaded from styles/*.scss.
const chakraPetch = Chakra_Petch({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-chakra-petch",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "meteorites-landing",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const isStoryblokPreview = (await headers()).get("x-storyblok-preview") === "1";

  return (
    <html lang="en" className={`${chakraPetch.variable} ${spaceGrotesk.variable}`}>
      <body suppressHydrationWarning>
        <StoryblokProvider
          previewAccessToken={
            isStoryblokPreview ? process.env.STORYBLOK_PREVIEW_TOKEN : undefined
          }
        >
          {children}
        </StoryblokProvider>
      </body>
    </html>
  );
}
