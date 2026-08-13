"use client";

import { signOut } from "@/lib/auth/auth-client";
import { DropdownMenuItem } from "./ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useState } from "react";

export default function SignOutButton() {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOut() {
    if (isSigningOut) return;
    setIsSigningOut(true);

    try {
      const result = await signOut();
      if (result.data) {
        router.push("/sign-in");
        router.refresh();
      } else {
        alert("Error signing out");
      }
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <DropdownMenuItem
      disabled={isSigningOut}
      onClick={handleSignOut}
    >
      {isSigningOut ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Signing out...
        </>
      ) : (
        "Log Out"
      )}
    </DropdownMenuItem>
  );
}
