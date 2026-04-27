// app/(dashboard)/dashboard/page.jsx
"use client";

// استيراد الأيقونات من Lucide React
import {
  Users,          // أيقونة المستخدمين (للأعضاء النشطين)
  Clock,          // أيقونة الساعة (للطلبات الحالية)
  AlertCircle,    // أيقونة تنبيه (للكتب المتأخرة)
  Book,           // أيقونة الكتاب (لإجمالي الكتب)
  TrendingUp,     // أيقونة ارتفاع (للاتجاه الإيجابي)
  TrendingDown,   // أيقونة انخفاض (للاتجاه السلبي)
} from "lucide-react";
// استيراد مكونات الرسم البياني من Recharts
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// استيراد مكونات UI
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";

// ========== بيانات نشاط الاستعارة والإرجاع (للرسم البياني) ==========
const activityData = [
  { day: "01", borrowed: 45, returned: 30 },  // اليوم الأول
  { day: "05", borrowed: 52, returned: 38 },  // اليوم الخامس
  { day: "10", borrowed: 48, returned: 42 },  // اليوم العاشر
  { day: "15", borrowed: 65, returned: 48 },  // اليوم الخامس عشر
  { day: "20", borrowed: 58, returned: 55 },  // اليوم العشرون
  { day: "25", borrowed: 82, returned: 62 },  // اليوم الخامس والعشرون
  { day: "30", borrowed: 95, returned: 72 },  // اليوم الثلاثون
];

// ========== بيانات توزيع الكتب حسب التصنيف ==========
const booksDistribution = [
  { category: "تكنولوجيا", count: 2450, percentage: 98, color: "bg-orange-500" },
  { category: "أدبي", count: 1890, percentage: 75.6, color: "bg-teal-500" },
  { category: "تاريخ", count: 1560, percentage: 62.4, color: "bg-slate-700" },
  { category: "علوم", count: 1230, percentage: 49.2, color: "bg-yellow-500" },
  { category: "روايات", count: 980, percentage: 39.2, color: "bg-orange-400" },
];

// ========== بيانات أحدث الطلبات ==========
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

// ========== مكون عرض البطاقة الإحصائية ==========
function StatCard({ title, value, trend, trendValue, icon: Icon, color }) {
  // تحديد ألوان الخلفية والنص حسب اللون الممرر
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
        {/* اتجاه التغير (صاعد أو نازل) */}
        <div className="flex items-center gap-2">
          {trend === "up" ? (
            <TrendingUp className="w-4 h-4 text-green-500" />
          ) : (
            <TrendingDown className="w-4 h-4 text-red-500" />
          )}
          <span
            className={
              trend === "up"
                ? "text-green-600 text-sm font-medium"
                : "text-red-600 text-sm font-medium"
            }
          >
            {trendValue}
          </span>
          <span className="text-muted-foreground text-sm">من الشهر الماضي</span>
        </div>
      </CardContent>
    </Card>
  );
}

// ========== المكون الرئيسي للوحة تحكم المسؤول ==========
export default function DashboardPage() {
  return (
    <>
      {/* عنوان الصفحة والترحيب */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">مرحباً بك، عبد الرحمن 👋</h1>
        <p className="text-muted-foreground">
          هذا ما يحدث في مكتبتك اليوم. مراجعة سريعة للإحصائيات
        </p>
      </div>

      {/* ========== بطاقات الإحصائيات الرئيسية ========== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* كتب متأخرة */}
        <StatCard
          title="كتب متأخرة"
          value="12"
          trend="up"
          trendValue="+4%"
          icon={AlertCircle}
          color="red"
        />
        {/* طلبات حالية */}
        <StatCard
          title="طلبات حالية"
          value="84"
          trend="down"
          trendValue="-2%"
          icon={Clock}
          color="orange"
        />
        {/* الأعضاء النشطون */}
        <StatCard
          title="الأعضاء النشطون"
          value="3,120"
          trend="up"
          trendValue="+5.2%"
          icon={Users}
          color="blue"
        />
        {/* إجمالي الكتب */}
        <StatCard
          title="إجمالي الكتب"
          value="12,450"
          trend="up"
          trendValue="+12%"
          icon={Book}
          color="teal"
        />
      </div>

      {/* ========== القسم السفلي: توزيع الكتب + الرسم البياني ========== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        
        {/* بطاقة توزيع الكتب حسب التصنيف */}
        <Card>
          <CardHeader>
            <CardTitle>توزيع الكتب حسب التصنيف</CardTitle>
            <CardDescription>أكثر 5 تصنيفات طلباً في المكتبة</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              {booksDistribution.map((item, index) => (
                <div key={index}>
                  {/* اسم التصنيف وعدد الكتب */}
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">{item.category}</span>
                    <span className="text-sm text-muted-foreground">
                      {item.count.toLocaleString()} كتاب
                    </span>
                  </div>
                  {/* شريط النسبة المئوية */}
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

        {/* بطاقة الرسم البياني لنشاط الاستعارة والإرجاع */}
        <Card>
          <CardHeader>
            <CardTitle>نشاط الاستعارة والإرجاع</CardTitle>
            <CardDescription>معدل العمليات خلال الثلاثين يوماً الماضية</CardDescription>
          </CardHeader>
          <CardContent>
            {/* رسم بياني من Recharts */}
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={activityData}>
                {/* تدرجات الألوان */}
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
                {/* شبكة الرسم البياني */}
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                {/* محور X (الأيام) */}
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9ca3af" }}
                />
                {/* محور Y (الأعداد) */}
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#9ca3af" }} />
                {/* تلميح الأدوات */}
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    padding: "8px",
                  }}
                />
                {/* خط الاستعارة */}
                <Area
                  type="monotone"
                  dataKey="borrowed"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorBorrowed)"
                  name="استعارة"
                />
                {/* خط الإرجاع */}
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
            {/* وسائل الإيضاح (Legend) */}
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

      {/* ========== بطاقة أحدث الطلبات (جدول) ========== */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>أحدث الطلبات</CardTitle>
              <CardDescription>متابعة حالة طلبات الاستعارة الأخيرة</CardDescription>
            </div>
            {/* زر عرض جميع الطلبات */}
            <Button variant="ghost" size="sm" className="gap-1" onClick={() => (window.location.href = "/requests")}>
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
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentOrders.map((order, index) => (
                <TableRow key={index}>
                  {/* رقم الطلب */}
                  <TableCell className="font-medium">{order.id}</TableCell>
                  {/* العضو مع الصورة الرمزية */}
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
                  {/* عنوان الكتاب */}
                  <TableCell>{order.book}</TableCell>
                  {/* التاريخ */}
                  <TableCell>{order.date}</TableCell>
                  {/* نوع الطلب (استعارة/إرجاع) */}
                  <TableCell>
                    <Badge variant={order.type === "استعارة" ? "default" : "secondary"}>
                      {order.type}
                    </Badge>
                  </TableCell>
                  {/* حالة الطلب مع ألوان مختلفة */}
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
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}