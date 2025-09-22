// src/app/admin/page.tsx
'use client';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function AdminDashboardPage() {
    const { user } = useAuth();
    const router = useRouter();
    
    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push('/admin/login');
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100">
            <div className="text-center">
                <h1 className="text-4xl font-bold">Welcome to the Admin Dashboard</h1>
                <p className="mt-4 text-lg text-gray-600">
                    You are logged in as: {user?.email}
                </p>
                <Button onClick={handleLogout} className="mt-8">
                    Log Out
                </Button>
            </div>
        </div>
    );
}
