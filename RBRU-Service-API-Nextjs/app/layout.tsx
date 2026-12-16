import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ระบบคำร้องขอรับบริการ | RBRU",
  description: "ระบบคำร้องขอรับบริการภายในมหาวิทยาลัยราชภัฏรำไพพรรณี"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>;
}
