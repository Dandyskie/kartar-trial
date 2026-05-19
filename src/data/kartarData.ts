export interface Program {
  id: string;
  title: string;
  description: string;
  iconName: string;
  gradient: string;
}

export interface Agenda {
  id: string;
  date: string;
  title: string;
  status: 'mendatang' | 'selesai';
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Sosial' | 'Olahraga' | 'Agama' | 'Kreatif';
  imageUrl: string;
  date: string;
}

export interface Pengurus {
  id: string;
  name: string;
  role: string;
  division: string;
  imageUrl: string;
  socials: {
    instagram?: string;
    linkedin?: string;
  };
}

export const programsList: Program[] = [
  {
    id: "prog-1",
    title: "Bakti Sosial",
    description: "Penyaluran sembako bulanan, santunan anak yatim, dan bantuan tanggap darurat bencana untuk warga yang membutuhkan.",
    iconName: "HeartHandshake",
    gradient: "from-rose-500/20 to-orange-500/20 border-rose-500/30 text-rose-450"
  },
  {
    id: "prog-2",
    title: "Turnamen & Event",
    description: "Penyelenggaraan turnamen olahraga antar RT dan pentas seni menyambut hari kemerdekaan untuk memupuk sportivitas.",
    iconName: "Trophy",
    gradient: "from-amber-500/20 to-yellow-500/20 border-amber-500/30 text-amber-450"
  },
  {
    id: "prog-3",
    title: "UMKM Pemuda",
    description: "Pemberdayaan dan pelatihan bisnis digital bagi wirausaha muda di lingkungan perumahan untuk meningkatkan kemandirian ekonomi.",
    iconName: "ShoppingBag",
    gradient: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-450"
  },
  {
    id: "prog-4",
    title: "Posko Keamanan",
    description: "Sinergi ronda malam pemuda berkoordinasi dengan petugas keamanan perumahan demi ketertiban lingkungan yang aman.",
    iconName: "ShieldCheck",
    gradient: "from-blue-500/20 to-indigo-500/20 border-blue-500/30 text-blue-450"
  },
  {
    id: "prog-5",
    title: "Edukasi Digital",
    description: "Pelatihan komputer dasar, desain grafis, dan pemanfaatan AI yang sehat bagi anak-anak serta remaja sekitar.",
    iconName: "Laptop",
    gradient: "from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-450"
  },
  {
    id: "prog-6",
    title: "Kerja Bakti Lingkungan",
    description: "Aksi bersih lingkungan perumahan secara berkala dan penghijauan taman perumahan demi kelestarian alam.",
    iconName: "Leaf",
    gradient: "from-green-500/20 to-emerald-500/20 border-green-500/30 text-green-450"
  }
];

export const agendaList: Agenda[] = [
  {
    id: "agenda-1",
    date: "24 Mei 2026",
    title: "Rapat Bulanan & Pleno Program Kerja",
    status: "mendatang",
    description: "Evaluasi kegiatan triwulan pertama dan pemantapan panitia turnamen olahraga HUT RI."
  },
  {
    id: "agenda-2",
    date: "07 Juni 2026",
    title: "Kerja Bakti Akbar & Penanaman Pohon",
    status: "mendatang",
    description: "Aksi kolaborasi seluruh warga membersihkan saluran drainase utama dan menghias taman perumahan."
  },
  {
    id: "agenda-3",
    date: "17 Agustus 2026",
    title: "Puncak Perayaan HUT RI Ke-81",
    status: "mendatang",
    description: "Upacara bendera, berbagai macam perlombaan anak & dewasa, serta ditutup dengan panggung malam keakraban."
  },
  {
    id: "agenda-4",
    date: "12 April 2026",
    title: "Santunan Sosial & Buka Bersama Ramadan",
    status: "selesai",
    description: "Penyaluran paket sembako ke panti asuhan sekitar dan buka bersama seluruh pengurus serta tokoh masyarakat."
  },
  {
    id: "agenda-5",
    date: "01 Maret 2026",
    title: "Turnamen Futsal Karang Taruna Cup v2.0",
    status: "selesai",
    description: "Turnamen olahraga futsal antar RT di lapangan serbaguna perumahan yang diikuti oleh 8 tim tangguh."
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Aksi Bersih Lingkungan Sinergi Warga",
    category: "Sosial",
    imageUrl: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=800&auto=format&fit=crop",
    date: "05 Maret 2026"
  },
  {
    id: "gal-2",
    title: "Turnamen Bulutangkis Antar RT",
    category: "Olahraga",
    imageUrl: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=800&auto=format&fit=crop",
    date: "15 Februari 2026"
  },
  {
    id: "gal-3",
    title: "Pengajian Remaja Masjid Istiqomah",
    category: "Agama",
    imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800&auto=format&fit=crop",
    date: "28 April 2026"
  },
  {
    id: "gal-4",
    title: "Workshop UMKM Digital Kreatif Pemuda",
    category: "Kreatif",
    imageUrl: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=800&auto=format&fit=crop",
    date: "10 April 2026"
  },
  {
    id: "gal-5",
    title: "Penyaluran Sembako Ramadan 1447 H",
    category: "Sosial",
    imageUrl: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop",
    date: "12 April 2026"
  },
  {
    id: "gal-6",
    title: "Pentas Seni Panggung Malam Keakraban",
    category: "Kreatif",
    imageUrl: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=800&auto=format&fit=crop",
    date: "18 Agustus 2025"
  }
];

export const pengurusList: Pengurus[] = [
  {
    id: "adm-1",
    name: "Rian Hidayat",
    role: "Ketua Karang Taruna",
    division: "Inti",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    socials: { instagram: "#", linkedin: "#" }
  },
  {
    id: "adm-2",
    name: "Siti Rahma",
    role: "Wakil Ketua",
    division: "Inti",
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop",
    socials: { instagram: "#" }
  },
  {
    id: "adm-3",
    name: "Budi Pratama",
    role: "Sekretaris Umum",
    division: "Inti",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
    socials: { instagram: "#", linkedin: "#" }
  },
  {
    id: "adm-4",
    name: "Dian Safitri",
    role: "Bendahara Umum",
    division: "Inti",
    imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop",
    socials: { instagram: "#" }
  },
  {
    id: "adm-5",
    name: "Andi Wijaya",
    role: "Koordinator Hubungan Masyarakat",
    division: "Humas",
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop",
    socials: { instagram: "#", linkedin: "#" }
  },
  {
    id: "adm-6",
    name: "Eka Saputra",
    role: "Koordinator Minat & Bakat",
    division: "Kreatif & Seni",
    imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop",
    socials: { instagram: "#" }
  },
  {
    id: "adm-7",
    name: "Fajar Nugraha",
    role: "Koordinator Divisi Olahraga",
    division: "Olahraga",
    imageUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop",
    socials: { instagram: "#", linkedin: "#" }
  },
  {
    id: "adm-8",
    name: "Laila Fitriani",
    role: "Koordinator Keagamaan & Sosial",
    division: "Sosial & Agama",
    imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
    socials: { instagram: "#" }
  }
];
