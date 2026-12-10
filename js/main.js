// Nomor WhatsApp (format internasional tanpa +)
const WA_NUMBER = "6282183001690";

// Daftar layanan. Ubah/tambah sesuai yang benar-benar Anda tawarkan.
const services = [
  {
    name: "Company Profile",
    description: "Website resmi untuk memperkenalkan bisnis Anda secara profesional.",
    features: ["Desain modern & responsif", "Halaman tentang, layanan, kontak", "Tombol WhatsApp"]
  },
  {
    name: "Landing Page",
    description: "Satu halaman yang fokus untuk promosi produk atau jasa.",
    features: ["Tampilan menarik", "Fokus ke ajakan bertindak", "Cepat dimuat"]
  },
  {
    name: "Toko Online",
    description: "Website jualan lengkap dengan katalog produk dan pemesanan.",
    features: ["Katalog produk", "Pemesanan via WhatsApp / sistem", "Bisa dikembangkan"]
  },
  {
    name: "Aplikasi Web Custom",
    description: "Sistem web sesuai kebutuhan khusus bisnis Anda.",
    features: ["Login & database", "Dashboard", "Disesuaikan kebutuhan"]
  },
  {
    name: "Redesign Website",
    description: "Perbarui website lama agar lebih modern dan mudah dipakai.",
    features: ["Tampilan baru", "Perbaikan kecepatan", "Responsif di HP"]
  },
  {
    name: "Perawatan & Pendampingan",
    description: "Bantuan pembaruan dan perbaikan setelah website online.",
    features: ["Update konten", "Perbaikan masalah", "Konsultasi lanjutan"]
  }
];

// Menampilkan kartu layanan
const serviceList = document.getElementById("serviceList");
services.forEach(function (s) {
  const card = document.createElement("div");
  card.className = "card reveal";
  const features = s.features.map(function (f) { return "<li>" + f + "</li>"; }).join("");
  card.innerHTML =
    "<h3>" + s.name + "</h3>" +
    "<p>" + s.description + "</p>" +
    '<ul class="features">' + features + "</ul>";
  serviceList.appendChild(card);
});

// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
menuToggle.addEventListener("click", function () {
  navMenu.classList.toggle("open");
});
navMenu.querySelectorAll("a").forEach(function (a) {
  a.addEventListener("click", function () { navMenu.classList.remove("open"); });
});

// Navbar berubah saat scroll
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", function () {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

// Animasi muncul saat di-scroll
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(function (el) { observer.observe(el); });

// Form kontak -> WhatsApp
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message").value.trim();
  const text = "Halo BlackHard, saya " + name + ". " + message;
  window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text), "_blank");
});

// Tahun footer
document.getElementById("year").textContent = new Date().getFullYear();
