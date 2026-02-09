const daftarMobil = ["Merah", "Putih", "Merah", "Hitam", "Merah"];
let jumlahMobilMerah = 0;
for (let i= 0; i < daftarMobil.length; i++){
    if (daftarMobil[i] === "Merah") {
        jumlahMobilMerah = jumlahMobilMerah + 1;
    }
}
console.log("Jumlah mobil merah ada: " + jumlahMobilMerah);
