# Pelan visual · bajet2027

Versi prapembentangan, 8 Oktober 2026. Sasaran 3:00. Ikut urutan dan kapsyen dalam script.json. Semua angka kewangan ialah anggaran 2026. Angka Belanjawan 2027 belum digunakan.

| Line ids | Chapter | Layer | What is on screen | Data needed | Accent use |
|---|---|---|---|---|---|
| k1 to k2 | KOTAK | Objek garis dan unit | Kotak garis putih muncul di tengah. Label terus: “Satu kotak mewakili RM1 bilion” dan “Unit grafik · pembanding anggaran 2026”. Kamera mendekat perlahan. Pendedahan AI kekal selama lima saat pertama. | Unit grafik PAKSI, 8 Okt 2026; pendedahan tepat di bawah. | Satu kotak kuning selepas nilai disebut. |
| k3 | KOTAK | Kad rujukan | Garis kotak memanjang menjadi bingkai kad “Belanjawan 2026 · anggaran”. Baris kecil “MOF · dibentang 10 Okt 2025”. | events.csv, budget2026_tabled; sources.json, S_APPROVAL2026. | Tiada kuantiti baharu; garis kembali putih. |
| j1 to j2 | JADUAL | Kalendar dan jam | Bingkai berkembang menjadi kalendar Oktober 2026. Satu hari berlabel penuh “9 Oktober 2026 · dijadualkan”. Jam bertulis “3.30 petang MYT”. Tarikh semakan daripada script.json kekal kelihatan. | events.csv, budget2027_scheduled; S_PORTAL. | Tarikh dan waktu terpilih sahaja. |
| j3 | JADUAL | Kad peranan | Kalendar bergeser perlahan. Kad teks “Perdana Menteri dan Menteri Kewangan” muncul bersama “Pembentangan di Parlimen · dijadualkan”. | S_PORTAL; source j3. | Tiada aksen pada peranan. |
| u1 | JUMLAH | Carta kotak jumlah utama | Bingkai mengembang menjadi kelompok unit. Label terus “RM470 bilion · jumlah infografik” dan “Anggaran 2026”. Kotak dibentuk beransur, tanpa pembilang yang memaparkan angka sementara. | headline_components_2026.csv; S_INFO2026. | Kelompok jumlah yang sedang diperkenalkan. |
| u2 to u3 | JUMLAH | Carta kotak komponen | Kelompok berpisah melalui gerakan berterusan menjadi lima bahagian dengan nama dan nilai terus: mengurus RM338.2 bilion, pembangunan RM81 bilion, GLIC RM30 bilion, awam swasta RM10 bilion, badan berkanun Persekutuan dan syarikat MKD RM10.8 bilion. Label “Anggaran 2026 · angka infografik”. | Lima baris headline_components_2026.csv; S_INFO2026. | Bahagian yang disebut diserlahkan satu demi satu. |
| u4 to u5 | JUMLAH | Carta skop Persekutuan | Kamera menjejak bahagian mengurus dan pembangunan. Tiga komponen pelaburan memudar. Kad sumber bertukar kepada Tinjauan Fiskal melalui pudar. Label “RM419.2 bilion · dibundarkan” dan “Mengurus serta pembangunan kasar · anggaran 2026”. Geometri menggunakan RM419.202 bilion. | federal_totals_2026.csv, fiscal_core; S_FISCAL2026. | Jumlah Persekutuan yang sedang dihuraikan. |
| u6 to u8 | JUMLAH | Carta perbandingan dan simpanan | Jumlah Persekutuan kekal kelabu. Dua kotak baharu bergerak ke hujungnya, berlabel “Simpanan Luar Jangka · RM2 bilion”. Label kedua “RM421.2 bilion · dibundarkan · Anggaran Persekutuan 2026”. Pada hujung u8, kedua takrif kekal berlabel terus. | federal_totals_2026.csv, fiscal_core, contingency, estimates_total; S_FISCAL2026 dan S_EST2026. | Dua kotak Simpanan Luar Jangka sahaja. |
| m1 | MENGURUS | Grid mengurus | Kamera mendekati kelompok mengurus. Label “RM338.2 bilion · dibundarkan” dan “Anggaran mengurus 2026”. Grid menggunakan RM338.202 bilion. | operating_components_2026.csv; S_STAT2026. | Kelompok mengurus ketika jumlah diperkenalkan. |
| m2 to m3 | MENGURUS | Grid terpilih dan bahagian | Grid kembali kelabu, kemudian emolumen dan khidmat hutang diserlahkan. Label terus “Emolumen · RM109.366 bilion” dan “Khidmat hutang · RM58.300 bilion”. Nilai “49.6% daripada perbelanjaan mengurus 2026” muncul. | operating_components_2026.csv, own_count.json; S_STAT2026; kiraan PAKSI. | Dua komponen terpilih serta peratusnya. |
| m4 to m5 | MENGURUS | Jadual dan nota status | Grid merenggang menjadi sepuluh baris komponen. Nama dilekatkan pada baris, dengan nilai RM juta seperti DATA_SPEC.md. Emolumen dan khidmat hutang kekal mudah dikesan. Nota “Anggaran belanjawan 2026 · tidak termasuk langkah Belanjawan 2026”. | Sepuluh baris operating_components_2026.csv; S_STAT2026, Jadual 3.1, hlm. 204. | Dua baris terpilih sahaja; baris lain kelabu. |
| p1 to p3 | KELULUSAN | Garis masa tarikh | Baris jadual berubah menjadi tiga kad bersambung. “Dibentang · 10 Oktober 2025”, “Diluluskan Parlimen · 15 Disember 2025”, “Diwartakan · 31 Disember 2025”. Kepala “Belanjawan 2026”. Kad muncul mengikut naratif. | events.csv, tiga peristiwa 2026; S_APPROVAL2026. | Tarikh peristiwa yang sedang disebut. |
| p4 | KELULUSAN | Garis masa proses | Kamera berundur perlahan sehingga ketiga kad dan tarikh terlihat serentak. Jangan menggunakan jarak kad untuk mewakili selang hari. | events.csv; S_APPROVAL2026, dikemas kini 2 Jan 2026. | Tiada tarikh dipilih; semua kembali putih atau kelabu. |
| b1 to b2 | BELUM DITEMUI | Kad pemerhatian portal | Dua kad teks “Ucapan” dan “Perbelanjaan” muncul melalui pudar. Setiap kad menyatakan “Dokumen 2026 dipaparkan”. Kepala “Dokumen akhir 2027 belum ditemui pada halaman yang dibaca”. Masa semakan 8 Okt 2026, 20:35 MYT mengikuti script.json. | publication_status.json; S_SPEECHPAGE dan S_EXPENDPAGE. | Tiada kuantiti kewangan baharu. |
| b3 to b4 | BELUM DITEMUI | Bingkai dokumen dan takrif | Dua kad mengecil menjadi bingkai dokumen kosong. Teks ringkas “Rujuk dokumen akhir” dan “Padankan takrif jumlah”. Tiada nilai kosong diganti dengan sifar. | publication_status.json; kaedah PAKSI dalam fact file. | Tiada aksen. |
| b5 | BELUM DITEMUI | Kembali ke objek | Bingkai menyusut menjadi kotak pembukaan. Label “Satu kotak mewakili RM1 bilion” dan “Pembanding anggaran 2026”. Akhiri pada kedudukan dan saiz kotak awal supaya gelung tenang. | Unit grafik PAKSI, 8 Okt 2026. | Satu kotak kuning, sama seperti pembukaan. |

## Paparan dan gerakan

Kanvas menegak 1080 × 1920. Latar #050505. Putih dan kelabu ialah warna neutral. Satu warna aksen sahaja, kuning #C8B400, untuk kuantiti yang sedang diterangkan. Sumber dan tarikh kekal kelabu.

Kapsyen menggunakan text tepat daripada script.json, sans putih, berpusat di bahagian bawah. Label bab mono huruf besar di kiri atas. source daripada baris semasa diletakkan di bawah label bab. Jika dua dokumen dibandingkan, tambah sumber setiap jumlah pada label carta masing-masing. Jangan hilangkan sumber pertama semasa sumber kedua muncul.

Letakkan kapsyen, label angka, tarikh dan sumber dalam kawasan tengah yang selamat daripada kawalan aplikasi. Mulakan kapsyen pada saiz 44 piksel, maksimum dua baris. Baris u3 boleh menggunakan 40 piksel dan pecahan selepas koma. Uji muat teks pada render sebenar sebelum siaran. Pendedahan mempunyai ruang sendiri di atas kapsyen.

Satu perjalanan kamera perlahan mengikat semua bab. Bentuk bertukar melalui perubahan saiz, susunan, gerakan dan pudar. Tiada potongan keras. Label angka muncul terus pada tanda carta, tanpa petunjuk warna berasingan. Gunakan objek vektor asal PAKSI, bukan tangkap layar dokumen berserta logo.

## Ketepatan kotak

Satu kotak penuh mewakili RM1 bilion. Kotak pecahan dipotong mengikut bahagian lebarnya, dengan garis di pinggir sebenar pecahan. Jangan melukis bingkai penuh bagi kotak yang hanya membawa sebahagian nilai. Lima kelompok infografik membawa jumlah 470 unit nilai; kotak pecahan tidak boleh dikira sebagai unit penuh.

Perbandingan Persekutuan menggunakan nilai tepat RM419.202 bilion dan RM421.202 bilion. Kedua-duanya mempunyai pecahan hujung yang sama. Perbezaan ialah dua kotak penuh. Label naratif RM419.2 bilion dan RM421.2 bilion ditanda “dibundarkan”. Peratus mengurus menggunakan nilai tepat Jadual 3.1, bukan jumlah yang sudah dibundarkan.

Angka tahun, tarikh dan waktu diberi makna melalui label penuh. Semua angka wang menunjukkan RM dan bilion atau juta. Peratus menyatakan penyebutnya. Label “Anggaran 2026” kekal bersama carta. Setiap angka mempunyai sumber dokumen dan tarikh rujukan yang kelihatan.

## Pendedahan wajib

Paparkan teks ini dari awal video hingga cukup lima saat, termasuk ruang pembukaan sebelum suara:

“Video ini dihasilkan dengan bantuan sistem kecerdasan buatan. PAKSI bertanggungjawab atas maklumat yang dipaparkan.”

Teks ini tidak dibaca dalam naratif. Tamat melalui pudar selepas lima saat. Jangan memendekkan tempohnya apabila masa suara berubah.

## Masa dan serahan

timeline_estimate.csv ialah panduan anggaran sahaja. Ikat visual kepada id baris. Selepas rakaman, gunakan tempoh audio sebenar untuk setiap baris. gapAfter sudah mengandungi jeda bab; jangan menambah jeda itu lagi. Anggaran keseluruhan 178.81 saat merangkumi ruang pembukaan 1.40 saat dan penutup 2.50 saat.

Tiada aset imej diperlukan. image_prompts.json ialah senarai kosong kerana semua objek dan carta dibina sebagai vektor. Rakaman suara, komposisi baharu dan render diserahkan kepada sistem produksi.
