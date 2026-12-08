"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export default function LogoutButton({
    label = "Logout",
    className = "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 disabled:opacity-60",
}: {
    label?: string;
    className?: string;
}) {
    const router = useRouter();
    const [busy, setBusy] = useState(false);

    async function handleLogout() {
        setBusy(true);
        try {
            await fetch("/api/logout", { method: "POST" });
        } finally {
            router.push("/");
            router.refresh();
        }
    }

    return (
        <button type="button" onClick={handleLogout} disabled={busy} className={className}>
            <LogOut size={18} />
            {busy ? "Keluar..." : label}
        </button>
    );
}