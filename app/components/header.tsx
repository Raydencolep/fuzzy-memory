import Link from "next/dist/client/link"
import React from "react" 

export default function Header() {
    return (
        
< header className="flex h-14 items-center justify-between bg-white border-white px-4 sm:px-6">

    <nav className="flex items-center gap-133 text-bold font-large 
    text-zinc-800"> 
    <Link href="/" className="hover:text-zinc-950">
      HOME
    </Link>
    <Link href="/MORE" className="hover:text-zinc-950">
      MORE
    </Link>
    <Link href="/about" className="hover:text-zinc-950">
      ABOUT
    </Link>
    </nav>
    </header>
    )

}