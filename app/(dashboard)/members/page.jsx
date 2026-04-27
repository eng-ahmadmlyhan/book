// app/(dashboard)/members/page.jsx
"use client";

// استيراد React و hooks المطلوبة
import React, { useState } from "react";
// استيراد الأيقونات من Lucide React
import {
  Users,          // أيقونة المستخدمين
  Search,         // أيقونة البحث
  Clock,          // أيقونة الساعة
  AlertCircle,    // أيقونة تنبيه
  Book,           // أيقونة الكتاب
  Plus,           // أيقونة إضافة
  Edit,           // أيقونة تعديل
  CheckCircle2,   // أيقونة علامة صح
  X,              // أيقونة إغلاق
  MoreHorizontal, // أيقونة القائمة (ثلاث نقاط)
  Mail,           // أيقونة البريد الإلكتروني
  Phone,          // أيقونة الهاتف
  Calendar,       // أيقونة التقويم
  UserPlus,       // أيقونة إضافة مستخدم
  Trash2,         // أيقونة حذف
  Eye,            // أيقونة عرض
  Award,          // أيقونة جائزة
  Star,           // أيقونة نجمة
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

// ========== بيانات تجريبية للأعضاء ==========
const membersData = [
  { id: 'MBR-001', name: 'عبدالله السالم', email: 'abdullah@example.com', phone: '0501234580', membershipType: 'ذهبي', status: 'نشط', joinDate: '2024-01-10', borrowedBooks: 12, avatar: 'ع' },
  { id: 'MBR-002', name: 'فاطمة الزهراء', email: 'fatima@example.com', phone: '0501234581', membershipType: 'فضي', status: 'نشط', joinDate: '2024-02-15', borrowedBooks: 8, avatar: 'ف' },
  { id: 'MBR-003', name: 'يوسف علي', email: 'yousef@example.com', phone: '0501234582', membershipType: 'أساسي', status: 'نشط', joinDate: '2024-03-20', borrowedBooks: 5, avatar: 'ي' },
  { id: 'MBR-004', name: 'نورة عبدالله', email: 'noura@example.com', phone: '0501234583', membershipType: 'ذهبي', status: 'معطل', joinDate: '2024-01-25', borrowedBooks: 3, avatar: 'ن' },
  { id: 'MBR-005', name: 'عمر خالد', email: 'omar@example.com', phone: '0501234584', membershipType: 'فضي', status: 'نشط', joinDate: '2024-04-01', borrowedBooks: 15, avatar: 'ع' },
];

// ========== مكون عرض شارة حالة العضو ==========
function MemberStatusBadge({ status }) {
  const variants = {
    'نشط': { className: 'bg-emerald-100 text-emerald-700 border-emerald-200', icon: CheckCircle2 },
    'معطل': { className: 'bg-red-100 text-red-700 border-red-200', icon: AlertCircle },
  };
  const config = variants[status] || variants['نشط'];
  const Icon = config.icon;
  
  return (
    <Badge variant="outline" className={`${config.className} gap-1.5 font-medium`}>
      <Icon className="w-3.5 h-3.5" />
      {status}
    </Badge>
  );
}

// ========== مكون عرض شارة نوع العضوية ==========
function MembershipBadge({ type }) {
  const variants = {
    'ذهبي': { className: 'bg-amber-100 text-amber-700 border-amber-200', icon: Star },
    'فضي': { className: 'bg-gray-100 text-gray-700 border-gray-200', icon: Award },
    'أساسي': { className: 'bg-blue-100 text-blue-700 border-blue-200', icon: Users },
  };
  const config = variants[type] || variants['أساسي'];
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

// ========== المكون الرئيسي لصفحة إدارة الأعضاء ==========
export default function MembersPage() {
  // ========== تعريف المتغيرات والحالات ==========
  const [searchQuery, setSearchQuery] = useState('');           // نص البحث
  const [membershipFilter, setMembershipFilter] = useState('all'); // فلتر نوع العضوية
  const [statusFilter, setStatusFilter] = useState('all');      // فلتر حالة العضو
  const [dialogOpen, setDialogOpen] = useState(false);          // حالة نافذة إضافة عضو
  const [viewDialogOpen, setViewDialogOpen] = useState(false);  // حالة نافذة عرض العضو
  const [selectedMember, setSelectedMember] = useState(null);   // العضو المحدد للعرض
  const [newMember, setNewMember] = useState({                  // بيانات العضو الجديد
    name: '',
    email: '',
    phone: '',
    membershipType: 'أساسي',
    status: 'نشط'
  });

  // ========== دالة إضافة عضو جديد ==========
  const handleAddMember = () => {
    // التحقق من صحة البيانات
    if (!newMember.name || !newMember.email) {
      toast.error("يرجى ملء جميع الحقول المطلوبة");
      return;
    }
    toast.success("تم إضافة العضو بنجاح");
    setDialogOpen(false);
    // إعادة تعيين النموذج
    setNewMember({ name: '', email: '', phone: '', membershipType: 'أساسي', status: 'نشط' });
  };

  // ========== دالة عرض بيانات العضو ==========
  const handleViewMember = (member) => {
    setSelectedMember(member);
    setViewDialogOpen(true);
  };

  // ========== تصفية الأعضاء بناءً على معايير البحث ==========
  const filteredMembers = membersData.filter(member => {
    const matchesSearch = searchQuery === '' || 
                         member.name.includes(searchQuery) || 
                         member.email.includes(searchQuery) ||
                         member.id.includes(searchQuery);
    const matchesMembership = membershipFilter === 'all' || member.membershipType === membershipFilter;
    const matchesStatus = statusFilter === 'all' || member.status === statusFilter;
    return matchesSearch && matchesMembership && matchesStatus;
  });

  // ========== واجهة المستخدم ==========
  return (
    <>
      <Toaster position="top-center" richColors />

      {/* عنوان الصفحة */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">إدارة الأعضاء</h1>
        <p className="text-muted-foreground">إدارة حسابات الأعضاء وتتبع استعاراتهم</p>
      </div>

      {/* زر إضافة عضو جديد */}
      <div className="flex flex-wrap gap-4 mb-8">
        <Button 
          className="bg-blue-600 hover:bg-blue-700 shadow-sm"
          onClick={() => setDialogOpen(true)}
        >
          <UserPlus className="w-4 h-4 ml-2" />
          إضافة عضو جديد
        </Button>
      </div>

      {/* ========== نافذة إضافة عضو جديد (Dialog) ========== */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>إضافة عضو جديد</DialogTitle>
            <DialogDescription>أدخل معلومات العضو الجديد لإضافته إلى النظام</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {/* حقل الاسم الكامل */}
            <div className="space-y-2">
              <Label htmlFor="name">الاسم الكامل</Label>
              <Input 
                id="name" 
                placeholder="أدخل الاسم الكامل"
                value={newMember.name}
                onChange={(e) => setNewMember({...newMember, name: e.target.value})}
              />
            </div>
            {/* حقل البريد الإلكتروني */}
            <div className="space-y-2">
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input 
                id="email" 
                type="email"
                placeholder="example@example.com"
                value={newMember.email}
                onChange={(e) => setNewMember({...newMember, email: e.target.value})}
              />
            </div>
            {/* حقل رقم الهاتف */}
            <div className="space-y-2">
              <Label htmlFor="phone">رقم الهاتف</Label>
              <Input 
                id="phone" 
                placeholder="05XXXXXXXX"
                value={newMember.phone}
                onChange={(e) => setNewMember({...newMember, phone: e.target.value})}
              />
            </div>
            {/* خيارات نوع العضوية والحالة */}
            <div className="grid grid-cols-2 gap-4">
              {/* نوع العضوية */}
              <div className="space-y-2">
                <Label>نوع العضوية</Label>
                <Select 
                  value={newMember.membershipType}
                  onValueChange={(value) => setNewMember({...newMember, membershipType: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="اختر النوع" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ذهبي">ذهبي</SelectItem>
                    <SelectItem value="فضي">فضي</SelectItem>
                    <SelectItem value="أساسي">أساسي</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {/* الحالة */}
              <div className="space-y-2">
                <Label>الحالة</Label>
                <Select 
                  value={newMember.status}
                  onValueChange={(value) => setNewMember({...newMember, status: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="اختر الحالة" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="نشط">نشط</SelectItem>
                    <SelectItem value="معطل">معطل</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>إلغاء</Button>
            <Button className="bg-blue-600 hover:bg-blue-700" onClick={handleAddMember}>
              حفظ العضو
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ========== نافذة عرض بيانات العضو (Dialog) ========== */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>بيانات العضو</DialogTitle>
            <DialogDescription>معلومات تفصيلية عن العضو ونشاطه</DialogDescription>
          </DialogHeader>
          {selectedMember && (
            <div className="space-y-4 py-4">
              {/* الصورة الرمزية والاسم والشارات */}
              <div className="flex items-center gap-4 pb-4 border-b">
                <Avatar className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600">
                  <AvatarFallback className="bg-transparent text-white text-xl">
                    {selectedMember.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-bold">{selectedMember.name}</h3>
                  <div className="flex gap-2 mt-1">
                    <MembershipBadge type={selectedMember.membershipType} />
                    <MemberStatusBadge status={selectedMember.status} />
                  </div>
                </div>
              </div>
              {/* شبكة المعلومات التفصيلية */}
              <div className="grid grid-cols-2 gap-4">
                {/* رقم العضو */}
                <div>
                  <Label className="text-muted-foreground">رقم العضو</Label>
                  <p className="font-medium">{selectedMember.id}</p>
                </div>
                {/* الكتب المستعارة */}
                <div>
                  <Label className="text-muted-foreground">الكتب المستعارة</Label>
                  <p className="font-medium flex items-center gap-2">
                    <Book className="w-4 h-4" />
                    {selectedMember.borrowedBooks} كتاب
                  </p>
                </div>
                {/* البريد الإلكتروني */}
                <div>
                  <Label className="text-muted-foreground">البريد الإلكتروني</Label>
                  <p className="font-medium flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {selectedMember.email}
                  </p>
                </div>
                {/* رقم الهاتف */}
                <div>
                  <Label className="text-muted-foreground">رقم الهاتف</Label>
                  <p className="font-medium flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {selectedMember.phone}
                  </p>
                </div>
                {/* تاريخ الانضمام */}
                <div className="col-span-2">
                  <Label className="text-muted-foreground">تاريخ الانضمام</Label>
                  <p className="font-medium flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {selectedMember.joinDate}
                  </p>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewDialogOpen(false)}>إغلاق</Button>
            <Button className="bg-blue-600 hover:bg-blue-700">تعديل البيانات</Button>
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
                  placeholder="اسم، بريد، أو رقم..."
                  className="pr-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            {/* فلتر نوع العضوية */}
            <div>
              <Label className="text-sm font-medium mb-2 block">نوع العضوية</Label>
              <Select value={membershipFilter} onValueChange={setMembershipFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="كل الأنواع" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">كل الأنواع</SelectItem>
                  <SelectItem value="ذهبي">ذهبي</SelectItem>
                  <SelectItem value="فضي">فضي</SelectItem>
                  <SelectItem value="أساسي">أساسي</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {/* فلتر حالة العضو */}
            <div>
              <Label className="text-sm font-medium mb-2 block">الحالة</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="كل الحالات" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">كل الحالات</SelectItem>
                  <SelectItem value="نشط">نشط</SelectItem>
                  <SelectItem value="معطل">معطل</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ========== جدول قائمة الأعضاء ========== */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>قائمة الأعضاء</CardTitle>
          <CardDescription>عرض {filteredMembers.length} عضو من إجمالي {membersData.length} عضو</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">رقم العضو</TableHead>
                  <TableHead className="text-right">الاسم</TableHead>
                  <TableHead className="text-right hidden md:table-cell">البريد الإلكتروني</TableHead>
                  <TableHead className="text-right hidden lg:table-cell">نوع العضوية</TableHead>
                  <TableHead className="text-right">الحالة</TableHead>
                  <TableHead className="text-right">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMembers.map((member) => (
                  <TableRow key={member.id}>
                    {/* رقم العضو */}
                    <TableCell className="font-medium">{member.id}</TableCell>
                    {/* اسم العضو مع الصورة الرمزية */}
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600">
                          <AvatarFallback className="bg-transparent text-white text-xs">
                            {member.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{member.name}</div>
                          <div className="text-sm text-muted-foreground md:hidden">{member.email}</div>
                        </div>
                      </div>
                    </TableCell>
                    {/* البريد الإلكتروني (يظهر على الشاشات المتوسطة والكبيرة) */}
                    <TableCell className="hidden md:table-cell text-muted-foreground">{member.email}</TableCell>
                    {/* نوع العضوية (يظهر على الشاشات الكبيرة) */}
                    <TableCell className="hidden lg:table-cell">
                      <MembershipBadge type={member.membershipType} />
                    </TableCell>
                    {/* حالة العضو */}
                    <TableCell>
                      <MemberStatusBadge status={member.status} />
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
                        <SimpleDropdownItem onClick={() => handleViewMember(member)}>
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
      </Card>
    </>
  );
}