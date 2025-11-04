# 🔥 JSGA Izgara Takip Sistemi

**Jandarma ve Sahil Güvenlik Akademisi - Sosyal Tesisler**  
**Lokanta Kısım Amirliği - Izgara Satış Takip Uygulaması**

Modern, kullanıcı dostu ve mobil uyumlu bir ızgara takip yazılımı.


![JSGA Izgara Takip Sistemi - Ana Ekran](ss.jpeg)

---

## 📋 Proje Hakkında

Bu yazılım, **Jandarma ve Sahil Güvenlik Akademisi Sosyal Tesisler Müdürlüğü Lokanta Kısım Amirliği** için özel olarak geliştirilmiştir. Lokantada hazırlanan ızgara yemeklerin (tavuk şiş, adana kebap, kuzu şiş vb.) günlük takibini kolaylaştırmak ve stok yönetimini optimize etmek amacıyla tasarlanmıştır.

---

## ✨ Özellikler

### 🎯 Temel Özellikler
- **Hızlı Ekleme**: Önceden tanımlı ızgara türleri için hızlı miktar girişi
- **Dinamik Izgara Ekleme**: İhtiyaca göre yeni ızgara türü ekleme
- **Görsel Takip**: Her ızgara için kutucuk bazlı görsel takip sistemi
- **Anlık Raporlama**: Toplam, kalan ve satılan ızgara sayılarının anlık gösterimi
- **Tekli Sıfırlama**: Her ızgara türü için ayrı ayrı sıfırlama özelliği
- **Veri Saklama**: LocalStorage ile otomatik veri kaydetme (tarayıcı kapanınca bile veriler korunur)

### 🎨 Kullanıcı Deneyimi
- **Karanlık Tema**: Göz yormayan modern arayüz
- **Responsive Tasarım**: Mobil, tablet ve masaüstü cihazlarda mükemmel görünüm
- **Kolay Kullanım**: Tek tıkla satış işleme
- **Enter Tuşu Desteği**: Hızlı veri girişi için klavye desteği

### 🔧 Teknik Özellikler
- Vanilla JavaScript (Bağımlılık yok)
- Bootstrap 5 tabanlı modern UI
- LocalStorage ile veri yönetimi
- Responsive CSS Grid & Flexbox
- Bootstrap Icons

---

## 📖 Kullanım Kılavuzu

### Izgara Ekleme

#### Varsayılan Izgaralar
1. **Hızlı Ekle** bölümünde varsayılan ızgara türlerinden birini seçin
2. Miktar girin (örn: 50)
3. ➕ butonuna tıklayın veya **Enter** tuşuna basın

#### Yeni Izgara Ekleme
1. **"Yeni Izgara Ekle"** butonuna tıklayın
2. Izgara adını girin (örn: "Dana Pirzola")
3. İsterseniz ikon seçin
4. **"Ekle"** butonuna tıklayın

### Satış İşleme
- Izgara satıldığında, ilgili kutucuğa **tıklayın**
- Kutucuk yeşil renk alacak ve ✓ işareti görünecek
- Yanlışlıkla işaretlediyseniz tekrar tıklayarak geri alabilirsiniz

### Sıfırlama İşlemleri

#### Tekli Sıfırlama
- Her ızgaranın yanındaki 🔄 butonuna tıklayarak sadece o ızgaranın tiklerini sıfırlayabilirsiniz

#### Izgara Silme
- Her ızgaranın yanındaki 🗑️ butonuna tıklayarak o ızgarayı tamamen silebilirsiniz

#### Tümünü Sıfırlama
- Sağ üst köşedeki **"Sıfırla"** butonuna tıklayın
- Tüm veriler silinecektir (geri alınamaz!)

---

## 🎯 Kullanım Senaryosu

### Günlük İş Akışı Örneği

**Sabah (Hazırlık)**
```
1. Lokanta açılışı öncesi hazırlanan ızgaralar sisteme girilir:
   - Tavuk Şiş: 80 adet
   - Adana Kebap: 60 adet
   - Tavuk Kanat: 100 adet
   - Kuzu Şiş: 40 adet
```

**Gün İçinde (Satış Takibi)**
```
2. Her ızgara satıldığında ilgili kutucuk işaretlenir
3. "Kalan" sayısını kontrol ederek stok durumu takip edilir
4. Gerekirse ek ızgara hazırlanır ve sisteme eklenir
```

**Akşam (Gün Sonu)**
```
5. Üst başlıktaki rapordan günlük toplam satış görüntülenir
6. Ertesi gün için sistem sıfırlanır
```

---

### Ana Ekran
- **Üst Başlık**: Toplam, Kalan, Satılan sayılarının özet görünümü
- **Hızlı Ekle Bölümü**: Varsayılan ve özel ızgaralar için giriş alanları
- **Takip Bölümü**: Kutucuk bazlı görsel takip sistemi

### Mobil Görünüm
- Tüm özellikler mobil cihazlarda da sorunsuz çalışır
- Dokunmatik ekran uyumlu
- Responsive tasarım

---

## 🛠️ Teknik Detaylar

### Dosya Yapısı
```
grill-tracking/
│
├── index.html              # Ana HTML dosyası
├── script.js               # JavaScript mantık katmanı
├── style.css               # Özel stil dosyası
├── README.md               # Bu dokümantasyon
│
└── assets/                 # Bootstrap varlıkları
    ├── css/                # Bootstrap CSS dosyaları
    ├── js/                 # Bootstrap JS dosyaları
    └── font/               # Bootstrap Icons
```

### Veri Yapısı

**LocalStorage Anahtarları:**
- `yemekTakip`: Izgara verileri (toplam ve satılan sayılar)
- `customItems`: Kullanıcı tarafından eklenen özel ızgaralar

**Örnek Veri Yapısı:**
```javascript
{
  "Tavuk Şiş": {
    "total": 80,
    "completed": 45
  },
  "Adana Kebap": {
    "total": 60,
    "completed": 38
  }
}
```

### Tarayıcı Desteği
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile Safari (iOS 13+)
- ✅ Chrome Mobile (Android 5+)

---

## 🔐 Güvenlik ve Gizlilik

- ✅ Tüm veriler **yerel olarak** (tarayıcıda) saklanır
- ✅ İnternet bağlantısı gerektirmez (offline çalışır)
- ✅ Hiçbir veri dış sunuculara gönderilmez
- ⚠️ **Önemli**: Tarayıcı geçmişi/önbelleği temizlenirse veriler kaybolur!

---

## ⚡ Performans

- **Hafif**: Toplam boyut < 5MB (Bootstrap dahil)
- **Hızlı**: Anında yükleme ve tepki süresi
- **Verimli**: Düşük bellek kullanımı
- **Optimize**: Mobil cihazlar için optimize edilmiş

---

## 🐛 Bilinen Sorunlar ve Çözümler

### Problem: Veriler kayboldu
**Çözüm**: Tarayıcı geçmişi temizlenmiş olabilir. Önbellek temizleme işlemlerinde dikkatli olun.

### Problem: Kutucuklar görünmüyor
**Çözüm**: Önce "Hızlı Ekle" bölümünden ızgara eklendiğinden emin olun.

### Problem: Mobilde butona tıklayamıyorum
**Çözüm**: Sayfayı yenileyin, hala devam ederse tarayıcıyı güncelleyin.

---

## 🔄 Güncellemeler

### Versiyon 1.0.0 (İlk Sürüm)
- ✅ Temel ızgara takip sistemi
- ✅ Hızlı ekleme özelliği
- ✅ Özel ızgara ekleme
- ✅ Kutucuk bazlı görsel takip
- ✅ LocalStorage entegrasyonu
- ✅ Responsive tasarım
- ✅ Karanlık tema


## 📞 İletişim ve Destek

**Geliştirici**: Osman Yavuz  
**Telefon**: 0541 737 35 32

## 📄 Lisans ve Kullanım

Bu uygulama, **Jandarma ve Sahil Güvenlik Akademisi Başkanlığı Sosyal Tesisler Müdürlüğü** için özel olarak geliştirilmiştir.

**Geliştirici**: Osman Yavuz  
**Kurum**: JSGA Sosyal Tesisler Müdürlüğü - Lokanta Kısım Amirliği

