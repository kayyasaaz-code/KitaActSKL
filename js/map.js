/**map terdiri dari 2 layer*/
// layer 1 - peta
// 2 = marker

let map;
let marker = [];

// melakukan inisialisasi map / menampilkan map
function initMap() {
  map = L.map("map").setView([-6.2, 106.8], 13);

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);

  renderMapMarkers();
}

// menambahkan marker
function renderMapMarkers() {
  if (!map) return;

  reports.forEach((r) => {
    const marker = L.marker([r.coordinates.lat, r.coordinates.lng])
      .addTo(map)
      .bindPopup(`<b>${r.title}</b>`)
      .openPopup();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initMap();
  renderReports();
});
