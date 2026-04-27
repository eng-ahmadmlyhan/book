// app/(dashboard)/books/page.jsx
"use client";

// استيراد React و hooks المطلوبة
import React, { useState } from "react";
import { useRouter } from "next/navigation";
// استيراد الأيقونات من Lucide React
import {
  Search,         // أيقونة البحث
  Clock,          // أيقونة الساعة (للكتب المعارة)
  AlertCircle,    // أيقونة تنبيه (للكتب تحت الصيانة)
  Book,           // أيقونة الكتاب
  Plus,           // أيقونة إضافة
  Filter,         // أيقونة فلتر
  Edit,           // أيقونة تعديل
  CheckCircle2,   // أيقونة علامة صح (للكتب المتاحة)
  BookMarked,     // أيقونة كتاب مرجعي (لإجمالي الكتب)
  MoreHorizontal, // أيقونة القائمة (ثلاث نقاط)
  Eye,            // أيقونة عرض
  Trash2,         // أيقونة حذف
  ChevronLeft,    // أيقونة سهم لليسار (للتنقل بين الصفحات)
} from "lucide-react";

// استيراد مكونات UI
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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

// ========== بيانات تجريبية للكتب ==========
const booksData = [
  { id: "BK-101", title: "مقدمة في علم البيانات", author: "د. خالد المنصور", category: "تكنولوجيا", status: "متاح" },
  { id: "BK-102", title: "تاريخ الأندلس المفقود", author: "أحمد صالح", category: "تاريخ", status: "معار" },
  { id: "BK-103", title: "روائع الأدب العربي", author: "طه حسين", category: "أدب", status: "متاح" },
  { id: "BK-104", title: "أساسيات الفيزياء الحديثة", author: "ستيفن هوكنغ (مترجم)", category: "علوم", status: "متاح" },
  { id: "BK-105", title: "إدارة الوقت والذات", author: "إبراهيم الفقي", category: "تطوير ذات", status: "صيانة" },
  { id: "BK-106", title: "فن الحرب", author: "سون تزو", category: "فلسفة", status: "معار" },
];

// ========== مكون عرض شارة حالة الكتاب ==========
function BookStatusBadge({ status }) {
  // تعريف أشكال الشارة حسب حالة الكتاب
  const variants = {
    متاح: { className: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle2 },
    معار: { className: "bg-amber-100 text-amber-700 border-amber-200", icon: Clock },
    صيانة: { className: "bg-red-100 text-red-700 border-red-200", icon: AlertCircle },
  };
  const config = variants[status] || variants["متاح"];
  const Icon = config.icon;

  return (
    <Badge variant="outline" className={`${config.className} gap-1.5 font-medium`}>
      <Icon className="w-3.5 h-3.5" />
      {status}
    </Badge>
  );
}

// ========== مكون القائمة المنسدلة البسيطة ==========
function SimpleDropdown({ trigger, children, align = "end" }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = React.useRef(null);

  // إغلاق القائمة عند النقر خارجها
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
          className={`absolute z-50 min-w-32 overflow-hidden rounded-md border bg-white p-1 shadow-md ${
            align === "end" ? "right-0" : "left-0"
          }`}
        >
          {children}
        </div>
      )}
    </div>
  );
}

// ========== مكون عنصر القائمة المنسدلة ==========
function SimpleDropdownItem({ children, onClick, className }) {
  return (
    <div
      onClick={() => {
        onClick?.();
      }}
      className={`relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-gray-100 ${
        className || ""
      }`}
    >
      {children}
    </div>
  );
}

// ========== مكون فاصل القائمة المنسدلة ==========
function SimpleDropdownSeparator() {
  return <div className="-mx-1 my-1 h-px bg-gray-200" />;
}

// ========== المكون الرئيسي لصفحة إدارة الكتب ==========
export default function BooksPage() {
  const router = useRouter();
  
  // ========== تعريف المتغيرات والحالات ==========
  const [searchQuery, setSearchQuery] = useState("");        // نص البحث
  const [categoryFilter, setCategoryFilter] = useState("all"); // فلتر التصنيف
  const [statusFilter, setStatusFilter] = useState("all");   // فلتر الحالة
  const [dialogOpen, setDialogOpen] = useState(false);       // حالة نافذة إضافة كتاب
  const [newBook, setNewBook] = useState({                   // بيانات الكتاب الجديد
    title: "",
    author: "",
    category: "",
    status: "متاح",
  });

  // ========== دالة التنقل إلى صفحة إضافة كتاب ==========
  const handleNavigateToAddBook = () => {
    router.push("/books/add-book");
  };

  // ========== دالة إضافة كتاب جديد ==========
  const handleAddBook = () => {
    // التحقق من صحة البيانات
    if (!newBook.title || !newBook.author || !newBook.category) {
      toast.error("يرجى ملء جميع الحقول المطلوبة");
      return;
    }
    toast.success("تم إضافة الكتاب بنجاح");
    setDialogOpen(false);
    // إعادة تعيين النموذج
    setNewBook({ title: "", author: "", category: "", status: "متاح" });
  };

  // ========== إحصائيات الكتب ==========
  const booksStats = [
    { label: "تحت الصيانة", value: "16", icon: AlertCircle, color: "text-red-500", bg: "bg-red-50" },
    { label: "كتب معارة حالياً", value: "412", icon: Clock, color: "text-amber-500", bg: "bg-amber-50" },
    { label: "الكتب المتاحة", value: "856", icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-50" },
    { label: "إجمالي الكتب", value: "1,284", icon: BookMarked, color: "text-blue-500", bg: "bg-blue-50" },
  ];

  // ========== تصفية الكتب بناءً على معايير البحث ==========
  const filteredBooks = booksData.filter((book) => {
    const matchesSearch =
      searchQuery === "" ||
      book.title.includes(searchQuery) ||
      book.author.includes(searchQuery) ||
      book.id.includes(searchQuery);
    const matchesCategory = categoryFilter === "all" || book.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || book.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // ========== واجهة المستخدم ==========
  return (
    <>
      <Toaster position="top-center" richColors />

      {/* عنوان الصفحة */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">إدارة الكتب</h1>
        <p className="text-muted-foreground">تصفح وإدارة مجموعة الكتب المتوفرة في المكتبة</p>
      </div>

      {/* زر إضافة كتاب جديد */}
      <div className="flex flex-wrap gap-4 mb-8">
        <Button className="bg-blue-600 hover:bg-blue-700 shadow-sm" onClick={handleNavigateToAddBook}>
          <Plus className="w-4 h-4 ml-2" />
          إضافة كتاب جديد
        </Button>
      </div>

      {/* ========== نافذة إضافة كتاب جديد (Dialog) ========== */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>إضافة كتاب جديد</DialogTitle>
            <DialogDescription>أدخل معلومات الكتاب الجديد لإضافته إلى المكتبة</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {/* حقل عنوان الكتاب */}
            <div className="space-y-2">
              <Label htmlFor="title">عنوان الكتاب</Label>
              <Input
                id="title"
                placeholder="أدخل عنوان الكتاب"
                value={newBook.title}
                onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
              />
            </div>
            {/* حقل المؤلف */}
            <div className="space-y-2">
              <Label htmlFor="author">المؤلف</Label>
              <Input
                id="author"
                placeholder="أدخل اسم المؤلف"
                value={newBook.author}
                onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
              />
            </div>
            {/* خيارات التصنيف والحالة */}
            <div className="grid grid-cols-2 gap-4">
              {/* التصنيف */}
              <div className="space-y-2">
                <Label htmlFor="category">التصنيف</Label>
                <Select
                  value={newBook.category}
                  onValueChange={(value) => setNewBook({ ...newBook, category: value })}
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
              {/* الحالة */}
              <div className="space-y-2">
                <Label htmlFor="status">الحالة</Label>
                <Select
                  value={newBook.status}
                  onValueChange={(value) => setNewBook({ ...newBook, status: value })}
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
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              إلغاء
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700" onClick={handleAddBook}>
              حفظ الكتاب
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ========== بطاقات الإحصائيات ========== */}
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

      {/* ========== بطاقة الفلترة والبحث ========== */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* حقل البحث */}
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
            {/* فلتر التصنيف */}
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
            {/* فلتر حالة الكتاب */}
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

      {/* ========== جدول قائمة الكتب ========== */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>قائمة الكتب</CardTitle>
          <CardDescription>
            عرض {filteredBooks.length} كتاب من إجمالي {booksData.length} كتاب
          </CardDescription>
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
                    {/* رقم الكتاب */}
                    <TableCell className="font-medium">{book.id}</TableCell>
                    {/* عنوان الكتاب (يظهر المؤلف في الشاشات الصغيرة) */}
                    <TableCell>
                      <div className="font-medium">{book.title}</div>
                      <div className="text-sm text-muted-foreground md:hidden">{book.author}</div>
                    </TableCell>
                    {/* المؤلف (يظهر على الشاشات المتوسطة والكبيرة) */}
                    <TableCell className="hidden md:table-cell text-muted-foreground">
                      {book.author}
                    </TableCell>
                    {/* التصنيف (يظهر على الشاشات الكبيرة) */}
                    <TableCell className="hidden lg:table-cell">
                      <Badge variant="secondary" className="font-normal">
                        {book.category}
                      </Badge>
                    </TableCell>
                    {/* حالة الكتاب */}
                    <TableCell>
                      <BookStatusBadge status={book.status} />
                    </TableCell>
                    {/* قائمة الإجراءات */}
                    <TableCell>
                      <SimpleDropdown
                        trigger={
                          <Button variant="ghost" size="icon" className="h-8 w-8 p-0">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        }
                        align="end"
                      >
                        {/* عرض */}
                        <SimpleDropdownItem>
                          <Eye className="w-4 h-4 ml-2" />
                          عرض
                        </SimpleDropdownItem>
                        {/* تعديل */}
                        <SimpleDropdownItem>
                          <Edit className="w-4 h-4 ml-2" />
                          تعديل
                        </SimpleDropdownItem>
                        <SimpleDropdownSeparator />
                        {/* حذف */}
                        <SimpleDropdownItem className="text-red-600">
                          <Trash2 className="w-4 h-4 ml-2" />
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
        {/* تذييل الجدول: التنقل بين الصفحات */}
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
            عرض <span className="font-medium text-foreground">1-{filteredBooks.length}</span> من أصل{" "}
            <span className="font-medium text-foreground">{booksData.length}</span> كتاب
          </p>
        </CardFooter>
      </Card>
    </>
  );
}