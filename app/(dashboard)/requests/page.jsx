// app/(dashboard)/requests/page.jsx
"use client";

// استيراد React و hooks المطلوبة
import React, { useState, useEffect } from "react";
// استيراد الأيقونات من Lucide React
import {
  Users,          // أيقونة المستخدمين (للعضو)
  Search,         // أيقونة البحث
  Clock,          // أيقونة الساعة (للطلبات قيد الانتظار)
  AlertCircle,    // أيقونة تنبيه (للطلبات المتأخرة)
  Book,           // أيقونة الكتاب
  Filter,         // أيقونة الفلتر
  CheckCircle2,   // أيقونة علامة صح (للطلبات المكتملة)
  XCircle,        // أيقونة علامة خطأ (للطلبات المرفوضة)
  MoreHorizontal, // أيقونة القائمة (ثلاث نقاط)
  Calendar,       // أيقونة التقويم (للتاريخ)
  Eye,            // أيقونة عرض التفاصيل
  Check,          // أيقونة علامة صح (لقبول الطلب)
  RefreshCw,      // أيقونة إعادة (للإرجاع)
  FileText,       // أيقونة ملف نصي (للإحصائيات)
  Trash2,         // أيقونة سلة المهملات (للحذف)
} from "lucide-react";

// استيراد مكونات UI
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
// استيراد دوال البيانات
import { requestsData, updateRequestStatus, updateBookCopies, getBookById } from "@/lib/data";

// ========== مكون عرض شارة حالة الطلب ==========
function RequestStatusBadge({ status }) {
  // تعريف أشكال الشارة حسب حالة الطلب
  const variants = {
    'مكتمل': { className: 'bg-emerald-100 text-emerald-700 border-emerald-200', icon: CheckCircle2 },
    'قيد الانتظار': { className: 'bg-amber-100 text-amber-700 border-amber-200', icon: Clock },
    'مرفوض': { className: 'bg-red-100 text-red-700 border-red-200', icon: XCircle },
    'متأخر': { className: 'bg-orange-100 text-orange-700 border-orange-200', icon: AlertCircle },
  };
  const config = variants[status] || variants['قيد الانتظار'];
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
  const variants = {
    'استعارة': { className: 'bg-blue-100 text-blue-700 border-blue-200', icon: Book },
    'إرجاع': { className: 'bg-purple-100 text-purple-700 border-purple-200', icon: RefreshCw },
  };
  const config = variants[type] || variants['استعارة'];
  const Icon = config.icon;
  
  return (
    <Badge variant="outline" className={`${config.className} gap-1.5 font-medium`}>
      <Icon className="w-3.5 h-3.5" />
      {type}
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
          className={`absolute z-50 min-w-40 overflow-hidden rounded-md border bg-white p-1 shadow-md ${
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

// ========== المكون الرئيسي لصفحة إدارة الطلبات ==========
export default function RequestsPage() {
  // ========== تعريف المتغيرات والحالات ==========
  const [searchQuery, setSearchQuery] = useState('');      // نص البحث
  const [typeFilter, setTypeFilter] = useState('all');     // فلتر نوع الطلب
  const [statusFilter, setStatusFilter] = useState('all'); // فلتر حالة الطلب
  const [viewDialogOpen, setViewDialogOpen] = useState(false); // حالة نافذة التفاصيل
  const [selectedRequest, setSelectedRequest] = useState(null); // الطلب المحدد
  const [currentRequests, setCurrentRequests] = useState(requestsData); // قائمة الطلبات

  // ========== تحديث قائمة الطلبات عند تحميل الصفحة ==========
  useEffect(() => {
    setCurrentRequests([...requestsData]);
  }, []);

  // ========== دالة قبول الطلب ==========
  const handleApproveRequest = (request) => {
    // حالة استعارة: التحقق من توفر الكتاب وتقليل عدد النسخ
    if (request.type === 'استعارة') {
      const book = getBookById(request.bookId);
      if (!book || book.availableCopies <= 0) {
        toast.error("الكتاب غير متاح حالياً للإعارة");
        return;
      }
      
      if (updateBookCopies(request.bookId, -1)) {
        if (updateRequestStatus(request.id, "مكتمل")) {
          toast.success(`تم قبول طلب استعارة "${request.bookTitle}" بنجاح`);
          setCurrentRequests([...requestsData]);
          setViewDialogOpen(false);
        } else {
          toast.error("حدث خطأ أثناء قبول الطلب");
        }
      } else {
        toast.error("حدث خطأ أثناء تحديث عدد النسخ");
      }
    } 
    // حالة إرجاع: زيادة عدد النسخ المتاحة
    else {
      if (updateRequestStatus(request.id, "مكتمل")) {
        updateBookCopies(request.bookId, 1);
        toast.success(`تم قبول طلب إرجاع "${request.bookTitle}" بنجاح`);
        setCurrentRequests([...requestsData]);
        setViewDialogOpen(false);
      } else {
        toast.error("حدث خطأ أثناء قبول الطلب");
      }
    }
  };

  // ========== دالة رفض الطلب ==========
  const handleRejectRequest = (requestId) => {
    if (updateRequestStatus(requestId, "مرفوض")) {
      toast.error(`تم رفض الطلب ${requestId}`);
      setCurrentRequests([...requestsData]);
      setViewDialogOpen(false);
    } else {
      toast.error("حدث خطأ أثناء رفض الطلب");
    }
  };

  // ========== دالة عرض تفاصيل الطلب ==========
  const handleViewRequest = (request) => {
    setSelectedRequest(request);
    setViewDialogOpen(true);
  };

  // ========== تصفية الطلبات بناءً على معايير البحث ==========
  const filteredRequests = currentRequests.filter(request => {
    const matchesSearch = searchQuery === '' || 
                         request.memberName.includes(searchQuery) || 
                         request.bookTitle.includes(searchQuery) ||
                         request.id.includes(searchQuery);
    const matchesType = typeFilter === 'all' || request.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  // ========== إحصائيات الطلبات ==========
  const requestsStats = {
    total: currentRequests.length,                                                    // إجمالي الطلبات
    pending: currentRequests.filter(r => r.status === 'قيد الانتظار').length,        // قيد الانتظار
    completed: currentRequests.filter(r => r.status === 'مكتمل').length,             // مكتملة
    rejected: currentRequests.filter(r => r.status === 'مرفوض').length,             // مرفوضة
  };

  // ========== واجهة المستخدم ==========
  return (
    <>
      <Toaster position="top-center" richColors />

      {/* عنوان الصفحة */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">إدارة الطلبات</h1>
        <p className="text-muted-foreground">متابعة وإدارة طلبات استعارة وإرجاع الكتب</p>
      </div>

      {/* ========== بطاقات الإحصائيات ========== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* إجمالي الطلبات */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-blue-600">إجمالي الطلبات</p>
                <p className="text-2xl font-bold text-blue-700">{requestsStats.total}</p>
              </div>
              <FileText className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        {/* قيد الانتظار */}
        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-amber-600">قيد الانتظار</p>
                <p className="text-2xl font-bold text-amber-700">{requestsStats.pending}</p>
              </div>
              <Clock className="w-8 h-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>
        {/* مكتملة */}
        <Card className="bg-emerald-50 border-emerald-200">
          <CardContent className="p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-emerald-600">مكتملة</p>
                <p className="text-2xl font-bold text-emerald-700">{requestsStats.completed}</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-emerald-500" />
            </div>
          </CardContent>
        </Card>
        {/* مرفوضة */}
        <Card className="bg-red-50 border-red-200">
          <CardContent className="p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-red-600">مرفوضة</p>
                <p className="text-2xl font-bold text-red-700">{requestsStats.rejected}</p>
              </div>
              <XCircle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* زر إعادة تعيين الفلاتر */}
      <div className="flex flex-wrap gap-4 mb-8">
        <Button variant="outline" onClick={() => {
          setSearchQuery('');
          setTypeFilter('all');
          setStatusFilter('all');
        }}>
          <Filter className="w-4 h-4 ml-2" />
          إعادة تعيين الفلاتر
        </Button>
      </div>

      {/* ========== نافذة تفاصيل الطلب (Dialog) ========== */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl">تفاصيل الطلب</DialogTitle>
            <DialogDescription>معلومات مفصلة وكاملة عن الطلب</DialogDescription>
          </DialogHeader>
          {selectedRequest && (
            <div className="space-y-6 py-4">
              {/* رقم الطلب والتاريخ والحالة */}
              <div className="flex items-center justify-between pb-4 border-b">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedRequest.id}</h3>
                  <p className="text-muted-foreground text-sm mt-1">
                    <Calendar className="w-3 h-3 inline ml-1" />
                    تاريخ الإنشاء: {selectedRequest.date}
                  </p>
                </div>
                <RequestStatusBadge status={selectedRequest.status} />
              </div>

              {/* معلومات العضو والكتاب */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* معلومات العضو */}
                <div className="space-y-2">
                  <Label className="text-muted-foreground flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4" />
                    معلومات العضو
                  </Label>
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600">
                        <AvatarFallback className="text-white text-lg">{selectedRequest.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-gray-900 text-lg">{selectedRequest.memberName}</p>
                        <p className="text-sm text-muted-foreground">الرقم: {selectedRequest.memberId}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* معلومات الكتاب */}
                <div className="space-y-2">
                  <Label className="text-muted-foreground flex items-center gap-2 text-sm">
                    <Book className="w-4 h-4" />
                    معلومات الكتاب
                  </Label>
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-100 h-full flex items-center">
                    <div>
                      <p className="font-semibold text-gray-900 text-lg">{selectedRequest.bookTitle}</p>
                      <p className="text-sm text-muted-foreground">الرقم: {selectedRequest.bookId}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* نوع الطلب وحالة الطلب والتواريخ */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* نوع الطلب */}
                <div className="space-y-2">
                  <Label className="text-muted-foreground flex items-center gap-2 text-sm">
                    <FileText className="w-4 h-4" />
                    نوع الطلب
                  </Label>
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                    <RequestTypeBadge type={selectedRequest.type} />
                  </div>
                </div>

                {/* حالة الطلب */}
                <div className="space-y-2">
                  <Label className="text-muted-foreground flex items-center gap-2 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    حالة الطلب
                  </Label>
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                    <RequestStatusBadge status={selectedRequest.status} />
                  </div>
                </div>

                {/* تاريخ الطلب */}
                <div className="space-y-2">
                  <Label className="text-muted-foreground flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4" />
                    تاريخ الطلب
                  </Label>
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                    <p className="font-medium text-gray-900">{selectedRequest.date}</p>
                  </div>
                </div>

                {/* تاريخ الإرجاع المتوقع (إذا موجود) */}
                {selectedRequest.dueDate && (
                  <div className="space-y-2">
                    <Label className="text-muted-foreground flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4" />
                      تاريخ الإرجاع المتوقع
                    </Label>
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                      <p className="font-medium text-gray-900">{selectedRequest.dueDate}</p>
                      {selectedRequest.status === 'متأخر' && (
                        <p className="text-xs text-red-600 mt-2 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          الطلب متأخر عن موعد الإرجاع
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* أزرار قبول/رفض الطلب (للطلبات قيد الانتظار فقط) */}
              {selectedRequest.status === 'قيد الانتظار' && (
                <div className="flex gap-3 pt-4 border-t mt-2">
                  <Button 
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                    onClick={() => handleApproveRequest(selectedRequest)}
                  >
                    <Check className="w-4 h-4 ml-2" />
                    قبول الطلب
                  </Button>
                  <Button 
                    variant="destructive"
                    className="flex-1"
                    onClick={() => handleRejectRequest(selectedRequest.id)}
                  >
                    <XCircle className="w-4 h-4 ml-2" />
                    رفض الطلب
                  </Button>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewDialogOpen(false)}>إغلاق</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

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
                  placeholder="عضو، كتاب، أو رقم..."
                  className="pr-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            {/* فلتر نوع الطلب */}
            <div>
              <Label className="text-sm font-medium mb-2 block">نوع الطلب</Label>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="كل الأنواع" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">كل الأنواع</SelectItem>
                  <SelectItem value="استعارة">استعارة</SelectItem>
                  <SelectItem value="إرجاع">إرجاع</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {/* فلتر حالة الطلب */}
            <div>
              <Label className="text-sm font-medium mb-2 block">الحالة</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="كل الحالات" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">كل الحالات</SelectItem>
                  <SelectItem value="مكتمل">مكتمل</SelectItem>
                  <SelectItem value="قيد الانتظار">قيد الانتظار</SelectItem>
                  <SelectItem value="مرفوض">مرفوض</SelectItem>
                  <SelectItem value="متأخر">متأخر</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ========== جدول قائمة الطلبات ========== */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>قائمة الطلبات</CardTitle>
          <CardDescription>عرض {filteredRequests.length} طلب من إجمالي {currentRequests.length} طلب</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">رقم الطلب</TableHead>
                  <TableHead className="text-right">العضو</TableHead>
                  <TableHead className="text-right">الكتاب</TableHead>
                  <TableHead className="text-right hidden md:table-cell">نوع الطلب</TableHead>
                  <TableHead className="text-right hidden lg:table-cell">التاريخ</TableHead>
                  <TableHead className="text-right">الحالة</TableHead>
                  <TableHead className="text-right">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRequests.map((request) => (
                  <TableRow key={request.id}>
                    {/* رقم الطلب */}
                    <TableCell className="font-medium">{request.id}</TableCell>
                    {/* معلومات العضو */}
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-6 h-6 bg-blue-500">
                          <AvatarFallback className="text-white text-xs">{request.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{request.memberName}</div>
                          <div className="text-xs text-muted-foreground md:hidden">{request.bookTitle}</div>
                        </div>
                      </div>
                    </TableCell>
                    {/* عنوان الكتاب */}
                    <TableCell className="hidden md:table-cell text-muted-foreground">{request.bookTitle}</TableCell>
                    {/* نوع الطلب */}
                    <TableCell className="hidden md:table-cell">
                      <RequestTypeBadge type={request.type} />
                    </TableCell>
                    {/* التاريخ */}
                    <TableCell className="hidden lg:table-cell text-muted-foreground">{request.date}</TableCell>
                    {/* حالة الطلب */}
                    <TableCell>
                      <RequestStatusBadge status={request.status} />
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
                        {/* عرض التفاصيل */}
                        <SimpleDropdownItem onClick={() => handleViewRequest(request)}>
                          <Eye className="w-4 h-4 ml-2" />
                          عرض
                        </SimpleDropdownItem>
                        {/* قبول ورفض (للطلبات قيد الانتظار فقط) */}
                        {request.status === 'قيد الانتظار' && (
                          <>
                            <SimpleDropdownItem onClick={() => handleApproveRequest(request)}>
                              <Check className="w-4 h-4 ml-2 text-emerald-600" />
                              قبول
                            </SimpleDropdownItem>
                            <SimpleDropdownItem onClick={() => handleRejectRequest(request.id)}>
                              <XCircle className="w-4 h-4 ml-2 text-red-600" />
                              رفض
                            </SimpleDropdownItem>
                          </>
                        )}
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
          {/* رسالة عند عدم وجود نتائج */}
          {filteredRequests.length === 0 && (
            <div className="text-center py-8">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-muted-foreground">لا توجد طلبات تطابق معايير البحث</p>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}