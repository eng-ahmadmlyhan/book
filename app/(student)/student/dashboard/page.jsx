"use client";

// استيراد React و hooks المطلوبة
import React, { useState, useEffect } from "react";
// استيراد Link للتنقل بين الصفحات
import Link from "next/link";
// استيراد الأيقونات من Lucide React
import {
  Book,           // أيقونة الكتاب
  Clock,          // أيقونة الساعة (للطلبات المعلقة)
  CheckCircle2,   // أيقونة علامة صح (للطلبات المكتملة)
  AlertCircle,    // أيقونة تنبيه (للطلبات المرفوضة/المتأخرة)
  TrendingUp,     // أيقونة الرسم البياني (لنوع العضوية)
  Calendar,       // أيقونة التقويم (للتواريخ)
  ArrowLeft,      // أيقونة سهم لليسار (للرجوع)
} from "lucide-react";

// استيراد مكونات UI
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
// استيراد دوال جلب البيانات
import { getUserRequests, booksData } from "@/lib/data";

// ========== مكون عرض البطاقة الإحصائية ==========
function StatCard({ title, value, icon: Icon, color }) {
  // ألوان الخلفية والنص تعتمد على اللون الممرر
  const bgColorClass = `bg-${color}-50`;
  const textColorClass = `text-${color}-500`;

  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <h3 className="text-2xl font-bold mt-1">{value}</h3>
          </div>
          <div className={`p-3 rounded-lg ${bgColorClass}`}>
            <Icon className={`w-5 h-5 ${textColorClass}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ========== مكون عرض شارة حالة الطلب ==========
function RequestStatusBadge({ status }) {
  // تعريف أشكال الشارة حسب حالة الطلب
  const variants = {
    مكتمل: { className: "bg-blue-100 text-blue-700 border-blue-200", icon: CheckCircle2 },
    "قيد الانتظار": { className: "bg-amber-100 text-amber-700 border-amber-200", icon: Clock },
    مرفوض: { className: "bg-red-100 text-red-700 border-red-200", icon: AlertCircle },
    متأخر: { className: "bg-orange-100 text-orange-700 border-orange-200", icon: AlertCircle },
  };
  const config = variants[status] || variants["قيد الانتظار"];
  const Icon = config.icon;

  return (
    <Badge variant="outline" className={`${config.className} gap-1.5 font-medium`}>
      <Icon className="w-3.5 h-3.5" />
      {status}
    </Badge>
  );
}

// ========== المكون الرئيسي للوحة تحكم الطالب ==========
export default function StudentDashboard() {
  // ========== تعريف المتغيرات والحالات ==========
  const [user, setUser] = useState(null);                    // بيانات المستخدم
  const [recentRequests, setRecentRequests] = useState([]);  // آخر 5 طلبات
  const [stats, setStats] = useState({                       // الإحصائيات
    borrowedBooks: 0,      // الكتب المستعارة
    pendingRequests: 0,    // الطلبات المعلقة
    completedRequests: 0,  // الطلبات المكتملة
  });
  const [recommendedBooks, setRecommendedBooks] = useState([]); // الكتب المقترحة

  // ========== جلب البيانات عند تحميل الصفحة ==========
  useEffect(() => {
    // جلب بيانات المستخدم من localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      
      // جلب طلبات المستخدم
      const userRequests = getUserRequests(userData.id);
      // عرض آخر 5 طلبات فقط
      setRecentRequests(userRequests.slice(0, 5));
      
      // حساب الإحصائيات
      setStats({
        borrowedBooks: userRequests.filter(r => r.type === "استعارة" && r.status === "مكتمل").length,
        pendingRequests: userRequests.filter(r => r.status === "قيد الانتظار").length,
        completedRequests: userRequests.filter(r => r.status === "مكتمل" || r.status === "إرجاع").length,
      });
      
      // جلب الكتب المتاحة للتوصية (أول 4 كتب)
      const availableBooks = booksData.filter(b => b.status === "متاح" && b.availableCopies > 0);
      setRecommendedBooks(availableBooks.slice(0, 4));
    }
  }, []);

  // عرض شاشة التحميل إذا لم تكن البيانات جاهزة
  if (!user) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // ========== واجهة المستخدم ==========
  return (
    <>
      {/* عنوان الصفحة والترحيب */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          مرحباً بك، {user.name} 👋
        </h1>
        <p className="text-muted-foreground">
          هذه هي لوحة تحكمك الشخصية. يمكنك متابعة طلباتك واستعارة الكتب الجديدة.
        </p>
      </div>

      {/* ========== بطاقات الإحصائيات ========== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="الكتب المستعارة"
          value={stats.borrowedBooks}
          icon={Book}
          color="blue"
        />
        <StatCard
          title="الطلبات المعلقة"
          value={stats.pendingRequests}
          icon={Clock}
          color="amber"
        />
        <StatCard
          title="الطلبات المكتملة"
          value={stats.completedRequests}
          icon={CheckCircle2}
          color="blue"
        />
      </div>

      {/* ========== قسم الكتب المقترحة وآخر الطلبات ========== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        
        {/* بطاقة الكتب المقترحة */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>كتب مقترحة لك</CardTitle>
                <CardDescription>أكثر الكتب طلباً والمتاحة حالياً</CardDescription>
              </div>
              {/* رابط لعرض جميع الكتب */}
              <Link href="/student/books">
                <Button variant="ghost" size="sm" className="gap-1">
                  عرض الكل
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recommendedBooks.map((book) => (
                <div key={book.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div>
                    <p className="font-medium text-gray-900">{book.title}</p>
                    <p className="text-sm text-muted-foreground">{book.author}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    {/* تصنيف الكتاب */}
                    <Badge variant="outline" className="bg-blue-50 text-blue-700">
                      {book.category}
                    </Badge>
                    {/* رابط لصفحة استعارة الكتاب */}
                    <Link href={`/student/books/${book.id}`}>
                      <Button size="sm" variant="outline" className="text-blue-600 border-blue-200 hover:bg-blue-50">
                        استعارة
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* بطاقة آخر الطلبات */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>آخر طلباتي</CardTitle>
                <CardDescription>متابعة حالة طلبات الاستعارة والإرجاع</CardDescription>
              </div>
              {/* رابط لعرض جميع الطلبات */}
              <Link href="/student/my-requests">
                <Button variant="ghost" size="sm" className="gap-1">
                  عرض الكل
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {recentRequests.length > 0 ? (
              // عرض قائمة الطلبات الأخيرة
              <div className="space-y-3">
                {recentRequests.map((request) => (
                  <div key={request.id} className="flex items-center justify-between p-3 border-b last:border-0">
                    <div>
                      <p className="font-medium text-gray-900">{request.bookTitle}</p>
                      <div className="flex items-center gap-2 mt-1">
                        {/* نوع الطلب (استعارة/إرجاع) */}
                        <Badge variant="outline" className="text-xs">
                          {request.type === "استعارة" ? "استعارة" : "إرجاع"}
                        </Badge>
                        {/* تاريخ الطلب */}
                        <span className="text-xs text-muted-foreground">{request.date}</span>
                      </div>
                    </div>
                    {/* حالة الطلب */}
                    <RequestStatusBadge status={request.status} />
                  </div>
                ))}
              </div>
            ) : (
              // رسالة في حالة عدم وجود طلبات
              <div className="text-center py-8">
                <Book className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-muted-foreground">لا توجد طلبات سابقة</p>
                <Link href="/student/books">
                  <Button className="mt-4 bg-blue-600 hover:bg-blue-700">
                    استعارة كتاب الآن
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* ========== بطاقة معلومات العضوية ========== */}
      <Card>
        <CardHeader>
          <CardTitle>معلومات العضوية</CardTitle>
          <CardDescription>تفاصيل عضويتك في المكتبة</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* نوع العضوية */}
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
              <div className="p-2 bg-blue-100 rounded-lg">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">نوع العضوية</p>
                <p className="font-semibold text-gray-900">
                  {user.membershipType === "ذهبي" ? "ذهبية" : user.membershipType === "فضي" ? "فضية" : "أساسية"}
                </p>
              </div>
            </div>
            {/* تاريخ الانضمام */}
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">تاريخ الانضمام</p>
                <p className="font-semibold text-gray-900">{user.joinDate}</p>
              </div>
            </div>
            {/* الحد الأقصى للاستعارة حسب نوع العضوية */}
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Book className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">الحد الأقصى للاستعارة</p>
                <p className="font-semibold text-gray-900">
                  {user.membershipType === "ذهبي" ? "5 كتب" : user.membershipType === "فضي" ? "3 كتب" : "كتابين"}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}