import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Search, Plus, Edit, Trash2 } from 'lucide-react';
import { useState } from 'react';
import dummyData from '@/data/dummy.json';
import { toast } from 'sonner';

export const AdminPemateri = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [searchQuery, setSearchQuery] = useState('');
  const [pemateriList] = useState(dummyData.users.filter(u => u.role === 'pemateri'));

  const filteredPemateri = pemateriList.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id) => {
    toast.success('Pemateri berhasil dihapus');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Pemateri berhasil ditambahkan');
  };

  return (
    <AdminLayout userName={user.name}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold" data-testid="admin-pemateri-title">Kelola Pemateri</h1>
            <p className="text-gray-600 mt-1">Manajemen data instruktur FZ-Learn</p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-black hover:bg-gray-800" data-testid="add-pemateri-button">
                <Plus className="mr-2 h-4 w-4" />
                Tambah Pemateri
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Tambah Pemateri Baru</DialogTitle>
                <DialogDescription>Isi form untuk menambahkan pemateri baru</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input id="name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">No. Telepon</Label>
                  <Input id="phone" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea id="bio" rows={3} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expertise">Keahlian (pisahkan dengan koma)</Label>
                  <Input id="expertise" placeholder="JavaScript, React, Node.js" />
                </div>
                <Button type="submit" className="w-full bg-black hover:bg-gray-800">
                  Simpan
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Cari pemateri..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  data-testid="search-pemateri-input"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pemateri</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Keahlian</TableHead>
                  <TableHead>Total Course</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPemateri.map((pemateri) => {
                  const coursesCount = dummyData.courses.filter(c => c.pemateriId === pemateri.id).length;
                  return (
                    <TableRow key={pemateri.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <img
                            src={pemateri.avatar}
                            alt={pemateri.name}
                            className="h-10 w-10 rounded-full bg-gray-100"
                          />
                          <div>
                            <p className="font-medium">{pemateri.name}</p>
                            <p className="text-sm text-gray-600">{pemateri.phone}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{pemateri.email}</TableCell>
                      <TableCell>
                        <div className="flex gap-1 flex-wrap">
                          {pemateri.expertise?.slice(0, 2).map((skill, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {pemateri.expertise?.length > 2 && (
                            <Badge variant="secondary" className="text-xs">
                              +{pemateri.expertise.length - 2}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-black">{coursesCount} course</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex gap-2 justify-end">
                          <Button size="sm" variant="outline" data-testid={`edit-pemateri-${pemateri.id}`}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDelete(pemateri.id)}
                            data-testid={`delete-pemateri-${pemateri.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};
