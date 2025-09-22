// src/components/admin/sidebar.tsx
'use client';

import Link from "next/link";
import { Tooltip, TooltipProvider, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Home, Package, Settings, ShoppingCart, Users2, MessageSquareWarning, Lightbulb } from "lucide-react";
import { Logo } from "../logo";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Sidebar, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";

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
        <Sidebar collapsible="icon" className="hidden sm:flex">
            <div className="flex h-16 items-center justify-center p-2 group-data-[collapsible=icon]:justify-center">
                <Logo className="group-data-[collapsible=icon]:hidden" />
                <Logo className="hidden size-8 group-data-[collapsible=icon]:flex" />
            </div>
            <SidebarMenu className="flex-1 p-2">
                {navLinks.map((link) => (
                    <SidebarMenuItem key={link.href}>
                        <SidebarMenuButton
                            asChild
                            isActive={pathname === link.href}
                            tooltip={link.label}
                        >
                            <Link href={link.href}>
                                {link.icon}
                                <span>{link.label}</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
            <div className="mt-auto p-2">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            asChild
                            isActive={pathname === "/admin/settings"}
                            tooltip="Settings"
                        >
                            <Link href="/admin/settings">
                                <Settings className="h-5 w-5" />
                                <span>Settings</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </div>
        </Sidebar>
    );
}
