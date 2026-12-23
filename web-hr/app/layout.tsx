/*
 * ORIGENNT HR (hr.origennt.com) — its own Next.js app and Vercel project (decision D13, revised 2026-12-05).
 * Only <html> and <body>, like the old pages; each page brings its own CSS and head tags.
 * suppressHydrationWarning: the dashboard sets <body class="hr-app"> before hydration (old <body> attribute).
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
