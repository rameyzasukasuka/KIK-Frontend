"use client";

import { Calendar, Home, Inbox, Search, Settings, Plus } from "lucide-react";
import { useEffect, useState } from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

// ================= MENU SIDEBAR KIRI =================
const leftItems = [
  { title: "Home", url: "/dashboard", icon: Home },
  { title: "Inbox", url: "/dashboard/inbox", icon: Inbox },
  { title: "Calendar", url: "/dashboard/calendar", icon: Calendar },
  { title: "Search", url: "/dashboard/search", icon: Search },
  { title: "Settings", url: "/dashboard/settings", icon: Settings },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="min-h-screen w-full flex bg-slate-100 overflow-hidden">
      <Sidebar className="hidden md:block shrink-0">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Application</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {leftItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <a href={item.url} className="flex items-center gap-2">
                        <item.icon size={18} />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>

      {/* ================= CONTENT TENGAH (FULL LEBAR) ================= */}
      <main className="flex-1 overflow-y-auto">
        <div className="w-full p-6">
          {children}
        </div>
      </main>

      {/* ================= SIDEBAR KANAN ================= */}
      <aside className="hidden lg:flex w-72 shrink-0 bg-white border-l shadow-sm p-4">
        <div className="w-full">
          <h3 className="font-semibold mb-4">Aksi Cepat</h3>
          <a
            href="/dashboard/peminjaman/tambah"
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 text-white py-3 hover:bg-blue-700 transition"
          >
            <Plus size={18} />
            Tambah Peminjaman
          </a>
        </div>
      </aside>

      {/* ================= FLOATING BUTTON MOBILE ================= */}
      {isMobile && (
        <a
          href="/dashboard/peminjaman/tambah"
          className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 transition"
        >
          <Plus size={20} />
        </a>
      )}
    </div>
  );
}
