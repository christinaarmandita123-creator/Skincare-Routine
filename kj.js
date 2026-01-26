document.getElementById("formSkincare").addEventListener("submit", function(e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value;
  const gender = document.getElementById("gender").value;
  const kulit = document.getElementById("kulit").value;
  const waktu = document.getElementById("waktu").value;

  let tutorial = "";
  let produk = "";

  tutorial = `
  1. Cuci muka <br>
  2. Gunakan toner <br>
  3. Pakai serum <br>
  4. Gunakan moisturizer <br>
  5. Sunscreen (pagi hari)
  `;

  if (kulit === "Berminyak") {
    produk = "Facial wash oil control, toner ringan, sunscreen gel.";
  } else if (kulit === "Kering") {
    produk = "Cleanser lembut, toner hydrating, moisturizer tebal.";
  } else if (kulit === "Sensitif") {
    produk = "Produk tanpa alkohol dan parfum.";
  } else {
    produk = "Skincare seimbang untuk semua area wajah.";
  }

  document.getElementById("output").innerHTML = `
    <strong>Halo ${nama}!</strong><br><br>
    <b>Tutorial Skincare:</b><br>${tutorial}<br>
    <b>Rekomendasi Produk:</b><br>${produk}<br><br>
    <b>Pengingat:</b> Skincare pukul ${waktu}
  `;
});