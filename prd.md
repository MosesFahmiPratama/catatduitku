
# Product Requirements Document (PRD)

# CatatDuitKu — Simple Offline Expense Tracker

Version: 1.0  
Status: MVP  
Platform: Android  
Development Approach: AI-Assisted Development using [OpenAI Codex](https://openai.com/index/introducing-codex/?utm_source=chatgpt.com)  
Tech Stack: React Native Expo + TypeScript

---

# 1. Product Overview

CatatDuitKu adalah aplikasi pencatatan keuangan sederhana yang membantu pengguna mencatat pemasukan dan pengeluaran harian secara cepat, ringan, dan private tanpa perlu login.

Aplikasi dirancang dengan pendekatan:

- offline-first
- minimalis
- mudah digunakan
- cepat
- aman untuk Google Play Store

---

# 2. Goals

## Primary Goals

- Membantu pengguna mencatat keuangan harian
- Memberikan insight sederhana tentang kondisi keuangan
- Menyediakan pengalaman aplikasi yang cepat dan ringan
- Tidak memerlukan akun/login

---

# 3. Target Users

## Primary Users

- Mahasiswa
- Karyawan
- Freelancer
- UMKM kecil
- Pengguna yang ingin aplikasi finance sederhana

---

# 4. Core Value Proposition

- Tanpa login
- Data disimpan lokal
- Cepat dan ringan
- UI modern
- Mudah dipakai
- Tidak ribet

---

# 5. MVP Scope

## Included Features

### Dashboard
- Total saldo
- Total pemasukan
- Total pengeluaran
- Ringkasan transaksi terbaru
- Grafik sederhana

### Transaction Management
- Tambah transaksi
- Edit transaksi
- Hapus transaksi

### Categories
- Kategori default pemasukan
- Kategori default pengeluaran

### Statistics
- Statistik bulanan
- Pengeluaran per kategori

### Theme
- Dark mode
- Light mode

---

# 6. Out of Scope (Not Included in MVP)

- Login/Register
- Cloud sync
- Transfer uang
- PPOB
- Hutang/piutang
- AI financial advisor
- Integrasi bank
- Scan SMS transaksi
- OCR struk

---

# 7. Tech Stack

## Frontend

- :contentReference[oaicite:1]{index=1}
- Expo SDK
- TypeScript
- Expo Router

## UI

- HeroUI Native
- NativeWind

## State Management

- Zustand

## Local Database

- SQLite (expo-sqlite)

## Storage

- AsyncStorage

## Charts

- react-native-chart-kit

---

# 8. Development Workflow with Codex AI

## AI Assistant

Menggunakan:
- [OpenAI Codex Documentation](https://openai.com/index/introducing-codex/?utm_source=chatgpt.com)
- [Codex CLI Guide](https://help.openai.com/en/articles/11096431-openai-codex-cli-getting-started?utm_source=chatgpt.com)

## Codex Responsibilities

Codex digunakan untuk:

- generate reusable components
- generate CRUD logic
- generate SQLite service
- generate Zustand store
- generate TypeScript types
- refactor code
- generate screen layouts
- testing helper
- debugging helper

---

# 9. Folder Structure

```txt
src/
 ├── app/
 ├── components/
 ├── constants/
 ├── database/
 ├── hooks/
 ├── services/
 ├── stores/
 ├── types/
 ├── utils/
 └── theme/
````

---

# 10. Screen List

## 10.1 Dashboard Screen

### Features

* Total balance
* Total income
* Total expense
* Recent transactions
* Monthly chart

### Actions

* Add transaction
* View statistics

---

## 10.2 Add Transaction Screen

### Fields

* Amount
* Type
* Category
* Note
* Date

### Validation

* Amount required
* Category required

---

## 10.3 Transaction Detail Screen

### Features

* Edit transaction
* Delete transaction

---

## 10.4 Statistics Screen

### Features

* Monthly summary
* Expense chart
* Category breakdown

---

## 10.5 Settings Screen

### Features

* Theme toggle
* Export data (future)
* Backup (future)

---

# 11. Database Schema

## transactions

| Field            | Type    |
| ---------------- | ------- |
| id               | INTEGER |
| type             | TEXT    |
| amount           | REAL    |
| category         | TEXT    |
| note             | TEXT    |
| transaction_date | TEXT    |
| created_at       | TEXT    |

---

# 12. Transaction Types

## Income

* Salary
* Bonus
* Freelance
* Business

## Expense

* Food
* Transport
* Shopping
* Bills
* Entertainment

---

# 13. UI/UX Direction

## Design Style

* Clean
* Modern
* Minimalist
* Mobile-first

## Design Principles

* Fast interaction
* Simple navigation
* Easy for beginners
* Minimal clicks

---

# 14. Color System

## Income

* Green

## Expense

* Red

## Background

* Neutral

---

# 15. State Management Structure

## Zustand Store

```ts
transactionsStore
categoriesStore
themeStore
statisticsStore
```

---

# 16. Performance Requirements

* App startup under 3 seconds
* Smooth on low-end Android devices
* Lightweight APK size
* Minimal memory usage

---

# 17. Security & Privacy

## Privacy Policy

Aplikasi:

* tidak mengumpulkan data sensitif
* tidak mengirim data ke server
* menyimpan data secara lokal

## Permissions

Minimal permissions only.

---

# 18. Google Play Compliance

## Safe Publish Strategy

Aplikasi:

* tidak menggunakan SMS permission
* tidak menggunakan financial lending feature
* tidak menggunakan crypto feature
* tidak menggunakan transfer uang

## Required Assets

* Privacy Policy
* App Icon
* Screenshots
* Feature Graphic

---

# 19. Monetization Strategy (Future)

## Safe Monetization

* AdMob banner
* Premium themes
* Export PDF premium
* Backup premium

## Avoid

* aggressive popup ads
* misleading claims
* gambling style rewards

---

# 20. Future Roadmap

## v1.0

* Transaction CRUD
* Dashboard
* Statistics

## v1.1

* Search transaction
* Export PDF
* Export Excel

## v1.2

* Backup restore

## v2.0

* Optional cloud sync

---

# 21. Success Metrics

## Initial KPI

* 1,000 downloads
* Rating above 4.5
* Low crash rate
* Good retention

---

# 22. Initial Codex Prompt

```txt
Create a modern offline-first expense tracker mobile app using React Native Expo and TypeScript.

Requirements:
- Use Expo Router
- Use Zustand
- Use SQLite
- Use HeroUI Native
- Use NativeWind
- Reusable components
- Clean architecture
- Dark mode support
- Dashboard screen
- Statistics screen
- Add transaction screen
- Transaction CRUD
- Responsive mobile UI
- Type-safe code
```

---

# 23. Recommended Development Setup

## Required Tools

* Node.js LTS
* Expo CLI
* Android Studio
* VSCode
* [Codex CLI Setup Guide](https://help.openai.com/en/articles/11096431-openai-codex-cli-getting-started?utm_source=chatgpt.com)

---

# 24. Codex AI Best Practices

## Recommended Workflow

1. Generate feature per screen
2. Review generated code
3. Refactor manually if needed
4. Test immediately
5. Commit frequently

## Important Notes

* Jangan generate seluruh aplikasi sekaligus
* Fokus per fitur
* Gunakan reusable architecture
* Gunakan TypeScript strict mode

---

# 25. Final Product Vision

CatatDuitKu menjadi aplikasi pencatatan keuangan sederhana yang:

* cepat,
* ringan,
* private,
* modern,
* dan nyaman digunakan sehari-hari.

```
