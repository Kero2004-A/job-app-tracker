import React from 'react'
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import {
  Briefcase,
  CreditCardIcon,
  SettingsIcon,
  UserIcon,
} from "lucide-react";
import { getServerSession } from '@/lib/auth/auth';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import SignOutButton from './sign-out-btn';

const Navbar = async () => {
  const session = await getServerSession();
  return (
    <nav className="container flex justify-between items-center p-4 mx-auto border-b border-gray-200 bg-white">
      <div>
        <Link href="/" className="flex items-center justify-center gap-2 text-lg font-bold text-ring">
          <Briefcase />
          Job Tracker
        </Link>
      </div>
      <div className="flex gap-4">
        {session?.user ? (
          <div className="flex gap-1 items-center cursor-pointer">
            <Link href="/dashboard">
              <Button variant="ghost" size="lg" className="h-12 px-8 text-lg font-medium cursor-pointer">
                Dashboard
              </Button>
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    aria-label={`Open menu for ${session.user.name || 'account'}`}
                  >
                    <Avatar>
                      <AvatarImage src={session.user.image || undefined} alt={session.user.name || undefined} />
                      <AvatarFallback className="bg-primary font-bold text-white">
                        {session.user.name?.[0].toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                }
              />
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <UserIcon />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <CreditCardIcon />
                  Billing
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <SettingsIcon />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <SignOutButton />
              </DropdownMenuContent>
            </DropdownMenu>
          </div>) :
          <>
            <Link href="/sign-in">
              <Button variant="ghost" size="lg" className="h-12 px-8 text-lg font-medium">
                Login
              </Button>
            </Link>
            <Link href="/">
              <Button size="sm" className="h-12 text-lg font-medium">
                Start for free
              </Button>
            </Link>
          </>
        }
      </div>
    </nav>
  )
}

export default Navbar
