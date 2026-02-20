import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { BookOpen, Users, Award, TrendingUp } from 'lucide-react';

export const LandingPage = () => {
  const features = [
    {
      icon: BookOpen,
      title: 'Ratusan Course',
      description: 'Akses ke berbagai course gratis dan premium dari instruktur berpengalaman'
    },
    {
      icon: Users,
      title: 'Instruktur Berpengalaman',
      description: 'Belajar langsung dari praktisi dan expert di bidangnya'
    },
    {
      icon: Award,
      title: 'Sertifikat Resmi',
      description: 'Dapatkan sertifikat setelah menyelesaikan course berbayar'
    },
    {
      icon: TrendingUp,
      title: 'Belajar Fleksibel',
      description: 'Akses kapan saja, di mana saja sesuai kecepatan belajar Anda'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="h-10 w-10 rounded bg-black flex items-center justify-center text-white font-bold text-lg">
                FZ
              </div>
              <span className="text-2xl font-bold">FZ-Learn</span>
            </div>
            <Link to="/login">
              <Button className="bg-black hover:bg-gray-800" data-testid="landing-login-button">
                Login
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Tingkatkan Skill Anda dengan
              <span className="block mt-2">FZ-Learn</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Platform pembelajaran online terbaik dengan ratusan course berkualitas.
              Belajar dari instruktur berpengalaman dan raih sertifikat profesional.
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/register">
                <Button size="lg" className="bg-black hover:bg-gray-800 text-lg px-8" data-testid="landing-register-button">
                  Mulai Belajar Gratis
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="text-lg px-8" data-testid="landing-explore-button">
                  Lihat Course
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Mengapa FZ-Learn?</h2>
            <p className="text-gray-600 text-lg">Platform terlengkap untuk meningkatkan skill Anda</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-2 hover:border-black transition-colors">
                  <CardContent className="pt-6">
                    <div className="h-12 w-12 rounded-lg bg-black flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-5xl font-bold mb-2">500+</p>
              <p className="text-gray-300 text-lg">Course Tersedia</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">10,000+</p>
              <p className="text-gray-300 text-lg">Siswa Aktif</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">50+</p>
              <p className="text-gray-300 text-lg">Instruktur Expert</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Siap Memulai Perjalanan Belajar Anda?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Daftar sekarang dan dapatkan akses ke ratusan course berkualitas
            </p>
            <Link to="/register">
              <Button size="lg" className="bg-black hover:bg-gray-800 text-lg px-8" data-testid="landing-cta-button">
                Daftar Sekarang
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center text-gray-600">
            <p>&copy; 2024 FZ-Learn. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
