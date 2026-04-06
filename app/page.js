"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Toaster, toast } from "sonner";

// مكونات shadcn/ui
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// أيقونات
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

const loginSchema = z.object({
  identifier: z.string().min(3, "يرجى إدخال اسم مستخدم أو بريد إلكتروني صحيح"),
  password: z.string().min(4, "كلمة المرور غير صحيحة"),
  rememberMe: z.boolean().optional(),
});

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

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

  const demoUsers = [
    { username: "ahmed_mohamed", email: "ahmed@library.com", password: "123456", name: "أحمد محمد", role: "مدير النظام" },
    { username: "sara_ahmed", email: "sara@library.com", password: "123456", name: "سارة أحمد", role: "أمين مكتبة" },
  ];

  const onSubmit = async (data) => {
    setIsLoading(true);
    
    // محاكاة تأخير الشبكة
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user = demoUsers.find(
      (user) => (user.username === data.identifier || user.email === data.identifier) && user.password === data.password
    );

    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
      if (data.rememberMe) {
        localStorage.setItem("rememberMe", "true");
      }
      toast.success(`مرحباً ${user.name}`);
      router.push("/dashboard");
    } else {
      toast.error("بيانات الدخول غير صحيحة");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-[900px]">
        <div className="grid md:grid-cols-2 gap-0 bg-white rounded-2xl shadow-xl overflow-hidden">
          
          {/* الجانب الأيمن - معلومات المكتبة */}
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
              © 2024 جميع الحقوق محفوظة
            </div>
          </div>

          {/* الجانب الأيسر - نموذج تسجيل الدخول */}
          <div className="p-8">
            <div className="mb-6 text-center md:text-right">
              <h2 className="text-2xl font-bold text-gray-800 mb-1">تسجيل الدخول</h2>
              <p className="text-sm text-gray-500">أدخل اسم المستخدم أو البريد الإلكتروني</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* حقل موحد لاسم المستخدم أو البريد الإلكتروني */}
              <div>
                <Label htmlFor="identifier" className="text-gray-700 text-sm mb-1 block">
                  اسم المستخدم أو البريد الإلكتروني
                </Label>
                <div className="relative">
                  <User className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="identifier"
                    type="text"
                    placeholder="ahmed_mohamed أو ahmed@library.com"
                    className="pr-9 h-10 bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-lg text-sm"
                    {...register("identifier")}
                  />
                </div>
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

              {/* خيار تذكرني */}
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

              {/* زر تسجيل الدخول */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm hover:shadow transition-all"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    <span className="text-sm">جاري الدخول...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-sm">تسجيل الدخول</span>
                    <LogIn className="w-4 h-4" />
                  </div>
                )}
              </Button>
            </form>

            {/* بيانات تجريبية */}
            <div className="mt-6 pt-4 border-t border-gray-100">
              <p className="text-xs text-center text-gray-400 mb-3">حسابات تجريبية</p>
              <div className="flex gap-2">
                <button
                  onClick={() => {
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
                    setValue("identifier", "sara_ahmed");
                    setValue("password", "123456");
                  }}
                  className="flex-1 text-xs p-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <div className="font-medium text-gray-700">أمين مكتبة</div>
                  <div className="text-gray-400">sara_ahmed</div>
                </button>
              </div>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => {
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

            {/* نسخة محمولة */}
            <div className="mt-6 pt-4 border-t border-gray-100 md:hidden">
              <div className="text-center text-xs text-gray-400">
                © 2024 نظام المكتبة
              </div>
            </div>
          </div>
        </div>
      </div>

      <Toaster position="top-center" richColors />
    </div>
  );
}