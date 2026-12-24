# AniVerse - MVP Yol Haritasi

## Genel Bakis

Proje uc ana fazda gelistirilecektir. Her faz bir oncekinin uzerine insa edilir.

---

## v1.0 - MVP (Temel Izleme Platformu)

### Hedef
Kullanicilarin kayit olup anime izleyebildigi, ilerlemelerinin kaydedildigi minimum uygulanabilir urun.

### Ozellikler

#### Kimlik Dogrulama
- [x] Kayit (email + sifre)
- [x] Giris
- [x] JWT token yonetimi
- [x] Profil goruntuleme

#### Anime Katalogu
- [x] Anime listeleme (sayfalama + filtreleme)
- [x] Anime detay sayfasi
- [x] Bolum listeleme (sezonlara gore)
- [x] Anime arama

#### Video Izleme
- [x] Video oynatma (mock URL)
- [x] Ozel oynatici kontrolleri
- [x] Izleme ilerlemesi kaydi
- [x] Devam et ozelligi

#### Kullanici Ozellikleri
- [x] Anime listeleri (izliyorum, tamamladim, planliyorum)
- [x] Izleme gecmisi
- [x] Temel profil

### Teknik Gereksinimler
- Backend API (tum CRUD endpoint'leri)
- PostgreSQL veritabani + Prisma
- Next.js frontend (tum sayfalar)
- Docker Compose ortami
- Temel hata yonetimi

---

## v2.0 - Sosyal Ozellikler

### Hedef
Kullanicilarin birbirleriyle etkilesime girdigi, topluluk hissinin olustugu sosyal platform.

### Ozellikler

#### Yorum Sistemi
- [ ] Bolum bazli yorumlar
- [ ] Yorum yanitlama
- [ ] Spoiler isaretleme
- [ ] Yorum begeni
- [ ] Yorum bildirme (moderasyon)

#### Arkadaslik ve Takip
- [ ] Arkadaslik istegi gonderme/kabul etme
- [ ] Kullanici takip etme
- [ ] Arkadas listesi goruntuleme
- [ ] Online durumu

#### Aktivite Akisi
- [ ] Arkadas aktiviteleri
- [ ] "X anime bitirdi" bildirimleri
- [ ] "X yorum yazdı" bildirimleri
- [ ] Haftalik ozet

#### Anime Listeleri (Gelistirilmis)
- [ ] Herkese acik/ozel listeler
- [ ] Puan verme (1-10)
- [ ] Kisisel not ekleme
- [ ] Liste paylasma

#### Oneri Sistemi
- [ ] "Bunu izleyenlerin baktigi" onerileri
- [ ] Tur bazli oneri
- [ ] Kisisellestirilmis anasayfa

### Teknik Gereksinimler
- WebSocket altyapisi (bildirimler)
- Redis pub/sub (gercek zamanli)
- E-posta bildirimleri
- Moderasyon paneli (admin)
- Resim yukleme (avatar)

---

## v3.0 - Gamification + Gercek Zamanli

### Hedef
Kullanicilari platformda tutan, motivasyonu artiran oyunlastirma ve gercek zamanli ozellikler.

### Ozellikler

#### Gamification
- [ ] XP sistemi (izleme, yorum, etkilesim)
- [ ] Seviye sistemi (1-100)
- [ ] Rozet sistemi (50+ rozet)
- [ ] Gunluk/haftalik gorevler
- [ ] Seri (streak) takibi
- [ ] Liderlik tablosu (haftalik/aylik/tum zamanlar)
- [ ] Basarimlar sayfasi

#### Gercek Zamanli Ozellikler
- [ ] Canli bildirimler (WebSocket)
- [ ] Birlikte izleme (Watch Party)
- [ ] Canli sohbet (bolum bazli)
- [ ] Yayin sohbeti

#### Gelismis Video
- [ ] Coklu kalite secimi (mock)
- [ ] Altyazi destegi (WebVTT)
- [ ] Sahne atlama
- [ ] Mini oynatici (picture-in-picture)

#### Topluluk
- [ ] Kullanici profil ozellistirme
- [ ] Anime incelemeleri
- [ ] Tartisma konulari
- [ ] Anketler
- [ ] Etkinlikler (anime maratonu)

### Teknik Gereksinimler
- WebSocket tam implementasyon
- Redis sorted sets (liderlik tablosu)
- Cron jobs (gunluk gorevler, streak kontrolu)
- CDN entegrasyonu (video/gorsel)
- Elasticsearch (gelismis arama)
- Rate limiting gelistirme
- Monitoring ve alerting

---

## Faz Gecis Kriterleri

### v1 -> v2 Gecis
- [ ] Tum v1 ozellikleri stabil calisiyor
- [ ] En az 100 test kullanicisi ile test edildi
- [ ] Performans metrikleri kabul edilebilir (< 200ms API yanit)
- [ ] Hata orani < %1

### v2 -> v3 Gecis
- [ ] Sosyal ozellikler aktif kullanimlida
- [ ] WebSocket altyapisi stabil
- [ ] Moderasyon surecleri oturdugu
- [ ] Kullanici geri bildirimleri pozitif (%80+)

---

## Teknik Borc Yonetimi

Her faz sonunda asagidakiler gozden gecirilir:
1. Kod kalitesi (lint, test coverage)
2. Performans darbogazlari
3. Guvenlik taramasi
4. Bagimlilık guncellemeleri
5. Dokumantasyon eksikleri
