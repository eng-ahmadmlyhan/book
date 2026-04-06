'use client';

import React, { useState } from "react";
import {
  Users,
  ShoppingCart,
  Search,
  Menu,
  Clock,
  AlertCircle,
  Book,
  ChevronLeft,
  LogOut,
  Settings,
  Library,
  LayoutDashboard,
  Plus,
  Filter,
  Edit,
  CheckCircle2,
  BookMarked,
  X,
  MoreHorizontal,
  Save,
  FileText,
  User,
  Tag,
  Hash,
  Building2,
  Globe,
  Info
} from "lucide-react";
import { useRouter } from "next/navigation";
import { toast, Toaster } from "sonner";

// استيراد مكونات shadcn/ui
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

// مكون لعرض حالة الكتاب
function BookStatusBadge({ status }) {
  const variants = {
    'متاح': { className: 'bg-emerald-100 text-emerald-700 border-emerald-200', icon: CheckCircle2 },
    'معار': { className: 'bg-amber-100 text-amber-700 border-amber-200', icon: Clock },
    'صيانة': { className: 'bg-red-100 text-red-700 border-red-200', icon: AlertCircle },
  };
  const config = variants[status] || variants['متاح'];
  const Icon = config.icon;
  
  return (
    <Badge variant="outline" className={`${config.className} gap-1.5 font-medium`}>
      <Icon className="w-3.5 h-3.5" />
      {status}
    </Badge>
  );
}

export default function AddBookPage() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: '',
    isbn: '',
    publisher: '',
    description: '',
    available: true,
  });

  const menuItems = [
    { icon: LayoutDashboard, label: "لوحة القيادة", active: false, href: "/dashboard" },
    { icon: Book, label: "الكتب", active: true, href: "/books" },
    { icon: Users, label: "الموظفين", active: false, href: "/employees" },
    { icon: Users, label: "الأعضاء", active: false, href: "/members" },
    { icon: ShoppingCart, label: "الطلبات", active: false, href: "/requests" },
  ];

  const handleLogout = () => {
    toast.success("تم تسجيل الخروج بنجاح");
    setTimeout(() => {
      window.location.href = "/login";
    }, 1000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleToggle = (checked) => {
    setFormData(prev => ({ ...prev, available: checked }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.author || !formData.category) {
      toast.error("يرجى ملء جميع الحقول المطلوبة");
      return;
    }
    console.log('Form Data:', formData);
    toast.success("تم حفظ الكتاب بنجاح!");
    setFormData({
      title: '',
      author: '',
      category: '',
      isbn: '',
      publisher: '',
      description: '',
      available: true,
    });
  };

  const handleCancel = () => {
    setFormData({
      title: '',
      author: '',
      category: '',
      isbn: '',
      publisher: '',
      description: '',
      available: true,
    });
    toast.success("تم إلغاء العملية");
  };

  // إحصائيات الكتب
  const booksStats = [
    { label: 'تحت الصيانة', value: '16', icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50' },
    { label: 'كتب معارة حالياً', value: '412', icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50' },
    { label: 'الكتب المتاحة', value: '856', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { label: 'إجمالي الكتب', value: '1,284', icon: BookMarked, color: 'text-blue-500', bg: 'bg-blue-50' },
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
              <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setSidebarOpen(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* القائمة */}
          <div className="flex-1 py-4 overflow-y-auto">
            <div className="px-3 space-y-1">
              {menuItems.map((item, index) => (
                <a key={index} href={item.href} className="block" onClick={() => setSidebarOpen(false)}>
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
          </div>

          {/* الأسفل */}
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
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">إضافة كتاب جديد</h1>
            <p className="text-muted-foreground">أدخل معلومات الكتاب الجديد لإضافته إلى مكتبتك الرقمية</p>
          </div>

          {/* Form Container */}
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Alert Banner */}
            <div className="bg-gradient-to-l from-blue-50 to-white border border-blue-200 rounded-xl p-4 flex items-start gap-4">
              <div className="flex-1">
                <h3 className="font-bold text-gray-800 text-lg mb-1">تسجيل كتاب جديد في النظام</h3>
                <p className="text-sm text-gray-600">يرجى ملء جميع الحقول بدقة لضمان فهرسة صحيحة للكتاب في النظام.</p>
              </div>
              <button className="px-4 py-2 bg-white border border-blue-300 rounded-lg text-sm font-medium text-blue-700 hover:bg-blue-50 transition-colors">
                جاهز للإعارة
              </button>
            </div>

            {/* Basic Information Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Book className="w-5 h-5" />
                  المعلومات الأساسية
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>
                      عنوان الكتاب <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <Input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleInputChange}
                        placeholder="مثال: مقدمة ابن خلدون"
                        className="pr-10"
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                        <FileText className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>
                      اسم المؤلف <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <Input
                        type="text"
                        name="author"
                        value={formData.author}
                        onChange={handleInputChange}
                        placeholder="مثال: د. طه حسين"
                        className="pr-10"
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                        <User className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label>
                      تصنيف الكتاب <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <Select
                        name="category"
                        value={formData.category}
                        onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                      >
                        <SelectTrigger className="pr-10">
                          <SelectValue placeholder="اختر التصنيف الرئيسي" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tech">تكنولوجيا</SelectItem>
                          <SelectItem value="history">تاريخ</SelectItem>
                          <SelectItem value="literature">أدب</SelectItem>
                          <SelectItem value="science">علوم</SelectItem>
                          <SelectItem value="philosophy">فلسفة</SelectItem>
                        </SelectContent>
                      </Select>
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                        <Tag className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Publishing Details Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  تفاصيل النشر والمواصفات
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>الرقم الدولي المعياري (ISBN)</Label>
                    <div className="relative">
                      <Input
                        type="text"
                        name="isbn"
                        value={formData.isbn}
                        onChange={handleInputChange}
                        placeholder="978-3-16-148410-0"
                        className="pr-10 font-mono"
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                        <Hash className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>دار النشر</Label>
                    <div className="relative">
                      <Select
                        name="publisher"
                        value={formData.publisher}
                        onValueChange={(value) => setFormData(prev => ({ ...prev, publisher: value }))}
                      >
                        <SelectTrigger className="pr-10">
                          <SelectValue placeholder="اختر دار النشر" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="dar1">دار المعارف</SelectItem>
                          <SelectItem value="dar2">دار الشروق</SelectItem>
                          <SelectItem value="dar3">دار الآداب</SelectItem>
                          <SelectItem value="dar4">دار الساقي</SelectItem>
                        </SelectContent>
                      </Select>
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                        <Building2 className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>وصف موجز عن الكتاب</Label>
                  <Textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="اكتب نبذة مختصرة عن محتوى الكتاب وأهميته..."
                    rows="4"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Availability Section */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <Switch
                      checked={formData.available}
                      onCheckedChange={handleToggle}
                    />
                    <div>
                      <span className="font-medium text-gray-800">متاح</span>
                      <p className="text-sm text-gray-500 mt-0.5">
                        عند تفعيل هذا الخيار، سيتمكن الأعضاء من تقديم طلبات استعارة لهذا الكتاب.
                      </p>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Info Alert */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
              <div className="text-amber-600 mt-0.5">
                <Info className="w-5 h-5" />
              </div>
              <p className="text-sm text-amber-800">
                تأكد من مراجعة كافة البيانات قبل الضغط على "حفظ". سيتم إرسال إشعار للنظام بتوفر الكتاب في حال كان متاحاً للإعارة.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
              <Button
                onClick={handleSubmit}
                className="flex-1 sm:flex-none gap-2 shadow-lg shadow-blue-500/30"
              >
                <Save className="w-4 h-4" />
                حفظ الكتاب
              </Button>
              <Button
                onClick={handleCancel}
                variant="outline"
                className="flex-1 sm:flex-none gap-2"
              >
                <X className="w-4 h-4" />
                إلغاء الأمر
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              {booksStats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card key={index}>
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="text-right">
                        <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                      </div>
                      <div className={`w-12 h-12 rounded-lg ${stat.bg} flex items-center justify-center ${stat.color}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* الفوتر */}
          <footer className="mt-8 text-center text-sm text-muted-foreground py-4 border-t border-gray-200">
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