import "./globals.css";

export const metadata = {
  title: {
    default: "Micro-Interactions — A Hands-On Learning Kit",
    template: "%s · Micro-Interactions",
  },
  description:
    "29 essential web micro-interactions shown in real use cases, each with the reasoning behind it. Buttons, forms, feedback, and navigation patterns.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
