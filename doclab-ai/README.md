<div align="center">
  <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/book-open.svg" alt="DocLab AI Logo" width="80" height="80">
  <h1 align="center">DocLab AI</h1>
  
  <p align="center">
    <strong>AI-Powered Interactive PDF Labs & Code Sandboxes</strong>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js" alt="Next.js" />
    <img src="https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Groq%20AI-Llama%203-F56606?style=flat-square" alt="Groq AI" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/License-MIT-green.svg?style=flat-square" alt="License" />
  </p>
</div>

Saniyeler içinde herhangi bir PDF belgesini, makaleyi veya notu yapay zeka gücüyle interaktif bir test ve kodlama laboratuvarına dönüştürün. DocLab AI, öğrenme sürecini oyunlaştıran ve pratik yapmayı kolaylaştıran yeni nesil bir "Ed-Tech" platformudur.

---

## 🚀 Öne Çıkan Özellikler (Features Matrix)

- **📄 PDF & Metin Parsing:** Yüklediğiniz PDF'leri, linkleri veya düz metinleri `pdf-parse` altyapısı ile saniyeler içinde çözümler.
- **🤖 Groq AI Soru & Kod Senaryosu Üreteci:** İçeriğinize uygun çoktan seçmeli sorular, C#/JS/SQL kod pratikleri ve doğru/yanlış testleri üretir.
- **💻 Canlı Kod Çalıştırma Motoru (Piston API):** Entegre Monaco Editor sayesinde platformdan ayrılmadan kod yazın, derleyin ve Terminal Çıktı panelinde sonuçları anlık görün.
- **💬 AI Copilot Chat Asistanı:** Test çözerken takıldığınız noktalarda soruya özel ipuçları veren yapay zeka asistanı sizinle.
- **🃏 3D Flashcard & ⏳ Time Attack:** Öğrenmeyi hızlandıran 3D animasyonlu Bilgi Kartları ve rekabetçi Süreli Sınav modu ile oyunlaştırma.
- **📥 PDF Export:** Çözdüğünüz sınavları "Cevap Anahtarlı" veya "Sadece Soru" formatında temiz bir A4 PDF olarak dışa aktarın.
- **🔗 Herkese Açık Sınav Paylaşım Linkleri:** Oluşturduğunuz testlerin linkini kopyalayarak arkadaşlarınızla veya takımınızla anında paylaşın. (Public Routes)
- **⚡ Kredi Sistemi & Pro Plan:** Günlük 3 kredi hakkı, interaktif Pro modal ekranı ve konfetili ödeme simülasyonu.

---

## 📂 Proje Mimarisi (Project Structure)

Proje, Next.js (Client) ve Express.js (Server) olmak üzere monorepo benzeri iki klasörden oluşmaktadır:

```text
doclab-ai/
├── client/                     # Next.js 14 Frontend Uygulaması
│   ├── src/
│   │   ├── app/                # App Router (Pages, Layouts, API Routes)
│   │   ├── components/         # Reusable UI Bileşenleri (Navbar, FileUploader vb.)
│   │   ├── context/            # Global State Yönetimi (ProContext)
│   │   ├── services/           # Backend API Çağrıları (api.ts)
│   │   └── types/              # TypeScript Interface'leri
│   ├── middleware.ts           # Clerk Auth Public/Protected Rota Yönetimi
│   └── tailwind.config.ts      # Tailwind Tasarım Sistemi
│
├── server/                     # Node.js + Express.js Backend Uygulaması
│   ├── src/
│   │   ├── controllers/        # İş Mantığı (Document & Lab Controller)
│   │   ├── routes/             # API Uç Noktaları (Express Router)
│   │   ├── services/           # Groq AI İstekleri ve PDF Parse İşlemleri
│   │   └── index.ts            # Sunucu Başlatma
│   ├── prisma/
│   │   └── schema.prisma       # SQLite Veritabanı Şeması
│   └── package.json
└── README.md
```

---

## 🛠 Teknoloji Yığını (Tech Stack)

| Kategori | Teknoloji | Açıklama |
| :--- | :--- | :--- |
| **Frontend** | `Next.js 14`, `React 18` | App Router ve Client Components. |
| **Styling** | `Tailwind CSS`, `Lucide React` | Modern, duyarlı (responsive) tasarım ve ikon seti. |
| **Backend** | `Node.js`, `Express.js` | Hızlı ve güvenilir REST API altyapısı. |
| **Database** | `Prisma ORM`, `SQLite` | Kolay yönetilebilir yerel veritabanı. |
| **AI Engine** | `Groq SDK (Llama 3)` | Süper hızlı LLM inferencing ile quiz üretimi. |
| **Auth** | `Clerk` | Kapsamlı ve güvenli kullanıcı kimlik doğrulama. |
| **Editor/Exec** | `Monaco Editor`, `Piston API` | Tarayıcı içi kod düzenleme ve canlı Remote Code Execution. |
| **Utilities** | `pdf-parse`, `html2pdf.js` | Doküman işleme ve PDF çıktı alma araçları. |

---

## 📸 Ekran Görüntüleri (Showcase)

> *Geliştirme aşamasında olduğundan ekran görüntülerini buraya kendi dosyalarınızdan ekleyebilirsiniz.*

- **Ana Ekran (Landing Page):** `![Landing Page](/client/public/screenshots/landing.png)`
- **Sınav Üretici (Dashboard):** `![Dashboard](/client/public/screenshots/dashboard.png)`
- **Monaco Editor & Terminal:** `![Editor](/client/public/screenshots/editor.png)`
- **Flashcard Oyunlaştırma:** `![Flashcard](/client/public/screenshots/flashcard.png)`

---

## ⚙️ Yerel Kurulum (Getting Started)

Projeyi yerel bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyin:

### 1. Depoyu Klonlayın
```bash
git clone https://github.com/yourusername/doclab-ai.git
cd doclab-ai
```

### 2. Bağımlılıkları Yükleyin
Hem `client` hem de `server` klasörleri için npm paketlerini kurun:
```bash
# Backend için
cd server
npm install

# Frontend için
cd ../client
npm install
```

### 3. Ortam Değişkenlerini (Environment Variables) Ayarlayın

**Server (Backend):** `server/.env` dosyası oluşturun:
```env
PORT=3001
DATABASE_URL="file:./dev.db"
GROQ_API_KEY="your_groq_api_key_here"
CLERK_SECRET_KEY="your_clerk_secret_key"
```

**Client (Frontend):** `client/.env.local` dosyası oluşturun:
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your_clerk_publishable_key"
CLERK_SECRET_KEY="your_clerk_secret_key"
NEXT_PUBLIC_API_URL="http://localhost:3001"
```

### 4. Veritabanını Hazırlayın (Prisma Migration)
Sunucu klasöründeyken veritabanını oluşturun:
```bash
cd server
npx prisma generate
npx prisma db push
```

### 5. Uygulamayı Başlatın
İki ayrı terminal penceresinde geliştirme sunucularını başlatın:

**Terminal 1 (Backend):**
```bash
cd server
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd client
npm run dev
```

Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresine giderek DocLab AI deneyimine başlayabilirsiniz!
