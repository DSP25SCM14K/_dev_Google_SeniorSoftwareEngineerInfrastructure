import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dsp25scm14k.github.io/_dev_Google_SeniorSoftwareEngineerInfrastructure/"),
  title: "Dev Kumar | Infrastructure Software Engineer",
  description: "Dev Kumar designs high-performance distributed compute, storage, and networking infrastructure.",
  icons: { icon: "/favicon.svg" },
  openGraph: { title: "Dev Kumar | Infrastructure Software Engineer", description: "Build the systems everything else depends on.", images: [{ url: "/og.png", width: 1536, height: 1024 }] },
  twitter: { card: "summary_large_image", title: "Dev Kumar | Infrastructure Software Engineer", description: "Build the systems everything else depends on.", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
