import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Bike,
  Search,
  Filter,
  MapPin,
  Calendar,
  Star,
  Mail,
  Phone,
  DollarSign,
  Clock,
} from "lucide-react";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
} from "@/components/ui";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

// ------------------------------------------------------------
// RX KING SIMPLE MARKETPLACE – Single-file React component
// - Simple, clean, elegant
// - Tailwind + shadcn/ui + framer-motion + lucide-react
// - Includes: hero, filter/search/sort, listing grid, highlights,
//   CTA contact, footer. Replace the mock data with real items.
// ------------------------------------------------------------

// Mock data — ganti dengan data asli kamu
const MOCK_LISTINGS = [
  {
    id: "rxk-001",
    title: "RX King Cobra Orisinil Mulus",
    year: 1988,
    variant: "Cobra",
    price: 95000000,
    location: "Jakarta",
    km: 18000,
    docs: "BPKB & STNK lengkap",
    condition: "Ori paint, part mayoritas NOS",
    tags: ["Orisinil", "Langka", "Siap Koleksi"],
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1600&auto=format&fit=crop",
    postedAt: "2025-08-10",
    seller: { name: "Andi", phone: "6281234567890", email: "andi@example.com" },
  },
  {
    id: "rxk-002",
    title: "RX King Master Harian Rapih",
    year: 2005,
    variant: "Master",
    price: 32500000,
    location: "Bandung",
    km: 42000,
    docs: "Lengkap hidup pajak",
    condition: "Mesin kering, siap pakai",
    tags: ["Harian", "Pajak Hidup"],
    image:
      "https://images.unsplash.com/photo-1542367597-8849ebf77bfd?q=80&w=1600&auto=format&fit=crop",
    postedAt: "2025-08-15",
    seller: { name: "Budi", phone: "628777123456", email: "budi@example.com" },
  },
  {
    id: "rxk-003",
    title: "RX King Restorasi Full OEM",
    year: 1997,
    variant: "King",
    price: 68500000,
    location: "Surabaya",
    km: 25000,
    docs: "BPKB & STNK OK",
    condition: "Restorasi detail, cat sesuai tahun",
    tags: ["Restorasi", "OEM"],
    image:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1600&auto=format&fit=crop",
    postedAt: "2025-07-30",
    seller: { name: "Sari", phone: "6285212345678", email: "sari@example.com" },
  },
  {
    id: "rxk-004",
    title: "RX King Standar Surat Komplit",
    year: 2001,
    variant: "King",
    price: 28500000,
    location: "Yogyakarta",
    km: 36000,
    docs: "Lengkap, faktur ada",
    condition: "Standar, tinggal gas",
    tags: ["Standar", "Surat Komplit"],
    image:
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=1600&auto=format&fit=crop",
    postedAt: "2025-08-20",
    seller: { name: "Rama", phone: "6281398765432", email: "rama@example.com" },
  },
];

const currencyIDR = (n) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);

const variants = ["Semua", "Cobra", "Master", "King"];
const sorters = [
  { value: "latest", label: "Terbaru" },
  { value: "price-asc", label: "Harga Termurah" },
  { value: "price-desc", label: "Harga Termahal" },
  { value: "year-desc", label: "Tahun Terbaru" },
  { value: "year-asc", label: "Tahun Terlama" },
];

export default function RXKingMarket() {
  const [query, setQuery] = useState("");
  const [variant, setVariant] = useState("Semua");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("latest");
  const [compact, setCompact] = useState(false);

  const filtered = useMemo(() => {
    let data = [...MOCK_LISTINGS];

    // text search
    if (query.trim()) {
      const q = query.toLowerCase();
      data = data.filter((d) =>
        [
          d.title,
          d.location,
          d.variant,
          d.condition,
          d.docs,
          d.tags.join(" "),
        ]
          .join(" ")
          .toLowerCase()
          .includes(q)
      );
    }

    // variant
    if (variant !== "Semua") {
      data = data.filter((d) => d.variant === variant);
    }

    // price range
    const min = parseInt(minPrice || "0", 10);
    const max = parseInt(maxPrice || "0", 10);
    if (!isNaN(min) && min > 0) data = data.filter((d) => d.price >= min);
    if (!isNaN(max) && max > 0) data = data.filter((d) => d.price <= max);

    // sort
    data.sort((a, b) => {
      if (sort === "latest") return +new Date(b.postedAt) - +new Date(a.postedAt);
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "year-desc") return b.year - a.year;
      if (sort === "year-asc") return a.year - b.year;
      return 0;
    });

    return data;
  }, [query, variant, minPrice, maxPrice, sort]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bike className="h-6 w-6" />
            <span className="font-bold tracking-tight">RX King Market</span>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <a href="#listings" className="hover:underline">Iklan</a>
            <a href="#tips" className="hover:underline">Tips</a>
            <a href="#kontak" className="hover:underline">Kontak</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-14 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-5xl font-extrabold tracking-tight"
            >
              Jual Beli <span className="text-slate-600">Yamaha RX King</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-4 text-slate-600 max-w-prose"
            >
              Tempat sederhana & elegan untuk menemukan RX King impianmu—
              dari unit standar harian hingga Cobra langka kolektor. Jujur,
              rapi, dan enak ditawar.
            </motion.p>
            <div className="mt-6 flex items-center gap-3">
              <a href="#listings">
                <Button className="rounded-2xl px-5 py-5 text-base">Lihat Iklan</Button>
              </a>
              <a href="#kontak" className="text-slate-600 hover:underline text-sm">
                Pasang Iklan ➜
              </a>
            </div>
            <div className="mt-6 flex items-center gap-6 text-sm text-slate-500">
              <div className="flex items-center gap-2"><Star className="h-4 w-4"/>Terpercaya komunitas</div>
              <div className="flex items-center gap-2"><Clock className="h-4 w-4"/>Update rutin</div>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="aspect-video rounded-3xl bg-gradient-to-br from-slate-200 to-slate-100 shadow-xl border border-slate-200"
          >
            <div className="h-full w-full grid place-items-center">
              <Bike className="h-24 w-24 opacity-20"/>
            </div>
          </motion.div>
        </div>
      </header>

      {/* FILTERS */}
      <section className="border-y border-slate-200 bg-white/60">
        <div className="mx-auto max-w-7xl px-4 py-5">
          <div className="flex flex-col md:flex-row md:items-end gap-3">
            <div className="flex-1">
              <Label className="text-xs text-slate-500">Cari</Label>
              <div className="relative">
                <Input
                  placeholder="Kata kunci: 'Cobra', 'orisinil', kota, dsb."
                  className="pr-10 rounded-2xl"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              </div>
            </div>

            <div>
              <Label className="text-xs text-slate-500">Varian</Label>
              <Select value={variant} onValueChange={setVariant}>
                <SelectTrigger className="w-40 rounded-2xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {variants.map((v) => (
                    <SelectItem key={v} value={v}>{v}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-xs text-slate-500">Harga minimum</Label>
                <Input
                  inputMode="numeric"
                  placeholder="contoh 20000000"
                  className="rounded-2xl"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                />
              </div>
              <div>
                <Label className="text-xs text-slate-500">Harga maksimum</Label>
                <Input
                  inputMode="numeric"
                  placeholder="contoh 100000000"
                  className="rounded-2xl"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </div>
            </div>

            <div>
              <Label className="text-xs text-slate-500">Urutkan</Label>
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="w-44 rounded-2xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sorters.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2 border rounded-2xl px-3 py-2 bg-white/80">
              <Filter className="h-4 w-4 text-slate-400"/>
              <Label className="text-xs text-slate-500">Tampilan ringkas</Label>
              <Switch checked={compact} onCheckedChange={setCompact} />
            </div>
          </div>
        </div>
      </section>

      {/* LISTINGS */}
      <section id="listings" className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight">Iklan Terbaru</h2>
            <p className="text-sm text-slate-500">{filtered.length} unit ditemukan</p>
          </div>
        </div>

        <div className={`grid gap-5 ${compact ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"}`}>
          {filtered.map((item) => (
            <motion.div key={item.id} initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{duration:0.25}}>
              <Card className="rounded-3xl overflow-hidden shadow-sm border-slate-200 hover:shadow-md transition-shadow">
                <div className="aspect-video bg-slate-100 relative">
                  {/* Gunakan gambar asli unit kamu */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute left-3 top-3 flex gap-2">
                    {item.tags.map((t) => (
                      <Badge key={t} className="rounded-full bg-white text-slate-700 border border-slate-200 shadow-sm">{t}</Badge>
                    ))}
                  </div>
                </div>
                <CardHeader className="pb-0">
                  <CardTitle className="text-base md:text-lg font-bold">
                    {item.title}
                  </CardTitle>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-600">
                    <span className="flex items-center gap-1"><Calendar className="h-4 w-4"/>{item.year}</span>
                    <span className="flex items-center gap-1"><MapPin className="h-4 w-4"/>{item.location}</span>
                    <span className="flex items-center gap-1"><Bike className="h-4 w-4"/>{item.variant}</span>
                    <span className="flex items-center gap-1"><Clock className="h-4 w-4"/>Dipost {new Date(item.postedAt).toLocaleDateString("id-ID")}</span>
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-extrabold tracking-tight">{currencyIDR(item.price)}</div>
                      <div className="text-sm text-slate-500">{item.docs}</div>
                    </div>
                  </div>

                  {!compact && (
                    <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-600">
                      <div className="bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2">KM: {item.km.toLocaleString("id-ID")} km</div>
                      <div className="bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2">Kondisi: {item.condition}</div>
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-2 hover:bg-slate-50"
                      href={`https://wa.me/${item.seller.phone}?text=Halo%20saya%20minat%20${encodeURIComponent(item.title)}%20di%20RX%20King%20Market`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Phone className="h-4 w-4"/> WhatsApp
                    </a>
                    <a
                      className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-2 hover:bg-slate-50"
                      href={`mailto:${item.seller.email}?subject=Minat%20${encodeURIComponent(item.title)}`}
                    >
                      <Mail className="h-4 w-4"/> Email
                    </a>
                    <Button className="rounded-2xl" variant="secondary">
                      <DollarSign className="h-4 w-4 mr-1"/> Tawar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TIPS */}
      <section id="tips" className="bg-white border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-4">Tips Cepat Laku & Aman</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                t: "Foto Jelas dari Berbagai Sudut",
                d: "Tunjukkan detail: nomor rangka/mesin, kelistrikan, kondisi cat, knalpot, velg.",
              },
              {
                t: "Tuliskan Cerita & Riwayat",
                d: "Sertakan servis, part orisinil, alasan jual. Cerita menaikkan kepercayaan.",
              },
              {
                t: "Transaksi Aman",
                d: "Cek dokumen, hindari DP ke rekening asing, gunakan pertemuan di lokasi aman.",
              },
            ].map((x) => (
              <Card key={x.t} className="rounded-3xl border-slate-200">
                <CardHeader>
                  <CardTitle className="text-base font-semibold">{x.t}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-600">{x.d}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / CONTACT */}
      <section id="kontak" className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-xl md:text-2xl font-bold tracking-tight">Pasang Iklan RX King Kamu</h3>
            <p className="mt-2 text-slate-600">
              Kirim foto & detail unit (tahun, varian, kondisi, surat-surat, harga, lokasi)
              ke WhatsApp atau email. Kami bantu kurasi agar tampil rapi.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 hover:bg-slate-50"
                href="https://wa.me/6281234567890?text=Halo%20admin,%20saya%20mau%20pasang%20iklan%20RX%20King"
                target="_blank"
                rel="noreferrer"
              >
                <Phone className="h-5 w-5"/> WhatsApp Admin
              </a>
              <a
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 hover:bg-slate-50"
                href="mailto:admin@rxkingmarket.id?subject=Pasang%20Iklan%20RX%20King"
              >
                <Mail className="h-5 w-5"/> admin@rxkingmarket.id
              </a>
            </div>
          </div>

          <Card className="rounded-3xl border-slate-200">
            <CardHeader>
              <CardTitle className="text-base font-semibold">Form Singkat</CardTitle>
            </CardHeader>
            <CardContent>
              <form
                className="grid gap-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert(
                    "Form dummy: sambungkan ke backend/email service untuk produksi."
                  );
                }}
              >
                <div className="grid md:grid-cols-2 gap-3">
                  <div>
                    <Label>Nama</Label>
                    <Input placeholder="Nama kamu" className="rounded-2xl" />
                  </div>
                  <div>
                    <Label>Kontak</Label>
                    <Input placeholder="WhatsApp / Email" className="rounded-2xl" />
                  </div>
                </div>
                <div className="grid md:grid-cols-3 gap-3">
                  <div>
                    <Label>Tahun</Label>
                    <Input inputMode="numeric" placeholder="1997" className="rounded-2xl" />
                  </div>
                  <div>
                    <Label>Varian</Label>
                    <Input placeholder="Cobra/Master/King" className="rounded-2xl" />
                  </div>
                  <div>
                    <Label>Harga</Label>
                    <Input inputMode="numeric" placeholder="65000000" className="rounded-2xl" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-3">
                  <div>
                    <Label>Lokasi</Label>
                    <Input placeholder="Kota" className="rounded-2xl" />
                  </div>
                  <div>
                    <Label>Link Foto</Label>
                    <Input placeholder="URL gambar utama" className="rounded-2xl" />
                  </div>
                </div>
                <div>
                  <Label>Deskripsi</Label>
                  <Input placeholder="Kondisi, dokumen, cerita, dll." className="rounded-2xl" />
                </div>
                <Button className="rounded-2xl mt-2">Kirim</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white/70">
        <div className="mx-auto max-w-7xl px-4 py-8 text-sm text-slate-500 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Bike className="h-4 w-4"/>
            <span>© {new Date().getFullYear()} RX King Market — Simple & Elegan</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#listings" className="hover:underline">Iklan</a>
            <a href="#tips" className="hover:underline">Tips</a>
            <a href="#kontak" className="hover:underline">Kontak</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
