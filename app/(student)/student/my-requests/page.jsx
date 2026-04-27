"use client";

// استيراد React و hooks المطلوبة
import React, { useState, useEffect } from "react";
// استيراد الأيقونات من Lucide React
import {
  Clock,           // أيقونة الساعة (للطلبات النشطة)
  CheckCircle2,    // أيقونة علامة صح (للطلبات المكتملة)
  AlertCircle,     // أيقونة تنبيه (للطلبات المتأخرة)
  XCircle,         // أيقونة علامة خطأ (للطلبات المرفوضة)
  Book,            // أيقونة الكتاب (للاستعارة)
  Calendar,        // أيقونة التقويم (للتاريخ)
  RefreshCw,       // أيقونة إعادة (للإرجاع)
  Eye,             // أيقونة عرض (لمشاهدة التفاصيل)
} from "lucide-react";

// استيراد مكونات UI
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Toaster, toast } from "sonner";
// استيراد دالة جلب طلبات المستخدم
import { getUserRequests } from "@/lib/data";

// ========== مكون عرض شارة حالة الطلب ==========
function RequestStatusBadge({ status }) {
  // تعريف أشكال الشارة حسب حالة الطلب
  const variants = {
    مكتمل: { className: "bg-blue-100 text-blue-700 border-blue-200", icon: CheckCircle2 },
    "قيد الانتظار": { className: "bg-amber-100 text-amber-700 border-amber-200", icon: Clock },
    مرفوض: { className: "bg-red-100 text-red-700 border-red-200", icon: XCircle },
    متأخر: { className: "bg-orange-100 text-orange-700 border-orange-200", icon: AlertCircle },
  };
  // الحصول على الشارة المناسبة أو الافتراضية
  const config = variants[status] || variants["قيد الانتظار"];
  const Icon = config.icon;

  return (
    <Badge variant="outline" className={`${config.className} gap-1.5 font-medium`}>
      <Icon className="w-3.5 h-3.5" />
      {status}
    </Badge>
  );
}

// ========== مكون عرض شارة نوع الطلب ==========
function RequestTypeBadge({ type }) {
  // تعريف أشكال الشارة حسب نوع الطلب (استعارة أو إرجاع)
  const variants = {
    استعارة: { className: "bg-blue-100 text-blue-700 border-blue-200", icon: Book },
    إرجاع: { className: "bg-purple-100 text-purple-700 border-purple-200", icon: RefreshCw },
  };
  const config = variants[type] || variants["استعارة"];
  const Icon = config.icon;

  return (
    <Badge variant="outline" className={`${config.className} gap-1.5 font-medium`}>
      <Icon className="w-3.5 h-3.5" />
      {type}
    </Badge>
  );
}

// ========== المكون الرئيسي لصفحة طلباتي ==========
export default function MyRequestsPage() {
  // ========== تعريف المتغيرات والحالات ==========
  const [user, setUser] = useState(null);                    // بيانات المستخدم
  const [requests, setRequests] = useState([]);              // قائمة الطلبات
  const [selectedRequest, setSelectedRequest] = useState(null); // الطلب المحدد للعرض
  const [viewDialogOpen, setViewDialogOpen] = useState(false);   // حالة نافذة التفاصيل

  // ========== جلب بيانات المستخدم وطلباته عند تحميل الصفحة ==========
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      // جلب طلبات المستخدم من قاعدة البيانات المحاكاة
      const userRequests = getUserRequests(userData.id);
      setRequests(userRequests);
    }
  }, []);

  // ========== دالة عرض تفاصيل الطلب ==========
  const handleViewRequest = (request) => {
    setSelectedRequest(request);
    setViewDialogOpen(true);
  };

  // ========== تصفية الطلبات ==========
  // الطلبات النشطة: قيد الانتظار أو متأخر
  const activeRequests = requests.filter(r => r.status === "قيد الانتظار" || r.status === "متأخر");
  // الطلبات المكتملة: مكتمل أو مرفوض
  const completedRequests = requests.filter(r => r.status === "مكتمل" || r.status === "مرفوض");

  // عرض شاشة التحميل إذا لم تكن البيانات جاهزة
  if (!user) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // ========== واجهة المستخدم ==========
  return (
    <>
      <Toaster position="top-center" richColors />

      {/* عنوان الصفحة */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">طلباتي</h1>
        <p className="text-muted-foreground">متابعة حالة طلبات استعارة وإرجاع الكتب</p>
      </div>

      {/* ========== بطاقة الطلبات النشطة ========== */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-500" />
            الطلبات النشطة
          </CardTitle>
          <CardDescription>الطلبات قيد الانتظار أو المتأخرة</CardDescription>
        </CardHeader>
        <CardContent>
          {activeRequests.length > 0 ? (
            // جدول الطلبات النشطة
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-right">رقم الطلب</TableHead>
                    <TableHead className="text-right">الكتاب</TableHead>
                    <TableHead className="text-right">نوع الطلب</TableHead>
                    <TableHead className="text-right">تاريخ الطلب</TableHead>
                    <TableHead className="text-right">تاريخ الإرجاع</TableHead>
                    <TableHead className="text-right">الحالة</TableHead>
                    <TableHead className="text-right">الإجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activeRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell className="font-medium">{request.id}</TableCell>
                      <TableCell>{request.bookTitle}</TableCell>
                      <TableCell>
                        <RequestTypeBadge type={request.type} />
                      </TableCell>
                      <TableCell>{request.date}</TableCell>
                      <TableCell>{request.dueDate || "-"}</TableCell>
                      <TableCell>
                        <RequestStatusBadge status={request.status} />
                      </TableCell>
                      <TableCell>
                        {/* زر عرض التفاصيل */}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleViewRequest(request)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            // رسالة في حالة عدم وجود طلبات نشطة
            <div className="text-center py-8">
              <Clock className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-muted-foreground">لا توجد طلبات نشطة حالياً</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ========== بطاقة الطلبات المكتملة ========== */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-blue-500" />
            الطلبات المكتملة
          </CardTitle>
          <CardDescription>الطلبات المكتملة أو المرفوضة</CardDescription>
        </CardHeader>
        <CardContent>
          {completedRequests.length > 0 ? (
            // جدول الطلبات المكتملة
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-right">رقم الطلب</TableHead>
                    <TableHead className="text-right">الكتاب</TableHead>
                    <TableHead className="text-right">نوع الطلب</TableHead>
                    <TableHead className="text-right">تاريخ الطلب</TableHead>
                    <TableHead className="text-right">الحالة</TableHead>
                    <TableHead className="text-right">الإجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {completedRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell className="font-medium">{request.id}</TableCell>
                      <TableCell>{request.bookTitle}</TableCell>
                      <TableCell>
                        <RequestTypeBadge type={request.type} />
                      </TableCell>
                      <TableCell>{request.date}</TableCell>
                      <TableCell>
                        <RequestStatusBadge status={request.status} />
                      </TableCell>
                      <TableCell>
                        {/* زر عرض التفاصيل */}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleViewRequest(request)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            // رسالة في حالة عدم وجود طلبات سابقة
            <div className="text-center py-8">
              <CheckCircle2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-muted-foreground">لا توجد طلبات سابقة</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ========== نافذة عرض تفاصيل الطلب (Dialog) ========== */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>تفاصيل الطلب</DialogTitle>
            <DialogDescription>معلومات مفصلة عن الطلب</DialogDescription>
          </DialogHeader>
          {selectedRequest && (
            <div className="space-y-4 py-4">
              {/* رقم الطلب والحالة */}
              <div className="flex justify-between items-center pb-3 border-b">
                <div>
                  <p className="text-sm text-muted-foreground">رقم الطلب</p>
                  <p className="font-bold text-lg">{selectedRequest.id}</p>
                </div>
                <RequestStatusBadge status={selectedRequest.status} />
              </div>

              {/* تفاصيل الطلب */}
              <div className="space-y-3">
                {/* عنوان الكتاب */}
                <div>
                  <Label className="text-muted-foreground">الكتاب</Label>
                  <p className="font-medium">{selectedRequest.bookTitle}</p>
                </div>
                {/* نوع الطلب (استعارة/إرجاع) */}
                <div>
                  <Label className="text-muted-foreground">نوع الطلب</Label>
                  <div className="mt-1">
                    <RequestTypeBadge type={selectedRequest.type} />
                  </div>
                </div>
                {/* تاريخ الطلب */}
                <div>
                  <Label className="text-muted-foreground">تاريخ الطلب</Label>
                  <p className="font-medium">{selectedRequest.date}</p>
                </div>
                {/* تاريخ الإرجاع المتوقع (إذا موجود) */}
                {selectedRequest.dueDate && (
                  <div>
                    <Label className="text-muted-foreground">تاريخ الإرجاع المتوقع</Label>
                    <p className="font-medium">{selectedRequest.dueDate}</p>
                  </div>
                )}
              </div>

              {/* رسائل إضافية حسب حالة الطلب */}
              {/* حالة: قيد الانتظار */}
              {selectedRequest.status === "قيد الانتظار" && (
                <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                  <p className="text-sm text-amber-700">
                    طلبك قيد المراجعة. سيتم إشعارك عند الموافقة عليه.
                  </p>
                </div>
              )}

              {/* حالة: مرفوض */}
              {selectedRequest.status === "مرفوض" && (
                <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                  <p className="text-sm text-red-700">
                    عذراً، تم رفض طلبك. قد يكون الكتاب غير متاح أو تجاوزت الحد المسموح.
                  </p>
                </div>
              )}

              {/* حالة: مكتمل ونوع استعارة */}
              {selectedRequest.status === "مكتمل" && selectedRequest.type === "استعارة" && (
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-700">
                    تمت الموافقة على طلبك. يمكنك استلام الكتاب من المكتبة.
                  </p>
                </div>
              )}
            </div>
          )}
          {/* زر إغلاق النافذة */}
          <div className="flex justify-end">
            <Button variant="outline" onClick={() => setViewDialogOpen(false)}>
              إغلاق
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}