import AdminSidebar from "./AdminSidebar";

export default function AdminRootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen flex-col bg-[#F4F6FB] md:flex-row">
            <AdminSidebar />
            <main className="min-w-0 flex-1">{children}</main>
        </div>
    );
}