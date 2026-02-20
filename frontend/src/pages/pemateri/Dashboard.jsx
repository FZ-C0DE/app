import { PemateriLayout } from '@/components/layout/PemateriLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Users, DollarSign, TrendingUp } from 'lucide-react';
import dummyData from '@/data/dummy.json';
import { formatCurrency } from '@/utils/constants';

export const PemateriDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  
  const myCourses = dummyData.courses.filter(c => c.pemateriId === user.id);
  const totalStudents = myCourses.reduce((sum, c) => sum + c.totalStudents, 0);
  const myRevenue = dummyData.transactions
    .filter(t => t.pemateriId === user.id && t.status === 'approved')
    .reduce((sum, t) => sum + t.amount, 0);
  const pendingPayments = dummyData.transactions
    .filter(t => t.pemateriId === user.id && t.status === 'pending').length;

  const stats = [
    {
      title: 'Total Course',
      value: myCourses.length,
      icon: BookOpen,
      color: 'bg-black'
    },
    {
      title: 'Total Siswa',
      value: totalStudents,
      icon: Users,
      color: 'bg-gray-700'
    },
    {
      title: 'Pembayaran Pending',
      value: pendingPayments,
      icon: TrendingUp,
      color: 'bg-gray-600'
    },
    {
      title: 'Total Pendapatan',
      value: formatCurrency(myRevenue),
      icon: DollarSign,
      color: 'bg-gray-500'
    }
  ];

  return (
    <PemateriLayout userName={user.name}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold" data-testid="pemateri-dashboard-title">Dashboard Pemateri</h1>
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
              <CardTitle>Course Saya</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {myCourses.length > 0 ? (
                  myCourses.slice(0, 3).map((course) => (
                    <div key={course.id} className="flex items-start gap-4">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="h-16 w-16 rounded object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-medium line-clamp-1">{course.title}</p>
                        <p className="text-sm text-gray-600 mt-1">
                          {course.totalStudents} siswa • {course.isPaid ? formatCurrency(course.price) : 'Gratis'}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-600 text-center py-4">Belum ada course</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pembayaran Terbaru</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {dummyData.transactions
                  .filter(t => t.pemateriId === user.id)
                  .slice(0, 3)
                  .map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{transaction.courseName}</p>
                        <p className="text-sm text-gray-600">{formatCurrency(transaction.amount)}</p>
                      </div>
                      <div className={`px-2 py-1 rounded text-xs font-medium ${
                        transaction.status === 'approved' ? 'bg-gray-200 text-gray-800' :
                        transaction.status === 'pending' ? 'bg-gray-100 text-gray-600' :
                        'bg-red-100 text-red-600'
                      }`}>
                        {transaction.status === 'approved' ? 'Disetujui' :
                         transaction.status === 'pending' ? 'Pending' : 'Ditolak'}
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PemateriLayout>
  );
};
