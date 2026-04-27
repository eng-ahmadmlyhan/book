"use client";

// استيراد React و hooks المطلوبة
import React, { useState, useEffect } from "react";
// استيراد الأيقونات من Lucide React
import {
  Book,           // أيقونة الكتاب
  User,           // أيقونة المستخدم (لاسم المؤلف)
  Search,         // أيقونة البحث
  Hash,           // أيقونة الرقم (#)
  Building2,      // أيقونة المبنى (لدار النشر)
  Calendar,       // أيقونة التقويم (لسنة النشر)
  CheckCircle2,   // أيقونة علامة صح (للكتاب المتاح)
  Clock,          // أيقونة الساعة (للكتاب المعار)
  AlertCircle,    // أيقونة تنبيه (للكتاب قيد الصيانة)
} from "lucide-react";

// استيراد مكونات UI
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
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
import { Toaster, toast } from "sonner";
// استيراد بيانات الكتب ودالة إضافة طلب
import { booksData, addRequest } from "@/lib/data";

// ========== المكون الرئيسي لصفحة الكتب للطلاب ==========
export default function StudentBooksPage() {
  // ========== تعريف المتغيرات والحالات ==========
  const [user, setUser] = useState(null);           // بيانات المستخدم
  const [searchQuery, setSearchQuery] = useState(""); // نص البحث
  const [categoryFilter, setCategoryFilter] = useState("all"); // فلتر التصنيف
  const [statusFilter, setStatusFilter] = useState("all");     // فلتر الحالة
  const [selectedBook, setSelectedBook] = useState(null);      // الكتاب المحدد للعرض
  const [dialogOpen, setDialogOpen] = useState(false);         // حالة نافذة التفاصيل
  const [isLoading, setIsLoading] = useState(false);           // حالة تحميل طلب الاستعارة

  // ========== جلب بيانات المستخدم عند تحميل الصفحة ==========
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // ========== دالة عرض تفاصيل الكتاب ==========
  const handleViewBook = (book) => {
    setSelectedBook(book);
    setDialogOpen(true);
  };

  // ========== دالة تقديم طلب استعارة ==========
  const handleBorrowRequest = async () => {
    if (!selectedBook) return;
    if (!user) {
      toast.error("يرجى تسجيل الدخول أولاً");
      return;
    }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500)); // محاكاة طلب الشبكة

    // التحقق من توفر الكتاب
    if (selectedBook.availableCopies <= 0) {
      toast.error("الكتاب غير متاح حالياً");
      setDialogOpen(false);
      setIsLoading(false);
      return;
    }

    // إضافة طلب استعارة جديد باستخدام الدالة من lib/data
    const newRequest = addRequest({
      memberId: user.id,
      memberName: user.name,
      bookId: selectedBook.id,
      bookTitle: selectedBook.title,
      type: "استعارة",
      status: "قيد الانتظار",
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      avatar: user.name.charAt(0),
    });

    toast.success(`تم إرسال طلب استعارة "${selectedBook.title}" بنجاح`);
    setDialogOpen(false);
    setSelectedBook(null);
    setIsLoading(false);
  };

  // ========== قائمة التصنيفات للفلتر ==========
  const categories = ["all", ...new Set(booksData.map(b => b.category))];
  // قائمة الحالات للفلتر
  const statuses = ["all", "متاح", "معار", "صيانة"];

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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">الكتب المتاحة</h1>
        <p className="text-muted-foreground">تصفح مجموعة الكتب المتوفرة في المكتبة واطلب استعارتها</p>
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
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat === "all" ? "كل التصنيفات" : cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {/* فلتر الحالة */}
            <div>
              <Label className="text-sm font-medium mb-2 block">حالة الكتاب</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="كل الحالات" />
                </SelectTrigger>
                <SelectContent>
                  {statuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status === "all" ? "كل الحالات" : status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ========== شبكة عرض الكتب ========== */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBooks.map((book) => (
          <Card key={book.id} className="hover:shadow-lg transition-shadow duration-300 flex flex-col">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div>
                  {/* عنوان الكتاب */}
                  <CardTitle className="text-lg">{book.title}</CardTitle>
                  {/* اسم المؤلف */}
                  <CardDescription className="mt-1 flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {book.author}
                  </CardDescription>
                </div>
                {/* شارة حالة الكتاب */}
                <Badge
                  variant="outline"
                  className={`${
                    book.status === "متاح"
                      ? "bg-blue-50 text-blue-700 border-blue-200"
                      : book.status === "معار"
                      ? "bg-amber-50 text-amber-700 border-amber-200"
                      : "bg-red-50 text-red-700 border-red-200"
                  }`}
                >
                  {book.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <div className="flex-1">
                {/* وصف الكتاب */}
                <p className="text-sm text-muted-foreground mb-4">{book.description}</p>
                {/* تفاصيل إضافية */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">التصنيف:</span>
                    <span className="font-medium">{book.category}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">سنة النشر:</span>
                    <span className="font-medium">{book.year}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">النسخ المتاحة:</span>
                    <span className={`font-medium ${book.availableCopies > 0 ? "text-blue-600" : "text-red-600"}`}>
                      {book.availableCopies} من {book.copies}
                    </span>
                  </div>
                </div>
              </div>
              {/* زر عرض التفاصيل (معطل إذا كان الكتاب تحت الصيانة) */}
              <Button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => handleViewBook(book)}
                disabled={book.status === "صيانة"}
              >
                عرض التفاصيل
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* ========== رسالة عند عدم وجود نتائج ========== */}
      {filteredBooks.length === 0 && (
        <div className="text-center py-12">
          <Book className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">لا توجد كتب تطابق معايير البحث</p>
        </div>
      )}

      {/* ========== نافذة تفاصيل الكتاب (Dialog) ========== */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl" dir="rtl">
          <DialogHeader>
            <DialogTitle>تفاصيل الكتاب</DialogTitle>
            <DialogDescription>
              معلومات كاملة عن الكتاب وحالة توفره
            </DialogDescription>
          </DialogHeader>
          {selectedBook && (
            <div className="space-y-4 py-4">
              {/* عنوان الكتاب والمؤلف */}
              <div>
                <h3 className="text-xl font-bold text-gray-900">{selectedBook.title}</h3>
                <p className="text-muted-foreground flex items-center gap-1 mt-1">
                  <User className="w-3 h-3" />
                  {selectedBook.author}
                </p>
              </div>

              {/* شبكة المعلومات الأساسية */}
              <div className="grid grid-cols-2 gap-4">
                {/* رقم الكتاب */}
                <div className="flex items-center gap-2 text-sm">
                  <div className="p-1.5 bg-gray-100 rounded-lg">
                    <Hash className="w-4 h-4 text-gray-500" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">رقم الكتاب</p>
                    <p className="font-medium">{selectedBook.id}</p>
                  </div>
                </div>
                {/* دار النشر */}
                <div className="flex items-center gap-2 text-sm">
                  <div className="p-1.5 bg-gray-100 rounded-lg">
                    <Building2 className="w-4 h-4 text-gray-500" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">دار النشر</p>
                    <p className="font-medium">{selectedBook.publisher}</p>
                  </div>
                </div>
                {/* سنة النشر */}
                <div className="flex items-center gap-2 text-sm">
                  <div className="p-1.5 bg-gray-100 rounded-lg">
                    <Calendar className="w-4 h-4 text-gray-500" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">سنة النشر</p>
                    <p className="font-medium">{selectedBook.year}</p>
                  </div>
                </div>
                {/* التصنيف */}
                <div className="flex items-center gap-2 text-sm">
                  <div className="p-1.5 bg-gray-100 rounded-lg">
                    <Book className="w-4 h-4 text-gray-500" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">التصنيف</p>
                    <p className="font-medium">{selectedBook.category}</p>
                  </div>
                </div>
              </div>

              {/* وصف الكتاب */}
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">الوصف</p>
                <p className="text-sm text-muted-foreground">{selectedBook.description}</p>
              </div>

              {/* النسخ المتاحة */}
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-600">النسخ المتاحة:</span>
                <span className={`font-bold ${selectedBook.availableCopies > 0 ? "text-blue-600" : "text-red-600"}`}>
                  {selectedBook.availableCopies} من {selectedBook.copies}
                </span>
              </div>

              {/* رسائل تحذيرية/إرشادية حسب حالة الكتاب */}
              {/* حالة: متاح */}
              {selectedBook.status === "متاح" && selectedBook.availableCopies > 0 && (
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-700 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    الكتاب متاح للإعارة. مدة الاستعارة 30 يوماً.
                  </p>
                </div>
              )}
              {/* حالة: معار */}
              {selectedBook.status === "معار" && (
                <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                  <p className="text-sm text-amber-700 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    الكتاب معار حالياً. يمكنك تقديم طلب حجز.
                  </p>
                </div>
              )}
              {/* حالة: صيانة */}
              {selectedBook.status === "صيانة" && (
                <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                  <p className="text-sm text-red-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    الكتاب قيد الصيانة حالياً وغير متاح للإعارة.
                  </p>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            {/* زر الإغلاق */}
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              إغلاق
            </Button>
            {/* زر طلب الاستعارة (يظهر فقط للكتب المتاحة) */}
            {selectedBook && selectedBook.status === "متاح" && selectedBook.availableCopies > 0 && (
              <Button
                className="bg-blue-600 hover:bg-blue-700"
                onClick={handleBorrowRequest}
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    جاري الإرسال...
                  </div>
                ) : (
                  "تقديم طلب استعارة"
                )}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}