/*
 * LAUNCHPAD (launchpad.origennt.com) — its own Next.js app and Vercel project (decision D13, revised
 * 2026-12-05). Only <html lang="en-IN"> and <body>, like the old page; the page brings its own CSS and head tags.
 * suppressHydrationWarning: the old head script adds the `pre` class to <html> before hydration.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
