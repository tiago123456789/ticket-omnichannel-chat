"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, List, Download, BarChart, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { handleLogout } = useAuth();

  const navItems = [
    { href: "/admin", label: "Chat", icon: MessageCircle },
    { href: "/admin/tickets", label: "Tickets", icon: List },
    {
      href: "/admin/export-messages-users",
      label: "Export user messages",
      icon: Download,
    },
    {
      href: "/admin/analyse-user-questions",
      label: "Analyse user questions",
      icon: BarChart,
    },
  ];

  return (
    <div className="min-h-screen flex">
      <aside className="w-60 shrink-0 border-r bg-card flex flex-col">
        <div className="p-4 border-b">
          <div className="font-semibold">Ticket Omnichannel</div>
        </div>
        <nav className="p-2 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== "/admin" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                  active
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:bg-accent/50"
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto p-2 border-t">
          <Button variant="outline" className="w-full" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </aside>
      <main className="flex-1 min-w-0">{children}</main>
    </div>
  );
}
