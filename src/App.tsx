import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  History, 
  Plus, 
  Settings, 
  LogOut,
  Search,
  Bell,
  HelpCircle,
  ChevronRight,
  TrendingUp,
  MoreHorizontal,
  Edit2,
  Trash2,
  Lock,
  CheckCircle2,
  Clock,
  UserPlus,
  RefreshCw,
  ShieldCheck,
  FolderKanban,
  Star,
  ArrowLeft,
  FileText,
  Download,
  Eye,
  LockOpen,
  ShieldAlert,
  Smartphone,
  Monitor,
  Globe,
  Calendar
} from 'lucide-react';
import { cn } from './lib/utils';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type View = 'dashboard' | 'accounts' | 'add-account' | 'edit-account' | 'logs' | 'log-detail' | 'account-detail';

interface User {
  id: string;
  name: string;
  username: string;
  password?: string;
  department: string;
  role: 'Admin' | 'User' | 'Manager';
  status: 'Active' | 'Locked';
  createdAt: string;
  lastLogin: string;
  avatar?: string;
}

const DEPARTMENTS = [
  "Phòng Đào tạo",
  "Phòng Tổ chức hành chính",
  "Phòng Tài chính - Kế hoạch",
  "TTKT & ĐBCLGĐT",
  "Khoa NN-XHNV&TT",
  "Khoa Dược - Điều dưỡng",
  "Khoa Kế toán - Tài chính ngân hàng",
  "Khoa Luật",
  "Khoa Quản trị kinh doanh",
  "Khoa Kỹ thuật Công nghệ",
  "Khoa Sinh học ứng dụng",
  "Khoa Cơ bản",
  "Khoa Đào tạo Sau đại học"
];

interface LogEntry {
  id: string;
  user: string;
  action: string;
  target: string;
  details: string;
  time: string;
  type: 'update' | 'create' | 'delete' | 'security';
}

// --- Mock Data ---

const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Nguyễn Văn A',
    username: 'nva_admin',
    password: 'password123',
    department: 'Phòng Đào tạo',
    role: 'Admin',
    status: 'Active',
    createdAt: '12/10/2023 08:45',
    lastLogin: 'Hôm nay, 08:15',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop'
  },
  {
    id: '2',
    name: 'Trần Thị B',
    username: 'ttb_hr',
    password: 'password456',
    department: 'Phòng Tổ chức hành chính',
    role: 'User',
    status: 'Active',
    createdAt: '15/11/2023 14:20',
    lastLogin: 'Hôm qua, 15:45',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop'
  },
  {
    id: '3',
    name: 'Lê Anh Tuấn',
    username: 'lat_sale',
    password: 'password789',
    department: 'Khoa Luật',
    role: 'User',
    status: 'Locked',
    createdAt: '01/12/2023 09:10',
    lastLogin: '3 tháng trước',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=80&h=80&fit=crop'
  }
];

const MOCK_LOGS: LogEntry[] = [
  {
    id: 'LOG-001',
    user: 'Nguyễn Văn A',
    action: 'Thay đổi trạng thái yêu cầu',
    target: '#RM-9042',
    details: 'Từ Đang xử lý → Hoàn thành',
    time: '10 phút trước',
    type: 'update'
  },
  {
    id: 'LOG-002',
    user: 'Trần Thị B',
    action: 'Tạo tài khoản mới',
    target: 'Lê Anh Tuấn',
    details: 'Gán vai trò: Phòng Kinh doanh',
    time: '2 giờ trước',
    type: 'create'
  },
  {
    id: 'LOG-003',
    user: 'Administrator',
    action: 'Khóa tài khoản',
    target: 'Trần Thị Thu',
    details: 'Vi phạm chính sách bảo mật nội bộ',
    time: 'Hôm qua, 15:30',
    type: 'security'
  }
];

// --- Components ---

const Sidebar = ({ currentView, setView }: { currentView: View, setView: (v: View) => void }) => {
  const navItems = [
    { id: 'dashboard', label: 'Thống kê', icon: LayoutDashboard },
    { id: 'accounts', label: 'Quản lý tài khoản', icon: Users },
    { id: 'logs', label: 'Lịch sử thay đổi', icon: History },
  ];

  return (
    <aside className="h-screen w-72 fixed left-0 top-0 bg-white flex flex-col p-6 space-y-2 z-50 border-r border-slate-100">
      <div className="flex items-center gap-3 mb-10 px-3">
        <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
          <LayoutDashboard className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-[900] tracking-tighter text-primary">Indigo Velvet</h1>
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Software Req MS</p>
        </div>
      </div>
      
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as View)}
            className={cn(
              "w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200 font-semibold text-[14px] uppercase tracking-wider",
              currentView === item.id 
                ? "bg-primary/10 text-primary border-r-4 border-primary" 
                : "text-slate-500 hover:text-primary hover:bg-slate-50"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-slate-100">
        <div className="p-4 bg-slate-50 rounded-xl flex items-center gap-3 mb-4">
          <img 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop" 
            alt="Admin" 
            className="w-10 h-10 rounded-full bg-white border border-slate-200"
          />
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-slate-900 truncate">Administrator</p>
            <p className="text-[10px] text-slate-500 truncate">admin@indigovelvet.com</p>
          </div>
        </div>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-500 font-semibold text-[14px] uppercase tracking-wider hover:bg-slate-50 transition-all">
          <LogOut className="w-5 h-5" />
          <span>Đăng xuất</span>
        </button>
      </div>
    </aside>
  );
};

const TopBar = ({ title, subtitle }: { title: string, subtitle?: string }) => {
  return (
    <header className="sticky top-0 w-full z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 flex justify-between items-center h-20 px-8 ml-72 max-w-[calc(100%-18rem)]">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input 
            className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border-none rounded-full text-sm focus:ring-2 focus:ring-primary/20 transition-all" 
            placeholder="Tìm kiếm yêu cầu, tài khoản..." 
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 flex items-center justify-center text-slate-500 hover:bg-slate-100 rounded-full transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <button className="w-10 h-10 flex items-center justify-center text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
        <div className="h-8 w-[1px] bg-slate-200"></div>
        <div className="text-right">
          <p className="text-sm font-bold text-slate-900 leading-none">{title}</p>
          <p className="text-[10px] font-semibold text-primary uppercase tracking-wider mt-1">{subtitle || 'Hệ thống'}</p>
        </div>
      </div>
    </header>
  );
};

// --- Page Views ---

const DashboardView = ({ setView }: { setView: (v: View) => void }) => {
  const [reqPeriod, setReqPeriod] = React.useState<'day' | 'month' | 'year'>('day');
  const [accPeriod, setAccPeriod] = React.useState<'day' | 'month' | 'year'>('day');

  const getReqStats = () => {
    switch (reqPeriod) {
      case 'day': return { current: '42', previous: '38', avg: '35', labelCurrent: 'Hôm nay', labelPrevious: 'Hôm qua' };
      case 'month': return { current: '1,208', previous: '1,150', avg: '1,100', labelCurrent: 'Tháng này', labelPrevious: 'Tháng trước' };
      case 'year': return { current: '14,892', previous: '12,450', avg: '16,000', labelCurrent: 'Năm 2024', labelPrevious: 'Năm 2023' };
    }
  };

  const getAccStats = () => {
    switch (accPeriod) {
      case 'day': return { current: '12', previous: '8', activity: '2,450', labelCurrent: 'Hôm nay', labelPrevious: 'Hôm qua' };
      case 'month': return { current: '156', previous: '142', growth: '+8.4%', labelCurrent: 'Tháng này', labelPrevious: 'Tháng trước' };
      case 'year': return { current: '2,842', previous: '2,105', total: '4,947', labelCurrent: 'Năm 2024', labelPrevious: 'Năm 2023' };
    }
  };

  const reqStats = getReqStats();
  const accStats = getAccStats();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-transparent hover:border-primary/10 transition-all group">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider">Thống kê yêu cầu</h3>
              <p className="text-2xl font-[900] text-slate-900 mt-1">Phân tích yêu cầu</p>
            </div>
            <div className="flex p-1 bg-slate-50 rounded-lg">
              {(['day', 'month', 'year'] as const).map((p) => (
                <button 
                  key={p}
                  onClick={() => setReqPeriod(p)}
                  className={cn(
                    "px-4 py-1.5 text-xs font-bold rounded-md transition-all",
                    reqPeriod === p ? "bg-white text-primary shadow-sm" : "text-slate-500"
                  )}
                >
                  {p === 'day' ? 'Ngày' : p === 'month' ? 'Tháng' : 'Năm'}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-8">
            <div>
              <p className="text-xs font-bold text-slate-400">{reqStats.labelCurrent}</p>
              <p className="text-2xl font-black text-slate-900">{reqStats.current}</p>
              <div className="h-1 w-12 bg-primary rounded-full mt-2"></div>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400">{reqStats.labelPrevious}</p>
              <p className="text-2xl font-black text-slate-900">{reqStats.previous}</p>
              <div className="h-1 w-12 bg-slate-200 rounded-full mt-2"></div>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400">{reqPeriod === 'year' ? 'Dự kiến' : 'Trung bình'}</p>
              <p className="text-2xl font-black text-slate-900">{reqStats.avg}</p>
              <div className="h-1 w-12 bg-slate-200 rounded-full mt-2"></div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-transparent hover:border-primary/10 transition-all group">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider">Thống kê tài khoản</h3>
              <p className="text-2xl font-[900] text-slate-900 mt-1">Phân tích tài khoản</p>
            </div>
            <div className="flex p-1 bg-slate-50 rounded-lg">
              {(['day', 'month', 'year'] as const).map((p) => (
                <button 
                  key={p}
                  onClick={() => setAccPeriod(p)}
                  className={cn(
                    "px-4 py-1.5 text-xs font-bold rounded-md transition-all",
                    accPeriod === p ? "bg-white text-primary shadow-sm" : "text-slate-500"
                  )}
                >
                  {p === 'day' ? 'Ngày' : p === 'month' ? 'Tháng' : 'Năm'}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-8">
            <div>
              <p className="text-xs font-bold text-slate-400">{accStats.labelCurrent}</p>
              <p className="text-2xl font-black text-slate-900">{accStats.current}</p>
              <div className="h-1 w-12 bg-primary rounded-full mt-2"></div>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400">{accStats.labelPrevious}</p>
              <p className="text-2xl font-black text-slate-900">{accStats.previous}</p>
              <div className="h-1 w-12 bg-slate-200 rounded-full mt-2"></div>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400">
                {accPeriod === 'day' ? 'Hoạt động' : accPeriod === 'month' ? 'Tăng trưởng' : 'Tổng cộng'}
              </p>
              <p className="text-2xl font-black text-slate-900">
                {accPeriod === 'day' ? accStats.activity : accPeriod === 'month' ? accStats.growth : accStats.total}
              </p>
              <div className="h-1 w-12 bg-slate-200 rounded-full mt-2"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-[24px] font-[900] tracking-tight text-slate-900">Quản lý tài khoản</h2>
            <p className="text-sm text-slate-500">Danh sách tất cả người dùng trong hệ thống quản trị.</p>
          </div>
          <button 
            onClick={() => setView('add-account')}
            className="bg-primary text-white px-6 py-2.5 rounded-lg font-bold text-sm shadow-lg shadow-primary/20 flex items-center gap-2 active:scale-95 transition-transform"
          >
            <Plus className="w-4 h-4" />
            Thêm tài khoản mới
          </button>
        </div>
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-100">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-bold uppercase text-slate-600 tracking-wider">Họ tên</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase text-slate-600 tracking-wider">Phòng ban</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase text-slate-600 tracking-wider">Vai trò</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase text-slate-600 tracking-wider">Trạng thái</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase text-slate-600 tracking-wider text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {MOCK_USERS.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={user.avatar} alt="" className="w-8 h-8 rounded-full" />
                      <span className="text-sm font-semibold text-slate-900">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{user.department}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-slate-100 text-slate-700 text-[10px] font-bold uppercase rounded">{user.role}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-black uppercase rounded-full",
                      user.status === 'Active' ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"
                    )}>
                      <span className={cn("w-1.5 h-1.5 rounded-full", user.status === 'Active' ? "bg-emerald-500" : "bg-slate-400")}></span>
                      {user.status === 'Active' ? 'Hoạt động' : 'Bị khóa'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-1.5 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-black tracking-tight text-slate-900">Nhật ký thay đổi quan trọng</h2>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
              {MOCK_LOGS.map((log) => (
                <div key={log.id} className="relative flex items-center justify-between gap-6 group">
                  <div className="flex items-center gap-6">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center text-white z-10 shadow-lg",
                      log.type === 'update' ? "bg-primary shadow-primary/20" : 
                      log.type === 'create' ? "bg-amber-500 shadow-amber-500/20" : "bg-red-500 shadow-red-500/20"
                    )}>
                      {log.type === 'update' ? <RefreshCw className="w-4 h-4" /> : 
                       log.type === 'create' ? <UserPlus className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{log.action} <span className="text-primary">{log.target}</span></p>
                      <p className="text-xs text-slate-500 mt-1">{log.details}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-slate-900">{log.user}</p>
                    <p className="text-[10px] text-slate-400">{log.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button 
              onClick={() => setView('logs')}
              className="w-full mt-8 py-3 text-xs font-bold text-primary bg-primary/5 rounded-lg hover:bg-primary/10 transition-colors uppercase tracking-widest"
            >
              Xem tất cả lịch sử
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-lg font-black tracking-tight text-slate-900">Thông tin bổ sung</h2>
          <div className="bg-primary p-6 rounded-2xl text-white relative overflow-hidden group">
            <div className="relative z-10">
              <Star className="w-8 h-8 opacity-50 mb-4" />
              <h4 className="text-lg font-black leading-tight mb-2">Báo cáo hiệu suất<br/>Quản trị viên</h4>
              <p className="text-sm text-indigo-100 mb-6">Bạn đã xử lý 12 yêu cầu trong 4 giờ qua. Giữ vững phong độ!</p>
              <button className="inline-flex items-center text-xs font-bold bg-white text-primary px-4 py-2 rounded-lg">Xem chi tiết</button>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
          </div>
          
          <div className="bg-white p-6 rounded-xl border border-slate-100">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Trạng thái hệ thống</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-700">Máy chủ chính</span>
                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase rounded">Ổn định</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-700">Cơ sở dữ liệu</span>
                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase rounded">Tối ưu</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-700">Bộ nhớ đệm</span>
                <span className="px-2 py-0.5 bg-amber-50 text-amber-600 text-[10px] font-black uppercase rounded">84% sử dụng</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const AccountsView = ({ setView, onEdit, onView }: { setView: (v: View) => void, onEdit: (u: User) => void, onView: (u: User) => void }) => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [deptFilter, setDeptFilter] = React.useState('');

  const filteredUsers = MOCK_USERS.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         user.username.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = deptFilter === '' || user.department === deptFilter;
    return matchesSearch && matchesDept;
  });

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-8"
    >
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-slate-900">QUẢN LÝ TÀI KHOẢN</h2>
          <p className="text-slate-500 text-sm font-medium">Quản lý người dùng và phân quyền hệ thống</p>
        </div>
        <button 
          onClick={() => setView('add-account')}
          className="bg-primary text-white px-6 py-2.5 rounded-lg font-bold text-sm shadow-lg shadow-primary/20 flex items-center gap-2 hover:opacity-90 transition-all active:scale-95"
        >
          <UserPlus className="w-4 h-4" />
          Thêm tài khoản mới
        </button>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-wrap gap-4 items-end">
        <div className="flex-1 min-w-[240px] space-y-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 ml-1">Tên người dùng</label>
          <div className="relative">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-lg text-sm focus:ring-2 focus:ring-primary/50 transition-all outline-none" 
              placeholder="Nhập tên người dùng..." 
              type="text"
            />
          </div>
        </div>
        <div className="flex-1 min-w-[200px] space-y-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 ml-1">Phòng ban</label>
          <div className="relative">
            <select 
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-lg text-sm focus:ring-2 focus:ring-primary/50 transition-all outline-none appearance-none cursor-pointer pr-10"
            >
              <option value="">Tất cả phòng ban</option>
              {DEPARTMENTS.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
            <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-slate-400 pointer-events-none w-4 h-4" />
          </div>
        </div>
        <button 
          onClick={() => { setSearchTerm(''); setDeptFilter(''); }}
          className="bg-slate-100 text-slate-700 px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-slate-200 transition-all flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          Làm mới
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-100">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-600">Họ tên</th>
                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-600">Tên đăng nhập</th>
                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-600">Mật khẩu</th>
                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-600">Phòng ban</th>
                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-600">Vai trò</th>
                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-600">Trạng thái</th>
                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-600 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={user.avatar} alt="" className="w-8 h-8 rounded-full" />
                      <span className="text-sm font-semibold text-slate-900">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-primary">{user.username}</td>
                  <td className="px-6 py-4 text-sm font-mono text-slate-400">{user.password || '********'}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{user.department}</td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase rounded-full">{user.role}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "flex items-center gap-1.5 text-xs font-bold",
                      user.status === 'Active' ? "text-emerald-600" : "text-slate-400"
                    )}>
                      <span className={cn("w-1.5 h-1.5 rounded-full", user.status === 'Active' ? "bg-emerald-500 animate-pulse" : "bg-slate-300")}></span>
                      {user.status === 'Active' ? 'Hoạt động' : 'Bị khóa'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button 
                        onClick={() => onView(user)}
                        className="p-1.5 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => onEdit(user)}
                        className="p-1.5 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-slate-50 flex items-center justify-between border-t border-slate-100">
          <span className="text-xs font-medium text-slate-500 italic">Hiển thị {filteredUsers.length} trên {MOCK_USERS.length} người dùng</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-white border border-slate-200 rounded text-xs font-bold hover:bg-slate-50">Trước</button>
            <button className="px-3 py-1 bg-primary text-white rounded text-xs font-bold">1</button>
            <button className="px-3 py-1 bg-white border border-slate-200 rounded text-xs font-bold hover:bg-slate-50">Sau</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const AccountFormView = ({ setView, mode = 'add', user }: { setView: (v: View) => void, mode?: 'add' | 'edit', user?: User }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto space-y-10 py-4"
    >
      <div>
        <button 
          onClick={() => setView('accounts')}
          className="text-primary text-sm font-semibold hover:underline flex items-center gap-1 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại danh sách
        </button>
        <h1 className="text-[2rem] font-black tracking-tighter text-slate-900 leading-none">
          {mode === 'add' ? 'Thêm tài khoản mới' : `Chỉnh sửa: ${user?.name}`}
        </h1>
        <p className="text-slate-500 mt-3 text-sm font-medium">
          {mode === 'add' 
            ? 'Khởi tạo thông tin định danh và phân quyền cho người dùng mới trong hệ thống.'
            : 'Cập nhật thông tin và quyền hạn truy cập cho tài khoản người dùng.'}
        </p>
      </div>

      <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-12 gap-8 items-start">
          <div className="col-span-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">Thông tin cơ bản</h3>
            <p className="text-xs text-slate-500 mt-1">Cung cấp các thông tin định danh cá nhân của người dùng.</p>
          </div>
          <div className="col-span-8 bg-white p-8 rounded-xl shadow-sm space-y-6 border border-slate-100">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wide text-slate-500">Họ tên</label>
                <input 
                  defaultValue={user?.name}
                  className="w-full bg-slate-50 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none" 
                  placeholder="Nhập họ và tên" 
                  type="text" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wide text-slate-500">Tên đăng nhập</label>
                <input 
                  defaultValue={user?.username}
                  className="w-full bg-slate-50 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none" 
                  placeholder="username_123" 
                  type="text" 
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wide text-slate-500">Mật khẩu</label>
                <input 
                  defaultValue={user?.password}
                  className="w-full bg-slate-50 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none" 
                  placeholder="••••••••" 
                  type="text" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wide text-slate-500">Trạng thái</label>
                <select 
                  defaultValue={user?.status || 'Active'}
                  className="w-full bg-slate-50 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none appearance-none"
                >
                  <option value="Active">Hoạt động</option>
                  <option value="Locked">Bị khóa</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-8 items-start">
          <div className="col-span-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">Tổ chức & Phân quyền</h3>
            <p className="text-xs text-slate-500 mt-1">Thiết lập bộ phận làm việc và cấp độ truy cập hệ thống.</p>
          </div>
          <div className="col-span-8 bg-white p-8 rounded-xl shadow-sm space-y-8 border border-slate-100">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wide text-slate-500">Phòng ban yêu cầu</label>
              <div className="relative">
                <select 
                  defaultValue={user?.department}
                  className="w-full bg-slate-50 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none appearance-none cursor-pointer"
                >
                  <option value="">Chọn phòng ban</option>
                  {DEPARTMENTS.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
                <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-slate-400 pointer-events-none w-4 h-4" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-wide text-slate-500">Vai trò</label>
                <div className="flex flex-col gap-3">
                  {(['Admin', 'User', 'Manager'] as const).map((r) => (
                    <label key={r} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="radio" 
                        name="role" 
                        value={r}
                        className="text-primary focus:ring-primary" 
                        defaultChecked={user?.role === r || (mode === 'add' && r === 'User')} 
                      />
                      <span className="text-sm font-medium text-slate-900">{r}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-wide text-slate-500">Quyền hạn</label>
                <div className="flex flex-col gap-3">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="radio" name="perm" className="text-primary focus:ring-primary" />
                    <span className="text-sm font-medium text-slate-900">Xem</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="radio" name="perm" className="text-primary focus:ring-primary" defaultChecked />
                    <span className="text-sm font-medium text-slate-900">Toàn quyền</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-4 pt-10 border-t border-slate-200">
          <button 
            onClick={() => setView('accounts')}
            className="px-8 py-3 rounded-lg text-sm font-bold text-slate-500 hover:bg-slate-100 transition-colors"
          >
            Hủy bỏ
          </button>
          <button 
            onClick={() => setView('accounts')}
            className="px-10 py-3 rounded-lg bg-primary text-white font-bold text-sm shadow-lg shadow-primary/20 hover:brightness-110 active:scale-95 transition-all"
          >
            {mode === 'add' ? 'Tạo tài khoản' : 'Lưu thay đổi'}
          </button>
        </div>
      </form>
    </motion.div>
  );
};

const AccountDetailView = ({ setView, user }: { setView: (v: View) => void, user: User }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <div className="flex justify-between items-end">
        <div>
          <button 
            onClick={() => setView('accounts')}
            className="text-primary text-sm font-semibold hover:underline flex items-center gap-1 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại danh sách
          </button>
          <h3 className="text-2xl font-black tracking-tight text-slate-900 mb-1">Chi tiết tài khoản</h3>
          <p className="text-slate-500 text-sm font-medium">Thông tin chi tiết về người dùng và lịch sử hoạt động</p>
        </div>
        <button 
          onClick={() => setView('edit-account')}
          className="px-5 py-2.5 rounded-lg bg-primary text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-primary/20 hover:opacity-90 transition-all flex items-center gap-2 active:scale-95"
        >
          <Edit2 className="w-4 h-4" />
          Chỉnh sửa tài khoản
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-8 bg-slate-50 border-b border-slate-100 flex items-center gap-6">
          <img src={user.avatar} alt="" className="w-24 h-24 rounded-2xl border-4 border-white shadow-md" />
          <div>
            <h2 className="text-2xl font-black text-slate-900">{user.name}</h2>
            <p className="text-primary font-bold text-sm">{user.username}</p>
            <div className="flex gap-2 mt-3">
              <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase rounded-full">{user.role}</span>
              <span className={cn(
                "px-3 py-1 text-[10px] font-bold uppercase rounded-full",
                user.status === 'Active' ? "bg-emerald-50 text-emerald-600" : "bg-slate-200 text-slate-500"
              )}>{user.status === 'Active' ? 'Hoạt động' : 'Bị khóa'}</span>
            </div>
          </div>
        </div>
        <div className="p-8 grid grid-cols-2 gap-10">
          <div className="space-y-6">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Phòng ban</p>
              <p className="text-sm font-bold text-slate-900">{user.department}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Mật khẩu</p>
              <p className="text-sm font-mono text-slate-900">{user.password}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Ngày tạo</p>
              <p className="text-sm font-bold text-slate-900">{user.createdAt}</p>
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Lần đăng nhập cuối</p>
              <p className="text-sm font-bold text-slate-900">{user.lastLogin}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">ID Hệ thống</p>
              <p className="text-sm font-mono text-slate-900">#USR-{user.id.padStart(4, '0')}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Quyền hạn</p>
              <div className="flex gap-2 mt-1">
                <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded">Đọc</span>
                <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded">Ghi</span>
                <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded">Xóa</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const LogsView = ({ setView }: { setView: (v: View) => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-1">Kiểm tra hệ thống</p>
          <h3 className="text-[1.5rem] font-[900] tracking-tight text-slate-900 leading-none">Lịch sử thay đổi</h3>
          <p className="text-sm text-slate-500 mt-2 max-w-xl">Theo dõi và giám sát toàn bộ các thay đổi quan trọng trên hệ thống từ người dùng và quản trị viên.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm active:scale-95">
          <Download className="w-4 h-4" />
          Xuất báo cáo (CSV)
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-5 border border-slate-100 flex flex-wrap items-center gap-4">
        <div className="flex flex-col gap-1.5 min-w-[180px]">
          <label className="text-[10px] font-bold text-slate-500 uppercase px-1">Từ ngày</label>
          <input className="border-slate-200 rounded-lg bg-slate-50 text-sm focus:ring-primary focus:border-primary" type="date" />
        </div>
        <div className="flex flex-col gap-1.5 min-w-[180px]">
          <label className="text-[10px] font-bold text-slate-500 uppercase px-1">Đến ngày</label>
          <input className="border-slate-200 rounded-lg bg-slate-50 text-sm focus:ring-primary focus:border-primary" type="date" />
        </div>
        <div className="flex flex-col gap-1.5 min-w-[200px]">
          <label className="text-[10px] font-bold text-slate-500 uppercase px-1">Người thực hiện</label>
          <select className="border-slate-200 rounded-lg bg-slate-50 text-sm focus:ring-primary focus:border-primary">
            <option>Tất cả quản trị viên</option>
          </select>
        </div>
        <button className="bg-primary text-white px-6 py-2 rounded-lg font-bold text-sm shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all active:scale-95 mt-5">
          Lọc kết quả
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-slate-50">
              <th className="px-6 py-4 text-[11px] font-bold text-slate-600 uppercase tracking-widest">Thời gian</th>
              <th className="px-6 py-4 text-[11px] font-bold text-slate-600 uppercase tracking-widest">Người thực hiện</th>
              <th className="px-6 py-4 text-[11px] font-bold text-slate-600 uppercase tracking-widest">Hành động</th>
              <th className="px-6 py-4 text-[11px] font-bold text-slate-600 uppercase tracking-widest">Đối tượng</th>
              <th className="px-6 py-4 text-[11px] font-bold text-slate-600 uppercase tracking-widest">Chi tiết thay đổi</th>
              <th className="px-6 py-4 text-[11px] font-bold text-slate-600 uppercase tracking-widest">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {[1, 2, 3, 4, 5].map((i) => (
              <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-5">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-900">14:32:05</span>
                    <span className="text-[11px] text-slate-400 font-medium">15/10/2023</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-[10px]">NA</div>
                    <span className="text-sm font-medium text-slate-700">Nguyễn Văn An</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-bold uppercase tracking-tight">Thay đổi trạng thái</span>
                </td>
                <td className="px-6 py-5 text-sm font-mono text-primary font-bold">#RM-9042</td>
                <td className="px-6 py-5 text-sm text-slate-600">
                  Cập nhật trạng thái từ <span className="line-through text-slate-400">Đã gửi</span> sang <span className="font-bold text-primary italic">Đang xử lý</span>
                </td>
                <td className="px-6 py-5">
                  <button 
                    onClick={() => setView('log-detail')}
                    className="text-slate-400 hover:text-primary transition-colors"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="px-8 py-5 flex items-center justify-between bg-slate-50 border-t border-slate-100">
          <p className="text-xs text-slate-500 font-medium">Hiển thị 1 - 5 của 1,240 hành động</p>
          <div className="flex gap-1">
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-white">
              <ArrowLeft className="w-3 h-3" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-white font-bold text-xs shadow-md shadow-primary/20">1</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 font-bold text-xs">2</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 font-bold text-xs">3</button>
            <span className="px-2 self-center text-slate-400">...</span>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 font-bold text-xs">248</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-white">
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const LogDetailView = ({ setView }: { setView: (v: View) => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto space-y-8"
    >
      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-2xl font-black tracking-tight text-slate-900 mb-1">Chi tiết Lịch sử Thay đổi</h3>
          <p className="text-slate-500 text-sm font-medium">Bản ghi nhật ký hệ thống chi tiết cho mã đối tượng #RM-9042</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setView('logs')}
            className="px-5 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-600 font-bold text-xs uppercase tracking-wider hover:bg-slate-50 transition-all flex items-center gap-2 active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại danh sách
          </button>
          <button className="px-5 py-2.5 rounded-lg bg-primary text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-primary/20 hover:opacity-90 transition-all flex items-center gap-2 active:scale-95">
            <FileText className="w-4 h-4" />
            Xuất log chi tiết (PDF)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 bg-white rounded-xl p-8 shadow-sm border border-slate-100">
          <div className="flex items-start justify-between mb-8">
            <div className="flex gap-4 items-center">
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop" alt="" className="w-14 h-14 rounded-full bg-primary/10 p-0.5" />
                <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">Nguyễn Minh Tú</h4>
                <p className="text-xs font-bold uppercase text-primary tracking-widest">Quản trị viên hệ thống</p>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 justify-end text-slate-500 mb-1">
                <Calendar className="w-4 h-4" />
                <span className="text-sm font-semibold">15/10/2023</span>
              </div>
              <div className="flex items-center gap-2 justify-end text-slate-500">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-semibold">14:32:05</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-slate-50">
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400 tracking-widest mb-2">Loại hành động</p>
              <div className="inline-flex items-center gap-2 bg-primary/5 px-3 py-1.5 rounded-full">
                <span className="w-2 h-2 bg-primary rounded-full"></span>
                <span className="text-xs font-bold text-primary uppercase tracking-tight">Thay đổi trạng thái</span>
              </div>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400 tracking-widest mb-2">Đối tượng</p>
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-slate-400" />
                <span className="text-sm font-bold text-slate-900">Ticket #RM-9042</span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 bg-white rounded-xl p-8 shadow-sm border border-slate-100 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
              <Monitor className="w-4 h-4" />
              Thông tin thiết bị
            </h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">Địa chỉ IP</span>
                <span className="text-xs font-bold text-slate-900 font-mono bg-slate-50 px-2 py-1 rounded">192.168.1.104</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">Trình duyệt</span>
                <span className="text-xs font-bold text-slate-900">Chrome v118.0.5993</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">Hệ điều hành</span>
                <span className="text-xs font-bold text-slate-900">macOS Sonoma 14.0</span>
              </div>
            </div>
          </div>
          <div className="mt-6 p-4 rounded-lg bg-indigo-50 border border-indigo-100">
            <p className="text-[10px] text-indigo-700 leading-relaxed font-medium">
              Phiên làm việc đã được xác thực qua xác thực 2 yếu tố (2FA) tại vị trí: TP. Hồ Chí Minh, VN.
            </p>
          </div>
        </div>

        <div className="col-span-12 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="bg-slate-50 px-8 py-4 flex items-center justify-between">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-900">So sánh dữ liệu thay đổi</h4>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-slate-200 rounded"></span>
                <span className="text-[10px] font-bold text-slate-500 uppercase">Trước</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-primary/20 rounded"></span>
                <span className="text-[10px] font-bold text-primary uppercase">Sau</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 divide-x divide-slate-100">
            <div className="p-8">
              <div className="flex items-center gap-2 mb-6 text-slate-500">
                <Clock className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-widest">Trước khi thay đổi</span>
              </div>
              <div className="p-5 rounded-lg border border-dashed border-slate-200 bg-slate-50/50">
                <p className="text-[10px] font-bold uppercase text-slate-400 tracking-widest mb-3">Trạng thái hệ thống</p>
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-slate-100 text-slate-500 font-bold text-[11px] uppercase tracking-wider">
                  Đã gửi
                </div>
                <p className="mt-4 text-xs text-slate-500 font-medium leading-relaxed">
                  Yêu cầu đã được khởi tạo bởi người dùng cuối và đang chờ được tiếp nhận bởi hệ thống phân luồng tự động.
                </p>
              </div>
            </div>
            <div className="p-8 bg-indigo-50/5">
              <div className="flex items-center gap-2 mb-6 text-primary">
                <RefreshCw className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-widest">Sau khi thay đổi</span>
              </div>
              <div className="p-5 rounded-lg border border-primary/20 bg-primary/5 shadow-sm">
                <p className="text-[10px] font-bold uppercase text-primary tracking-widest mb-3">Trạng thái hệ thống</p>
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary text-white font-bold text-[11px] uppercase tracking-wider shadow-lg shadow-primary/20">
                  Đang xử lý
                </div>
                <p className="mt-4 text-xs text-slate-900 font-medium leading-relaxed">
                  Admin <span className="font-bold text-primary">Nguyễn Minh Tú</span> đã tiếp nhận yêu cầu và bắt đầu quá trình kiểm tra tích hợp dữ liệu.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = React.useState<View>('dashboard');
  const [selectedUser, setSelectedUser] = React.useState<User | undefined>(MOCK_USERS[0]);

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setView('edit-account');
  };

  const handleViewUser = (user: User) => {
    setSelectedUser(user);
    setView('account-detail');
  };

  const renderView = () => {
    switch (view) {
      case 'dashboard': 
        return <DashboardView setView={setView} />;
      case 'accounts': 
        return <AccountsView setView={setView} onEdit={handleEditUser} onView={handleViewUser} />;
      case 'add-account': 
        return <AccountFormView setView={setView} mode="add" />;
      case 'edit-account': 
        return <AccountFormView setView={setView} mode="edit" user={selectedUser} />;
      case 'logs': 
        return <LogsView setView={setView} />;
      case 'log-detail': 
        return <LogDetailView setView={setView} />;
      case 'account-detail':
        return selectedUser ? <AccountDetailView setView={setView} user={selectedUser} /> : <AccountsView setView={setView} onEdit={handleEditUser} onView={handleViewUser} />;
      default: 
        return <DashboardView setView={setView} />;
    }
  };

  const getTitle = () => {
    switch (view) {
      case 'dashboard': return 'Thống kê hệ thống';
      case 'accounts': return 'Quản lý tài khoản';
      case 'add-account': return 'Thêm tài khoản mới';
      case 'edit-account': return 'Chỉnh sửa tài khoản';
      case 'logs': return 'Lịch sử thay đổi';
      case 'log-detail': return 'Chi tiết lịch sử';
      case 'account-detail': return 'Chi tiết tài khoản';
      default: return 'Indigo Velvet';
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar currentView={view} setView={setView} />
      <div className="flex-1 flex flex-col">
        <TopBar title={getTitle()} />
        <main className="ml-72 p-8 flex-1">
          <AnimatePresence mode="wait">
            {renderView()}
          </AnimatePresence>
        </main>
      </div>
      
      {/* Floating Action Button for quick access */}
      <button 
        onClick={() => setView('add-account')}
        className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50"
      >
        <Plus className="w-8 h-8" />
      </button>
    </div>
  );
}
