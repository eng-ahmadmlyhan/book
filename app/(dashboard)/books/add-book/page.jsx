// app/(dashboard)/books/add-book/page.jsx
"use client";

// استيراد React و hooks المطلوبة
import React, { useState } from "react";
import { useRouter } from "next/navigation";
// استيراد الأيقونات من Lucide React
import {
  Book,           // أيقونة الكتاب
  FileText,       // أيقونة نص (لعنوان الكتاب)
  User,           // أيقونة المستخدم (لاسم المؤلف)
  Tag,            // أيقونة علامة (للتصنيف)
  Hash,           // أيقونة رقم (لـ ISBN)
  Building2,      // أيقونة مبنى (لدار النشر)
  Globe,          // أيقونة كرة أرضية (للتفاصيل العامة)
  CheckCircle2,   // أيقونة علامة صح (للتأكيد)
  Save,           // أيقونة حفظ
  X,              // أيقونة إلغاء
  Info,           // أيقونة معلومات (للتذكير)
} from "lucide-react";

// استيراد مكونات UI
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Toaster, toast } from "sonner";

// ========== المكون الرئيسي لصفحة إضافة كتاب جديد ==========
export default function AddBookPage() {
  const router = useRouter();
  
  // ========== تعريف المتغيرات والحالات ==========
  const [formData, setFormData] = useState({
    title: "",          // عنوان الكتاب
    author: "",         // اسم المؤلف
    category: "",       // تصنيف الكتاب
    isbn: "",           // الرقم الدولي المعياري
    publisher: "",      // دار النشر
    description: "",    // وصف الكتاب
    available: true,    // حالة التوفر (متاح/غير متاح)
  });

  // ========== دالة معالجة تغيير المدخلات النصية ==========
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ========== دالة معالجة تغيير حالة المفتاح (Switch) ==========
  const handleToggle = (checked) => {
    setFormData((prev) => ({ ...prev, available: checked }));
  };

  // ========== دالة معالجة إرسال النموذج (حفظ الكتاب) ==========
  const handleSubmit = (e) => {
    e.preventDefault();

    // التحقق من الحقول المطلوبة
    if (!formData.title || !formData.author || !formData.category) {
      toast.error("يرجى ملء جميع الحقول المطلوبة");
      return;
    }

    // هنا يمكن إضافة كود API لحفظ البيانات
    console.log("Form Data:", formData);
    toast.success("تم حفظ الكتاب بنجاح!");

    // إعادة تعيين النموذج بعد الحفظ
    setFormData({
      title: "",
      author: "",
      category: "",
      isbn: "",
      publisher: "",
      description: "",
      available: true,
    });
  };

  // ========== دالة معالجة إلغاء العملية ==========
  const handleCancel = () => {
    // إعادة تعيين جميع الحقول
    setFormData({
      title: "",
      author: "",
      category: "",
      isbn: "",
      publisher: "",
      description: "",
      available: true,
    });
    toast.success("تم إلغاء العملية");
  };

  // ========== واجهة المستخدم ==========
  return (
    <>
      <Toaster position="top-center" richColors />

      {/* عنوان الصفحة */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">إضافة كتاب جديد</h1>
        <p className="text-muted-foreground">أدخل معلومات الكتاب الجديد لإضافته إلى مكتبتك الرقمية</p>
      </div>

      <div className="max-w-4xl mx-auto space-y-6">
        {/* ========== بطاقة إرشادية ========== */}
        <div className="bg-gradient-to-l from-blue-50 to-white border border-blue-200 rounded-xl p-4 flex items-start gap-4">
          <div className="flex-1">
            <h3 className="font-bold text-gray-800 text-lg mb-1">تسجيل كتاب جديد في النظام</h3>
            <p className="text-sm text-gray-600">
              يرجى ملء جميع الحقول بدقة لضمان فهرسة صحيحة للكتاب في النظام.
            </p>
          </div>
          <button className="px-4 py-2 bg-white border border-blue-300 rounded-lg text-sm font-medium text-blue-700 hover:bg-blue-50 transition-colors">
            جاهز للإعارة
          </button>
        </div>

        {/* ========== بطاقة المعلومات الأساسية ========== */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Book className="w-5 h-5" />
              المعلومات الأساسية
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* حقل عنوان الكتاب */}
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

              {/* حقل اسم المؤلف */}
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

              {/* حقل تصنيف الكتاب (يمتد على عمودين في الشاشات الصغيرة) */}
              <div className="space-y-2 md:col-span-2">
                <Label>
                  تصنيف الكتاب <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Select
                    name="category"
                    value={formData.category}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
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

        {/* ========== بطاقة تفاصيل النشر والمواصفات ========== */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              تفاصيل النشر والمواصفات
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* حقل ISBN */}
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

              {/* حقل دار النشر */}
              <div className="space-y-2">
                <Label>دار النشر</Label>
                <div className="relative">
                  <Select
                    name="publisher"
                    value={formData.publisher}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, publisher: value }))}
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

            {/* حقل وصف الكتاب */}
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

        {/* ========== بطاقة حالة التوفر (Switch) ========== */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <Switch checked={formData.available} onCheckedChange={handleToggle} />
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

        {/* ========== تذكير وملاحظة ========== */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
          <div className="text-amber-600 mt-0.5">
            <Info className="w-5 h-5" />
          </div>
          <p className="text-sm text-amber-800">
            تأكد من مراجعة كافة البيانات قبل الضغط على "حفظ". سيتم إرسال إشعار للنظام بتوفر الكتاب في
            حال كان متاحاً للإعارة.
          </p>
        </div>

        {/* ========== أزرار الإجراءات (حفظ / إلغاء) ========== */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
          <Button onClick={handleSubmit} className="flex-1 sm:flex-none gap-2 shadow-lg shadow-blue-500/30">
            <Save className="w-4 h-4" />
            حفظ الكتاب
          </Button>
          <Button onClick={handleCancel} variant="outline" className="flex-1 sm:flex-none gap-2">
            <X className="w-4 h-4" />
            إلغاء الأمر
          </Button>
        </div>
      </div>
    </>
  );
}