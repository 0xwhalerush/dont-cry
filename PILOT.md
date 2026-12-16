# Dont Cry — Rencana Pilot Data Real

Swipe. Settle. Pay. Versi pilot: orang beneran, utang beneran, duit beneran —
tapi kecil, terkendali, dan legal sejak hari pertama.

> Catatan: ini rencana operasional, bukan nasihat hukum. Sebelum uang pertama
> bergerak, konsultasikan ke pengacara dan partner yayasan.

## 1. Bentuk pilot

- **Durasi 90 hari.** Selaras dengan izin PUB (Pengumpulan Uang dan Barang)
  yang berlaku maksimal 3 bulan dan bisa diperpanjang 1 bulan.
- **Satu partner yayasan berbadan hukum** sebagai penyelenggara resmi.
  Dont Cry adalah teknologinya; yayasan yang memegang izin, rekening
  penampung, dan tanggung jawab penyaluran. Pengumpulan dana publik di
  Indonesia memang harus lewat organisasi berbadan hukum (yayasan/perkumpulan)
  dengan izin sesuai cakupan wilayah: kabupaten/kota dari bupati/wali kota,
  antar-provinsi/nasional dari Kemensos.
- **Kohort kecil: 20 profil** terverifikasi, direkrut lewat partner yayasan
  (bukan pendaftaran publik terbuka dulu).
- **Kategori dibatasi:** medis dan pendidikan dulu. Alat kerja dan usaha
  kecil menyusul setelah pilot terbukti bersih. Konsumtif tetap ditolak.
- **Cap per profil:** setara $2.000. Di atas itu bukan urusan pilot.
- **Target pilot:** 10 utang lunas penuh, 0 kasus fraud lolos, 0 komplain
  privasi, laporan publik lengkap.

## 2. Alur uang (tidak boleh dilanggar)

1. Donor bayar lewat payment gateway berizin ke rekening penampung yayasan.
   Bukan rekening pribadi, bukan wallet pribadi, bukan crypto pribadi.
2. Dana ditahan (escrow internal yayasan) sampai profil terverifikasi final
   dan kreditur terkonfirmasi.
3. Yayasan membayar **langsung ke kreditur** (RS, universitas, koperasi,
   leasing) terhadap invoice/nomor kontrak yang terverifikasi.
   Uang tidak pernah mampir ke penerima.
4. Bukti pelunasan dari kreditur diunggah ke profil (disamarkan), status
   berubah jadi SETTLED, donor dapat notifikasi + laporan.
5. Biaya operasional/pemasaran dari hasil penggalangan maksimal 10%
   (batas aturan PUB) dan diumumkan di muka, bukan dipotong diam-diam.
6. Refund policy tertulis: kalau profil batal/gagal verifikasi setelah
   dana terkumpul, donor memilih refund atau alihkan ke profil lain.

Mata uang: penagihan riil dalam **IDR** lewat gateway lokal. Tampilan app
boleh USD dengan kurs harian yang dicantumkan, tapi angka yang mengikat
adalah IDR di invoice kreditur. Jangan janjikan nominal USD yang tetap.

## 3. Verifikasi berlapis

1. **Intake oleh partner:** KTP, KK, dokumen utang asli, persetujuan tertulis
   (consent) untuk menampilkan cerita + foto/inisial, pilihan anonim.
2. **Savant (lapisan AI):** semua aplikasi + kutipan dokumen dibaca dalam
   satu context untuk deteksi duplikat, inkonsistensi, dan pola farmer —
   persis seperti demo. Dokumen yang dikirim ke API **disamarkan dulu**
   (NIK, nomor rekening, alamat lengkap dihapus; cukup nomor invoice,
   nominal, tanggal, jenis dokumen).
3. **Review manusia:** semua yang verdict-nya "review" dan sampel acak yang
   "verified" dicek petugas partner. AI tidak pernah jadi penentu tunggal.
4. **Konfirmasi kreditur:** telepon/surat ke RS/kampus/koperasi: invoice
   asli? sisa tagihan berapa? rekening pembayaran resmi mana?
5. **Cooling-off 48 jam** antara profil tayang dan pembayaran pertama,
   untuk jendela laporan publik.

## 4. Privasi dan martabat

- Consent eksplisit, bisa ditarik kapan saja (profil turun, dana belum
  tersalur dikembalikan/dialihkan sesuai pilihan donor).
- Anonim adalah opsi default yang ditawarkan, bukan pengecualian.
- Yang tampil publik: nama depan/inisial, kota, kategori, cerita yang
  disetujui penerima, nominal, status. Yang tidak pernah tampil: NIK,
  alamat, nomor telepon, dokumen mentah.
- Patuhi UU Pelindungan Data Pribadi: tujuan jelas, minimisasi data,
  retensi terbatas, akses internal tercatat.
- Bahasa cerita dijaga: penerima adalah orang yang dibebaskan, bukan
  objek kasihan. Tidak ada foto menangis sebagai clickbait.

## 5. Anti-fraud dan anti-farmer

- Satu orang satu profil aktif; satu invoice satu kali seumur platform
  (hash nomor invoice + nominal + kreditur).
- Savant cross-check seluruh history aplikasi setiap batch baru masuk.
- Pembayaran hanya ke rekening atas nama kreditur institusi.
- Donor besar (> setara $1.000) melewati KYC gateway/yayasan.
- Kanal laporan publik di setiap kartu; profil yang dilaporkan dibekukan
  otomatis sampai review selesai.
- Blacklist internal untuk pengaju fraud, dibagikan ke partner.

## 6. Legal dan izin (checklist partner)

Dasar hukum PUB: UU 9/1961, PP 29/1980, Permensos 8/2021 (diubah
Permensos 8/2024). Dokumen yang umumnya disiapkan penyelenggara:

- Akta pendirian yayasan + AD/ART, tanda daftar organisasi (Kemenkumham)
- NPWP yayasan, domisili/NIB, bukti sewa/PBB
- Rekening penampung atas nama yayasan
- KTP ketua, pernyataan keabsahan dokumen, pernyataan bermeterai
  (tidak untuk radikalisme/terorisme/kegiatan melanggar hukum)
- Tanda daftar LKS dari dinsos, rekomendasi pejabat berwenang
- Proposal kegiatan + contoh materi promosi yang sesuai nilai kemanusiaan
- Pengajuan lewat sistem SIMPPSDBS Kemensos; izin nasional disebut
  terbit sekitar 14 hari kerja setelah rekomendasi lengkap

Dont Cry sendiri perlu: perjanjian kerja sama dengan yayasan (peran,
fee teknologi, kepemilikan data, tanggung jawab), syarat layanan,
kebijakan privasi, kebijakan refund, dan SOP verifikasi tertulis.

## 7. Timeline 90 hari

- **Minggu 1–2:** pilih partner yayasan, MoU, konsultasi hukum, tentukan
  wilayah izin (mulai satu kota/provinsi dulu supaya izinnya lokal).
- **Minggu 3–4:** ajukan izin PUB, integrasi payment gateway, bangun
  intake form + redaksi dokumen + pipeline Savant produksi.
- **Minggu 5–6:** rekrut dan verifikasi 20 profil kohort pertama,
  konfirmasi kreditur, foto/cerita dengan consent.
- **Minggu 7:** soft launch ke donor terbatas (komunitas, bukan iklan
  publik), pantau fraud dan komplain tiap hari.
- **Minggu 8–12:** buka publik terbatas, target 10 pelunasan, laporan
  mingguan terbuka, evaluasi go/no-go untuk skala.

## 8. Metrik dan kriteria berhenti

- Lolos: ≥10 pelunasan terverifikasi, fraud lolos 0, refund < 2%,
  biaya per pelunasan masuk akal, penerima dan donor puas (survei).
- Berhenti/perbaiki dulu kalau: satu pun dana salah salur, data pribadi
  bocor, izin bermasalah, atau fraud terorganisir muncul. Kepercayaan
  adalah produknya; sekali rusak, app-nya selesai.

## 9. Yang dibutuhkan dari meki

1. Keputusan: partner yayasan yang sudah dikenal, atau cari dari nol?
2. Wilayah pilot: satu kota dulu (izin lebih ringan) — kota mana?
3. Kategori awal: medis + pendidikan (rekomendasi), atau tambah alat kerja?
4. Fee teknologi Dont Cry: ambil dari porsi operasional 10%, atau gratis
   selama pilot demi bukti konsep?

## 10. Fitur chat di tiap kartu (usulan meki, 2026-12-16)

Richman bisa chat dengan pemilik kartu sebelum settle, untuk konfirmasi
apakah dia asli atau farmer. Kesimpulan desain: **ya, tapi bukan DM bebas.**
Namanya "guarded chat":

- Chat hanya di dalam app, identitas anonim dua arah, penerima bisa
  menolak/memblokir kapan saja.
- Tombol pertanyaan cepat ("Is this debt really yours?", "Can I see proof
  of the bill?") supaya penerima tidak diinterogasi berulang-ulang;
  jawaban bagus bisa dipin jadi FAQ publik di kartu.
- Dilarang berbagi nomor telepon, link, dan ajakan bayar di luar platform.
  Savant memonitor chat untuk pola farmer dan social engineering;
  pelanggaran diblokir otomatis dan masuk skor risiko.
- Dokumen tidak dikirim lewat chat. Bukti cukup dirujuk dari dokumen
  terverifikasi yang sudah dipegang yayasan.
- Pembayaran tetap hanya lewat Dont Cry langsung ke kreditur. Chat yang
  meminta transfer pribadi adalah sinyal fraud, bukan fitur.
- Rate limit per donor, reputasi richman, tombol report di setiap chat,
  moderasi manusia untuk laporan.

Alasan chat tetap dipasang: koneksi manusia adalah yang membuat donor
percaya dan mau bayar, dan percakapan yang jujur sulit dipalsukan farmer
dalam skala besar. Chat adalah lapisan verifikasi sosial di atas
verifikasi dokumen Savant, bukan penggantinya.

## 11. X Money sebagai rel pembayaran? (usulan meki, 2026-12-16)

Dicek 2026-12-16: X Money sudah live sejak Juli 2026 tapi **hanya untuk
residen AS** (akun dolar di dalam X, transfer P2P gratis antar pengguna
X, kartu Visa). Transfer internasional beta dari AS ke 27 negara mulai
Nov 2026; Indonesia tidak termasuk yang terkonfirmasi.

Kesimpulan: X Money **bukan rel utama** Dont Cry, karena:
1. Richman dan Debtman Indonesia tidak bisa membuka akun X Money.
2. Transfer P2P X Money masuk ke orangnya — melanggar prinsip inti
   Dont Cry: uang dibayar langsung ke kreditur, tidak pernah ke Debtman.
3. Tidak ada API publik untuk escrow/hold pihak ketiga; Dont Cry tidak
   bisa menahan dana sampai verifikasi selesai lewat X Money.
4. Izin penggalangan dana (PUB) tetap wajib apa pun rel pembayarannya.

Posisi yang benar: X adalah kanal distribusi dan viral (post, thread,
video settle), dan X Money bisa jadi opsi tambahan nanti untuk Richman
AS yang mau top-up, setelah ada entitas/partner AS. Rel utama pilot
tetap payment gateway berizin Indonesia ke rekening penampungan yayasan.
