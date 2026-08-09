import React from 'react'
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { ArrowRight, Briefcase } from "lucide-react";
const Navbar = () => {
  return (
    <nav className="container flex justify-between items-center p-4 mx-auto border-b border-gray-200 bg-white">
      <div>
        <Link href="/" className=" flex justify-center align-center gap-2  text-lg font-bold text-ring"> <Briefcase /> Job Tracker</Link>
      </div>
      <div className="flex gap-4">
        <  Link href="/sign-up">
          <Button variant="ghost" size="lg" className="h-12 px-8 text-lg font-medium">
            Login
          </Button>
        </Link>
        <Link href="/">
          <Button size="sm" className="h-12 text-lg font-medium">
            Start for free
          </Button>
        </Link>
      </div>
    </nav>
  )
}

export default Navbar
