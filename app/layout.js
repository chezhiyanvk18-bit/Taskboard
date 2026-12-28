import Link from "next/link";
import { StoreProvider } from "@/lib/store";
import "./globals.css";
export const metadata = { title: "TaskBoard" };
export default function Layout({ children }) {
  return (
    <html lang="en"><body>
      <nav className="flex gap-6 border-b border-slate-300 bg-white px-6 py-4">
        <b>TaskBoard</b><Link href="/">Dashboard</Link><Link href="/projects">Projects</Link>
      </nav>
      <main className="mx-auto max-w-5xl p-6"><StoreProvider>{children}</StoreProvider></main>
    </body></html>
  );
}
