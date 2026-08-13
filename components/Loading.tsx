"use client";

import { BriefcaseBusiness } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoadingProps {
  title?: string;
  description?: string;
  className?: string;
  fullScreen?: boolean;
}

export default function Loading({
  title = "Loading...",
  description = "Preparing your job applications",
  className,
  fullScreen = true,
}: LoadingProps) {

  return (
    <div
      className={cn(
        "flex items-center justify-center bg-background",
        fullScreen ? "min-h-screen" : "min-h-52",
        className
      )}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <BriefcaseBusiness
            className="h-8 w-8 animate-pulse text-primary"
          />
        </div>

        <div className="text-center">
          <p className="font-semibold text-foreground">
            {title}
          </p>

          <p className="text-sm text-muted-foreground">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}