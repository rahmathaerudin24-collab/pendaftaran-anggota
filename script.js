const form = document.getElementById("registrationForm");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

const validators = {
  nama: value => value.trim().length >= 3 ? "" : "Nama wajib diisi (minimal 3 karakter).",
  nim: value => value.trim() ? "" : "NIM wajib diisi.",
  email: value => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? "" : "Masukkan alamat email dengan format yang benar.",
  prodi: value => value ? "" : "Silakan pilih program studi.",
  alasan: value => value.trim().length >= 10 ? "" : "Alasan wajib diisi (minimal 10 karakter)."
};

function validateField(field) {
  const error = validators[field.name](field.value);
  const errorElement = document.getElementById(`${field.name}Error`);
  errorElement.textContent = error;
  field.classList.toggle("invalid", Boolean(error));
  field.setAttribute("aria-invalid", String(Boolean(error)));
  return !error;
}

Object.keys(validators).forEach(name => {
  const field = form.elements[name];
  field.addEventListener("input", () => validateField(field));
  field.addEventListener("change", () => validateField(field));
});

form.addEventListener("submit", event => {
  event.preventDefault();
  const fields = Object.keys(validators).map(name => form.elements[name]);
  const isValid = fields.map(validateField).every(Boolean);
  const message = document.getElementById("formMessage");

  if (!isValid) {
    message.className = "form-message error";
    message.textContent = "Periksa kembali data. Masih ada kolom yang belum benar.";
    form.querySelector(".invalid")?.focus();
    return;
  }

  const registration = {
    nama: form.elements.nama.value.trim(),
    nim: form.elements.nim.value.trim(),
    email: form.elements.email.value.trim(),
    prodi: form.elements.prodi.value,
    alasan: form.elements.alasan.value.trim(),
    tanggalDaftar: new Date().toLocaleString("id-ID")
  };

  // Demo front-end: simpan data pada browser yang sedang digunakan.
  const registrations = JSON.parse(localStorage.getItem("himasiRegistrations") || "[]");
  registrations.push(registration);
  localStorage.setItem("himasiRegistrations", JSON.stringify(registrations));

  message.className = "form-message success";
  message.textContent = `Pendaftaran berhasil dikirim, ${registration.nama}! Data tersimpan pada browser ini.`;
  form.reset();
  fields.forEach(field => {
    field.classList.remove("invalid");
    field.setAttribute("aria-invalid", "false");
    document.getElementById(`${field.name}Error`).textContent = "";
  });
});
