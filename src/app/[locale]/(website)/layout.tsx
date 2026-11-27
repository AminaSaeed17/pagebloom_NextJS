import Navbar from "@/components/layout/navbar/Navbar";
import { ReactNode } from "react"

type props = {
    children: ReactNode;
}


export default function WebsiteLayout({children} : props) {
  return <>
    <Navbar/>
    <main>{children}</main>
  </>
}
