"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Toaster, toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { 
  Eye, 
  EyeOff, 
  Library, 
  User, 
  Lock, 
  LogIn,
  BookOpen,
  Users,
  TrendingUp
} from "lucide-react";

/**
 * loginSchema - مخطط التحقق من صحة بيانات الدخول باستخدام Zod
 * يحدد قواعد التحقق لكل حقل في نموذج تسجيل الدخول
 * - identifier: اسم المستخدم أو البريد الإلكتروني (الحد الأدنى 3 أحرف)
 * - password: كلمة المرور (الحد الأدنى 4 أحرف)
 * - rememberMe: خيار تذكرني (اختياري)
 */
const loginSchema = z.object({
  identifier: z.string().min(3, "يرجى إدخال اسم مستخدم أو بريد إلكتروني صحيح"),
  password: z.string().min(4, "كلمة المرور غير صحيحة"),
  rememberMe: z.boolean().optional(),
});

/**
 * LoginPage Component - صفحة تسجيل الدخول إلى نظام إدارة المكتبة
 * تحتوي على نموذج تسجيل دخول مع التحقق من الصحة، وحسابات تجريبية للمستخدمين
 * @returns {JSX.Element} - صفحة تسجيل الدخول الكاملة
 */
export default function LoginPage() {
  // تهيئة متغيرات الحالة (State Hooks)
  const router = useRouter(); // للتنقل بين الصفحات بعد تسجيل الدخول الناجح
  const [showPassword, setShowPassword] = useState(false); // إظهار/إخفاء كلمة المرور
  const [isLoading, setIsLoading] = useState(false); // حالة تحميل لمنع النقر المتكرر على زر الدخول

  /**
   * useForm - إدارة نموذج React Hook Form مع التحقق من الصحة باستخدام Zod
   * توفر: register (لتسجيل الحقول)، handleSubmit (لمعالجة الإرسال)، formState (الأخطاء)، setValue (لتعيين القيم)
   */
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: zodResolver(loginSchema), // ربط Zod مع React Hook Form
    defaultValues: {
      identifier: "",
      password: "",
      rememberMe: false,
    },
  });

  /**
   * demoUsers - بيانات المستخدمين التجريبية
   * تستخدم للمحاكاة دون الحاجة إلى خادم خلفي
   * كل مستخدم يحتوي على: اسم المستخدم، البريد الإلكتروني، كلمة المرور، الاسم الكامل، الدور الوظيفي
   */
  const demoUsers = [
    { username: "ahmed_mohamed", email: "ahmed@library.com", password: "123456", name: "أحمد محمد", role: "مدير النظام" },
    { username: "sara_ahmed", email: "sara@library.com", password: "123456", name: "سارة أحمد", role: "أمين مكتبة" },
  ];

  /**
   * onSubmit - معالج إرسال نموذج تسجيل الدخول
   * @param {Object} data - بيانات النموذج (identifier, password, rememberMe)
   * 
   * الوظائف:
   * 1. تفعيل حالة التحميل
   * 2. محاكاة تأخير الشبكة (1 ثانية)
   * 3. البحث عن المستخدم في قاعدة البيانات التجريبية
   * 4. إذا تم العثور على المستخدم:
   *    - تخزين بيانات المستخدم في localStorage
   *    - تخزين خيار "تذكرني" إذا كان مفعلاً
   *    - عرض رسالة ترحيب
   *    - التوجيه إلى لوحة التحكم
   * 5. إذا لم يتم العثور على المستخدم: عرض رسالة خطأ
   */
  const onSubmit = async (data) => {
    setIsLoading(true); // بدء التحميل
    
    // محاكاة طلب الشبكة (API call simulation)
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // البحث عن مستخدم مطابق لاسم المستخدم/البريد الإلكتروني وكلمة المرور
    const user = demoUsers.find(
      (user) => (user.username === data.identifier || user.email === data.identifier) && user.password === data.password
    );

    if (user) {
      // تخزين بيانات المستخدم في localStorage للاستمرار في الجلسة
      localStorage.setItem("user", JSON.stringify(user));
      
      // تخزين خيار "تذكرني" إذا تم تحديده
      if (data.rememberMe) {
        localStorage.setItem("rememberMe", "true");
      }
      
      // عرض رسالة نجاح مع اسم المستخدم
      toast.success(`مرحباً ${user.name}`);
      
      // التوجيه إلى لوحة التحكم (Dashboard)
      router.push("/dashboard");
    } else {
      // عرض رسالة خطأ للمستخدم
      toast.error("بيانات الدخول غير صحيحة");
      setIsLoading(false); // إلغاء حالة التحميل
    }
  };

  return (
    // الحاوية الرئيسية للصفحة - خلفية متدرجة ومركزة
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center p-6">
      {/* الحاوية الداخلية - أقصى عرض 900px */}
      <div className="w-full max-w-[900px]">
        {/* 
          بطاقة تسجيل الدخول - شبكة من عمودين
          - العمود الأيمن (يظهر فقط في الشاشات المتوسطة والكبيرة): معلومات تعريفية عن النظام
          - العمود الأيسر: نموذج تسجيل الدخول
        */}
        <div className="grid md:grid-cols-2 gap-0 bg-white rounded-2xl shadow-xl overflow-hidden">
          
          {/* 
            القسم الأيمن - معلومات تعريفية عن النظام
            يظهر فقط في الشاشات المتوسطة والكبيرة (md:flex)
            خلفية متدرجة من الأزرق إلى النيلي
          */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-white hidden md:flex flex-col justify-between">
            <div>
              {/* شعار النظام */}
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <Library className="w-5 h-5" />
                </div>
                <span className="font-bold text-lg">نظام المكتبة</span>
              </div>
              
              {/* المحتوى التعريفي */}
              <div className="space-y-6">
                <h1 className="text-3xl font-bold leading-tight">
                  مرحباً بك في<br />
                  نظام إدارة المكتبة
                </h1>
                <p className="text-blue-100 text-sm leading-relaxed">
                  نظام متكامل لإدارة الكتب، الأعضاء، والطلبات بكل سهولة واحترافية
                </p>
                
                {/* قائمة المميزات مع أيقونات */}
                <div className="space-y-4 pt-4">
                  {/* الميزة 1: عدد الكتب */}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold">أكثر من 1,000 كتاب</p>
                      <p className="text-xs text-blue-200">متنوع في جميع المجالات</p>
                    </div>
                  </div>
                  
                  {/* الميزة 2: عدد الأعضاء */}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold">500+ عضو نشط</p>
                      <p className="text-xs text-blue-200">يستمتعون بخدماتنا</p>
                    </div>
                  </div>
                  
                  {/* الميزة 3: إدارة ذكية */}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold">إدارة ذكية</p>
                      <p className="text-xs text-blue-200">تقارير وإحصائيات دقيقة</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* حقوق النشر في أسفل القسم الأيمن */}
            <div className="text-xs text-blue-200 mt-8">
              © 2026 جميع الحقوق محفوظة
            </div>
          </div>

          {/* 
            القسم الأيسر - نموذج تسجيل الدخول
            يحتوي على الحقول والأزرار والخيارات
          */}
          <div className="p-8">
            {/* عنوان النموذج ووصفه */}
            <div className="mb-6 text-center md:text-right">
              <h2 className="text-2xl font-bold text-gray-800 mb-1">تسجيل الدخول</h2>
              <p className="text-sm text-gray-500">أدخل اسم المستخدم أو البريد الإلكتروني</p>
            </div>

            {/* نموذج تسجيل الدخول مع معالج الإرسال */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* حقل اسم المستخدم / البريد الإلكتروني */}
              <div>
                <Label htmlFor="identifier" className="text-gray-700 text-sm mb-1 block">
                  اسم المستخدم أو البريد الإلكتروني
                </Label>
                <div className="relative">
                  {/* أيقونة المستخدم في الجانب الأيمن */}
                  <User className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="identifier"
                    type="text"
                    placeholder="ahmed_mohamed أو ahmed@library.com"
                    className="pr-9 h-10 bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-lg text-sm"
                    {...register("identifier")} // ربط الحقل مع React Hook Form
                  />
                </div>
                {/* عرض رسالة الخطأ إذا وجدت */}
                {errors.identifier && (
                  <p className="text-xs text-red-500 mt-1">{errors.identifier.message}</p>
                )}
              </div>

              {/* حقل كلمة المرور */}
              <div>
                <Label htmlFor="password" className="text-gray-700 text-sm mb-1 block">
                  كلمة المرور
                </Label>
                <div className="relative">
                  {/* أيقونة القفل في الجانب الأيمن */}
                  <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"} // تبديل النوع بناءً على حالة showPassword
                    placeholder="••••••"
                    className="pr-9 pl-9 h-10 bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-lg text-sm"
                    {...register("password")} // ربط الحقل مع React Hook Form
                  />
                  {/* زر إظهار/إخفاء كلمة المرور */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                    ) : (
                      <Eye className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                    )}
                  </button>
                </div>
                {/* عرض رسالة الخطأ إذا وجدت */}
                {errors.password && (
                  <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>
                )}
              </div>

              {/* خيارات إضافية: تذكرني ونسيت كلمة المرور */}
              <div className="flex items-center justify-between">
                {/* Checkbox تذكرني */}
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    {...register("rememberMe")} // ربط الحقل مع React Hook Form
                  />
                  <span className="text-sm text-gray-600">تذكرني</span>
                </label>
                {/* رابط نسيت كلمة المرور */}
                <a href="#" className="text-sm text-blue-600 hover:text-blue-700">
                  نسيت كلمة المرور؟
                </a>
              </div>

              {/* زر تسجيل الدخول */}
              <Button
                type="submit"
                disabled={isLoading} // تعطيل الزر أثناء التحميل
                className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm hover:shadow transition-all"
              >
                {isLoading ? (
                  // حالة التحميل: عرض مؤشر دوران ونص "جاري الدخول..."
                  <div className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    <span className="text-sm">جاري الدخول...</span>
                  </div>
                ) : (
                  // الحالة العادية: عرض نص "تسجيل الدخول" وأيقونة الدخول
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-sm">تسجيل الدخول</span>
                    <LogIn className="w-4 h-4" />
                  </div>
                )}
              </Button>
            </form>

            {/* قسم الحسابات التجريبية - لملء النموذج تلقائياً */}
            <div className="mt-6 pt-4 border-t border-gray-100">
              <p className="text-xs text-center text-gray-400 mb-3">حسابات تجريبية</p>
              
              {/* الصف الأول من الأزرار: أسماء المستخدمين */}
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    // تعيين بيانات مدير النظام (اسم المستخدم)
                    setValue("identifier", "ahmed_mohamed");
                    setValue("password", "123456");
                  }}
                  className="flex-1 text-xs p-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <div className="font-medium text-gray-700">مدير النظام</div>
                  <div className="text-gray-400">ahmed_mohamed</div>
                </button>
                <button
                  onClick={() => {
                    // تعيين بيانات أمين المكتبة (اسم المستخدم)
                    setValue("identifier", "sara_ahmed");
                    setValue("password", "123456");
                  }}
                  className="flex-1 text-xs p-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <div className="font-medium text-gray-700">أمين مكتبة</div>
                  <div className="text-gray-400">sara_ahmed</div>
                </button>
              </div>
              
              {/* الصف الثاني من الأزرار: البريد الإلكتروني */}
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => {
                    // تعيين بيانات مدير النظام (البريد الإلكتروني)
                    setValue("identifier", "ahmed@library.com");
                    setValue("password", "123456");
                  }}
                  className="flex-1 text-xs p-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <div className="font-medium text-gray-700">مدير النظام</div>
                  <div className="text-gray-400">ahmed@library.com</div>
                </button>
                <button
                  onClick={() => {
                    // تعيين بيانات أمين المكتبة (البريد الإلكتروني)
                    setValue("identifier", "sara@library.com");
                    setValue("password", "123456");
                  }}
                  className="flex-1 text-xs p-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <div className="font-medium text-gray-700">أمين مكتبة</div>
                  <div className="text-gray-400">sara@library.com</div>
                </button>
              </div>
            </div>

            {/* حقوق النشر في الشاشات الصغيرة (تظهر فقط عندما يكون القسم الأيمن مخفياً) */}
            <div className="mt-6 pt-4 border-t border-gray-100 md:hidden">
              <div className="text-center text-xs text-gray-400">
                © 2026 نظام المكتبة
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* مكون عرض الإشعارات (Sonner Toaster) */}
      <Toaster position="top-center" richColors />
    </div>
  );
}