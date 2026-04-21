// app/(dashboard)/layout.jsx
"use client";

import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  Users,
  ShoppingCart,
  Menu,
  LogOut,
  Settings,
  Library,
  LayoutDashboard,
  Book,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Toaster, toast } from "sonner";

/**
 * DashboardLayout Component - التخطيط المشترك لجميع صفحات لوحة التحكم
 * يحتوي على القائمة الجانبية (Sidebar) والهيدر (Header) وشريط الحالة
 * @param {Object} props - خصائص المكون
 * @param {React.ReactNode} props.children - محتوى الصفحة الحالية
 * @returns {JSX.Element} - التخطيط المتكامل للوحة التحكم
 */
export default function DashboardLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname(); // المسار الحالي لتحديد العنصر النشط في القائمة
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState(null);

  /**
   * useEffect - التحقق من حالة تسجيل الدخول عند تحميل الصفحة
   * إذا لم يكن المستخدم مسجل الدخول، يتم إعادة التوجيه إلى صفحة تسجيل الدخول
   */
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      // عدم وجود مستخدم -> إعادة توجيه إلى صفحة تسجيل الدخول
      router.push("/login");
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [router]);

  /**
   * handleLogout - معالج تسجيل الخروج
   * يقوم بمسح بيانات المستخدم من localStorage وإعادة التوجيه إلى صفحة تسجيل الدخول
   */
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("rememberMe");
    toast.success("تم تسجيل الخروج بنجاح");
    setTimeout(() => {
      router.push("/login");
    }, 1000);
  };

  /**
   * menuItems - قائمة عناصر القائمة الرئيسية
   * كل عنصر يحتوي على: أيقونة، تسمية، رابط الصفحة
   */
  const menuItems = [
    { icon: LayoutDashboard, label: "لوحة القيادة", href: "/dashboard" },
    { icon: Book, label: "الكتب", href: "/books" },
    { icon: Users, label: "الموظفين", href: "/employees" },
    { icon: Users, label: "الأعضاء", href: "/members" },
    { icon: ShoppingCart, label: "الطلبات", href: "/requests" },
  ];

  /**
   * isActive - التحقق من أن العنصر الحالي نشط بناءً على المسار
   * @param {string} href - رابط العنصر
   * @returns {boolean} - هل العنصر نشط أم لا
   */
  const isActive = (href) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname.startsWith(href);
  };

  // عرض شاشة تحميل بسيطة أثناء التحقق من حالة تسجيل الدخول
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  // الحصول على الحرف الأول من اسم المستخدم للصورة الرمزية
  const userInitial = user.name ? user.name.charAt(0) : "ع";

  return (
    <div className="min-h-screen bg-gray-50/50" dir="rtl">
      <Toaster position="top-center" richColors />

      {/* 
        القائمة الجانبية (Sidebar)
        - في الشاشات الصغيرة: تظهر عند الضغط على زر القائمة
        - في الشاشات الكبيرة: تظهر بشكل دائم على اليمين
      */}
      <aside
        className={`fixed top-0 right-0 z-50 h-screen transition-all duration-300 ${
          sidebarOpen ? "translate-x-0" : "translate-x-full"
        } w-80 bg-white border-l border-gray-200 shadow-xl md:translate-x-0 md:w-64`}
      >
        <div className="flex flex-col h-full">
          {/* رأس القائمة الجانبية - الشعار والعنوان */}
          <div className="p-6 border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-2.5 rounded-xl shadow-lg">
                  <Library className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-gray-900 text-lg">نظام المكتبة</h1>
                  <p className="text-xs text-gray-500">إدارة ذكية</p>
                </div>
              </div>
              {/* زر إغلاق القائمة الجانبية (يظهر فقط في الشاشات الصغيرة) */}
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

          {/* منطقة القابلة للتمرير - تحتوي على قائمة الروابط الرئيسية */}
          <ScrollArea className="flex-1 py-4">
            <div className="px-3 space-y-1">
              {menuItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="block"
                  onClick={() => setSidebarOpen(false)}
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
                </a>
              ))}
            </div>
          </ScrollArea>

          {/* أسفل القائمة الجانبية - إعدادات وتسجيل خروج */}
          <div className="p-4 border-t space-y-2">
            <a href="/dashboard/settings" className="block" onClick={() => setSidebarOpen(false)}>
              <Button variant="ghost" className="w-full justify-start gap-3">
                <Settings className="w-4 h-4" />
                الإعدادات
              </Button>
            </a>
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

      {/* المحتوى الرئيسي للصفحة - يتحرك لليمين عند ظهور القائمة الجانبية في الشاشات الكبيرة */}
      <div className="md:mr-64">
        {/* الهيدر - شريط العلوي */}
        <header className="bg-white border-b sticky top-0 z-40 shadow-sm">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              {/* زر فتح/إغلاق القائمة الجانبية للشاشات الصغيرة */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden"
              >
                <Menu className="w-5 h-5" />
              </Button>
              {/* معلومات المستخدم الحالي */}
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600">
                  <AvatarFallback className="bg-transparent text-white">
                    {userInitial}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-gray-900 text-sm">{user.name}</p>
                  <p className="text-xs text-muted-foreground">{user.role}</p>
                </div>
              </div>
            </div>
            <div></div> {/* عنصر فارغ للمحاذاة */}
          </div>
        </header>

        {/* المحتوى الرئيسي - يتم تمرير الصفحات هنا */}
        <main className="p-6">
          {children}
          {/* تذييل الصفحة - حقوق النشر */}
          <footer className="mt-8 text-center text-sm text-muted-foreground py-4 border-t border-gray-200">
            نظام إدارة المكتبة الذكي. جميع الحقوق محفوظة © 2026
          </footer>
        </main>
      </div>

      {/* طبقة الخلفية المظللة عند فتح القائمة الجانبية في الشاشات الصغيرة */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}