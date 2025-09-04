import ClientLayout from "./ClientLayout"

export const metadata = {
  title: "Buzz Electronics - Empowering Your Digital Life",
  description:
    "Premium electronics including earphones, batteries, speakers, power banks and more. Quality you can trust.",
  generator: "Buzz Electronics",
}

export default function RootLayout({ children }) {
  return <ClientLayout>{children}</ClientLayout>
}


import './globals.css'