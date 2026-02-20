import { PemateriLayout } from '@/components/layout/PemateriLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, Briefcase, DollarSign } from 'lucide-react';
import { toast } from 'sonner';

export const PemateriProfile = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Profile berhasil diupdate');
  };

  return (
    <PemateriLayout userName={user.name}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold" data-testid="pemateri-profile-title">Profile Saya</h1>
          <p className="text-gray-600 mt-1">Kelola informasi profile Anda</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Info Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex flex-col items-center">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback>{user.name?.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <h3 className="mt-4 text-xl font-semibold">{user.name}</h3>
                  <Badge className="mt-2 bg-black">Pemateri</Badge>
                </div>
                <div className="space-y-3 pt-4">
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="h-4 w-4 text-gray-600" />
                    <span className="text-gray-600">{user.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="h-4 w-4 text-gray-600" />
                    <span className="text-gray-600">{user.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <DollarSign className="h-4 w-4 text-gray-600" />
                    <span className="text-gray-600">{user.bankName} - {user.accountNumber}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Edit Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nama Lengkap</Label>
                    <Input id="name" defaultValue={user.name} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue={user.email} />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">No. Telepon</Label>
                    <Input id="phone" defaultValue={user.phone} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expertise">Keahlian</Label>
                    <Input
                      id="expertise"
                      defaultValue={user.expertise?.join(', ')}
                      placeholder="Pisahkan dengan koma"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea id="bio" rows={4} defaultValue={user.bio} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bankName">Nama Bank</Label>
                    <Input id="bankName" defaultValue={user.bankName} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="accountNumber">No. Rekening</Label>
                    <Input id="accountNumber" defaultValue={user.accountNumber} />
                  </div>
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <Button type="button" variant="outline">Batal</Button>
                  <Button type="submit" className="bg-black hover:bg-gray-800" data-testid="save-profile-button">
                    Simpan Perubahan
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </PemateriLayout>
  );
};
