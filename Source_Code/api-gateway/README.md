# BANKSAMPAHKU
## Sistem Bank Sampah Berbasis Microservices

### 1. Deskripsi Proyek

BankSampahKu merupakan aplikasi backend pengelolaan bank sampah yang dibangun menggunakan arsitektur **Microservices**. Sistem ini dirancang untuk mendukung pengelolaan data nasabah, pencatatan setoran sampah, penghitungan poin, pengelolaan hadiah, serta transaksi penukaran poin.

Sistem terdiri atas tiga microservice yang memiliki database masing-masing dan satu API Gateway sebagai pintu masuk komunikasi antara client dan layanan backend.

### 2. Teknologi yang Digunakan

Teknologi yang digunakan dalam pengembangan BankSampahKu meliputi:

- Node.js
- TypeScript
- NestJS
- Prisma ORM
- MariaDB 12
- REST API
- GraphQL
- Apollo Server
- JWT Authentication
- Passport
- Role-Based Access Control (RBAC)
- Postman

### 3. Arsitektur Sistem

BankSampahKu memiliki empat aplikasi utama:

| Aplikasi | Tanggung Jawab | Port |
|---|---|---:|
| Service Nasabah | Akun, profil, wallet, dan poin | 3000 |
| API Gateway | Routing, autentikasi, dan composition | 3001 |
| Service Setoran | Jenis sampah dan transaksi setoran | 3002 |
| Service Penukaran | Hadiah dan transaksi penukaran | 3003 |

API Gateway berfungsi sebagai pintu masuk permintaan client dan meneruskan permintaan kepada microservice yang sesuai.

### 4. Struktur Database

Sistem menggunakan tiga database MariaDB yang terpisah:

| Database | Fungsi |
|---|---|
| `db_nasabah` | Menyimpan akun, profil nasabah, wallet, dan transaksi poin |
| `db_setoran` | Menyimpan jenis sampah, setoran, dan detail setoran |
| `db_penukaran` | Menyimpan hadiah dan transaksi penukaran |

Setiap microservice bertanggung jawab terhadap database masing-masing.

### 5. Struktur Folder Proyek

Struktur utama project:

```text
api-gateway/
│
├── apps/
│   ├── api-gateway/
│   ├── service-nasabah/
│   ├── service-setoran/
│   └── service-penukaran/
│
├── prisma/
│   ├── nasabah/
│   ├── setoran/
│   └── penukaran/
│
├── package.json
├── package-lock.json
├── nest-cli.json
├── tsconfig.json
└── README.md
```

### 6. Konfigurasi dan Instalasi

#### A. Persyaratan Sistem

Pastikan perangkat telah memiliki:

- Node.js dan npm.
- MariaDB.
- Postman.
- Git (apabila diperlukan untuk pengambilan source code).

#### B. Instalasi Dependencies

Buka terminal pada direktori utama project:

```powershell
npm.cmd install
```

#### C. Konfigurasi Environment

Buat file `.env` berdasarkan konfigurasi environment project asli.

Konfigurasi API Gateway perlu disesuaikan dengan variabel yang digunakan oleh source code. Contoh nilai konfigurasi layanan:

```env
NASABAH_SERVICE_URL=http://localhost:3000
SETORAN_SERVICE_URL=http://localhost:3002
PENUKARAN_SERVICE_URL=http://localhost:3003

PORT=3001
```

Tambahkan konfigurasi JWT dan koneksi database sesuai kebutuhan masing-masing aplikasi.

**Catatan keamanan:** Jangan membagikan file `.env` yang berisi password database, JWT secret, atau informasi rahasia lainnya.

#### D. Persiapan Database

Buat tiga database MariaDB:

```sql
CREATE DATABASE db_nasabah;
CREATE DATABASE db_setoran;
CREATE DATABASE db_penukaran;
```

Siapkan struktur tabel sesuai schema Prisma pada masing-masing service. Apabila tersedia file SQL hasil ekspor database, gunakan file tersebut untuk mengisi database yang sesuai.

### 7. Build Aplikasi

Project menggunakan NestJS dalam struktur monorepo.

Perintah build setiap aplikasi:

```powershell
npx.cmd nest build service-nasabah
npx.cmd nest build service-setoran
npx.cmd nest build service-penukaran
npx.cmd nest build api-gateway
```

Pastikan setiap proses build selesai tanpa error.

### 8. Menjalankan Aplikasi

Jalankan setiap aplikasi melalui terminal yang terpisah dari direktori utama project.

**Service Nasabah:**

```powershell
npm.cmd run start:dev -- service-nasabah
```

**Service Setoran:**

```powershell
npm.cmd run start:dev -- service-setoran
```

**Service Penukaran:**

```powershell
npm.cmd run start:dev -- service-penukaran
```

**API Gateway:**

```powershell
npm.cmd run start:dev -- api-gateway
```

Setelah seluruh layanan berjalan, API Gateway dapat diakses melalui:

```text
http://localhost:3001
```

### 9. Fitur Sistem

Fitur utama BankSampahKu meliputi:

1. Autentikasi pengguna menggunakan JWT.
2. Pengelolaan data nasabah.
3. Pengelolaan jenis sampah.
4. Pencatatan transaksi setoran.
5. Pemeriksaan dan perubahan status setoran.
6. Pengelolaan poin nasabah melalui wallet.
7. Pengelolaan data hadiah.
8. Pengajuan transaksi penukaran.
9. Pemeriksaan dan perubahan status penukaran.
10. Pengelolaan stok hadiah.
11. Composition Endpoint.
12. REST API versi V1 dan V2.
13. GraphQL API.
14. Pengamanan endpoint menggunakan JWT dan RBAC.

### 10. API Versioning

REST API BankSampahKu menyediakan dua versi:

- **V1:** `/api/v1`
- **V2:** `/api/v2`

API Gateway menyediakan endpoint REST untuk kedua versi tersebut.

GraphQL tersedia secara terpisah melalui:

```text
POST http://localhost:3001/graphql
```

Salah satu query yang tersedia adalah `nasabahLengkap`.

### 11. Composition Endpoint

Composition Endpoint digunakan untuk menggabungkan informasi dari beberapa microservice dalam satu permintaan.

Contoh endpoint:

```http
GET /api/v1/nasabah/:id/lengkap
GET /api/v2/nasabah/:id/lengkap
```

Informasi yang dikembalikan mencakup:

- Profil nasabah.
- Informasi wallet dan saldo poin.
- Riwayat setoran.
- Riwayat penukaran.

### 12. Keamanan Sistem

Sistem menerapkan autentikasi JWT dan Role-Based Access Control (RBAC).

Role yang digunakan:

- `NASABAH`
- `ADMIN_PETUGAS`

NASABAH memiliki akses terhadap layanan dan transaksi miliknya sesuai hak akses yang diterapkan. ADMIN_PETUGAS memiliki kewenangan pengelolaan data dan pemeriksaan transaksi sesuai hak akses yang diberikan.

### 13. Pengujian API

Pengujian API dilakukan menggunakan Postman.

Dokumentasi pengujian dan Postman Collection disimpan dalam folder `03_Postman`.

Pengujian mencakup:

- Autentikasi JWT.
- Pengelolaan jenis sampah.
- Pengelolaan hadiah.
- Transaksi setoran.
- Pemeriksaan dan penolakan setoran.
- Pengajuan transaksi penukaran.
- Pemeriksaan dan penolakan penukaran.
- Composition Endpoint.
- GraphQL.
- RBAC.
- API Versioning V1 dan V2.

### 14. Dokumentasi dan Backup

Struktur folder pengumpulan project:

```text
BankSampahKu_Final/
│
├── 01_Source_Code/
│   └── api-gateway/
│
├── 02_Database/
│   ├── db_nasabah.sql
│   ├── db_setoran.sql
│   └── db_penukaran.sql
│
├── 03_Postman/
│   └── BankSampahKu_API_Collection.postman_collection.json
│
├── 04_Screenshot/
│   ├── V1/
│   ├── V2/
│   ├── GraphQL/
│   └── Keamanan/
│
└── 05_Dokumentasi/
    └── README_BANKSAMPAHKU.docx
```

### 15. Kesimpulan

BankSampahKu dikembangkan menggunakan arsitektur Microservices yang terdiri atas tiga layanan utama dan satu API Gateway. Sistem menyediakan pengelolaan data nasabah, pencatatan setoran sampah, pengelolaan poin, hadiah, serta transaksi penukaran poin.

Pengujian dilakukan menggunakan Postman untuk memeriksa fungsionalitas REST API V1 dan V2, GraphQL, autentikasi JWT, RBAC, serta Composition Endpoint.

Dengan pemisahan layanan dan database, BankSampahKu memiliki struktur backend yang modular sehingga pengembangan dan pengelolaan setiap layanan dapat dilakukan secara terpisah.