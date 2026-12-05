import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const peyda = localFont({
  src: [
    { path: "../../fonts/peyda/PeydaWeb-Thin.woff2", weight: "100", style: "normal" },
    { path: "../../fonts/peyda/peydaWeb-extralight.woff2", weight: "200", style: "normal" },
    { path: "../../fonts/peyda/peydaWeb-light.woff2", weight: "300", style: "normal" },
    { path: "../../fonts/peyda/PeydaWeb-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/peyda/PeydaWeb-Medium.woff2", weight: "500", style: "normal" },
    { path: "../../fonts/peyda/PeydaWeb-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../../fonts/peyda/PeydaWeb-Bold.woff2", weight: "700", style: "normal" },
    { path: "../../fonts/peyda/PeydaWeb-ExtraBold.woff2", weight: "800", style: "normal" },
    { path: "../../fonts/peyda/PeydaWeb-Black.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-peyda",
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
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = (saved === "light" || saved === "dark") ? saved : "light";
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={peyda.variable} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light" />
        <script dangerouslySetInnerHTML={{ __html: COLOR_SCHEME_INIT }} />
      </head>
      <body className="min-h-screen antialiased selection:bg-[#ff571a]/20 selection:text-[#ff571a]">
        {children}
      </body>
    </html>
  );
}
