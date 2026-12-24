# AniVerse - Olcekleme Plani (100k+ Kullanici)

## Mevcut Mimari (0-1k Kullanici)

```
[Kullanicilar] → [Next.js Frontend] → [Express Backend] → [PostgreSQL + Redis]
                                                            (Tek sunucu)
```

Bu yapi, 1000'e kadar esanli kullanici icin yeterlidir.

---

## Faz 1: Dikey Olcekleme (1k-10k Kullanici)

### Veritabani Optimizasyonu
- **Connection Pooling**: PgBouncer (maks 100 baglanti)
- **Read Replica**: 1 master + 1 read replica
- **Indeks Optimizasyonu**: Yavas sorgulari tespit ve optimize et
- **Query Cache**: Redis ile sik sorgulanan verileri cache'le (TTL: 5-15dk)

### Uygulama Sunucusu
- **Kaynak Artirimi**: 4 CPU, 16GB RAM
- **Node.js Cluster**: CPU cekirdek sayisi kadar worker
- **PM2**: Process yonetimi + auto-restart

### Cache Stratejisi
```
┌─────────────────┬──────────┬─────────────────────────┐
│ Veri Tipi       │ TTL      │ Invalidation            │
├─────────────────┼──────────┼─────────────────────────┤
│ Anime listesi   │ 5 dk     │ Yeni anime eklenince    │
│ Anime detay     │ 15 dk    │ Guncelleme olunca       │
│ Kullanici profil│ 10 dk    │ Profil degisikliginde   │
│ Trending        │ 1 dk     │ Her dakika yenile       │
│ Session         │ 24 saat  │ Logout/expire           │
└─────────────────┴──────────┴─────────────────────────┘
```

---

## Faz 2: Yatay Olcekleme (10k-50k Kullanici)

### Mimari Degisiklik
```mermaid
graph TB
    LB[Nginx Load Balancer]
    
    subgraph "Uygulama Katmani"
        APP1[Backend Instans 1]
        APP2[Backend Instans 2]
        APP3[Backend Instans 3]
    end
    
    subgraph "Veri Katmani"
        PG_M[(PostgreSQL Master)]
        PG_R1[(Read Replica 1)]
        PG_R2[(Read Replica 2)]
        REDIS_C[Redis Cluster]
    end
    
    subgraph "Statik Icerik"
        CDN[CDN - CloudFront/Cloudflare]
        S3[Object Storage]
    end
    
    LB --> APP1
    LB --> APP2
    LB --> APP3
    
    APP1 --> PG_M
    APP2 --> PG_R1
    APP3 --> PG_R2
    
    APP1 --> REDIS_C
    APP2 --> REDIS_C
    APP3 --> REDIS_C
    
    CDN --> S3
```

### Load Balancing
- **Nginx** veya **AWS ALB**
- Round-robin + health check
- Sticky session (WebSocket icin)
- SSL termination

### Veritabani
- **Master-Replica**: 1 master (yazma) + 2 replica (okuma)
- **Connection Pool**: Her instans icin 20 baglanti
- **Partitioning**: WatchProgress tablosu tarih bazli partition
- **Vacuum**: Otomatik vacuum ayarlari

### Redis
- **Redis Cluster**: 3 node (shard)
- **Kullanim Alanlari**:
  - Session store
  - API response cache
  - Rate limiting counter
  - Real-time leaderboard (sorted set)
  - Pub/Sub (bildirimler)

### CDN
- **Video**: Tum video dosyalari CDN uzerinden
- **Gorseller**: Anime kapaklari, avatarlar
- **Statik Dosyalar**: JS/CSS bundle'lari
- Turkiye icin edge lokasyonlari

---

## Faz 3: Mikro Optimizasyonlar (50k-100k+ Kullanici)

### Servis Ayristirma (Opsiyonel)
```
┌─────────────────────────────────────────────┐
│              API Gateway                     │
├──────┬──────┬──────┬──────┬──────┬─────────┤
│ Auth │Anime │Watch │Social│Gamify│Bildirim  │
│Servis│Servis│Servis│Servis│Servis│Servisi   │
└──────┴──────┴──────┴──────┴──────┴─────────┘
```

### Veritabani Ileri Optimizasyon
- **Materialized Views**: Trend animeler, liderlik tablosu
- **Elasticsearch**: Tam metin arama (anime, kullanici)
- **TimescaleDB**: Zaman serisi verileri (izleme istatistikleri)
- **Sharding**: Kullanici ID bazli veri dagitimi

### Asenkron Islemler
```mermaid
graph LR
    API[API] --> Q[Mesaj Kuyrugu - BullMQ/Redis]
    Q --> W1[Worker: XP Hesaplama]
    Q --> W2[Worker: Bildirim Gonderme]
    Q --> W3[Worker: Feed Olusturma]
    Q --> W4[Worker: Istatistik Guncelleme]
```

- **BullMQ**: Redis tabanli is kuyrugu
- **Isler**: XP hesaplama, badge kontrolu, bildirim, e-posta
- **Retry**: 3 deneme + dead letter queue

### WebSocket Olcekleme
- **Socket.IO + Redis Adapter**: Coklu sunucu destegi
- **Room-based**: Bolum bazli sohbet odalari
- **Heartbeat**: 30sn ping/pong
- **Reconnection**: Otomatik yeniden baglanti (exponential backoff)

### Monitoring ve Alerting
- **Prometheus + Grafana**: Metrik toplama ve goruntuleme
- **ELK Stack**: Log aggregation
- **Sentry**: Hata izleme
- **Uptime Robot**: Servis durumu izleme

### Onemli Metrikler
| Metrik | Hedef | Alert Esigi |
|--------|-------|-------------|
| API Yanit Suresi (p95) | < 200ms | > 500ms |
| Hata Orani | < %0.1 | > %1 |
| CPU Kullanimi | < %70 | > %85 |
| Bellek Kullanimi | < %80 | > %90 |
| DB Baglanti Havuzu | < %70 | > %85 |
| WebSocket Baglantilari | - | > 50k |

---

## Maliyet Tahmini (Aylik)

### 10k Kullanici
| Kaynak | Tahmini Maliyet |
|--------|-----------------|
| 2x App Server (4CPU/16GB) | ~$160 |
| PostgreSQL (Master + Replica) | ~$200 |
| Redis (3 node cluster) | ~$90 |
| CDN (5TB transfer) | ~$50 |
| **Toplam** | **~$500/ay** |

### 100k Kullanici
| Kaynak | Tahmini Maliyet |
|--------|-----------------|
| 5x App Server (8CPU/32GB) | ~$800 |
| PostgreSQL (Master + 3 Replica) | ~$600 |
| Redis Cluster (6 node) | ~$270 |
| CDN (50TB transfer) | ~$400 |
| Elasticsearch (3 node) | ~$300 |
| Monitoring | ~$100 |
| **Toplam** | **~$2,470/ay** |

---

## Felaket Kurtarma

1. **Veritabani Yedekleme**: Gunluk tam yedek + saatlik incremental
2. **Multi-AZ**: Farkli availability zone'larda replikalar
3. **Failover**: Otomatik master gecisi (< 30sn)
4. **RTO**: < 15 dakika (Recovery Time Objective)
5. **RPO**: < 1 saat (Recovery Point Objective)

## Sonuc

Bu olcekleme plani, AniVerse'in 100.000'den fazla kullaniciya stabil hizmet vermesini saglar. Anahtar prensip: **ihtiyac duyuldugunda olcekle, erken optimize etme**. Her faz bir oncekinin verileri ve darbogazlarina dayanir.
