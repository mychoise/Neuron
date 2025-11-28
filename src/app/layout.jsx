import "./globals.css";

export const metadata = {
  title: "Job Submission",
  description: "Job Submission App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light">
      <body>{children}</body>
    </html>
  );
}
