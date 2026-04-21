// app/(dashboard)/employees/page.jsx
"use client";

import React, { useState } from "react";
import {
  Users,
  Search,
  Clock,
  AlertCircle,
  Book,
  Plus,
  Filter,
  Edit,
  CheckCircle2,
  X,
  MoreHorizontal,
  Mail,
  Phone,
  Calendar,
  UserPlus,
  Trash2,
  Eye,
} from "lucide-react";
import { useRouter } from "next/navigation";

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

/**
 * employeesData - بيانات الموظفين التجريبية
 */
const employeesData = [
  { id: 'EMP-001', name: 'أحمد محمد', email: 'ahmed@library.com', phone: '0501234567', role: 'مدير النظام', status: 'نشط', joinDate: '2024-01-15', avatar: 'أ' },
  { id: 'EMP-002', name: 'سارة أحمد', email: 'sara@library.com', phone: '0501234568', role: 'أمين مكتبة', status: 'نشط', joinDate: '2024-02-20', avatar: 'س' },
  { id: 'EMP-003', name: 'محمد علي', email: 'mohamed@library.com', phone: '0501234569', role: 'أمين مكتبة', status: 'إجازة', joinDate: '2024-03-10', avatar: 'م' },
  { id: 'EMP-004', name: 'نورا خالد', email: 'nora@library.com', phone: '0501234570', role: 'مسؤول إعارة', status: 'نشط', joinDate: '2024-04-05', avatar: 'ن' },
  { id: 'EMP-005', name: 'خالد يوسف', email: 'khaled@library.com', phone: '0501234571', role: 'مسؤول إعارة', status: 'غير نشط', joinDate: '2024-01-30', avatar: 'خ' },
];

/**
 * EmployeeStatusBadge Component
 */
function EmployeeStatusBadge({ status }) {
  const variants = {
    'نشط': { className: 'bg-emerald-100 text-emerald-700 border-emerald-200', icon: CheckCircle2 },
    'إجازة': { className: 'bg-amber-100 text-amber-700 border-amber-200', icon: Clock },
    'غير نشط': { className: 'bg-red-100 text-red-700 border-red-200', icon: AlertCircle },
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

/**
 * SimpleDropdown Component
 */
function SimpleDropdown({ trigger, children, align = "end" }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = React.useRef(null);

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

function SimpleDropdownSeparator() {
  return <div className="-mx-1 my-1 h-px bg-gray-200" />;
}

export default function EmployeesPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [newEmployee, setNewEmployee] = useState({
    name: '',
    email: '',
    phone: '',
    role: '',
    status: 'نشط'
  });

  const handleAddEmployee = () => {
    if (!newEmployee.name || !newEmployee.email || !newEmployee.role) {
      toast.error("يرجى ملء جميع الحقول المطلوبة");
      return;
    }
    toast.success("تم إضافة الموظف بنجاح");
    setDialogOpen(false);
    setNewEmployee({ name: '', email: '', phone: '', role: '', status: 'نشط' });
  };

  const handleViewEmployee = (employee) => {
    setSelectedEmployee(employee);
    setViewDialogOpen(true);
  };

  const filteredEmployees = employeesData.filter(emp => {
    const matchesSearch = searchQuery === '' || 
                         emp.name.includes(searchQuery) || 
                         emp.email.includes(searchQuery) ||
                         emp.id.includes(searchQuery);
    const matchesRole = roleFilter === 'all' || emp.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || emp.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  return (
    <>
      <Toaster position="top-center" richColors />

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">إدارة الموظفين</h1>
        <p className="text-muted-foreground">إدارة حسابات الموظفين وصلاحياتهم في النظام</p>
      </div>

      <div className="flex flex-wrap gap-4 mb-8">
        <Button 
          className="bg-blue-600 hover:bg-blue-700 shadow-sm"
          onClick={() => setDialogOpen(true)}
        >
          <UserPlus className="w-4 h-4 ml-2" />
          إضافة موظف جديد
        </Button>
        <Button variant="outline">
          <Filter className="w-4 h-4 ml-2" />
          تصفية متقدمة
        </Button>
      </div>

      {/* Dialog لإضافة موظف جديد */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>إضافة موظف جديد</DialogTitle>
            <DialogDescription>أدخل معلومات الموظف الجديد لإضافته إلى النظام</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">الاسم الكامل</Label>
              <Input 
                id="name" 
                placeholder="أدخل الاسم الكامل"
                value={newEmployee.name}
                onChange={(e) => setNewEmployee({...newEmployee, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input 
                id="email" 
                type="email"
                placeholder="example@library.com"
                value={newEmployee.email}
                onChange={(e) => setNewEmployee({...newEmployee, email: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">رقم الهاتف</Label>
              <Input 
                id="phone" 
                placeholder="05XXXXXXXX"
                value={newEmployee.phone}
                onChange={(e) => setNewEmployee({...newEmployee, phone: e.target.value})}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>الوظيفة</Label>
                <Select 
                  value={newEmployee.role}
                  onValueChange={(value) => setNewEmployee({...newEmployee, role: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="اختر الوظيفة" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="مدير النظام">مدير النظام</SelectItem>
                    <SelectItem value="أمين مكتبة">أمين مكتبة</SelectItem>
                    <SelectItem value="مسؤول إعارة">مسؤول إعارة</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>الحالة</Label>
                <Select 
                  value={newEmployee.status}
                  onValueChange={(value) => setNewEmployee({...newEmployee, status: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="اختر الحالة" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="نشط">نشط</SelectItem>
                    <SelectItem value="إجازة">إجازة</SelectItem>
                    <SelectItem value="غير نشط">غير نشط</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>إلغاء</Button>
            <Button className="bg-blue-600 hover:bg-blue-700" onClick={handleAddEmployee}>
              حفظ الموظف
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog لعرض بيانات الموظف */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>بيانات الموظف</DialogTitle>
            <DialogDescription>معلومات تفصيلية عن الموظف</DialogDescription>
          </DialogHeader>
          {selectedEmployee && (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-4 pb-4 border-b">
                <Avatar className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600">
                  <AvatarFallback className="bg-transparent text-white text-xl">
                    {selectedEmployee.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-bold">{selectedEmployee.name}</h3>
                  <p className="text-muted-foreground">{selectedEmployee.role}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">رقم الموظف</Label>
                  <p className="font-medium">{selectedEmployee.id}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">الحالة</Label>
                  <div className="mt-1">
                    <EmployeeStatusBadge status={selectedEmployee.status} />
                  </div>
                </div>
                <div>
                  <Label className="text-muted-foreground">البريد الإلكتروني</Label>
                  <p className="font-medium flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {selectedEmployee.email}
                  </p>
                </div>
                <div>
                  <Label className="text-muted-foreground">رقم الهاتف</Label>
                  <p className="font-medium flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {selectedEmployee.phone}
                  </p>
                </div>
                <div>
                  <Label className="text-muted-foreground">تاريخ الانضمام</Label>
                  <p className="font-medium flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {selectedEmployee.joinDate}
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

      {/* بطاقة الفلاتر */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
            <div>
              <Label className="text-sm font-medium mb-2 block">الوظيفة</Label>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="كل الوظائف" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">كل الوظائف</SelectItem>
                  <SelectItem value="مدير النظام">مدير النظام</SelectItem>
                  <SelectItem value="أمين مكتبة">أمين مكتبة</SelectItem>
                  <SelectItem value="مسؤول إعارة">مسؤول إعارة</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-sm font-medium mb-2 block">الحالة</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="كل الحالات" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">كل الحالات</SelectItem>
                  <SelectItem value="نشط">نشط</SelectItem>
                  <SelectItem value="إجازة">إجازة</SelectItem>
                  <SelectItem value="غير نشط">غير نشط</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* جدول عرض الموظفين */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>قائمة الموظفين</CardTitle>
          <CardDescription>عرض {filteredEmployees.length} موظف من إجمالي {employeesData.length} موظف</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">رقم الموظف</TableHead>
                  <TableHead className="text-right">الاسم</TableHead>
                  <TableHead className="text-right hidden md:table-cell">البريد الإلكتروني</TableHead>
                  <TableHead className="text-right hidden lg:table-cell">رقم الهاتف</TableHead>
                  <TableHead className="text-right hidden lg:table-cell">الوظيفة</TableHead>
                  <TableHead className="text-right">الحالة</TableHead>
                  <TableHead className="text-right">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEmployees.map((emp) => (
                  <TableRow key={emp.id}>
                    <TableCell className="font-medium">{emp.id}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600">
                          <AvatarFallback className="bg-transparent text-white text-xs">
                            {emp.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{emp.name}</div>
                          <div className="text-sm text-muted-foreground md:hidden">{emp.email}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">{emp.email}</TableCell>
                    <TableCell className="hidden lg:table-cell text-muted-foreground">{emp.phone}</TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <Badge variant="secondary" className="font-normal">{emp.role}</Badge>
                    </TableCell>
                    <TableCell>
                      <EmployeeStatusBadge status={emp.status} />
                    </TableCell>
                    <TableCell>
                      <SimpleDropdown
                        trigger={
                          <Button variant="ghost" size="icon" className="h-8 w-8 p-0">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        }
                        align="end"
                      >
                        <SimpleDropdownItem onClick={() => handleViewEmployee(emp)}>
                          <Eye className="w-4 h-4 ml-2" />
                          عرض
                        </SimpleDropdownItem>
                        <SimpleDropdownItem>
                          <Edit className="w-4 h-4 ml-2" />
                          تعديل
                        </SimpleDropdownItem>
                        <SimpleDropdownSeparator />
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