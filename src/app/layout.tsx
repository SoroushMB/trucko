import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const bon = localFont({
  src: [
    { path: "../../fonts/Bon/03 Webfonts/Woff2/bon-Thin.woff2", weight: "100", style: "normal" },
    { path: "../../fonts/Bon/03 Webfonts/Woff2/bon-Extralight.woff2", weight: "200", style: "normal" },
    { path: "../../fonts/Bon/03 Webfonts/Woff2/bon-Light.woff2", weight: "300", style: "normal" },
    { path: "../../fonts/Bon/03 Webfonts/Woff2/bon-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/Bon/03 Webfonts/Woff2/bon-Medium.woff2", weight: "500", style: "normal" },
    { path: "../../fonts/Bon/03 Webfonts/Woff2/bon-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../../fonts/Bon/03 Webfonts/Woff2/bon-Bold.woff2", weight: "700", style: "normal" },
    { path: "../../fonts/Bon/03 Webfonts/Woff2/bon-Extrabold.woff2", weight: "800", style: "normal" },
    { path: "../../fonts/Bon/03 Webfonts/Woff2/bon-Black.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-bon",
  display: "swap",
});

export const metadata: Metadata = {
  title: "تراکو | هاب هوشمند فرمان و مدیریت لجستیک",
  description: "سامانه یکپارچه پایش هوشمند ناوگان، کانتینرها، انبارداری و رهگیری لحظه‌ای محموله‌ها",
};

const COLOR_SCHEME_INIT = `
(function(){
  try {
    var saved = localStorage.getItem("color-scheme");
    var scheme = (saved === "light" || saved === "dark") ? saved : "light";
    var root = document.documentElement;
    root.dataset.theme = scheme;
    root.classList.toggle("dark", scheme === "dark");
    root.style.colorScheme = scheme;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" data-theme="light" className={bon.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: COLOR_SCHEME_INIT }} />
      </head>
      <body className="min-h-screen antialiased selection:bg-[#ff571a]/20 selection:text-[#ff571a]">
        {children}
      </body>
    </html>
  );
}
