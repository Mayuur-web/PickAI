import type { Metadata } from "next";
import "./globals.css";
import { AtlasProvider } from "@/components/providers";
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CompareTray } from "@/components/compare-tray";

export const metadata: Metadata = {
  title: {
    default: "PickAI — Pick the right AI tool.",
    template: "%s · PickAI",
  },
  description:
    "PickAI is a warm, simple home for AI tools. Explore categories, compare pricing and features, find free plans and alternatives, and check offers with sources.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <AtlasProvider>
          <div className="flex min-h-screen">
            <AppSidebar />
            <div className="flex min-w-0 flex-1 flex-col">
              <SiteHeader />
              <main className="flex-1">{children}</main>
              <SiteFooter />
            </div>
          </div>
          <CompareTray />
        </AtlasProvider>
      </body>
    </html>
  );
}
