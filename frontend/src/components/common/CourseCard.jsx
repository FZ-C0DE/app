import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Users, Star } from 'lucide-react';
import { formatCurrency } from '@/utils/constants';
import { Link } from 'react-router-dom';

export const CourseCard = ({ course, showActions = false, onAction, basePath = '/user' }) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow" data-testid={`course-card-${course.id}`}>
      <div className="aspect-video w-full overflow-hidden bg-gray-100">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-full w-full object-cover"
        />
      </div>
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
          {course.isPaid ? (
            <Badge className="bg-black text-white shrink-0">{formatCurrency(course.price)}</Badge>
          ) : (
            <Badge variant="secondary" className="shrink-0">Gratis</Badge>
          )}
        </div>
        <CardDescription className="line-clamp-2">{course.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{course.totalStudents}</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-black" />
              <span>{course.rating}</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">oleh {course.pemateriName}</p>
            <Badge variant="outline" className="text-xs">{course.level}</Badge>
          </div>
          {showActions && (
            <div className="pt-2">
              <Link to={`${basePath}/courses/${course.id}`}>
                <Button className="w-full bg-black hover:bg-gray-800" data-testid={`view-course-${course.id}`}>
                  {course.isPaid ? 'Beli Course' : 'Klaim Gratis'}
                </Button>
              </Link>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
