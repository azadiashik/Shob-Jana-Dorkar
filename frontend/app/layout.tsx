import "./globals.css";import Shell from "@/components/Shell";
export const metadata={title:"FinPulse BD",description:"Understand Money. Decode Markets. Make Smarter Decisions."};
export default function Root({children}:{children:React.ReactNode}){return(<html lang="en"><body><Shell>{children}</Shell></body></html>);}
