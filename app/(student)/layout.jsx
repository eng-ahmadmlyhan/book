"use client";

import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  Menu,
  LogOut,
  Library,
  LayoutDashboard,
  Book,
  Clock,
  User,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Toaster, toast } from "sonner";

export default function StudentLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      try {
        const storedUser = localStorage.getItem("user");
        if (!storedUser) {
          router.replace("/");
        } else {
          const userData = JSON.parse(storedUser);
          if (userData.userType !== "student") {
            router.replace("/dashboard");
          } else {
            setUser(userData);
          }
        }
      } catch (error) {
        console.error("Auth error:", error);
        router.replace("/");
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("rememberMe");
    toast.success("تم تسجيل الخروج بنجاح");
    setTimeout(() => {
      router.replace("/");
    }, 1000);
  };

  const menuItems = [
    { icon: LayoutDashboard, label: "الرئيسية", href: "/student/dashboard" },
    { icon: Book, label: "الكتب", href: "/student/books" },
    { icon: Clock, label: "طلباتي", href: "/student/my-requests" },
    { icon: User, label: "ملفي الشخصي", href: "/student/profile" },
  ];

  const isActive = (href) => {
    if (href === "/student/dashboard") {
      return pathname === "/student/dashboard";
    }
    return pathname.startsWith(href);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const userInitial = user.name ? user.name.charAt(0) : "ط";

  return (
    <div className="min-h-screen bg-gray-50/50" dir="rtl">
      <Toaster position="top-center" richColors />

      <aside
        className={`fixed top-0 right-0 z-50 h-screen transition-transform duration-300 will-change-transform ${
          sidebarOpen ? "translate-x-0" : "translate-x-full"
        } w-80 bg-white border-l border-gray-200 shadow-xl md:translate-x-0 md:w-64`}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-2.5 rounded-xl shadow-lg">
                  <Library className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-gray-900 text-lg">المكتبة الجامعية</h1>
                  <p className="text-xs text-gray-500">مرحباً {user.name}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setSidebarOpen(false)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <ScrollArea className="flex-1 py-4">
            <div className="px-3 space-y-1">
              {menuItems.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className="block"
                  prefetch={true}
                >
                  <Button
                    variant={isActive(item.href) ? "default" : "ghost"}
                    className={`w-full justify-start gap-3 ${
                      isActive(item.href) ? "bg-blue-600 hover:bg-blue-700" : ""
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </Button>
                </Link>
              ))}
            </div>
          </ScrollArea>

          <div className="p-4 border-t space-y-2">
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 text-red-600 hover:text-red-700 hover:bg-red-50"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4" />
              تسجيل الخروج
            </Button>
          </div>
        </div>
      </aside>

      <div className="md:mr-64">
        <header className="bg-white border-b sticky top-0 z-40 shadow-sm">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden"
              >
                <Menu className="w-5 h-5" />
              </Button>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600">
                  <AvatarFallback className="bg-transparent text-white">
                    {userInitial}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden md:block">
                  <p className="font-medium text-gray-900 text-sm">{user.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {user.membershipType === "ذهبي" ? "عضوية ذهبية" : user.membershipType === "فضي" ? "عضوية فضية" : "عضوية أساسية"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="p-6">
          {children}
          <footer className="mt-8 text-center text-sm text-muted-foreground py-4 border-t border-gray-200">
            نظام إدارة المكتبة الجامعية - جميع الحقوق محفوظة © 2026
          </footer>
        </main>
      </div>

      <div
        className={`fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity duration-300 ${
          sidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setSidebarOpen(false)}
      />
    </div>
  );
}