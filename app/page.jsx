"use client";

// استيراد hooks من React
import { useState } from "react";
// استيراد Router من Next.js للتنقل بين الصفحات
import { useRouter } from "next/navigation";
// استيراد hooks من React Hook Form لإدارة النماذج
import { useForm } from "react-hook-form";
// استيراد resolver من Zod للتحقق من صحة البيانات
import { zodResolver } from "@hookform/resolvers/zod";
// استيراد Zod لإنشاء مخططات التحقق
import { z } from "zod";
// استيراد Toaster و toast من Sonner لعرض الإشعارات
import { Toaster, toast } from "sonner";

// استيراد مكونات UI من shadcn/ui
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// استيراد الأيقونات من Lucide React
import { 
  Eye, EyeOff, Library, User, Lock, LogIn, BookOpen, Users, TrendingUp,
  Mail, Phone, UserPlus, Shield, GraduationCap, CheckCircle
} from "lucide-react";

// استيراد دوال تسجيل الدخول والتسجيل من ملف البيانات
import { loginUser, registerUser } from "@/lib/data";

// ========== مخطط التحقق من صحة بيانات تسجيل الدخول ==========
const loginSchema = z.object({
  identifier: z.string().min(3, "يرجى إدخال اسم مستخدم أو بريد إلكتروني صحيح"),
  password: z.string().min(4, "كلمة المرور غير صحيحة"),
  role: z.enum(["student", "admin"], { required_error: "يرجى تحديد الدور" }),
  rememberMe: z.boolean().optional(),
});

// ========== مخطط التحقق من صحة بيانات إنشاء حساب جديد ==========
const registerSchema = z.object({
  name: z.string().min(3, "الاسم يجب أن يكون 3 أحرف على الأقل"),
  username: z.string().min(3, "اسم المستخدم يجب أن يكون 3 أحرف على الأقل"),
  email: z.string().email("البريد الإلكتروني غير صحيح"),
  phone: z.string().optional(),
  password: z.string().min(4, "كلمة المرور يجب أن تكون 4 أحرف على الأقل"),
  confirmPassword: z.string().min(4, "تأكيد كلمة المرور مطلوب"),
  role: z.enum(["student"], { required_error: "يرجى تحديد الدور" }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "كلمة المرور غير متطابقة",
  path: ["confirmPassword"],
});

// ========== المكون الرئيسي لصفحة تسجيل الدخول ==========
export default function LoginPage() {
  // ========== تعريف المتغيرات والحالات ==========
  const router = useRouter();
  
  // حالات إظهار/إخفاء كلمة المرور
  const [showPassword, setShowPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // حالات التحميل
  const [isLoading, setIsLoading] = useState(false);
  const [isRegisterLoading, setIsRegisterLoading] = useState(false);
  
  // حالة التبويب النشط والدور المحدد
  const [activeTab, setActiveTab] = useState("login");
  const [selectedRole, setSelectedRole] = useState("student");

  // ========== تهيئة نموذج تسجيل الدخول ==========
  const loginForm = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: "",
      password: "",
      role: "student",
      rememberMe: false,
    },
  });

  // ========== تهيئة نموذج إنشاء حساب ==========
  const registerForm = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      role: "student",
    },
  });

  // ========== دالة معالجة تسجيل الدخول ==========
  const onLoginSubmit = async (data) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const user = loginUser(data.identifier, data.password, data.role);
    
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("userRole", data.role);
      if (data.rememberMe) localStorage.setItem("rememberMe", "true");
      
      toast.success(`مرحباً ${user.name}`);
      
      if (data.role === "admin") router.push("/dashboard");
      else router.push("/student/dashboard");
    } else {
      toast.error("بيانات الدخول غير صحيحة");
      setIsLoading(false);
    }
  };

  // ========== دالة معالجة إنشاء حساب جديد ==========
  const onRegisterSubmit = async (data) => {
    setIsRegisterLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const result = registerUser({
      name: data.name,
      username: data.username,
      email: data.email,
      phone: data.phone,
      password: data.password,
      role: "student",
    });
    
    if (result.success) {
      toast.success("تم إنشاء الحساب بنجاح! يمكنك تسجيل الدخول الآن");
      registerForm.reset();
      setActiveTab("login");
      loginForm.setValue("identifier", data.username);
      loginForm.setValue("role", "student");
    } else {
      toast.error(result.message);
    }
    setIsRegisterLoading(false);
  };

  // ========== دالة تعبئة بيانات تجريبية ==========
  const fillDemoCredentials = (identifier, password, role) => {
    loginForm.setValue("identifier", identifier);
    loginForm.setValue("password", password);
    loginForm.setValue("role", role);
    setSelectedRole(role);
    setActiveTab("login");
  };

  // ========== واجهة المستخدم ==========
  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center p-4 md:p-6">
      {/* مكون عرض الإشعارات */}
      <Toaster position="top-center" richColors />
      
      <div className="w-full max-w-[1000px]">
        <div className="grid md:grid-cols-2 gap-0 bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          
          {/* ========== القسم الأيمن - معلومات تعريفية (يظهر فقط على الشاشات المتوسطة والكبيرة) ========== */}
          <div className="bg-gradient-to-br from-blue-700 to-indigo-800 p-6 md:p-8 text-white hidden md:flex flex-col justify-between relative overflow-hidden">
            {/* دوائر زخرفية في الخلفية */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/3"></div>
            
            <div className="relative z-10">
              {/* الشعار */}
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg">
                  <Library className="w-5 h-5" />
                </div>
                <span className="font-bold text-xl tracking-tight">نظام المكتبة</span>
              </div>
              
              {/* النصوص الترحيبية */}
              <div className="space-y-6">
                <h1 className="text-3xl font-bold leading-tight">
                  مرحباً بك في<br />
                  نظام إدارة المكتبة
                </h1>
                <p className="text-blue-100 text-sm leading-relaxed">
                  نظام متكامل لإدارة الكتب، الأعضاء، والطلبات بكل سهولة واحترافية
                </p>
                
                {/* الإحصائيات والمميزات */}
                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-3 group">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center group-hover:bg-white/30 transition-colors">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold">أكثر من 1,000 كتاب</p>
                      <p className="text-xs text-blue-200">متنوع في جميع المجالات</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 group">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center group-hover:bg-white/30 transition-colors">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold">500+ عضو نشط</p>
                      <p className="text-xs text-blue-200">يستمتعون بخدماتنا</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 group">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center group-hover:bg-white/30 transition-colors">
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
            
            {/* حقوق النشر */}
            <div className="relative z-10 text-xs text-blue-200 mt-8">© 2026 جميع الحقوق محفوظة</div>
          </div>

          {/* ========== القسم الأيسر - نماذج تسجيل الدخول والتسجيل ========== */}
          <div className="p-6 md:p-8">
            {/* العنوان */}
            <div className="mb-6 text-center md:text-right">
              <h2 className="text-2xl font-bold text-gray-800 mb-1">مرحباً بك</h2>
              <p className="text-sm text-gray-500">تسجيل الدخول أو إنشاء حساب جديد</p>
            </div>

            {/* أزرار التبويب (تسجيل دخول / إنشاء حساب) */}
            <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-xl">
              <button
                onClick={() => setActiveTab("login")}
                className={`flex-1 py-2.5 px-4 rounded-lg text-base font-medium transition-all ${
                  activeTab === "login"
                    ? "bg-white text-blue-700 shadow-sm"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                تسجيل الدخول
              </button>
              <button
                onClick={() => setActiveTab("register")}
                className={`flex-1 py-2.5 px-4 rounded-lg text-base font-medium transition-all ${
                  activeTab === "register"
                    ? "bg-white text-blue-700 shadow-sm"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                إنشاء حساب
              </button>
            </div>

            {/* ========== نموذج تسجيل الدخول ========== */}
            {activeTab === "login" && (
              <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-5">
                {/* حقل اسم المستخدم أو البريد الإلكتروني */}
                <div>
                  <Label htmlFor="identifier" className="text-gray-700 text-sm mb-1.5 block font-medium">
                    اسم المستخدم أو البريد الإلكتروني
                  </Label>
                  <div className="relative">
                    <User className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="identifier"
                      type="text"
                      placeholder="username أو email@example.com"
                      className="pr-9 h-11 bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-xl text-sm"
                      {...loginForm.register("identifier")}
                    />
                  </div>
                  {loginForm.formState.errors.identifier && (
                    <p className="text-xs text-red-500 mt-1 mr-1">{loginForm.formState.errors.identifier.message}</p>
                  )}
                </div>

                {/* حقل كلمة المرور */}
                <div>
                  <Label htmlFor="password" className="text-gray-700 text-sm mb-1.5 block font-medium">
                    كلمة المرور
                  </Label>
                  <div className="relative">
                    <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••"
                      className="pr-9 pl-9 h-11 bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-xl text-sm"
                      {...loginForm.register("password")}
                    />
                    {/* زر إظهار/إخفاء كلمة المرور */}
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute left-3 top-1/2 transform -translate-y-1/2"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4 text-gray-400 hover:text-gray-600 transition-colors" />
                      ) : (
                        <Eye className="w-4 h-4 text-gray-400 hover:text-gray-600 transition-colors" />
                      )}
                    </button>
                  </div>
                  {loginForm.formState.errors.password && (
                    <p className="text-xs text-red-500 mt-1 mr-1">{loginForm.formState.errors.password.message}</p>
                  )}
                </div>

                {/* اختيار الدور (طالب / أدمن) */}
                <div>
                  <Label className="text-gray-700 text-sm mb-1.5 block font-medium">
                    الدور
                  </Label>
                  <div className="grid grid-cols-2 gap-3">
                    {/* خيار الطالب */}
                    <label
                      className={`relative flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                        selectedRole === "student"
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 bg-gray-50 hover:bg-gray-100"
                      }`}
                    >
                      <input
                        type="radio"
                        value="student"
                        {...loginForm.register("role")}
                        className="sr-only"
                        onChange={() => {
                          setSelectedRole("student");
                          loginForm.setValue("role", "student");
                        }}
                      />
                      <GraduationCap className={`w-4 h-4 ${selectedRole === "student" ? "text-blue-600" : "text-gray-500"}`} />
                      <span className={`text-sm font-medium ${selectedRole === "student" ? "text-blue-700" : "text-gray-700"}`}>
                        طالب
                      </span>
                      {selectedRole === "student" && (
                        <CheckCircle className="absolute top-2 left-2 w-4 h-4 text-blue-600" />
                      )}
                    </label>
                    
                    {/* خيار الأدمن */}
                    <label
                      className={`relative flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                        selectedRole === "admin"
                          ? "border-purple-500 bg-purple-50"
                          : "border-gray-200 bg-gray-50 hover:bg-gray-100"
                      }`}
                    >
                      <input
                        type="radio"
                        value="admin"
                        {...loginForm.register("role")}
                        className="sr-only"
                        onChange={() => {
                          setSelectedRole("admin");
                          loginForm.setValue("role", "admin");
                        }}
                      />
                      <Shield className={`w-4 h-4 ${selectedRole === "admin" ? "text-purple-600" : "text-gray-500"}`} />
                      <span className={`text-sm font-medium ${selectedRole === "admin" ? "text-purple-700" : "text-gray-700"}`}>
                        أدمن
                      </span>
                      {selectedRole === "admin" && (
                        <CheckCircle className="absolute top-2 left-2 w-4 h-4 text-purple-600" />
                      )}
                    </label>
                  </div>
                  {loginForm.formState.errors.role && (
                    <p className="text-xs text-red-500 mt-1 mr-1">{loginForm.formState.errors.role.message}</p>
                  )}
                </div>

                {/* خيار تذكرني */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-offset-0"
                      {...loginForm.register("rememberMe")}
                    />
                    <span className="text-sm text-gray-600">تذكرني</span>
                  </label>
                </div>

                {/* زر تسجيل الدخول */}
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 h-12 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-95"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                      <span className="text-base font-medium">جاري الدخول...</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <LogIn className="w-5 h-5" />
                      <span className="text-base font-medium">تسجيل الدخول</span>
                    </div>
                  )}
                </Button>
              </form>
            )}

            {/* ========== نموذج إنشاء حساب جديد ========== */}
            {activeTab === "register" && (
              <>
                {/* تنبيه بأن الحساب للطلاب فقط */}
                <div className="mb-4 p-3 bg-blue-50 rounded-xl border border-blue-200 text-center">
                  <GraduationCap className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                  <p className="text-sm text-blue-800 font-medium">إنشاء حساب للطلاب فقط</p>
                  <p className="text-xs text-blue-600">يمكن للطلاب فقط إنشاء حسابات جديدة</p>
                </div>
                
                <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-4">
                  {/* حقل الاسم الكامل */}
                  <div>
                    <Label htmlFor="name" className="text-gray-700 text-sm mb-1.5 block font-medium">
                      الاسم الكامل <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <User className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        id="name"
                        type="text"
                        placeholder="أدخل اسمك الكامل"
                        className="pr-9 h-11 bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-xl text-sm"
                        {...registerForm.register("name")}
                      />
                    </div>
                    {registerForm.formState.errors.name && (
                      <p className="text-xs text-red-500 mt-1 mr-1">{registerForm.formState.errors.name.message}</p>
                    )}
                  </div>

                  {/* حقل اسم المستخدم */}
                  <div>
                    <Label htmlFor="username" className="text-gray-700 text-sm mb-1.5 block font-medium">
                      اسم المستخدم <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <User className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        id="username"
                        type="text"
                        placeholder="اختر اسم مستخدم"
                        className="pr-9 h-11 bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-xl text-sm"
                        {...registerForm.register("username")}
                      />
                    </div>
                    {registerForm.formState.errors.username && (
                      <p className="text-xs text-red-500 mt-1 mr-1">{registerForm.formState.errors.username.message}</p>
                    )}
                  </div>

                  {/* حقل البريد الإلكتروني */}
                  <div>
                    <Label htmlFor="email" className="text-gray-700 text-sm mb-1.5 block font-medium">
                      البريد الإلكتروني <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="example@example.com"
                        className="pr-9 h-11 bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-xl text-sm"
                        {...registerForm.register("email")}
                      />
                    </div>
                    {registerForm.formState.errors.email && (
                      <p className="text-xs text-red-500 mt-1 mr-1">{registerForm.formState.errors.email.message}</p>
                    )}
                  </div>

                  {/* حقل رقم الهاتف (اختياري) */}
                  <div>
                    <Label htmlFor="phone" className="text-gray-700 text-sm mb-1.5 block font-medium">
                      رقم الهاتف (اختياري)
                    </Label>
                    <div className="relative">
                      <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="09XXXXXXXX"
                        className="pr-9 h-11 bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-xl text-sm"
                        {...registerForm.register("phone")}
                      />
                    </div>
                  </div>

                  {/* حقل مخفي للدور (محدد كطالب) */}
                  <div className="hidden">
                    <input type="hidden" value="student" {...registerForm.register("role")} />
                  </div>
                  
                  {/* تأكيد الدور */}
                  <div className="bg-green-50 rounded-xl p-3 border border-green-200 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-green-600" />
                    <span className="text-sm text-green-800">سيتم إنشاء حسابك كـ <strong>طالب</strong></span>
                  </div>

                  {/* حقل كلمة المرور */}
                  <div>
                    <Label htmlFor="reg-password" className="text-gray-700 text-sm mb-1.5 block font-medium">
                      كلمة المرور <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        id="reg-password"
                        type={showRegisterPassword ? "text" : "password"}
                        placeholder="••••••"
                        className="pr-9 pl-9 h-11 bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-xl text-sm"
                        {...registerForm.register("password")}
                      />
                      {/* زر إظهار/إخفاء كلمة المرور */}
                      <button
                        type="button"
                        onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                        className="absolute left-3 top-1/2 transform -translate-y-1/2"
                      >
                        {showRegisterPassword ? (
                          <EyeOff className="w-4 h-4 text-gray-400 hover:text-gray-600 transition-colors" />
                        ) : (
                          <Eye className="w-4 h-4 text-gray-400 hover:text-gray-600 transition-colors" />
                        )}
                      </button>
                    </div>
                    {registerForm.formState.errors.password && (
                      <p className="text-xs text-red-500 mt-1 mr-1">{registerForm.formState.errors.password.message}</p>
                    )}
                  </div>

                  {/* حقل تأكيد كلمة المرور */}
                  <div>
                    <Label htmlFor="confirmPassword" className="text-gray-700 text-sm mb-1.5 block font-medium">
                      تأكيد كلمة المرور <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="••••••"
                        className="pr-9 pl-9 h-11 bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-xl text-sm"
                        {...registerForm.register("confirmPassword")}
                      />
                      {/* زر إظهار/إخفاء تأكيد كلمة المرور */}
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute left-3 top-1/2 transform -translate-y-1/2"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="w-4 h-4 text-gray-400 hover:text-gray-600 transition-colors" />
                        ) : (
                          <Eye className="w-4 h-4 text-gray-400 hover:text-gray-600 transition-colors" />
                        )}
                      </button>
                    </div>
                    {registerForm.formState.errors.confirmPassword && (
                      <p className="text-xs text-red-500 mt-1 mr-1">{registerForm.formState.errors.confirmPassword.message}</p>
                    )}
                  </div>

                  {/* زر إنشاء الحساب */}
                  <Button
                    type="submit"
                    disabled={isRegisterLoading}
                    className="w-full py-3 h-12 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-95"
                  >
                    {isRegisterLoading ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                        <span className="text-base font-medium">جاري إنشاء الحساب...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2">
                        <UserPlus className="w-5 h-5" />
                        <span className="text-base font-medium">إنشاء حساب طالب جديد</span>
                      </div>
                    )}
                  </Button>
                </form>
              </>
            )}

            {/* ========== حسابات تجريبية (لاختبار النظام) ========== */}
            {activeTab === "login" && (
              <div className="mt-6 pt-4 border-t border-gray-100">
                <p className="text-xs text-center text-gray-400 mb-3">حسابات تجريبية</p>
                <div className="grid grid-cols-2 gap-2">
                  {/* حساب عبدالله */}
                  <button
                    onClick={() => fillDemoCredentials("abdullah", "123456", "student")}
                    className="text-xs p-2.5 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all text-right border border-transparent hover:border-gray-200"
                  >
                    <div className="font-medium text-gray-700">عبدالله السالم</div>
                    <div className="text-gray-400 text-[11px]">طالب - abdullah</div>
                  </button>
                  {/* حساب فاطمة */}
                  <button
                    onClick={() => fillDemoCredentials("fatima", "123456", "student")}
                    className="text-xs p-2.5 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all text-right border border-transparent hover:border-gray-200"
                  >
                    <div className="font-medium text-gray-700">فاطمة الزهراء</div>
                    <div className="text-gray-400 text-[11px]">طالب - fatima</div>
                  </button>
                  {/* حساب المدير */}
                  <button
                    onClick={() => fillDemoCredentials("admin", "admin123", "admin")}
                    className="text-xs p-2.5 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all text-right border border-transparent hover:border-gray-200"
                  >
                    <div className="font-medium text-gray-700">المدير</div>
                    <div className="text-gray-400 text-[11px]">أدمن - admin</div>
                  </button>
                  {/* حساب سارة */}
                  <button
                    onClick={() => fillDemoCredentials("sara", "123456", "student")}
                    className="text-xs p-2.5 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all text-right border border-transparent hover:border-gray-200"
                  >
                    <div className="font-medium text-gray-700">سارة أحمد</div>
                    <div className="text-gray-400 text-[11px]">طالب - sara</div>
                  </button>
                </div>
              </div>
            )}

            {/* ========== شروط الاستخدام ========== */}
            {activeTab === "register" && (
              <div className="mt-6 pt-4 border-t border-gray-100 text-center">
                <p className="text-xs text-gray-400">
                  بالتسجيل أنت توافق على <button type="button" className="text-blue-600 hover:underline">شروط الاستخدام</button> و <button type="button" className="text-blue-600 hover:underline">سياسة الخصوصية</button>
                </p>
              </div>
            )}

            {/* ========== تذييل الصفحة للشاشات الصغيرة ========== */}
            <div className="mt-6 pt-4 border-t border-gray-100 md:hidden text-center">
              <div className="text-center text-xs text-gray-400">
                © 2026 نظام المكتبة
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}