import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "./lib/auth/auth";

export default async function proxy(request: NextRequest) {
  const session = await getServerSession();

  const isSignInPage = request.nextUrl.pathname.startsWith("/sign-in");
  const isSignUpPage = request.nextUrl.pathname.startsWith("/sign-up");

  if ((isSignInPage || isSignUpPage) && session?.user) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}
