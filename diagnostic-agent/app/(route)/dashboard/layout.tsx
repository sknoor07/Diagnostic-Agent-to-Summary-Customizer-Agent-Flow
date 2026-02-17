"use client";

import ProtectedRoute from "@/components/auth/ProtectedRoute.tsx";
import Navbar from "./_component/Navbar.tsx";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-black text-white">
                <Navbar />
                <div className="flex">
                    <div className="flex-1 p-6">{children}</div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
