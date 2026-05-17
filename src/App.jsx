import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock3,
  Database,
  Download,
  Filter,
  LayoutDashboard,
  LineChart,
  MessageCircle,
  PackageCheck,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  Users,
  WalletCards,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";

const whatsappNumber = "6285692943604";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.62, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

const orders = [
  {
    id: "ORD-1001",
    customer: "Andi Pratama",
    product: "Paket Standard",
    date: "13 Mei 2026",
    amount: 199000,
    status: "Diproses",
  },
  {
    id: "ORD-1002",
    customer: "Sari Lestari",
    product: "Paket Premium",
    date: "13 Mei 2026",
    amount: 349000,
    status: "Selesai",
  },
  {
    id: "ORD-1003",
    customer: "Rizal Maulana",
    product: "Paket Basic",
    date: "12 Mei 2026",
    amount: 99000,
    status: "Menunggu",
  },
  {
    id: "ORD-1004",
    customer: "Nadia Putri",
    product: "Custom Order",
    date: "12 Mei 2026",
    amount: 450000,
    status: "Diproses",
  },
  {
    id: "ORD-1005",
    customer: "Fajar Nugroho",
    product: "Paket Bundling",
    date: "11 Mei 2026",
    amount: 275000,
    status: "Selesai",
  },
  {
    id: "ORD-1006",
    customer: "Maya Sari",
    product: "Paket Standard",
    date: "11 Mei 2026",
    amount: 199000,
    status: "Dibatalkan",
  },
];

const statusOptions = ["Semua", "Menunggu", "Diproses", "Selesai", "Dibatalkan"];

const monthlyData = [
  { month: "Jan", value: 38 },
  { month: "Feb", value: 52 },
  { month: "Mar", value: 47 },
  { month: "Apr", value: 68 },
  { month: "Mei", value: 82 },
  { month: "Jun", value: 76 },
];

const benefits = [
  "Order tidak tercecer di chat pelanggan.",
  "Status pesanan lebih mudah dipantau admin.",
  "Data pelanggan dan transaksi bisa dicari lebih cepat.",
  "Pemilik bisnis bisa membaca ringkasan omzet dan performa sederhana.",
];

const useCases = [
  "Admin order",
  "Inventory sederhana",
  "Booking system",
  "Data pelanggan",
  "Laporan penjualan",
  "Status pembayaran",
  "Customer service",
  "Dashboard multi-cabang",
];

const futureFeatures = [
  "Login admin",
  "Database order",
  "Manajemen produk",
  "Status pembayaran",
  "Export laporan",
  "Notifikasi WhatsApp",
  "Role user",
  "Dashboard multi-cabang",
];

const faq = [
  {
    q: "Apakah dashboard ini sudah menyimpan data?",
    a: "Demo ini menggunakan data statis untuk menampilkan konsep. Untuk project client, data bisa disimpan ke database seperti Supabase, Firebase, MySQL, atau PostgreSQL.",
  },
  {
    q: "Apakah bisa dibuat login admin?",
    a: "Bisa. Dashboard bisa ditambah login, role user, halaman admin, dan hak akses sesuai kebutuhan bisnis.",
  },
  {
    q: "Apakah bisa export laporan?",
    a: "Bisa. Untuk versi lanjutan, data bisa diexport ke CSV, Excel, atau laporan periodik sesuai kebutuhan operasional.",
  },
];

const statusStyle = {
  Menunggu: "bg-amber-100 text-amber-800 border-amber-200",
  Diproses: "bg-sky-100 text-sky-800 border-sky-200",
  Selesai: "bg-emerald-100 text-emerald-800 border-emerald-200",
  Dibatalkan: "bg-rose-100 text-rose-800 border-rose-200",
};

function formatCurrency(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function buildWhatsappLink(text) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export default function DashboardAdminPremiumDemo() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua");

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchStatus = statusFilter === "Semua" || order.status === statusFilter;
      const keyword = `${order.id} ${order.customer} ${order.product}`.toLowerCase();
      const matchSearch = keyword.includes(searchTerm.toLowerCase());
      return matchStatus && matchSearch;
    });
  }, [searchTerm, statusFilter]);

  const totalRevenue = orders.reduce((sum, order) => (order.status !== "Dibatalkan" ? sum + order.amount : sum), 0);
  const completedOrders = orders.filter((order) => order.status === "Selesai").length;
  const activeOrders = orders.filter((order) => ["Menunggu", "Diproses"].includes(order.status)).length;
  const maxChartValue = Math.max(...monthlyData.map((item) => item.value));

  return (
    <main className="min-h-screen overflow-hidden bg-[#07091d] text-white selection:bg-indigo-300 selection:text-slate-950">
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_top_right,rgba(129,140,248,0.24),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.14),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.035),transparent_28%)]" />
      <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.045] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:52px_52px]" />

      <section className="relative z-10 border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6 py-7 md:px-10 lg:px-12">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.45 }}
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-400 text-slate-950 shadow-[0_0_42px_rgba(129,140,248,0.30)]"
              >
                <LayoutDashboard size={23} />
              </motion.div>
              <div>
                <p className="font-semibold tracking-wide">AdminFlow</p>
                <p className="text-xs text-slate-400">Demo Dashboard Admin</p>
              </div>
            </div>
            <a
              href="#dashboard"
              className="hidden rounded-full border border-white/15 bg-white/[0.04] px-5 py-2 text-sm font-semibold text-slate-200 backdrop-blur transition hover:border-indigo-200/60 hover:bg-white hover:text-slate-950 md:inline-flex"
            >
              Lihat Dashboard
            </a>
          </nav>

          <div className="grid items-center gap-12 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
            <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-7">
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full border border-indigo-300/30 bg-indigo-300/10 px-4 py-2 text-sm text-indigo-100 shadow-[0_0_34px_rgba(129,140,248,0.08)] backdrop-blur">
                <ShieldCheck size={16} />
                Web app internal untuk bisnis
              </motion.div>

              <motion.div variants={fadeUp} className="space-y-5">
                <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-white md:text-6xl md:leading-[1.04]">
                  Pantau order, pelanggan, status, dan omzet dalam satu dashboard.
                </h1>
                <p className="max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                  Demo dashboard admin untuk bisnis kecil yang ingin mencatat order, melihat status pesanan, mencari data pelanggan, dan membaca ringkasan performa tanpa spreadsheet berantakan.
                </p>
              </motion.div>

              <motion.div variants={fadeUp} className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#dashboard"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-indigo-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_40px_rgba(129,140,248,0.25)] transition hover:-translate-y-0.5 hover:bg-indigo-300"
                >
                  Buka Dashboard
                  <ArrowRight size={17} className="transition group-hover:translate-x-1" />
                </a>
                <a
                  href={buildWhatsappLink("Halo, saya ingin membuat dashboard admin.")}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/10"
                >
                  Konsultasi Dashboard
                </a>
              </motion.div>

              <motion.div variants={fadeUp} className="grid gap-3 pt-4 sm:grid-cols-3">
                {["Data order", "Status pesanan", "Ringkasan omzet"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-slate-300">
                    <CheckCircle2 size={17} className="text-indigo-300" />
                    {item}
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28, rotateX: 8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
              className="relative"
            >
              <div className="absolute -inset-6 rounded-[2.75rem] bg-indigo-400/10 blur-3xl" />
              <div className="relative rounded-[2.25rem] border border-white/10 bg-white/[0.06] p-4 shadow-2xl shadow-slate-950/35 backdrop-blur-xl">
                <div className="rounded-[1.75rem] bg-white p-5 text-slate-950">
                  <div className="rounded-[1.4rem] bg-[radial-gradient(circle_at_top_left,rgba(129,140,248,0.24),transparent_32%),linear-gradient(135deg,#eef2ff,#ffffff,#dcfce7)] p-5">
                    <div className="rounded-3xl border border-white/80 bg-white/85 p-5 shadow-2xl shadow-indigo-950/10 backdrop-blur">
                      <p className="text-sm font-semibold text-indigo-700">Preview Dashboard</p>
                      <h3 className="mt-3 text-2xl font-semibold">Ringkasan Bisnis</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        Order aktif, total omzet, pelanggan, dan status pesanan ditampilkan dalam tampilan ringkas.
                      </p>
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        {["Order masuk", "Pelanggan", "Omzet", "Status"].map((item) => (
                          <div key={item} className="rounded-2xl bg-white p-4 shadow-lg shadow-slate-200/60">
                            <CheckCircle2 className="mb-3 text-indigo-600" size={19} />
                            <p className="text-sm font-medium">{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                      <ShoppingCart className="mb-3 text-slate-700" size={20} />
                      <p className="text-sm font-semibold">6 order demo</p>
                      <p className="mt-1 text-xs text-slate-500">Bisa diganti data client</p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                      <BarChart3 className="mb-3 text-slate-700" size={20} />
                      <p className="text-sm font-semibold">Grafik sederhana</p>
                      <p className="mt-1 text-xs text-slate-500">Untuk membaca performa bisnis</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="relative z-10 mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["Fokus", "Sistem Internal", "Dibuat untuk bisnis yang butuh pencatatan order, status, pelanggan, atau laporan sederhana."],
            ["Tujuan", "Data Lebih Rapi", "Admin dapat melihat ringkasan operasional tanpa harus membuka banyak chat atau spreadsheet."],
            ["Brand", "Demo by NoTech", "Contoh dashboard ini dibuat sebagai bagian dari portofolio NoTech Digital Studio."],
          ].map(([label, title, description]) => (
            <motion.div whileHover={{ y: -6 }} key={title} className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 shadow-xl shadow-slate-950/20 backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">{label}</p>
              <h2 className="mt-4 text-2xl font-semibold text-white">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-400">{description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <section className="relative z-10 border-y border-white/10 bg-white/[0.03]">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:px-10 lg:grid-cols-[0.78fr_1.22fr] lg:px-12"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">Masalah yang diselesaikan</p>
            <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Data operasional lebih rapi daripada chat dan spreadsheet manual.</h2>
            <p className="mt-5 text-sm leading-7 text-slate-400">Demo ini menunjukkan bahwa NoTech juga bisa membuat web app internal, bukan hanya website tampilan depan.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((item) => (
              <motion.div whileHover={{ y: -6 }} key={item} className="rounded-[2rem] border border-white/10 bg-slate-950/55 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur">
                <Database className="mb-5 text-indigo-300" size={21} />
                <p className="text-sm leading-7 text-slate-300">{item}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="dashboard" className="relative z-10 bg-white py-20 text-slate-950">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-700">Dashboard</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">Contoh dashboard admin sederhana</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Demo ini masih memakai data statis. Untuk versi client, data bisa disimpan di database dan dikelola dari halaman admin.
            </p>
          </motion.div>

          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              [ShoppingCart, "Total Order", orders.length, "+12% dari minggu lalu"],
              [WalletCards, "Omzet", formatCurrency(totalRevenue), "Order batal tidak dihitung"],
              [PackageCheck, "Selesai", completedOrders, "Pesanan selesai"],
              [Clock3, "Aktif", activeOrders, "Menunggu & diproses"],
            ].map(([Icon, label, value, note]) => (
              <motion.div variants={fadeUp} whileHover={{ y: -8 }} key={label} className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:shadow-2xl hover:shadow-indigo-950/10">
                <Icon className="mb-5 text-indigo-600" size={24} />
                <p className="text-sm text-slate-500">{label}</p>
                <p className="mt-2 text-3xl font-semibold">{value}</p>
                <p className="mt-2 text-xs text-slate-500">{note}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold">Performa Bulanan</h3>
                  <p className="mt-1 text-sm text-slate-500">Contoh grafik order masuk</p>
                </div>
                <TrendingUp className="text-indigo-600" size={22} />
              </div>
              <div className="flex h-72 items-end gap-3 rounded-3xl bg-white p-5 shadow-inner">
                {monthlyData.map((item) => (
                  <div key={item.month} className="flex h-full flex-1 flex-col justify-end gap-3">
                    <div className="flex flex-1 items-end">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${(item.value / maxChartValue) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="w-full rounded-t-2xl bg-indigo-500 shadow-lg shadow-indigo-300/40"
                      />
                    </div>
                    <p className="text-center text-xs text-slate-500">{item.month}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-xl font-semibold">Data Order</h3>
                  <p className="mt-1 text-sm text-slate-500">Cari dan filter status pesanan</p>
                </div>
                <button className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-600">
                  <Download size={16} />
                  Export
                </button>
              </div>

              <div className="mb-5 grid gap-3 md:grid-cols-[1fr_0.8fr]">
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                  <Search size={18} className="text-slate-500" />
                  <input
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Cari order, pelanggan, produk..."
                    className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                  />
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                  <Filter size={18} className="text-slate-500" />
                  <select
                    value={statusFilter}
                    onChange={(event) => setStatusFilter(event.target.value)}
                    className="w-full bg-transparent text-sm outline-none"
                  >
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                {filteredOrders.map((order) => (
                  <motion.div whileHover={{ x: 4 }} key={order.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-semibold">{order.id}</p>
                          <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyle[order.status]}`}>{order.status}</span>
                        </div>
                        <p className="mt-2 text-sm text-slate-600">{order.customer}</p>
                        <p className="mt-1 text-xs text-slate-500">{order.product} • {order.date}</p>
                      </div>
                      <p className="font-semibold">{formatCurrency(order.amount)}</p>
                    </div>
                  </motion.div>
                ))}
                {filteredOrders.length === 0 && (
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
                    Data tidak ditemukan.
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-10 px-6 py-20 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:px-12">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">Target Client</p>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Cocok untuk bisnis yang mulai butuh sistem internal.</h2>
          <p className="mt-5 text-sm leading-7 text-slate-400">Dashboard seperti ini bisa menjadi pintu masuk untuk project web app dengan nilai lebih tinggi.</p>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2">
          {useCases.map((item) => (
            <motion.div whileHover={{ x: 6 }} key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.055] p-4 text-sm text-slate-300 backdrop-blur">
              <CheckCircle2 size={17} className="text-indigo-300" />
              {item}
            </motion.div>
          ))}
        </div>
      </section>

      <section className="relative z-10 border-y border-white/10 bg-white/[0.03] py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:px-12">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">Fitur Lanjutan</p>
            <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">Bisa dikembangkan menjadi sistem bisnis yang lebih lengkap.</h2>
            <p className="mt-5 text-sm leading-7 text-slate-400">Demo ini menunjukkan tampilan awal. Untuk project client, fitur dapat ditambah sesuai kebutuhan operasional.</p>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2">
            {futureFeatures.map((item) => (
              <motion.div whileHover={{ x: 6 }} key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/55 p-4 text-sm text-slate-300 backdrop-blur">
                <CheckCircle2 size={17} className="text-indigo-300" />
                {item}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 bg-white py-20 text-slate-950">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:px-12">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-700">FAQ</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">Pertanyaan umum calon client</h2>
          </motion.div>
          <div className="space-y-4">
            {faq.map((item) => (
              <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} key={item.q} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="font-semibold">{item.q}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="overflow-hidden rounded-[2.25rem] border border-indigo-200/30 bg-indigo-400 p-8 text-slate-950 shadow-[0_0_80px_rgba(129,140,248,0.22)] md:p-10 lg:p-12"
        >
          <div className="grid gap-8 lg:grid-cols-[1fr_0.48fr] lg:items-center">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm text-indigo-100">
                <Zap size={16} />
                Web app internal untuk bisnis
              </div>
              <h2 className="text-3xl font-semibold md:text-4xl">Butuh dashboard untuk mencatat order, stok, atau data pelanggan?</h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-800 md:text-base">
                Dashboard seperti ini bisa dibuat khusus untuk kebutuhan bisnis: order, booking, inventory, customer service, laporan, atau sistem internal sederhana.
              </p>
            </div>
            <a href={buildWhatsappLink("Halo, saya ingin membuat dashboard admin.")} className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
              Chat WhatsApp
              <MessageCircle size={17} />
            </a>
          </div>
        </motion.div>
      </section>

      <footer className="relative z-10 border-t border-white/10 px-6 py-8 text-sm text-slate-500 md:px-10 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 md:flex-row md:items-center">
          <p>© 2026 AdminFlow. Demo Dashboard Admin.</p>
          <div className="flex items-center gap-2 text-slate-400">
            <Sparkles size={16} />
            Demo by NoTech Digital Studio
          </div>
        </div>
      </footer>
    </main>
  );
}
