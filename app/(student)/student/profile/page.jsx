"use client";

// استيراد React و hooks المطلوبة
import React, { useState, useEffect } from "react";
// استيراد الأيقونات من Lucide React
import {
  User,      // أيقونة المستخدم
  Mail,      // أيقونة البريد الإلكتروني
  Phone,     // أيقونة الهاتف
  Calendar,  // أيقونة التقويم (للتواريخ)
  Award,     // أيقونة الجائزة (للعضويات)
  Book,      // أيقونة الكتاب
  Edit,      // أيقونة التعديل
  Save,      // أيقونة الحفظ
  X,         // أيقونة الإلغاء
} from "lucide-react";

// استيراد مكونات UI
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Toaster, toast } from "sonner";
// استيراد دالة جلب طلبات المستخدم
import { getUserRequests } from "@/lib/data";

// ========== المكون الرئيسي لصفحة الملف الشخصي للطالب ==========
export default function StudentProfilePage() {
  // ========== تعريف المتغيرات والحالات ==========
  const [user, setUser] = useState(null);           // بيانات المستخدم
  const [isEditing, setIsEditing] = useState(false); // حالة وضع التعديل
  // بيانات النموذج القابلة للتعديل
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  // إحصائيات نشاط المستخدم
  const [stats, setStats] = useState({
    totalRequests: 0,    // إجمالي الطلبات
    borrowedBooks: 0,    // الكتب المستعارة
    returnedBooks: 0,    // الكتب المعادة
  });

  // ========== جلب بيانات المستخدم عند تحميل الصفحة ==========
  useEffect(() => {
    // جلب بيانات المستخدم من localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      // تعبئة بيانات النموذج
      setFormData({
        name: userData.name,
        email: userData.email,
        phone: userData.phone || "",
      });
      
      // جلب طلبات المستخدم وحساب الإحصائيات
      const userRequests = getUserRequests(userData.id);
      setStats({
        totalRequests: userRequests.length,
        borrowedBooks: userRequests.filter(r => r.type === "استعارة" && r.status === "مكتمل").length,
        returnedBooks: userRequests.filter(r => r.type === "إرجاع" && r.status === "مكتمل").length,
      });
    }
  }, []);

  // ========== دالة حفظ التعديلات ==========
  const handleSave = () => {
    if (user) {
      // تحديث بيانات المستخدم
      const updatedUser = { ...user, ...formData };
      // حفظ البيانات المحدثة في localStorage
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);
      setIsEditing(false);
      toast.success("تم تحديث الملف الشخصي بنجاح");
    }
  };

  // ========== دالة إلغاء التعديلات ==========
  const handleCancel = () => {
    if (user) {
      // إعادة تعيين بيانات النموذج إلى القيم الأصلية
      setFormData({
        name: user.name,
        email: user.email,
        phone: user.phone || "",
      });
      setIsEditing(false);
    }
  };

  // ========== عرض شاشة التحميل إذا لم تكن البيانات جاهزة ==========
  if (!user) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // الحرف الأول من اسم المستخدم للصورة الرمزية
  const userInitial = user.name.charAt(0);
  
  // ألوان شارات العضوية حسب النوع
  const membershipColors = {
    ذهبي: "bg-amber-100 text-amber-700 border-amber-200",
    فضي: "bg-gray-100 text-gray-700 border-gray-200",
    أساسي: "bg-blue-100 text-blue-700 border-blue-200",
  };

  // ========== واجهة المستخدم ==========
  return (
    <>
      {/* مكون عرض الإشعارات */}
      <Toaster position="top-center" richColors />

      {/* عنوان الصفحة */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">الملف الشخصي</h1>
        <p className="text-muted-foreground">عرض وتعديل معلومات حسابك الشخصي</p>
      </div>

      {/* شبكة بعمودين على الشاشات الكبيرة */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* ========== القسم الأيسر (عمودين) - المعلومات الشخصية ========== */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              {/* رأس البطاقة مع زر التعديل/الحفظ */}
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>المعلومات الشخصية</CardTitle>
                  <CardDescription>بيانات حسابك في المكتبة</CardDescription>
                </div>
                {/* عرض زر التعديل أو أزرار الحفظ/الإلغاء حسب الوضع */}
                {!isEditing ? (
                  <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                    <Edit className="w-4 h-4 ml-2" />
                    تعديل
                  </Button>
                ) : (
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={handleCancel}>
                      <X className="w-4 h-4 ml-2" />
                      إلغاء
                    </Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700" onClick={handleSave}>
                      <Save className="w-4 h-4 ml-2" />
                      حفظ
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* الصورة الرمزية والاسم والشارات */}
              <div className="flex items-center gap-4 pb-4 border-b">
                <Avatar className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600">
                  <AvatarFallback className="bg-transparent text-white text-2xl">
                    {userInitial}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-bold">{user.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    {/* شارة نوع العضوية */}
                    <Badge variant="outline" className={membershipColors[user.membershipType]}>
                      <Award className="w-3 h-3 ml-1" />
                      {user.membershipType === "ذهبي" ? "عضوية ذهبية" : user.membershipType === "فضي" ? "عضوية فضية" : "عضوية أساسية"}
                    </Badge>
                    {/* شارة رقم العضوية */}
                    <Badge variant="outline" className="bg-gray-100">
                      رقم العضوية: {user.id}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* حقول المعلومات الشخصية */}
              <div className="space-y-3">
                {/* حقل الاسم الكامل */}
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <User className="w-5 h-5 text-gray-400" />
                  <div className="flex-1">
                    <Label className="text-xs text-muted-foreground">الاسم الكامل</Label>
                    {isEditing ? (
                      <Input
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="mt-1"
                      />
                    ) : (
                      <p className="font-medium">{user.name}</p>
                    )}
                  </div>
                </div>

                {/* حقل البريد الإلكتروني */}
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <div className="flex-1">
                    <Label className="text-xs text-muted-foreground">البريد الإلكتروني</Label>
                    {isEditing ? (
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="mt-1"
                      />
                    ) : (
                      <p className="font-medium">{user.email}</p>
                    )}
                  </div>
                </div>

                {/* حقل رقم الهاتف */}
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <div className="flex-1">
                    <Label className="text-xs text-muted-foreground">رقم الهاتف</Label>
                    {isEditing ? (
                      <Input
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="لم يتم الإضافة"
                        className="mt-1"
                      />
                    ) : (
                      <p className="font-medium">{user.phone || "لم يتم الإضافة"}</p>
                    )}
                  </div>
                </div>

                {/* حقل تاريخ الانضمام (للقراءة فقط) */}
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div className="flex-1">
                    <Label className="text-xs text-muted-foreground">تاريخ الانضمام</Label>
                    <p className="font-medium">{user.joinDate}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* ========== القسم الأيمن (عمود واحد) - الإحصائيات والمعلومات الإضافية ========== */}
        <div className="space-y-6">
          {/* بطاقة نشاط المستخدم */}
          <Card>
            <CardHeader>
              <CardTitle>نشاطي في المكتبة</CardTitle>
              <CardDescription>إحصائيات استخدام المكتبة</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* إجمالي الطلبات */}
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Book className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-gray-600">إجمالي الطلبات</span>
                </div>
                <span className="text-2xl font-bold text-blue-600">{stats.totalRequests}</span>
              </div>
              {/* الكتب المستعارة */}
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Book className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-gray-600">الكتب المستعارة</span>
                </div>
                <span className="text-2xl font-bold text-blue-600">{stats.borrowedBooks}</span>
              </div>
              {/* الكتب المعادة */}
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Book className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-gray-600">الكتب المعادة</span>
                </div>
                <span className="text-2xl font-bold text-blue-600">{stats.returnedBooks}</span>
              </div>
            </CardContent>
          </Card>

          {/* بطاقة المعلومات الإضافية */}
          <Card>
            <CardHeader>
              <CardTitle>معلومات إضافية</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* الحد الأقصى للاستعارة حسب نوع العضوية */}
              <div className="text-sm">
                <p className="text-muted-foreground">الحد الأقصى للاستعارة</p>
                <p className="font-medium">
                  {user.membershipType === "ذهبي" ? "5 كتب" : user.membershipType === "فضي" ? "3 كتب" : "كتابين"}
                </p>
              </div>
              {/* مدة الاستعارة */}
              <div className="text-sm">
                <p className="text-muted-foreground">مدة الاستعارة</p>
                <p className="font-medium">30 يوماً</p>
              </div>
              {/* غرامة التأخير */}
              <div className="text-sm">
                <p className="text-muted-foreground">غرامة التأخير</p>
                <p className="font-medium">5000 ليرة سورية لكل يوم تأخير</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}