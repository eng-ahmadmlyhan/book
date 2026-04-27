// app/(dashboard)/layout.jsx
"use client";

// استيراد React و hooks المطلوبة
import React, { useState, useEffect, useRef } from "react";
// استيراد Router للتنقل و Pathname للحصول على المسار الحالي
import { useRouter, usePathname } from "next/navigation";
// استيراد الأيقونات من Lucide React
import {
  Users,          // أيقونة المستخدمين (للموظفين والأعضاء)
  ShoppingCart,   // أيقونة سلة التسوق (للطلبات)
  Menu,           // أيقونة القائمة (للشاشات الصغيرة)
  LogOut,         // أيقونة تسجيل الخروج
  Settings,       // أيقونة الإعدادات
  Library,        // أيقونة المكتبة
  LayoutDashboard,// أيقونة لوحة التحكم
  Book,           // أيقونة الكتاب
  X,              // أيقونة إغلاق القائمة
} from "lucide-react";

// استيراد مكونات UI
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Toaster, toast } from "sonner";

// ========== المكون الرئيسي لتخطيط لوحة تحكم المسؤول ==========
export default function DashboardLayout({ children }) {
  // ========== تعريف المتغيرات والحالات ==========
  const router = useRouter();           // للتنقل بين الصفحات
  const pathname = usePathname();       // للحصول على المسار الحالي
  const [sidebarOpen, setSidebarOpen] = useState(false);  // حالة فتح/غلق القائمة الجانبية
  const [user, setUser] = useState(null);                 // بيانات المستخدم
  const [isLoading, setIsLoading] = useState(true);       // حالة التحميل
  const isCheckingRef = useRef(false);   // منع تنفيذ التحقق من المصادقة أكثر من مرة

  // ========== التحقق من المصادقة عند تحميل الصفحة ==========
  useEffect(() => {
    // منع التنفيذ المتكرر
    if (isCheckingRef.current) return;
    isCheckingRef.current = true;

    const checkAuth = () => {
      try {
        // جلب بيانات المستخدم من localStorage
        const storedUser = localStorage.getItem("user");
        
        // إذا لم يكن هناك مستخدم، التوجيه إلى صفحة تسجيل الدخول
        if (!storedUser) {
          router.replace("/");
          return;
        }
        
        // حفظ بيانات المستخدم
        const userData = JSON.parse(storedUser);
        setUser(userData);
        setIsLoading(false);
      } catch (error) {
        console.error("Auth check error:", error);
        router.replace("/");
      }
    };

    // تأخير صغير لضمان تحميل localStorage
    const timer = setTimeout(checkAuth, 0);
    
    // تنظيف المؤقت وإعادة تعيين المرجع عند إلغاء تحميل المكون
    return () => {
      clearTimeout(timer);
      isCheckingRef.current = false;
    };
  }, [router]);

  // ========== دالة تسجيل الخروج ==========
  const handleLogout = () => {
    // حذف بيانات المستخدم من localStorage
    localStorage.removeItem("user");
    localStorage.removeItem("rememberMe");
    toast.success("تم تسجيل الخروج بنجاح");
    setTimeout(() => {
      router.replace("/");  // التوجيه إلى صفحة تسجيل الدخول
    }, 500);
  };

  // ========== قائمة عناصر القائمة الجانبية ==========
  const menuItems = [
    { icon: LayoutDashboard, label: "لوحة القيادة", href: "/dashboard" },
    { icon: Book, label: "الكتب", href: "/books" },
    { icon: Users, label: "الموظفين", href: "/employees" },
    { icon: Users, label: "الأعضاء", href: "/members" },
    { icon: ShoppingCart, label: "الطلبات", href: "/requests" },
  ];

  // ========== دالة التحقق من أن الرابط هو الرابط النشط ==========
  const isActive = (href) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname.startsWith(href);
  };

  // ========== عرض شاشة التحميل أثناء التحقق من المصادقة ==========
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

  // إذا لم يكن هناك مستخدم، عدم عرض أي شيء
  if (!user) {
    return null;
  }

  // الحرف الأول من اسم المستخدم للصورة الرمزية
  const userInitial = user.name ? user.name.charAt(0) : "ع";

  // ========== واجهة المستخدم ==========
  return (
    <div className="min-h-screen bg-gray-50/50" dir="rtl">
      {/* مكون عرض الإشعارات */}
      <Toaster position="top-center" richColors />

      {/* ========== القائمة الجانبية ========== */}
      <aside
        className={`fixed top-0 right-0 z-50 h-screen transition-all duration-300 ${
          sidebarOpen ? "translate-x-0" : "translate-x-full"
        } w-80 bg-white border-l border-gray-200 shadow-xl md:translate-x-0 md:w-64`}
      >
        <div className="flex flex-col h-full">
          {/* رأس القائمة الجانبية */}
          <div className="p-6 border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* شعار المكتبة */}
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-2.5 rounded-xl shadow-lg">
                  <Library className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-gray-900 text-lg">نظام المكتبة</h1>
                  <p className="text-xs text-gray-500">إدارة ذكية</p>
                </div>
              </div>
              {/* زر إغلاق القائمة (للهواتف) */}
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

          {/* عناصر القائمة القابلة للتمرير */}
          <ScrollArea className="flex-1 py-4">
            <div className="px-3 space-y-1">
              {menuItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="block"
                  onClick={(e) => {
                    e.preventDefault();      // منع السلوك الافتراضي للرابط
                    setSidebarOpen(false);   // إغلاق القائمة بعد النقر (للهواتف)
                    router.push(item.href);  // التنقل باستخدام router
                  }}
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

          {/* زر تسجيل الخروج في أسفل القائمة */}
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

      {/* ========== المحتوى الرئيسي ========== */}
      <div className="md:mr-64">
        {/* رأس الصفحة (Header) */}
        <header className="bg-white border-b sticky top-0 z-40 shadow-sm">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              {/* زر فتح القائمة (للهواتف) */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden"
              >
                <Menu className="w-5 h-5" />
              </Button>
            </div>
            {/* معلومات المستخدم */}
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600">
                <AvatarFallback className="bg-transparent text-white">
                  {userInitial}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-gray-900 text-sm">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.role || user.userType}</p>
              </div>
            </div>
          </div>
        </header>

        {/* المحتوى الرئيسي مع تذييل الصفحة */}
        <main className="p-6">
          {children}
          <footer className="mt-8 text-center text-sm text-muted-foreground py-4 border-t border-gray-200">
            نظام إدارة المكتبة الذكي. جميع الحقوق محفوظة © 2026
          </footer>
        </main>
      </div>

      {/* طبقة خلفية داكنة عند فتح القائمة على الهواتف */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}