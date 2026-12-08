"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutGrid,
    Users,
    BookOpen,
    ClipboardList,
    BarChart3,
    CalendarDays,
    LogOut,
    Menu,
    X,
} from "lucide-react";

const navItems = [
    { href: "/admin", label: "Overview", icon: LayoutGrid },
    { href: "/admin/users", label: "User Management", icon: Users },
    { href: "/admin/kelas", label: "Kelas Management", icon: BookOpen },
    { href: "/admin/assessments", label: "Assessments", icon: ClipboardList },
    { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
    { href: "/admin/jadwal", label: "Jadwal Guru", icon: CalendarDays },
];

function Brand() {
    return (
        <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B1440] text-sm font-bold text-white">
                R
            </div>
            <div>
                <p className="text-sm font-bold leading-tight text-slate-900">RuangIlmu</p>
                <p className="text-[11px] leading-tight text-slate-400">Admin Portal</p>
            </div>
        </div>
    );
}

export default function AdminSidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const [open, setOpen] = useState(false);

    async function handleLogout() {
        try {
            await fetch("/api/logout", { method: "POST" });
        } finally {
            router.push("/");
            router.refresh();
        }
    }

    return (
        <>
            {/* top bar: hanya tampil di HP */}
            <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-slate-200 bg-white px-4 md:hidden">
                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    aria-label="Buka menu"
                    className="text-slate-700"
                >
                    <Menu size={22} />
                </button>
                <Brand />
            </header>

            {/* latar gelap saat menu terbuka di HP */}
            {open && (
                <div
                    className="fixed inset-0 z-40 bg-black/40 md:hidden"
                    onClick={() => setOpen(false)}
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col justify-between border-r border-slate-200 bg-white transition-transform duration-200 md:sticky md:top-0 md:bottom-auto md:z-auto md:h-screen md:shrink-0 md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="overflow-y-auto">
                    <div className="flex items-center justify-between px-6 py-5">
                        <Brand />
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            aria-label="Tutup menu"
                            className="text-slate-400 hover:text-slate-600 md:hidden"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <nav className="mt-2 space-y-1 px-3">
                        {navItems.map((item) => {
                            const active = pathname === item.href;
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setOpen(false)}
                                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${active
                                            ? "bg-[#2F5FEA] text-white shadow-sm"
                                            : "text-slate-600 hover:bg-slate-50"
                                        }`}
                                >
                                    <Icon size={18} />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                <div className="border-t border-slate-100 px-3 py-4">
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50"
                    >
                        <LogOut size={18} />
                        Logout
                    </button>
                </div>
            </aside>
        </>
    );
}