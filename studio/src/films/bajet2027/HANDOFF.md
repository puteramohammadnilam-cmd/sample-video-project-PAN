# Serahan produksi · bajet2027

Pakej ini mengandungi tiga fasa dalam brief PAKSI: penyelidikan, skrip dan spesifikasi visual. Sudut yang diluluskan ialah cara membaca jumlah Belanjawan 2027 dengan anggaran 2026 sebagai pembanding prapembentangan. Tarikh versi: 8 Oktober 2026. Sasaran: 3:00. Aksen: kuning #C8B400.

## Fail utama dalam folder projek

| Kegunaan | Laluan dari paksi news project |
|---|---|
| Fakta dan sumber penuh | research/bajet2027_facts.md |
| Sudut cerita | research/bajet2027_angle.md |
| Skrip yang diluluskan | studio/src/films/bajet2027/script.json |
| Sebutan | studio/src/films/bajet2027/lexicon.json |
| Anggaran suara | studio/src/films/bajet2027/timing.md |
| Pelan visual | studio/src/films/bajet2027/shots.md |
| Spesifikasi dan sumber data | studio/public/bajet2027/DATA_SPEC.md |
| Kapsyen penerbitan | studio/src/films/bajet2027/post.txt |
| QA | studio/src/films/bajet2027/QA.md |

CSV dan JSON sokongan berada bersama DATA_SPEC.md. image_prompts.json kosong kerana objek dan carta menggunakan vektor asal. Pakej ZIP mengekalkan struktur folder paksi news project.

## Urutan produksi

1. Semak baris volatile j1, j2, j3, b1 dan b2 pada hari siaran. Selepas pembentangan, ubah ayat jadual dan status dokumen jika sudah lapuk. Jika angka 2027 dimasukkan, sahkan dokumen akhir dan takrif sebelum menggantikan data.
2. Bina serta daftarkan komposisi baharu bagi slug bajet2027 dalam sistem produksi. Pakej ini belum mendaftarkan komposisi atau mengubah renderer filem terdahulu.
3. Jana naratif Zain pada kelajuan 1.15 daripada speak, menggunakan lexicon. Dengar sebutan setiap baris. Ambil tempoh sebenar audio untuk mengikat shot kepada id baris.
4. Render objek dan carta mengikut shots.md serta DATA_SPEC.md. Kekalkan sumber, unit dan tarikh pada skrin. Paparkan pendedahan AI tepat lima saat pertama. Jangan tambah jeda bab kepada gapAfter yang sudah lengkap.
5. Semak hasil sebenar melalui QA.md. Selepas semakan fakta dan produksi, gunakan post.txt dengan masa semakan yang masih sah.

Penyelidikan, skrip, data dan spesifikasi siap. Rakaman suara, komposisi serta render belum dijalankan. Tiada kredit penjanaan suara atau imej digunakan oleh pakej ini.
