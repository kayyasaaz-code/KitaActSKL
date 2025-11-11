// kategori
const CATEGORY_TEXT = {
  jalan: "Jalan & Infrastruktur",
  kebersihan: "Kebersihan",
  lampu: "Lampu Jalan",
  drainase: "Drainase",
  fasilitas: "Fasilitas Umum",
  lainnya: "Lainnya",
};

const STATUS_TEXT = {
  pending: "Menunggu",
  proses: "Diproses",
  resolved: "Selesai",
};
const CATEGORY_TEXT2 = {
  infrastruktur: "Infrastruktur",
  lingkungan: "Lingkungan",
  pelayanan: "Pelayanan Publik",
  keamanan: "Keamanan",
  lainnya: "Lainnya",
};

const CATEGORY_COLORS = {
  Infrastruktur: "#06b6d4",
  Lingkungan: "#22c55e",
  "Pelayanan Publik": "#f59e0b",
  Keamanan: "#ef4444",
  Lainnya: "#a855f7",
};

let reports = JSON.parse(localStorage.getItem("reports")) || [];
