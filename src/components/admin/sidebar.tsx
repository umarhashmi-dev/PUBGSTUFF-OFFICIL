// src/components/admin/sidebar.tsx
'use client';

import Link from "next/link";
import { 
    Home, 
    Package, 
    Settings, 
    ShoppingCart, 
    Users2, 
    MessageSquareWarning, 
    Lightbulb,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { 
    Sidebar, 
    SidebarMenu, 
    SidebarMenuItem, 
    SidebarMenuButton,
    SidebarContent,
    SidebarFooter,
    SidebarTrigger
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useAuth } from "@/hooks/use-auth";

const navLinks = [
    { href: "/admin", label: "Dashboard", icon: <Home /> },
    { href: "/admin/products", label: "Products", icon: <Package /> },
    { href: "/admin/orders", label: "Orders", icon: <ShoppingCart /> },
    { href: "/admin/customers", label: "Customers", icon: <Users2 /> },
    { href: "/admin/reports", label: "Reports", icon: <MessageSquareWarning /> },
    { href: "/admin/suggestions", label: "Suggestions", icon: <Lightbulb /> },
];

export default function AdminSidebar() {
    const pathname = usePathname();
    const { user } = useAuth();
    
    return (
        <Sidebar collapsible="icon" className="hidden sm:flex bg-card text-card-foreground border-r">
            <div className="flex h-16 items-center p-4 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-2 border-b justify-between">
                <div className="flex items-center gap-2">
                    <span className="font-bold text-xl group-data-[collapsible=icon]:hidden">
                        PUBGSTUFF
                    </span>
                     <span className="font-bold text-xl hidden group-data-[collapsible=icon]:inline">
                        PS
                    </span>
                </div>
                <SidebarTrigger className="group-data-[collapsible=icon]:hidden" />
            </div>
            
            <SidebarContent className="p-2">
                <SidebarMenu>
                    {navLinks.map((link) => (
                        <SidebarMenuItem key={link.href}>
                            <SidebarMenuButton
                                asChild
                                isActive={pathname === link.href}
                                tooltip={link.label}
                                className="justify-start gap-3"
                            >
                                <Link href={link.href}>
                                    {link.icon}
                                    <span className="group-data-[collapsible=icon]:hidden">{link.label}</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarContent>

            <SidebarFooter className="p-2 border-t">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            asChild
                            isActive={pathname.startsWith("/admin/settings")}
                            tooltip="Settings"
                            className="justify-start gap-3"
                        >
                            <Link href="/admin/settings">
                                <Settings />
                                <span className="group-data-[collapsible=icon]:hidden">Settings</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
                 <div className="flex items-center gap-3 p-2 rounded-lg mt-2">
                    <Avatar className="h-9 w-9">
                        <AvatarImage src={user?.user_metadata.avatar_url ?? ""} alt={user?.user_metadata.full_name ?? ""} />
                        <AvatarFallback>{user?.email?.charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 truncate group-data-[collapsible=icon]:hidden">
                        <p className="font-semibold text-sm truncate">{user?.user_metadata.full_name || user?.email}</p>
                        <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                    </div>
                </div>
            </SidebarFooter>
        </Sidebar>
    );
}
