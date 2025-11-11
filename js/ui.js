// === RENDER SEMUA LAPORAN ===
function renderReports(list = reports) {
  const container = document.getElementById("reportsList");
  container.innerHTML = "";

  list.forEach((report) => {
    const card = document.createElement("div");
    card.className = "report-card";

    const statusText = STATUS_TEXT[report.status];
    const statusClass = statusText.toLowerCase().replace(/\s/g, "");

    card.innerHTML = `
      <div class="report-header">
        <h3 class="report-title">${report.title}</h3>
        <span class="report-status status">
          <span class="status-dot ${statusClass}"></span> 
          ${statusText}
        </span>
      </div>

      <span class="report-category">${CATEGORY_TEXT[report.category]}</span>
      <p class="report-desc">${report.description.substring(0, 80)}...</p>

      <div class="report-meta">
        <div class="report-location">
          <i class="ri-map-pin-line"></i>
          <span>${report.location}</span>
        </div>
        <span>${report.createdAt.split("T")[0]}</span>
      </div>

      <div class="report-actions">
        <button class="btn-action btn-detail" data-id="${report.id}">
          <i class="ri-eye-line"></i> Detail
        </button>
        <button class="btn-action btn-delete" data-id="${report.id}">
          <i class="ri-delete-bin-line"></i> Hapus
        </button>
      </div>
    `;

    container.appendChild(card);
  });
}

// === UPDATE STATISTIK ===
function updateStatus() {
  document.getElementById("stat-total").textContent = reports.length;
  document.getElementById("stat-pending").textContent = reports.filter(
    (r) => r.status === "pending"
  ).length;
  document.getElementById("stat-progress").textContent = reports.filter(
    (r) => r.status === "progress"
  ).length;
  document.getElementById("stat-resolved").textContent = reports.filter(
    (r) => r.status === "resolved"
  ).length;
}

// === MODAL TAMBAH ===
const modal = document.getElementById("modalTambah");
const form = document.getElementById("addForm");

function openModal() {
  modal.style.display = "flex";
}
function closeModal() {
  modal.style.display = "none";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  addReport();
});

// === MODAL DETAIL ===
function openDetailModal(report) {
  document.getElementById("detailJudul").textContent = report.title;
  document.getElementById("detailKategori").textContent =
    CATEGORY_TEXT[report.category];
  document.getElementById("detailDeskripsi").textContent = report.description;
  document.getElementById("detailLokasi").textContent = report.location;
  document.getElementById("detailKecamatan").textContent = report.kecamatan;
  document.getElementById("detailKelurahan").textContent = report.kelurahan;
  document.getElementById("detailNama").textContent = report.name;
  document.getElementById("detailEmail").textContent = report.email;
  document.getElementById("detailTelepon").textContent = report.phone;
  document.getElementById("modalDetail").style.display = "flex";
}

function closeDetailModal() {
  document.getElementById("modalDetail").style.display = "none";
}

window.addEventListener("click", (e) => {
  if (e.target === document.getElementById("modalDetail")) closeDetailModal();
});

// === INTERAKSI ===
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-detail")) {
    const id = e.target.getAttribute("data-id");
    const report = reports.find((r) => r.id == id);
    if (report) openDetailModal(report);
  }
  if (e.target.classList.contains("btn-delete")) {
    const id = e.target.getAttribute("data-id");
    deleteReport(id);
  }
});

// === SEARCH ===
document.addEventListener("DOMContentLoaded", () => {
  renderReports();
  updateStatus();

  const searchInput = document.getElementById("searchInput");
  searchInput.addEventListener("input", (e) => {
    const keyword = e.target.value;
    const filtered = filterReports(keyword);
    renderReports(filtered);
  });

  renderCategoryChart();
});

// === NAVBAR OVERLAY ===
const hamburger = document.getElementById("hamburger");
const navOverlay = document.getElementById("navOverlay");
const closeBtn = document.getElementById("closeBtn");
const overlayLinks = document.querySelectorAll(".overlay-menu a");

hamburger.addEventListener("click", () => {
  const active = hamburger.classList.toggle("active");
  navOverlay.classList.toggle("active", active);
  document.body.style.overflow = active ? "hidden" : "";
});

closeBtn.addEventListener("click", () => {
  navOverlay.classList.remove("active");
  hamburger.classList.remove("active");
  document.body.style.overflow = "";
});

overlayLinks.forEach((link) =>
  link.addEventListener("click", () => {
    navOverlay.classList.remove("active");
    hamburger.classList.remove("active");
    document.body.style.overflow = "";
  })
);

function renderCategoryChart() {
  const ctx = document.getElementById("categoryChart");
  if (!ctx) return;

  const data = getCategoryDistribution();
  const labels = Object.keys(data);
  const values = Object.values(data);
  const colors = labels.map((label) => CATEGORY_COLORS[label]);

  // === CEK DULU APAKAH CHART SUDAH ADA & VALID ===
  if (
    window.categoryChart &&
    window.categoryChart.data &&
    window.categoryChart.data.datasets.length
  ) {
    window.categoryChart.data.labels = labels;
    window.categoryChart.data.datasets[0].data = values;
    window.categoryChart.update();
    return;
  }

  // === BUAT BARU ===
  window.categoryChart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels,
      datasets: [
        {
          data: values,
          backgroundColor: colors,
          borderWidth: 0,
          hoverOffset: 12,
          cutout: "70%",
        },
      ],
    },
    options: {
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "#1e293b",
          borderColor: "#06b6d4",
          borderWidth: 1,
          titleColor: "#fff",
          bodyColor: "#fff",
          displayColors: false,
          padding: 10,
        },
      },
      animation: {
        animateScale: true,
        animateRotate: true,
      },
    },
  });
}
