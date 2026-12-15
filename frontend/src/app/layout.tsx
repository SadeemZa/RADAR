import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RADAR | Cybersecurity Intelligence",
  description: "A vulnerability tracking dashboard powered by public CVE data.",
  openGraph: {
    title: "RADAR | Cybersecurity Intelligence",
    description: "A vulnerability tracking dashboard powered by public CVE data.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
