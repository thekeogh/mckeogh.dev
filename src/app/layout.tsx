import type { Metadata } from "next";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = {
  title: "McKeogh.dev",
  description: "To do...",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <header>McKeogh.dev</header>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
