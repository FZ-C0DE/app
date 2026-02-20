import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, BookOpen, Users, BarChart3, FolderTree, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

export const Sidebar = ({ role, userName }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const adminMenuItems = [
    { title: 'Dashboard', icon: Home, path: '/admin/dashboard' },
    { title: 'Pemateri', icon: Users, path: '/admin/pemateri' },
    { title: 'Kategori', icon: FolderTree, path: '/admin/categories' },
    { title: 'Statistik', icon: BarChart3, path: '/admin/statistics' },
  ];

  const pemateriMenuItems = [
    { title: 'Dashboard', icon: Home, path: '/pemateri/dashboard' },
    { title: 'Profile', icon: Users, path: '/pemateri/profile' },
    { title: 'Course Saya', icon: BookOpen, path: '/pemateri/courses' },
    { title: 'Pembayaran', icon: BarChart3, path: '/pemateri/payments' },
    { title: 'Statistik', icon: BarChart3, path: '/pemateri/statistics' },
  ];

  const userMenuItems = [
    { title: 'Dashboard', icon: Home, path: '/user/dashboard' },
    { title: 'Katalog Course', icon: BookOpen, path: '/user/courses' },
    { title: 'Course Saya', icon: BookOpen, path: '/user/my-courses' },
    { title: 'Transaksi', icon: BarChart3, path: '/user/transactions' },
  ];

  const menuItems = 
    role === 'admin' ? adminMenuItems :
    role === 'pemateri' ? pemateriMenuItems :
    userMenuItems;

  return (
    <div className="flex h-screen w-64 flex-col border-r bg-white">
      <div className="p-6">
        <Link to="/" className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded bg-black flex items-center justify-center text-white font-bold">
            FZ
          </div>
          <span className="text-xl font-bold">FZ-Learn</span>
        </Link>
      </div>
      <Separator />
      <ScrollArea className="flex-1 px-3 py-4">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}>
                <Button
                  variant={isActive ? 'secondary' : 'ghost'}
                  className={cn(
                    'w-full justify-start',
                    isActive && 'bg-gray-100 font-medium'
                  )}
                  data-testid={`sidebar-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {item.title}
                </Button>
              </Link>
            );
          })}
        </div>
      </ScrollArea>
      <Separator />
      <div className="p-4">
        <div className="mb-3 text-sm">
          <p className="font-medium text-gray-900">{userName}</p>
          <p className="text-xs text-gray-500 capitalize">{role}</p>
        </div>
        <Button
          variant="outline"
          className="w-full justify-start"
          onClick={handleLogout}
          data-testid="logout-button"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );
};
