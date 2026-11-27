import { ReactNode } from "react"

type props = {
    children: ReactNode;
}


export default function AuthLayout({children}: props) {
  return <>
    {children}
  </>
}
