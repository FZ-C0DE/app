import { PemateriLayout } from '@/components/layout/PemateriLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import dummyData from '@/data/dummy.json';
import { toast } from 'sonner';

export const CreateCourse = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const navigate = useNavigate();
  const [isPaid, setIsPaid] = useState(false);
  const [videos, setVideos] = useState([{ title: '', url: '', duration: '' }]);

  const handleAddVideo = () => {
    setVideos([...videos, { title: '', url: '', duration: '' }]);
  };

  const handleRemoveVideo = (index) => {
    setVideos(videos.filter((_, i) => i !== index));
  };

  const handleVideoChange = (index, field, value) => {
    const newVideos = [...videos];
    newVideos[index][field] = value;
    setVideos(newVideos);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Course berhasil dibuat!');
    navigate('/pemateri/courses');
  };

  return (
    <PemateriLayout userName={user.name}>
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-3xl font-bold" data-testid="create-course-title">Buat Course Baru</h1>
          <p className="text-gray-600 mt-1">Isi form untuk membuat course baru</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Informasi Dasar</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Judul Course *</Label>
                <Input id="title" required placeholder="Mastering React JS" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Deskripsi *</Label>
                <Textarea id="description" rows={4} required placeholder="Deskripsi lengkap tentang course..." />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Kategori *</Label>
                  <Select required>
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      {dummyData.categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="level">Level *</Label>
                  <Select required>
                    <SelectTrigger id="level">
                      <SelectValue placeholder="Pilih level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Beginner">Beginner</SelectItem>
                      <SelectItem value="Intermediate">Intermediate</SelectItem>
                      <SelectItem value="Advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="thumbnail">URL Thumbnail</Label>
                <Input id="thumbnail" type="url" placeholder="https://example.com/image.jpg" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pengaturan Harga</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="isPaid" className="text-base">Course Berbayar</Label>
                  <p className="text-sm text-gray-600">Aktifkan jika course ini berbayar</p>
                </div>
                <Switch
                  id="isPaid"
                  checked={isPaid}
                  onCheckedChange={setIsPaid}
                  data-testid="course-paid-switch"
                />
              </div>
              {isPaid && (
                <div className="space-y-2">
                  <Label htmlFor="price">Harga (Rp) *</Label>
                  <Input id="price" type="number" min="0" required placeholder="299000" />
                  <p className="text-sm text-gray-600">
                    Pembayaran akan dilakukan secara manual dengan transfer ke rekening Anda:
                    <br />
                    <strong>{user.bankName} - {user.accountNumber}</strong>
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Materi Video</CardTitle>
                <Button type="button" size="sm" onClick={handleAddVideo} data-testid="add-video-button">
                  <Plus className="h-4 w-4 mr-1" />
                  Tambah Video
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600">
                Tambahkan link video YouTube yang sudah di-upload. Pastikan video diset sebagai "Unlisted" agar hanya yang memiliki link yang bisa akses.
              </p>
              {videos.map((video, index) => (
                <Card key={index} className="bg-gray-50">
                  <CardContent className="pt-4 space-y-3">
                    <div className="flex items-center justify-between mb-2">
                      <Label className="text-sm font-medium">Video #{index + 1}</Label>
                      {videos.length > 1 && (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => handleRemoveVideo(index)}
                          data-testid={`remove-video-${index}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Input
                        placeholder="Judul video"
                        value={video.title}
                        onChange={(e) => handleVideoChange(index, 'title', e.target.value)}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="md:col-span-2">
                        <Input
                          placeholder="YouTube URL (https://youtube.com/watch?v=...)"
                          value={video.url}
                          onChange={(e) => handleVideoChange(index, 'url', e.target.value)}
                          required
                          type="url"
                        />
                      </div>
                      <div>
                        <Input
                          placeholder="Durasi (30:00)"
                          value={video.duration}
                          onChange={(e) => handleVideoChange(index, 'duration', e.target.value)}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => navigate('/pemateri/courses')}>
              Batal
            </Button>
            <Button type="submit" className="bg-black hover:bg-gray-800" data-testid="submit-course-button">
              Buat Course
            </Button>
          </div>
        </form>
      </div>
    </PemateriLayout>
  );
};
