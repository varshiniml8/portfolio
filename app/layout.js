import "./globals.css";

export const metadata = {
  title: "Varshini M L — AIML · Software · Cloud",
  description:
    "Portfolio of Varshini M L — projects, tech stack, extracurriculars and achievements.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
