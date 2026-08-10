"use client";

import { BriefcaseBusiness } from "lucide-react";

interface LoadingProps {
  loading: boolean;
}

export default function Loading({ loading }: LoadingProps) {
  if (!loading) return null;

  return (
    <div className="flex min-h-[300px] items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <BriefcaseBusiness
            className="h-8 w-8 animate-pulse text-primary"
          />
        </div>

        <div className="text-center">
          <p className="font-semibold text-foreground">
            Loading...
          </p>

          <p className="text-sm text-muted-foreground">
            Preparing your job applications
          </p>
        </div>
      </div>
    </div>
  );
}