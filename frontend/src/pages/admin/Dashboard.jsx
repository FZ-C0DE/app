import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, BookOpen, DollarSign, TrendingUp } from 'lucide-react';
import dummyData from '@/data/dummy.json';
import { formatCurrency } from '@/utils/constants';

export const AdminDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  
  const totalPemateri = dummyData.users.filter(u => u.role === 'pemateri').length;
  const totalCourses = dummyData.courses.length;
  const totalTransactions = dummyData.transactions.filter(t => t.status === 'approved').length;
  const totalRevenue = dummyData.transactions
    .filter(t => t.status === 'approved')
    .reduce((sum, t) => sum + t.amount, 0);

  const stats = [
    {
      title: 'Total Pemateri',
      value: totalPemateri,
      icon: Users,
      color: 'bg-black'
    },
    {
      title: 'Total Course',
      value: totalCourses,
      icon: BookOpen,
      color: 'bg-gray-700'
    },
    {
      title: 'Transaksi Sukses',
      value: totalTransactions,
      icon: TrendingUp,
      color: 'bg-gray-600'
    },
    {
      title: 'Total Pendapatan',
      value: formatCurrency(totalRevenue),
      icon: DollarSign,
      color: 'bg-gray-500'
    }
  ];

  return (
    <AdminLayout userName={user.name}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold" data-testid="admin-dashboard-title">Dashboard Admin</h1>
          <p className="text-gray-600 mt-1">Selamat datang kembali, {user.name}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    {stat.title}
                  </CardTitle>
                  <div className={`h-10 w-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Pemateri Terbaru</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {dummyData.users.filter(u => u.role === 'pemateri').map((pemateri) => (
                  <div key={pemateri.id} className="flex items-center gap-4">
                    <img
                      src={pemateri.avatar}
                      alt={pemateri.name}
                      className="h-10 w-10 rounded-full bg-gray-100"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{pemateri.name}</p>
                      <p className="text-sm text-gray-600">{pemateri.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Course Terbaru</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {dummyData.courses.slice(0, 3).map((course) => (
                  <div key={course.id} className="flex items-start gap-4">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="h-12 w-12 rounded object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium line-clamp-1">{course.title}</p>
                      <p className="text-sm text-gray-600">{course.pemateriName}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};
