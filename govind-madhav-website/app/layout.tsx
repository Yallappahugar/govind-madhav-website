import "./globals.css";

export const metadata = {
  title: "GOVIND MADHAV SEWA FOUNDATION | Serving Communities with Trust and Transparency",
  description: "Nonprofit organization dedicated to cow protection and supporting elderly people in need",
  keywords: "govind madhav sewa foundation, nonprofit, cow protection, elderly care, donate",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-green-50 text-green-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}