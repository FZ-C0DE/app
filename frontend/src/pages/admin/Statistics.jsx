import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, DollarSign, Users, BookOpen } from 'lucide-react';
import dummyData from '@/data/dummy.json';
import { formatCurrency } from '@/utils/constants';

export const AdminStatistics = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const totalRevenue = dummyData.transactions
    .filter(t => t.status === 'approved')
    .reduce((sum, t) => sum + t.amount, 0);

  const pemateriStats = dummyData.users
    .filter(u => u.role === 'pemateri')
    .map(pemateri => {
      const courses = dummyData.courses.filter(c => c.pemateriId === pemateri.id);
      const totalStudents = courses.reduce((sum, c) => sum + c.totalStudents, 0);
      const revenue = dummyData.transactions
        .filter(t => t.pemateriId === pemateri.id && t.status === 'approved')
        .reduce((sum, t) => sum + t.amount, 0);
      
      return {
        ...pemateri,
        totalCourses: courses.length,
        totalStudents,
        revenue
      };
    });

  const topCourses = dummyData.courses
    .sort((a, b) => b.totalStudents - a.totalStudents)
    .slice(0, 5);

  return (
    <AdminLayout userName={user.name}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold" data-testid="admin-statistics-title">Statistik Platform</h1>
          <p className="text-gray-600 mt-1">Overview performa platform FZ-Learn</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Pendapatan</CardTitle>
              <DollarSign className="h-4 w-4 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(totalRevenue)}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Transaksi</CardTitle>
              <TrendingUp className="h-4 w-4 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dummyData.transactions.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Course</CardTitle>
              <BookOpen className="h-4 w-4 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dummyData.courses.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Siswa</CardTitle>
              <Users className="h-4 w-4 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {dummyData.courses.reduce((sum, c) => sum + c.totalStudents, 0)}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Statistik Per Pemateri</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pemateri</TableHead>
                    <TableHead className="text-center">Course</TableHead>
                    <TableHead className="text-center">Siswa</TableHead>
                    <TableHead className="text-right">Pendapatan</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pemateriStats.map((pemateri) => (
                    <TableRow key={pemateri.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <img
                            src={pemateri.avatar}
                            alt={pemateri.name}
                            className="h-8 w-8 rounded-full"
                          />
                          <span className="font-medium">{pemateri.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">{pemateri.totalCourses}</TableCell>
                      <TableCell className="text-center">{pemateri.totalStudents}</TableCell>
                      <TableCell className="text-right font-medium">
                        {formatCurrency(pemateri.revenue)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top 5 Course Terpopuler</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topCourses.map((course, index) => (
                  <div key={course.id} className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded bg-black text-white flex items-center justify-center font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium line-clamp-1">{course.title}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <p className="text-sm text-gray-600">{course.pemateriName}</p>
                        <Badge variant="secondary" className="text-xs">
                          {course.totalStudents} siswa
                        </Badge>
                      </div>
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
