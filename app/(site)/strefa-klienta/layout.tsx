import type { Metadata } from "next";
import type { ReactNode } from "react";

/** Strefa klienta to start aplikacji Aga Club, więc zachowuje jej ikonę na iPhonie. */
export const metadata: Metadata = {
  icons: {
    icon: [{ url: "/ikony/aga-192.png", sizes: "192x192", type: "image/png" }],
    apple: "/ikony/apple-touch-icon.png",
  },
};

export default function StrefaKlientaLayout({ children }: { children: ReactNode }) {
  return children;
}
