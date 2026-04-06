"use client";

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
  MoreHorizontal
} from "lucide-react";
import { useRouter } from "next/navigation";

// مكونات shadcn/ui
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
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
import { ScrollArea } from "@/components/ui/scroll-area";
import { Toaster, toast } from "sonner";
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
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

// مكون Dropdown بسيط بدون مشاكل
function SimpleDropdown({ trigger, children, align = "end" }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = React.useRef(null);

  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {trigger}
      </div>
      {isOpen && (
        <div
          className={`
            absolute z-50 min-w-32 overflow-hidden rounded-md border bg-white p-1 shadow-md
            ${align === "end" ? "right-0" : "left-0"}
          `}
        >
          {children}
        </div>
      )}
    </div>
  );
}

function SimpleDropdownItem({ children, onClick, className }) {
  return (
    <div
      onClick={() => {
        onClick?.();
      }}
      className={`
        relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-gray-100
        ${className || ""}
      `}
    >
      {children}
    </div>
  );
}

function SimpleDropdownSeparator() {
  return <div className="-mx-1 my-1 h-px bg-gray-200" />;
}

// بيانات الكتب
const booksData = [
  { id: 'BK-101', title: 'مقدمة في علم البيانات', author: 'د. خالد المنصور', category: 'تكنولوجيا', status: 'متاح' },
  { id: 'BK-102', title: 'تاريخ الأندلس المفقود', author: 'أحمد صالح', category: 'تاريخ', status: 'معار' },
  { id: 'BK-103', title: 'روائع الأدب العربي', author: 'طه حسين', category: 'أدب', status: 'متاح' },
  { id: 'BK-104', title: 'أساسيات الفيزياء الحديثة', author: 'ستيفن هوكنغ (مترجم)', category: 'علوم', status: 'متاح' },
  { id: 'BK-105', title: 'إدارة الوقت والذات', author: 'إبراهيم الفقي', category: 'تطوير ذات', status: 'صيانة' },
  { id: 'BK-106', title: 'فن الحرب', author: 'سون تزو', category: 'فلسفة', status: 'معار' },
];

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

export default function BooksPage() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    category: '',
    status: 'متاح'
  });

  const handleLogout = () => {
    toast.success("تم تسجيل الخروج بنجاح");
    setTimeout(() => {
      window.location.href = "/login";
    }, 1000);
  };

  // دالة للتنقل إلى صفحة إضافة كتاب جديد
  const handleNavigateToAddBook = () => {
    router.push("/books/add-book");
  };

  const handleAddBook = () => {
    if (!newBook.title || !newBook.author || !newBook.category) {
      toast.error("يرجى ملء جميع الحقول المطلوبة");
      return;
    }
    toast.success("تم إضافة الكتاب بنجاح");
    setDialogOpen(false);
    setNewBook({ title: '', author: '', category: '', status: 'متاح' });
  };

  const menuItems = [
    { icon: LayoutDashboard, label: "لوحة القيادة", active: false, href: "/dashboard" },
    { icon: Book, label: "الكتب", active: true, href: "/books" },
    { icon: Users, label: "الموظفين", active: false, href: "/employees" },
    { icon: Users, label: "الأعضاء", active: false, href: "/members" },
    { icon: ShoppingCart, label: "الطلبات", active: false, href: "/requests" },
  ];

  // إحصائيات الكتب
  const booksStats = [
    { label: 'تحت الصيانة', value: '16', icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50' },
    { label: 'كتب معارة حالياً', value: '412', icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50' },
    { label: 'الكتب المتاحة', value: '856', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { label: 'إجمالي الكتب', value: '1,284', icon: BookMarked, color: 'text-blue-500', bg: 'bg-blue-50' },
  ];

  // تصفية الكتب
  const filteredBooks = booksData.filter(book => {
    const matchesSearch = searchQuery === '' || 
                         book.title.includes(searchQuery) || 
                         book.author.includes(searchQuery) || 
                         book.id.includes(searchQuery);
    const matchesCategory = categoryFilter === 'all' || book.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || book.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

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
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">إدارة الكتب</h1>
            <p className="text-muted-foreground">تصفح وإدارة مجموعة الكتب المتوفرة في المكتبة</p>
          </div>

          {/* أزرار الإجراءات */}
          <div className="flex flex-wrap gap-4 mb-8">
            <Button 
              className="bg-blue-600 hover:bg-blue-700 shadow-sm"
              onClick={handleNavigateToAddBook}
            >
              <Plus className="w-4 h-4 ml-2" />
              إضافة كتاب جديد
            </Button>
            <Button variant="outline">
              <Filter className="w-4 h-4 ml-2" />
              تصفية متقدمة
            </Button>
          </div>

          {/* حوار إضافة كتاب (يمكن الاحتفاظ به أو إزالته حسب الحاجة) */}
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>إضافة كتاب جديد</DialogTitle>
                <DialogDescription>أدخل معلومات الكتاب الجديد لإضافته إلى المكتبة</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="title">عنوان الكتاب</Label>
                  <Input 
                    id="title" 
                    placeholder="أدخل عنوان الكتاب"
                    value={newBook.title}
                    onChange={(e) => setNewBook({...newBook, title: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="author">المؤلف</Label>
                  <Input 
                    id="author" 
                    placeholder="أدخل اسم المؤلف"
                    value={newBook.author}
                    onChange={(e) => setNewBook({...newBook, author: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">التصنيف</Label>
                    <Select 
                      value={newBook.category}
                      onValueChange={(value) => setNewBook({...newBook, category: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="اختر التصنيف" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="تكنولوجيا">تكنولوجيا</SelectItem>
                        <SelectItem value="تاريخ">تاريخ</SelectItem>
                        <SelectItem value="أدب">أدب</SelectItem>
                        <SelectItem value="علوم">علوم</SelectItem>
                        <SelectItem value="تطوير ذات">تطوير ذات</SelectItem>
                        <SelectItem value="فلسفة">فلسفة</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="status">الحالة</Label>
                    <Select 
                      value={newBook.status}
                      onValueChange={(value) => setNewBook({...newBook, status: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="اختر الحالة" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="متاح">متاح</SelectItem>
                        <SelectItem value="معار">معار</SelectItem>
                        <SelectItem value="صيانة">صيانة</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDialogOpen(false)}>إلغاء</Button>
                <Button className="bg-blue-600 hover:bg-blue-700" onClick={handleAddBook}>
                  حفظ الكتاب
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* بطاقات الإحصائيات */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {booksStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                        <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                      </div>
                      <div className={`p-3 rounded-lg ${stat.bg}`}>
                        <Icon className={`w-5 h-5 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* فلترة البحث */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label className="text-sm font-medium mb-2 block">البحث</Label>
                  <div className="relative">
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="عنوان، مؤلف، أو رقم..."
                      className="pr-9"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium mb-2 block">التصنيف</Label>
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="كل التصنيفات" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">كل التصنيفات</SelectItem>
                      <SelectItem value="تكنولوجيا">تكنولوجيا</SelectItem>
                      <SelectItem value="تاريخ">تاريخ</SelectItem>
                      <SelectItem value="أدب">أدب</SelectItem>
                      <SelectItem value="علوم">علوم</SelectItem>
                      <SelectItem value="تطوير ذات">تطوير ذات</SelectItem>
                      <SelectItem value="فلسفة">فلسفة</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium mb-2 block">حالة الكتاب</Label>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="كل الحالات" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">كل الحالات</SelectItem>
                      <SelectItem value="متاح">متاح</SelectItem>
                      <SelectItem value="معار">معار</SelectItem>
                      <SelectItem value="صيانة">صيانة</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* جدول الكتب */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>قائمة الكتب</CardTitle>
              <CardDescription>عرض {filteredBooks.length} كتاب من إجمالي {booksData.length} كتاب</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">رقم الكتاب</TableHead>
                      <TableHead className="text-right">العنوان</TableHead>
                      <TableHead className="text-right hidden md:table-cell">المؤلف</TableHead>
                      <TableHead className="text-right hidden lg:table-cell">التصنيف</TableHead>
                      <TableHead className="text-right">الحالة</TableHead>
                      <TableHead className="text-right">الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredBooks.map((book) => (
                      <TableRow key={book.id}>
                        <TableCell className="font-medium">{book.id}</TableCell>
                        <TableCell>
                          <div className="font-medium">{book.title}</div>
                          <div className="text-sm text-muted-foreground md:hidden">{book.author}</div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-muted-foreground">{book.author}</TableCell>
                        <TableCell className="hidden lg:table-cell">
                          <Badge variant="secondary" className="font-normal">{book.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <BookStatusBadge status={book.status} />
                        </TableCell>
                        <TableCell>
                          <SimpleDropdown
                            trigger={
                              <Button variant="ghost" size="icon" className="h-8 w-8 p-0">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            }
                            align="end"
                          >
                            <SimpleDropdownItem>
                              <Edit className="w-4 h-4 ml-2" />
                              تعديل
                            </SimpleDropdownItem>
                            <SimpleDropdownSeparator />
                            <SimpleDropdownItem className="text-red-600">
                              حذف
                            </SimpleDropdownItem>
                          </SimpleDropdown>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between items-center px-6 pb-6 pt-4">
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled>
                  <ChevronLeft className="w-4 h-4 ml-1" />
                  السابق
                </Button>
                <Button variant="outline" size="sm">
                  التالي
                  <ChevronLeft className="w-4 h-4 mr-1" />
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                عرض <span className="font-medium text-foreground">1-{filteredBooks.length}</span> من أصل{' '}
                <span className="font-medium text-foreground">{booksData.length}</span> كتاب
              </p>
            </CardFooter>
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