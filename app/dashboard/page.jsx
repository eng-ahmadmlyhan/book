"use client";

import { useState } from "react";
import {
  BookOpen,
  Users,
  ShoppingCart,
  TrendingUp,
  TrendingDown,
  Bell,
  Search,
  Menu,
  MoreVertical,
  Clock,
  AlertCircle,
  Book,
  ChevronLeft,
  LogOut,
  Settings,
  FileText,
  Library,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

// مكونات shadcn/ui
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Toaster, toast } from "sonner";

// بيانات الرسم البياني للنشاط
const activityData = [
  { day: "01", borrowed: 45, returned: 30 },
  { day: "05", borrowed: 52, returned: 38 },
  { day: "10", borrowed: 48, returned: 42 },
  { day: "15", borrowed: 65, returned: 48 },
  { day: "20", borrowed: 58, returned: 55 },
  { day: "25", borrowed: 82, returned: 62 },
  { day: "30", borrowed: 95, returned: 72 },
];

// بيانات توزيع الكتب
const booksDistribution = [
  { category: "تكنولوجيا", count: 2450, percentage: 98, color: "bg-orange-500" },
  { category: "أدبي", count: 1890, percentage: 75.6, color: "bg-teal-500" },
  { category: "تاريخ", count: 1560, percentage: 62.4, color: "bg-slate-700" },
  { category: "علوم", count: 1230, percentage: 49.2, color: "bg-yellow-500" },
  { category: "روايات", count: 980, percentage: 39.2, color: "bg-orange-400" },
];

// بيانات الطلبات الأخيرة
const recentOrders = [
  {
    id: "ORD-9921",
    member: "أحمد منصور",
    book: "مقدمة في علم البيانات",
    date: "2023-10-24",
    type: "استعارة",
    status: "مكتمل",
    avatar: "أ",
  },
  {
    id: "ORD-9922",
    member: "سارة خالد",
    book: "تاريخ الأندلس المصور",
    date: "2023-10-24",
    type: "استعارة",
    status: "قيد الانتظار",
    avatar: "س",
  },
  {
    id: "ORD-9923",
    member: "محمد علي",
    book: "فن الحرب",
    date: "2023-10-23",
    type: "إرجاع",
    status: "مكتمل",
    avatar: "م",
  },
  {
    id: "ORD-9924",
    member: "ليلى حسن",
    book: "الخوارزميات المتقدمة",
    date: "2023-10-23",
    type: "استعارة",
    status: "مرفوض",
    avatar: "ل",
  },
  {
    id: "ORD-9925",
    member: "ياسين عمر",
    book: "SQL قواعد البيانات",
    date: "2023-10-22",
    type: "استعارة",
    status: "مكتمل",
    avatar: "ي",
  },
];

// مكون البطاقة الإحصائية
function StatCard({ title, value, trend, trendValue, icon: Icon, color }) {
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
        <div className="flex items-center gap-2">
          {trend === "up" ? (
            <TrendingUp className="w-4 h-4 text-green-500" />
          ) : (
            <TrendingDown className="w-4 h-4 text-red-500" />
          )}
          <span className={trend === "up" ? "text-green-600 text-sm font-medium" : "text-red-600 text-sm font-medium"}>
            {trendValue}
          </span>
          <span className="text-muted-foreground text-sm">من الشهر الماضي</span>
        </div>
      </CardContent>
    </Card>
  );
}

// مكون أيقونة LayoutDashboard
function LayoutDashboard(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  );
}

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    toast.success("تم تسجيل الخروج بنجاح");
    setTimeout(() => {
      window.location.href = "/login";
    }, 1000);
  };

  const menuItems = [
    { icon: LayoutDashboard, label: "لوحة القيادة", active: true, href: "/dashboard" },
    { icon: Book, label: "الكتب", active: false, href: "/books" },
    { icon: Users, label: "الموظفين", active: false, href: "/employees" },
    { icon: Users, label: "الأعضاء", active: false, href: "/members" },
    { icon: ShoppingCart, label: "الطلبات", active: false, href: "/requests" },
  ];

  return (
    <div className="min-h-screen bg-gray-50/50" dir="rtl">
      <Toaster position="top-center" richColors />
      
      {/* الشريط الجانبي */}
      <aside
        className={`fixed top-0 right-0 z-50 h-screen transition-all duration-300 ${
          sidebarOpen ? "translate-x-0" : "translate-x-full"
        } w-80 bg-white border-l border-gray-200 shadow-xl md:translate-x-0 md:w-64`}
      >
        <div className="flex flex-col h-full">
          {/* الشعار */}
          <div className="p-6 border-b">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-2.5 rounded-xl shadow-lg">
                <Library className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-gray-900 text-lg">نظام المكتبة</h1>
                <p className="text-xs text-gray-500">إدارة ذكية</p>
              </div>
            </div>
          </div>

          {/* القائمة */}
          <ScrollArea className="flex-1 py-4">
            <div className="px-3 space-y-1">
              {menuItems.map((item, index) => (
                <a key={index} href={item.href} className="block">
                  <Button
                    variant={item.active ? "default" : "ghost"}
                    className={`w-full justify-start gap-3 ${
                      item.active ? "bg-blue-600 hover:bg-blue-700" : ""
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </Button>
                </a>
              ))}
            </div>
          </ScrollArea>

          {/* الأسفل */}
          <div className="p-4 border-t space-y-2">
            <a href="/dashboard/settings" className="block">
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

      {/* المحتوى الرئيسي */}
      <div className="md:mr-64">
        {/* الرأس */}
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
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600">
                  <AvatarFallback className="bg-transparent text-white">ع</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-gray-900 text-sm">عبد الرحمن محمود</p>
                  <p className="text-xs text-muted-foreground">مشرف النظام</p>
                </div>
              </div>
            </div>
            <div></div>
          </div>
        </header>

        {/* المحتوى */}
        <main className="p-6">
          {/* الترحيب */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              مرحباً بك، عبد الرحمن 👋
            </h1>
            <p className="text-muted-foreground">
              هذا ما يحدث في مكتبتك اليوم. مراجعة سريعة للإحصائيات
            </p>
          </div>

          {/* الأزرار */}
          <div className="flex flex-wrap gap-4 mb-8">
            <Button className="bg-blue-600 hover:bg-blue-700 shadow-sm">
              <FileText className="w-4 h-4 ml-2" />
              إضافة طلب جديد
            </Button>
            <Button variant="outline">
              <TrendingUp className="w-4 h-4 ml-2" />
              تحميل التقرير
            </Button>
          </div>

          {/* البطاقات الإحصائية */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="كتب متأخرة"
              value="12"
              trend="up"
              trendValue="+4%"
              icon={AlertCircle}
              color="red"
            />
            <StatCard
              title="طلبات حالية"
              value="84"
              trend="down"
              trendValue="-2%"
              icon={Clock}
              color="orange"
            />
            <StatCard
              title="الأعضاء النشطون"
              value="3,120"
              trend="up"
              trendValue="+5.2%"
              icon={Users}
              color="blue"
            />
            <StatCard
              title="إجمالي الكتب"
              value="12,450"
              trend="up"
              trendValue="+12%"
              icon={Book}
              color="teal"
            />
          </div>

          {/* الرسوم البيانية */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* توزيع الكتب */}
            <Card>
              <CardHeader>
                <CardTitle>توزيع الكتب حسب التصنيف</CardTitle>
                <CardDescription>أكثر 5 تصنيفات طلباً في المكتبة</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-5">
                  {booksDistribution.map((item, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">{item.category}</span>
                        <span className="text-sm text-muted-foreground">{item.count.toLocaleString()} كتاب</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2.5">
                        <div
                          className={`h-2.5 rounded-full ${item.color} transition-all duration-500`}
                          style={{ width: `${item.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* نشاط الاستعارة والإرجاع */}
            <Card>
              <CardHeader>
                <CardTitle>نشاط الاستعارة والإرجاع</CardTitle>
                <CardDescription>معدل العمليات خلال الثلاثين يوماً الماضية</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={activityData}>
                    <defs>
                      <linearGradient id="colorBorrowed" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorReturned" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#9ca3af" }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: "#9ca3af" }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                        padding: "8px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="borrowed"
                      stroke="#3b82f6"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorBorrowed)"
                      name="استعارة"
                    />
                    <Area
                      type="monotone"
                      dataKey="returned"
                      stroke="#f97316"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorReturned)"
                      name="إرجاع"
                    />
                  </AreaChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-6 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-muted-foreground">استعارة</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    <span className="text-sm text-muted-foreground">إرجاع</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* جدول الطلبات الأخيرة */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>أحدث الطلبات</CardTitle>
                  <CardDescription>متابعة حالة طلبات الاستعارة الأخيرة</CardDescription>
                </div>
                <Button variant="ghost" size="sm" className="gap-1">
                  عرض الكل
                  <ChevronLeft className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-right">رقم الطلب</TableHead>
                    <TableHead className="text-right">العضو</TableHead>
                    <TableHead className="text-right">الكتاب</TableHead>
                    <TableHead className="text-right">التاريخ</TableHead>
                    <TableHead className="text-right">النوع</TableHead>
                    <TableHead className="text-right">الحالة</TableHead>
                    <TableHead className="text-right">الإجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentOrders.map((order, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600">
                            <AvatarFallback className="bg-transparent text-white text-xs">
                              {order.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{order.member}</span>
                        </div>
                      </TableCell>
                      <TableCell>{order.book}</TableCell>
                      <TableCell>{order.date}</TableCell>
                      <TableCell>
                        <Badge variant={order.type === "استعارة" ? "default" : "secondary"}>
                          {order.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            order.status === "مكتمل"
                              ? "default"
                              : order.status === "قيد الانتظار"
                              ? "secondary"
                              : "destructive"
                          }
                          className={
                            order.status === "مكتمل"
                              ? "bg-green-100 text-green-700 hover:bg-green-100"
                              : order.status === "قيد الانتظار"
                              ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
                              : "bg-red-100 text-red-700 hover:bg-red-100"
                          }
                        >
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger>
                            <div className="inline-flex shrink-0 items-center justify-center rounded-lg p-2 hover:bg-muted cursor-pointer transition-colors">
                              <MoreVertical className="w-4 h-4" />
                            </div>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>عرض التفاصيل</DropdownMenuItem>
                            <DropdownMenuItem>تعديل</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600">
                              حذف
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* الفوتر */}
          <footer className="mt-8 text-center text-sm text-muted-foreground py-4">
            نظام إدارة المكتبة الذكي. جميع الحقوق محفوظة © 2026
          </footer>
        </main>
      </div>

      {/* Overlay للشريط الجانبي في الجوال */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}