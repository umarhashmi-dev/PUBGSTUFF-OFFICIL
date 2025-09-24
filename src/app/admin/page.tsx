
// src/app/admin/page.tsx
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/lib/supabase";
import { CreditCard, Users, Activity, Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";

type DashboardStats = {
    totalSubscriptions: number;
    newSubscriptions: number;
    totalSales: number;
    newSales: number;
};

export default function AdminDashboardPage() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        const fetchStats = async () => {
            try {
                 const { data: { session } } = await supabase.auth.getSession();
                 if (!session) {
                     throw new Error("You must be logged in to view stats.");
                 }
                
                // Use the user's token to bypass RLS if needed, or rely on policies
                const supabaseClient = createClient(
                    process.env.NEXT_PUBLIC_SUPABASE_URL!,
                    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
                    {
                        global: { headers: { Authorization: `Bearer ${session.access_token}` } }
                    }
                );
                
                // Fetch total subscriptions (users count)
                const { count: totalSubscriptions, error: subError } = await supabaseClient
                    .from('users')
                    .select('*', { count: 'exact', head: true });

                if (subError) throw subError;

                // Fetch new subscriptions in the last month
                const oneMonthAgo = new Date();
                oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
                
                const { count: newSubscriptions, error: newSubError } = await supabaseClient
                    .from('users')
                    .select('*', { count: 'exact', head: true })
                    .gte('created_at', oneMonthAgo.toISOString());

                if (newSubError) throw newSubError;

                // Fetch total sales (orders count)
                const { count: totalSales, error: salesError } = await supabaseClient
                    .from('orders')
                    .select('*', { count: 'exact', head: true });

                if (salesError) throw salesError;

                // Fetch new sales in the last month
                 const { count: newSales, error: newSalesError } = await supabaseClient
                    .from('orders')
                    .select('*', { count: 'exact', head: true })
                    .gte('created_at', oneMonthAgo.toISOString());

                if (newSalesError) throw newSalesError;


                setStats({
                    totalSubscriptions: totalSubscriptions || 0,
                    newSubscriptions: newSubscriptions || 0,
                    totalSales: totalSales || 0,
                    newSales: newSales || 0,
                });

            } catch (error: any) {
                console.error("Error fetching stats:", error);
                toast({
                    title: "Error fetching stats",
                    description: error.message,
                    variant: "destructive"
                });
                // Set stats to 0 on error to avoid breaking the UI
                setStats({
                    totalSubscriptions: 0,
                    newSubscriptions: 0,
                    totalSales: 0,
                    newSales: 0,
                });
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, [toast]);
    
    if (loading) {
        return (
             <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-2">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Subscriptions</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <Loader2 className="h-6 w-6 animate-spin" />
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Sales</CardTitle>
                        <CreditCard className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                       <Loader2 className="h-6 w-6 animate-spin" />
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-2">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                    Subscriptions
                </CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                <div className="text-2xl font-bold">+{stats?.totalSubscriptions}</div>
                <p className="text-xs text-muted-foreground">
                    +{stats?.newSubscriptions} from last month
                </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Sales</CardTitle>
                <CreditCard className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                <div className="text-2xl font-bold">+{stats?.totalSales}</div>
                <p className="text-xs text-muted-foreground">
                    +{stats?.newSales} from last month
                </p>
                </CardContent>
            </Card>
        </div>
    );
}

// Helper to create a client instance with the session token
const createClient = (url: string, key: string, options: any) => {
    return require('@supabase/supabase-js').createClient(url, key, options);
}
