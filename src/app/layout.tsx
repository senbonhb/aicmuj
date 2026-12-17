import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "AIC MUJ · Atal Incubation Centre, Manipal University Jaipur",
    template: "%s · AIC MUJ",
  },
  description:
    "We back student and early-stage founders from first prototype to first customers, with mentors, labs, workspace and investor connections.",
};

export const viewport: Viewport = {
  themeColor: "#7baedf",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${schibsted.variable} antialiased`}>
      <body className="min-h-dvh overflow-x-clip">
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
