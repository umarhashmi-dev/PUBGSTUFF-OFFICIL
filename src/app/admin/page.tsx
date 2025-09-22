// src/app/admin/page.tsx
'use client';

export default function AdminDashboardPage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100">
            <div className="text-center">
                <h1 className="text-4xl font-bold">Welcome to the Admin Dashboard</h1>
                <p className="mt-4 text-lg text-gray-600">
                    This is your central hub for managing the website.
                </p>
            </div>
        </div>
    );
}
