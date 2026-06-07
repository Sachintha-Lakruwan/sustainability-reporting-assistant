"use client";

import { Bell, HelpCircle, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Topbar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b bg-background/80 px-6 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="relative flex-1 max-w-xl">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search SLFRS rules, sections or recent uploads..."
          className="pl-9"
        />
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" aria-label="Help">
          <HelpCircle className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Notifications">
          <Bell className="h-4 w-4" />
        </Button>
        <div className="ml-2 flex items-center gap-2 rounded-full border bg-card px-2 py-1 pr-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
            AP
          </span>
          <div className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-medium">G.S. Perera</span>
            <span className="text-xs text-muted-foreground">
              Sustainability lead
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
