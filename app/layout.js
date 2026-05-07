import "./globals.css";

export const metadata = {
  title: "Mamun — Full-stack Developer",
  description:
    "Full-stack developer building production AI-powered applications. Currently working on CareAI, an elderly monitoring system.",
  keywords: ["full-stack developer", "Next.js", "FastAPI", "AI", "Mamun", "Bangladesh"],
  authors: [{ name: "Mamun" }],
  openGraph: {
    title: "Mamun — Full-stack Developer",
    description: "Full-stack developer building production AI-powered applications.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300..800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
