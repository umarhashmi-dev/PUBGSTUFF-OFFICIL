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
    Bell,
    HelpCircle,
    FileText,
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
import { useAuth } from "@/hooks/use-auth";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

const mainNav = [
    { href: "/admin", label: "Dashboard", icon: <Home className="h-6 w-6" /> },
    { href: "/admin/products", label: "Products", icon: <Package className="h-6 w-6" /> },
    { href: "/admin/orders", label: "Orders", icon: <ShoppingCart className="h-6 w-6" /> },
    { href: "/admin/customers", label: "Customers", icon: <Users2 className="h-6 w-6" /> },
];

const secondaryNav = [
    { href: "/admin/reports", label: "Reports", icon: <MessageSquareWarning className="h-6 w-6" /> },
    { href: "/admin/suggestions", label: "Suggestions", icon: <Lightbulb className="h-6 w-6" /> },
];

export default function AdminSidebar() {
    const pathname = usePathname();
    const { user } = useAuth();
    
    return (
        <Sidebar collapsible="icon" className="hidden sm:flex bg-card text-card-foreground border-r">
            <div className="flex h-16 items-center px-4 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-2 border-b justify-between">
                <div className="flex items-center gap-2 group-data-[collapsible=icon]:hidden">
                     <span className="font-bold text-lg">PS</span>
                     <span className="font-semibold text-muted-foreground text-sm">Admin Dashboard</span>
                </div>
                <div className="hidden items-center gap-2 group-data-[collapsible=icon]:flex">
                    <span className="font-bold text-lg">PS</span>
                </div>
                <SidebarTrigger />
            </div>
            
            <SidebarContent className="p-2 flex flex-col">
                <SidebarMenu className="flex-1 gap-2 pt-2">
                    {mainNav.map((link) => (
                        <SidebarMenuItem key={link.href}>
                            <SidebarMenuButton
                                asChild
                                isActive={pathname === link.href}
                                tooltip={link.label}
                                className="justify-start gap-4 px-4"
                            >
                                <Link href={link.href}>
                                    {link.icon}
                                    <span className="group-data-[collapsible=icon]:hidden">{link.label}</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                    <hr className="my-2 border-border" />
                    {secondaryNav.map((link) => (
                        <SidebarMenuItem key={link.href}>
                            <SidebarMenuButton
                                asChild
                                isActive={pathname === link.href}
                                tooltip={link.label}
                                className="justify-start gap-4 px-4"
                            >
                                <Link href={link.href}>
                                    {link.icon}
                                    <span className="group-data-[collapsible=icon]:hidden">{link.label}</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                     <SidebarMenuItem>
                        <SidebarMenuButton
                            asChild
                            isActive={pathname === "/admin/notifications"}
                            tooltip={"Notifications"}
                            className="justify-start gap-4 px-4"
                        >
                            <Link href="#">
                                <Bell className="h-6 w-6" />
                                <span className="group-data-[collapsible=icon]:hidden">Notifications</span>
                                <span className="ml-auto group-data-[collapsible=icon]:hidden h-2 w-2 rounded-full bg-green-500"></span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarContent>

            <SidebarFooter className="p-2 border-t">
                <div className="flex items-center gap-3 p-2">
                     <Avatar className="h-8 w-8">
                        <AvatarImage src={user?.user_metadata.avatar_url ?? ""} alt={user?.user_metadata.full_name ?? ""} />
                        <AvatarFallback>{user?.email?.charAt(0).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 truncate group-data-[collapsible=icon]:hidden">
                        <p className="font-semibold text-sm text-card-foreground truncate">{user?.user_metadata.full_name || user?.email}</p>
                      </div>
                </div>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            asChild
                            isActive={pathname.startsWith("/admin/settings")}
                            tooltip="Settings"
                            className="justify-start gap-4 px-4"
                        >
                            <Link href="/admin/settings">
                                <Settings className="h-6 w-6" />
                                <span className="group-data-[collapsible=icon]:hidden">Settings</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    );
}
