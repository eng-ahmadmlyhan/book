// app/(auth)/login/page.js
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
  TrendingUp,
  Shield,
  User as UserIcon
} from "lucide-react";

/**
 * loginSchema - مخطط التحقق من صحة بيانات الدخول باستخدام Zod
 */
const loginSchema = z.object({
  identifier: z.string().min(3, "يرجى إدخال اسم مستخدم أو بريد إلكتروني صحيح"),
  password: z.string().min(4, "كلمة المرور غير صحيحة"),
  rememberMe: z.boolean().optional(),
});

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userType, setUserType] = useState("admin"); // "admin" أو "user"

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: "",
      password: "",
      rememberMe: false,
    },
  });

  // بيانات المديرين
  const demoAdminUsers = [
    { username: "ahmed_mohamed", email: "ahmed@library.com", password: "123456", name: "أحمد محمد", role: "مدير النظام" },
    { username: "sara_ahmed", email: "sara@library.com", password: "123456", name: "سارة أحمد", role: "أمين مكتبة" },
  ];

  // بيانات المستخدمين العاديين
  const demoRegularUsers = [
    { username: "user1", email: "user1@example.com", password: "123456", name: "محمد العمري", role: "مستخدم" },
    { username: "user2", email: "user2@example.com", password: "123456", name: "نورة القحطاني", role: "مستخدم" },
  ];

  const onSubmit = async (data) => {
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // اختيار قاعدة البيانات حسب نوع المستخدم
    const usersDatabase = userType === "admin" ? demoAdminUsers : demoRegularUsers;
    
    const user = usersDatabase.find(
      (user) => (user.username === data.identifier || user.email === data.identifier) && user.password === data.password
    );

    if (user) {
      const userWithType = {
        ...user,
        userType: userType,
      };
      
      localStorage.setItem("user", JSON.stringify(userWithType));
      
      if (data.rememberMe) {
        localStorage.setItem("rememberMe", "true");
      }
      
      toast.success(`مرحباً ${user.name}`);
      
      if (userType === "admin") {
        router.push("/dashboard");
      } else {
        toast.info("تم تسجيل الدخول بنجاح! (وضع المستخدم العادي - عرض توضيحي فقط)");
        setIsLoading(false);
      }
    } else {
      toast.error("بيانات الدخول غير صحيحة");
      setIsLoading(false);
    }
  };

  const fillDemoCredentials = (identifier, password) => {
    setValue("identifier", identifier);
    setValue("password", password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-[900px]">
        <div className="grid md:grid-cols-2 gap-0 bg-white rounded-2xl shadow-xl overflow-hidden">
          
          {/* القسم الأيمن - معلومات تعريفية */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-white hidden md:flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <Library className="w-5 h-5" />
                </div>
                <span className="font-bold text-lg">نظام المكتبة</span>
              </div>
              
              <div className="space-y-6">
                <h1 className="text-3xl font-bold leading-tight">
                  مرحباً بك في<br />
                  نظام إدارة المكتبة
                </h1>
                <p className="text-blue-100 text-sm leading-relaxed">
                  نظام متكامل لإدارة الكتب، الأعضاء، والطلبات بكل سهولة واحترافية
                </p>
                
                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold">أكثر من 1,000 كتاب</p>
                      <p className="text-xs text-blue-200">متنوع في جميع المجالات</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold">500+ عضو نشط</p>
                      <p className="text-xs text-blue-200">يستمتعون بخدماتنا</p>
                    </div>
                  </div>
                  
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
            
            <div className="text-xs text-blue-200 mt-8">
              © 2026 جميع الحقوق محفوظة
            </div>
          </div>

          {/* القسم الأيسر - نموذج تسجيل الدخول */}
          <div className="p-8">
            <div className="mb-6 text-center md:text-right">
              <h2 className="text-2xl font-bold text-gray-800 mb-1">تسجيل الدخول</h2>
              <p className="text-sm text-gray-500">أدخل اسم المستخدم أو البريد الإلكتروني</p>
            </div>

            {/* زرين اختيار نوع المستخدم */}
            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-3 text-center md:text-right">اختر نوع المستخدم</p>
              <div className="flex gap-4">
                {/* زر المدير */}
                <button
                  type="button"
                  onClick={() => setUserType("admin")}
                  className={`flex-1 flex items-center justify-center gap-3 p-3 rounded-xl border-2 transition-all duration-200 ${
                    userType === "admin"
                      ? "border-blue-500 bg-blue-50 shadow-md"
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  <div className={`p-2 rounded-lg ${userType === "admin" ? "bg-blue-500" : "bg-gray-100"}`}>
                    <Shield className={`w-5 h-5 ${userType === "admin" ? "text-white" : "text-gray-500"}`} />
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${userType === "admin" ? "text-blue-700" : "text-gray-700"}`}>مدير</p>
                    <p className="text-xs text-gray-400">وصول كامل للنظام</p>
                  </div>
                </button>

                {/* زر المستخدم العادي */}
                <button
                  type="button"
                  onClick={() => setUserType("user")}
                  className={`flex-1 flex items-center justify-center gap-3 p-3 rounded-xl border-2 transition-all duration-200 ${
                    userType === "user"
                      ? "border-emerald-500 bg-emerald-50 shadow-md"
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  <div className={`p-2 rounded-lg ${userType === "user" ? "bg-emerald-500" : "bg-gray-100"}`}>
                    <UserIcon className={`w-5 h-5 ${userType === "user" ? "text-white" : "text-gray-500"}`} />
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${userType === "user" ? "text-emerald-700" : "text-gray-700"}`}>مستخدم عادي</p>
                    <p className="text-xs text-gray-400">عرض توضيحي فقط</p>
                  </div>
                </button>
              </div>
            </div>

            {/* نموذج تسجيل الدخول */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <Label htmlFor="identifier" className="text-gray-700 text-sm mb-1 block">
                  اسم المستخدم أو البريد الإلكتروني
                </Label>
                <div className="relative">
                  <User className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="identifier"
                    type="text"
                    placeholder={userType === "admin" ? "ahmed_mohamed أو ahmed@library.com" : "user1 أو user1@example.com"}
                    className="pr-9 h-10 bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-lg text-sm"
                    {...register("identifier")}
                  />
                </div>
                {errors.identifier && (
                  <p className="text-xs text-red-500 mt-1">{errors.identifier.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="password" className="text-gray-700 text-sm mb-1 block">
                  كلمة المرور
                </Label>
                <div className="relative">
                  <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••"
                    className="pr-9 pl-9 h-10 bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-lg text-sm"
                    {...register("password")}
                  />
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
                {errors.password && (
                  <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>
                )}
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    {...register("rememberMe")}
                  />
                  <span className="text-sm text-gray-600">تذكرني</span>
                </label>
                <a href="#" className="text-sm text-blue-600 hover:text-blue-700">
                  نسيت كلمة المرور؟
                </a>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className={`w-full h-10 text-white rounded-lg shadow-sm hover:shadow transition-all ${
                  userType === "admin" 
                    ? "bg-blue-600 hover:bg-blue-700" 
                    : "bg-emerald-600 hover:bg-emerald-700"
                }`}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    <span className="text-sm">جاري الدخول...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-sm">تسجيل الدخول كـ {userType === "admin" ? "مدير" : "مستخدم"}</span>
                    <LogIn className="w-4 h-4" />
                  </div>
                )}
              </Button>
            </form>

            {/* قسم الحسابات التجريبية */}
            <div className="mt-6 pt-4 border-t border-gray-100">
              <p className="text-xs text-center text-gray-400 mb-3">
                {userType === "admin" ? "حسابات المديرين التجريبية" : "حسابات المستخدمين التجريبية"}
              </p>
              
              {userType === "admin" ? (
                <>
                  <div className="flex gap-2">
                    <button
                      onClick={() => fillDemoCredentials("ahmed_mohamed", "123456")}
                      className="flex-1 text-xs p-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <div className="font-medium text-gray-700">مدير النظام</div>
                      <div className="text-gray-400">ahmed_mohamed</div>
                    </button>
                    <button
                      onClick={() => fillDemoCredentials("sara_ahmed", "123456")}
                      className="flex-1 text-xs p-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <div className="font-medium text-gray-700">أمين مكتبة</div>
                      <div className="text-gray-400">sara_ahmed</div>
                    </button>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => fillDemoCredentials("ahmed@library.com", "123456")}
                      className="flex-1 text-xs p-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <div className="font-medium text-gray-700">مدير النظام</div>
                      <div className="text-gray-400">ahmed@library.com</div>
                    </button>
                    <button
                      onClick={() => fillDemoCredentials("sara@library.com", "123456")}
                      className="flex-1 text-xs p-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <div className="font-medium text-gray-700">أمين مكتبة</div>
                      <div className="text-gray-400">sara@library.com</div>
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex gap-2">
                    <button
                      onClick={() => fillDemoCredentials("user1", "123456")}
                      className="flex-1 text-xs p-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <div className="font-medium text-gray-700">محمد العمري</div>
                      <div className="text-gray-400">user1</div>
                    </button>
                    <button
                      onClick={() => fillDemoCredentials("user2", "123456")}
                      className="flex-1 text-xs p-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <div className="font-medium text-gray-700">نورة القحطاني</div>
                      <div className="text-gray-400">user2</div>
                    </button>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => fillDemoCredentials("user1@example.com", "123456")}
                      className="flex-1 text-xs p-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <div className="font-medium text-gray-700">محمد العمري</div>
                      <div className="text-gray-400">user1@example.com</div>
                    </button>
                    <button
                      onClick={() => fillDemoCredentials("user2@example.com", "123456")}
                      className="flex-1 text-xs p-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <div className="font-medium text-gray-700">نورة القحطاني</div>
                      <div className="text-gray-400">user2@example.com</div>
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* رسالة توضيحية للمستخدم العادي */}
            {userType === "user" && (
              <div className="mt-4 p-3 bg-amber-50 rounded-lg border border-amber-200">
                <p className="text-xs text-amber-700 text-center">
                  ℹ️ هذا الوضع تجريبي للمستخدم العادي. لن يتم التوجيه إلى لوحة التحكم.
                </p>
              </div>
            )}

            {/* حقوق النشر في الشاشات الصغيرة */}
            <div className="mt-6 pt-4 border-t border-gray-100 md:hidden">
              <div className="text-center text-xs text-gray-400">
                © 2026 نظام المكتبة
              </div>
            </div>
          </div>
        </div>
      </div>

      <Toaster position="top-center" richColors />
    </div>
  );
}