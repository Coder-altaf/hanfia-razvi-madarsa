import type { ReactNode } from "react";

import Header from "@/components/layout/public/Header";
import Footer from "@/components/layout/public/Footer";
import NoticeBar from "@/components/layout/public/NoticeBar";

// ==========================================
// PUBLIC LAYOUT PROPS
// ==========================================

interface PublicLayoutProps {
  children: ReactNode;
}

// ==========================================
// PUBLIC WEBSITE LAYOUT
// ==========================================

export default function PublicLayout({
  children,
}: PublicLayoutProps) {
  return (
    <div
      className="
        flex min-h-screen
        flex-col
        bg-background
        text-foreground
      "
    >

      {/* Header, Top Bar & Navigation */}

      <Header />

      {/* Latest Notice & Announcement Bar */}

      <NoticeBar />

      {/* Dynamic Page Content */}

      <main
        id="main-content"
        className="w-full flex-1"
      >
        {children}
      </main>

      {/* Global Public Footer */}

      <Footer />

    </div>
  );
}