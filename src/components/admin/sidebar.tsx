// src/components/admin/sidebar.tsx
'use client';

import Link from "next/link";
import { Tooltip, TooltipProvider, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Home, Package, Settings, ShoppingCart, Users2, MessageSquareWarning, Lightbulb } from "lucide-react";
import { Logo } from "../logo";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navLinks = [
    { href: "/admin", label: "Dashboard", icon: <Home className="h-5 w-5" /> },
    { href: "/admin/products", label: "Products", icon: <Package className="h-5 w-5" /> },
    { href: "/admin/orders", label: "Orders", icon: <ShoppingCart className="h-5 w-5" /> },
    { href: "/admin/customers", label: "Customers", icon: <Users2 className="h-5 w-5" /> },
    { href: "/admin/reports", label: "Reports", icon: <MessageSquareWarning className="h-5 w-5" /> },
    { href: "/admin/suggestions", label: "Suggestions", icon: <Lightbulb className="h-5 w-5" /> },
];

export default function AdminSidebar() {
    const pathname = usePathname();
    return (
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex">
        <TooltipProvider>
            <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
                <div
                className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base"
                >
                  <Logo />
                  <span className="sr-only">PUBGSTUFF</span>
                </div>
                {navLinks.map((link) => (
                    <Tooltip key={link.href}>
                        <TooltipTrigger asChild>
                            <Link
                            href={link.href}
                            className={cn(
                                "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8",
                                pathname === link.href && "bg-accent text-accent-foreground"
                            )}
                            >
                            {link.icon}
                            <span className="sr-only">{link.label}</span>
                            </Link>
                        </TooltipTrigger>
                        <TooltipContent side="right">{link.label}</TooltipContent>
                    </Tooltip>
                ))}
            </nav>
            <nav className="mt-auto flex flex-col items-center gap-4 px-2 sm:py-5">
                <Tooltip>
                <TooltipTrigger asChild>
                    <Link
                    href="/admin/settings"
                    className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8",
                        pathname === "/admin/settings" && "bg-accent text-accent-foreground"
                    )}
                    >
                    <Settings className="h-5 w-5" />
                    <span className="sr-only">Settings</span>
                    </Link>
                </TooltipTrigger>
                <TooltipContent side="right">Settings</TooltipContent>
                </Tooltip>
            </nav>
        </TooltipProvider>
      </aside>
    )
}
