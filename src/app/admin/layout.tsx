import type { Metadata } from "next";

/**
 * The admin area is intentionally undiscoverable: no link to it exists
 * anywhere on the public site, and search engines are told to stay out.
 */
export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
