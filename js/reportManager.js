// === SIMPAN / UPDATE LAPORAN ===
function saveReports() {
  localStorage.setItem("reports", JSON.stringify(reports));
}

// === TAMBAH LAPORAN BARU ===
function addReport() {
  const report = {
    id: Date.now().toString(),
    title: document.getElementById("judul").value,
    category: document.getElementById("kategori").value,
    description: document.getElementById("deskripsi").value,
    location: document.getElementById("lokasi").value,
    kecamatan: document.getElementById("kecamatan").value,
    kelurahan: document.getElementById("kelurahan").value,
    name: document.getElementById("nama").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("telepon").value,
    status: "pending",
    createdAt: new Date().toISOString(),
    coordinates: null,
  };

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        report.coordinates = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
        report.location = `${pos.coords.latitude.toFixed(
          5
        )}, ${pos.coords.longitude.toFixed(5)}`;

        reports.unshift(report);
        saveReports();
        renderReports();
        updateStatus();
        closeModal();
        alert("Laporan berhasil ditambahkan!");
      },
      (err) => console.warn("Gagal ambil lokasi", err.message)
    );
  } else {
    alert("Browser Anda tidak mendukung Geolocation.");
  }
}

// === HAPUS LAPORAN ===
function deleteReport(id) {
  const yakin = confirm("Yakin mau menghapus laporan ini?");
  if (yakin) {
    reports = reports.filter((report) => report.id !== id);
    saveReports();
    renderReports();
    updateStatus();
  }
}

// === FILTER LAPORAN ===
function filterReports(keyword) {
  keyword = keyword.toLowerCase();
  return reports.filter((report) =>
    [report.title, report.category, report.description, report.location]
      .join(" ")
      .toLowerCase()
      .includes(keyword)
  );
}
