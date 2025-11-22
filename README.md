# 🏥 Hastane Yönetim Sistemi - E2E Test Otomasyonu

Kapsamlı Hastane Yönetim Sistemi ile tam otomatik **Cypress + Cucumber** testleri ve **Türkçe Seslendirme** entegrasyonu.

---

## ✨ Özellikler

- 🎯 **12 E2E Test Senaryosu** - %100 Başarı Oranı
- 🎤 **Türkçe Seslendirme** - ElevenLabs AI ile otomatik voiceover
- 🎬 **Otomatik Video Kaydı** - Cypress ile test execution videosu
- 🔄 **Ses-Video Senkronizasyonu** - Mükemmel zamanlama
- 🇹🇷 **Tam Türkçe Arayüz** - Tüm modüller Türkçe
- 📊 **Gerçek Zamanlı Loglar** - Sistem aktiviteleri canlı takip

---

## 📋 Test Kapsamı

### 1️⃣ **Kimlik Doğrulama & Güvenlik**
- ✅ Başarılı kullanıcı girişi
  
### 2️⃣ **Hasta Yönetimi**
- ✅ Hasta bilgilerini güncelleme

### 3️⃣ **Randevu Sistemi**
- ✅ Yeni randevu oluşturma
- ✅ Çakışan randevu engelleme

### 4️⃣ **Poliklinik İşlemleri**
- ✅ Hasta muayeneye alma

### 5️⃣ **Laboratuvar**
- ✅ Tetkik istemi gönderme
- ✅ Laboratuvar sonuç girişi

### 6️⃣ **Faturalandırma & Muhasebe**
- ✅ Fatura oluşturma
- ✅ Sigorta payı hesaplama

### 7️⃣ **Eczane & Stok**
- ✅ İlaç stok yönetimi
- ✅ Otomatik stok düşümü

### 8️⃣ **Personel Yönetimi**
- ✅ Yeni personel kaydı

### 9️⃣ **Sistem Logları**
- ✅ Aktivite kayıtları

### 🔟 **Entegrasyonlar**
- ✅ SMS bildirimleri (simüle)
- ✅ E-Nabız entegrasyonu (simüle)

---

## 🚀 Kurulum

### Gereksinimler
- Node.js (v16+)
- npm

### Adımlar

```bash
# Bağımlılıkları yükle
npm install

# ElevenLabs API key'i ekle
cp .env.example .env
# .env dosyasına API key'inizi ekleyin
```

---

## 🔑 Yapılandırma

`.env` dosyası oluşturun ve API anahtarınızı ekleyin:

```env
ELEVENLABS_API_KEY=sk_your_api_key_here
```

---

## ▶️ Kullanım

### 1️⃣ Mock Sunucuyu Başlat

```bash
npx http-server public -p 3000 --index index.html
```

### 2️⃣ Testleri Çalıştır

```bash
# Tüm testleri çalıştır
npx cypress run --spec cypress/e2e/hospital.feature

# Cypress UI ile çalıştır (geliştirme)
npx cypress open
```

### 3️⃣ Seslendirme Ekle

```bash
node scripts/add_voiceover.js
```

---

## 📹 Çıktı

### Video Dosyası
- **Konum**: `cypress/videos/hospital_with_voiceover.mp4`
- **Süre**: ~62 saniye
- **Boyut**: ~2.8MB
- **Format**: H.264 video + AAC audio (Türkçe)

---

## 🛠️ Teknoloji Stack

| Teknoloji | Kullanım |
|-----------|----------|
| **Cypress** | E2E test framework |
| **Cucumber** | BDD (Gherkin syntax) |
| **ElevenLabs API** | Text-to-Speech (Türkçe) |
| **FFmpeg** | Video/audio processing |
| **Node.js** | Runtime environment |
| **HTML/CSS/JS** | Frontend mock UI |

---

## 📂 Proje Yapısı

```
hospital_manager/
├── cypress/
│   ├── e2e/
│   │   └── hospital.feature          # Gherkin test senaryoları
│   ├── support/
│   │   └── step_definitions/
│   │       └── hospital_steps.js     # Step tanımları
│   └── videos/                       # Test videoları
├── public/
│   └── index.html                    # Mock hastane UI
├── scripts/
│   └── add_voiceover.js              # Seslendirme script
├── .env                              # API anahtarları (git'e eklenmez)
├── cypress.config.js                 # Cypress yapılandırması
└── package.json                      # Proje bağımlılıkları
```

---

## 🎬 Test Senaryoları (Gherkin)

```gherkin
Scenario: TS-001 Başarılı Giriş
  When I login as "doktor@hastane.com" with password "123456"
  Then I should see "Toplam Hasta"
  And I wait for 2 seconds
```

---

## 📊 Test Sonuçları

```
✅ 12/12 Test Başarılı (%100)
⏱️  Toplam Süre: 62 saniye
📹 Video: Otomatik oluşturuldu
🎤 Türkçe Ses: Senkronize
```

---

## 🤝 Katkıda Bulunma

1. Fork'layın
2. Feature branch oluşturun (`git checkout -b feature/YeniOzellik`)
3. Commit'leyin (`git commit -m 'Yeni özellik eklendi'`)
4. Push'layın (`git push origin feature/YeniOzellik`)
5. Pull Request açın

---

## 📝 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

---

## 👨‍💻 Geliştirici

**Powered by AntiGravity AI** 🚀

---

## 📞 İletişim

Sorularınız için issue açabilir veya pull request gönderebilirsiniz.

---

## 🎯 Gelecek Özellikler

- [ ] Gerçek Rails backend entegrasyonu
- [ ] PostgreSQL veritabanı
- [ ] Docker containerization
- [ ] CI/CD pipeline (GitHub Actions)
- [ ] Daha fazla test senaryosu
- [ ] Performans testleri

---

**⭐ Beğendiyseniz yıldız vermeyi unutmayın!**
