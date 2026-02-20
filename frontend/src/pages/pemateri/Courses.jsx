import { PemateriLayout } from '@/components/layout/PemateriLayout';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Plus, Edit, Trash2, Eye } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import dummyData from '@/data/dummy.json';
import { formatCurrency } from '@/utils/constants';
import { toast } from 'sonner';

export const PemateriCourses = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [searchQuery, setSearchQuery] = useState('');
  
  const myCourses = dummyData.courses.filter(c => c.pemateriId === user.id);
  
  const filteredCourses = myCourses.filter(c =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id) => {
    toast.success('Course berhasil dihapus');
  };

  return (
    <PemateriLayout userName={user.name}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold" data-testid="pemateri-courses-title">Course Saya</h1>
            <p className="text-gray-600 mt-1">Kelola course yang Anda buat</p>
          </div>
          <Link to="/pemateri/courses/create">
            <Button className="bg-black hover:bg-gray-800" data-testid="create-course-button">
              <Plus className="mr-2 h-4 w-4" />
              Buat Course Baru
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Cari course..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="search-course-input"
              />
            </div>
          </CardHeader>
          <CardContent>
            {filteredCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map((course) => (
                  <Card key={course.id} className="overflow-hidden">
                    <div className="aspect-video w-full overflow-hidden bg-gray-100">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="font-semibold line-clamp-2">{course.title}</h3>
                            {course.isPaid ? (
                              <Badge className="bg-black shrink-0 text-xs">
                                {formatCurrency(course.price)}
                              </Badge>
                            ) : (
                              <Badge variant="secondary" className="shrink-0 text-xs">Gratis</Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600">{course.totalStudents} siswa terdaftar</p>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="flex-1" data-testid={`view-course-${course.id}`}>
                            <Eye className="h-4 w-4 mr-1" />
                            Lihat
                          </Button>
                          <Button size="sm" variant="outline" data-testid={`edit-course-${course.id}`}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDelete(course.id)}
                            data-testid={`delete-course-${course.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 mb-4">Belum ada course</p>
                <Link to="/pemateri/courses/create">
                  <Button className="bg-black hover:bg-gray-800">
                    <Plus className="mr-2 h-4 w-4" />
                    Buat Course Pertama
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </PemateriLayout>
  );
};
