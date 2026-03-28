// function cityExplorer() {
//     return {
//         cities: [],
//         selectedCity: null,
//
//         async init() {
//             try {
//                 // Jika di Sijetet, ganti URL ini dengan URL Raw GitHub kamu atau path lokal
//                 const response = await fetch('data.json');
//                 if (!response.ok) throw new Error('Gagal memuat data kota');
//                 this.cities = await response.json();
//                 console.log('93 Kota berhasil dimuat!');
//             } catch (error) {
//                 console.error('Error:', error);
//                 // Fallback jika file tidak ditemukan
//                 this.cities = [
//                     {nama: "Error", x: "50%", y: "50%", deskripsi: "Data gagal dimuat."}
//                 ];
//             }
//         }
//     }
// }
//
//
// // Tambahkan ini di dalam init() atau secara terpisah untuk sementara
// document.querySelector('img').addEventListener('click', function (e) {
//     const rect = e.target.getBoundingClientRect();
//     const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(2);
//     const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(2);
//     console.log(`Koordinat baru: "x": "${x}%", "y": "${y}%"`);
//     alert(`Copy ini ke JSON: "x": "${x}%", "y": "${y}%"`);
// });