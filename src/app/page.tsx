import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        
        <h1>Welcome to my site</h1>
        <Link href="/about" className="text-blue-500">About</Link>
        <Link href="/contact" className="text-blue-500">Contact</Link>
        <Link href="/blog" className="text-blue-500">Blog</Link>
        <Link href="/portfolio" className="text-blue-500">Portfolio</Link>
        <Link href="/services" className="text-blue-500">Services</Link>
        <Link href="/contact" className="text-blue-500">Contact</Link>
      </main>
    </div>
  );
}
