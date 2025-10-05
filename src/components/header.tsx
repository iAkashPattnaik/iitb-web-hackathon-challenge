"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

export function Header() {
  const router = useRouter();
  const pathname = usePathname();

  // Don't show back button on home page
  const isHomePage = pathname === "/";

  const handleBack = () => {
    router.back();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center justify-between px-4">
        <div className="flex items-center space-x-2">
          <h1 className="text-lg font-semibold">{getPageTitle(pathname)}</h1>
        </div>

        {!isHomePage && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleBack}
            className="flex items-center space-x-2 hover:bg-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back</span>
          </Button>
        )}
      </div>
    </header>
  );
}

function getPageTitle(pathname: string): string {
  const pathSegments = pathname.split("/").filter(Boolean);

  if (pathSegments.length === 0) {
    return "Dashboard";
  }

  const pageName = pathSegments[pathSegments.length - 1];
  return pageName.charAt(0).toUpperCase() + pageName.slice(1);
}
