# Sadece 4 Aşamada Kendi Başınıza İkametgâh Belgesi Alma
### 65 Yaş ve Üzeri Yetişkinler İçin Etkileşimli e-Devlet Kullanım Kılavuzu

[![Canlı Önizleme](https://img.shields.io/badge/Canlı_Önizleme-GitHub_Pages-0F766E?style=for-the-badge)](https://miftahalhaq.github.io/edevlet-ikametgah-kilavuzu/)
[![Ders](https://img.shields.io/badge/YTÜ_BÖTE-BTO2360_Yetişkin_Eğitimi-262E3B?style=for-the-badge)](#)

**Canlı Uygulama Bağlantısı:** [https://miftahalhaq.github.io/edevlet-ikametgah-kilavuzu/](https://miftahalhaq.github.io/edevlet-ikametgah-kilavuzu/)

---

## Proje Hakkında

Bu proje, **Yıldız Teknik Üniversitesi Eğitim Fakültesi Bilgisayar ve Öğretim Teknolojileri Eğitimi (BÖTE) Bölümü** kapsamında yürütülen **BTO2360 — Yetişkin Eğitimi ve Teknoloji** dersi dönem projesi olarak geliştirilmiştir.

Projenin temel amacı, 65 yaş ve üzeri yetişkin bireylerin günlük yaşamda sıkça ihtiyaç duydukları **Yerleşim Yeri (İkametgâh) ve Diğer Adres Belgesi** alma işlemini e-Devlet Kapısı üzerinden kimseye bağımlı kalmadan, kendi hızlarında ve güvenle gerçekleştirebilmelerini sağlamaktır.

---

## Kuramsal Temel ve Andragojik Tasarım İlkeleri

Materyal tasarımı, yetişkin eğitimi literatüründeki üç temel kuram üzerine inşa edilmiştir:

* **Malcolm Knowles (Andragoji Kuramı):**
  * *İhtiyaç Bilinci:* Ana ekranda ve kritik adımlarda işlemin günlük yaşamdaki önemi açıkça vurgulanır.
  * *Öz-Yönelimli Öğrenme:* Kullanıcılar yazı boyutunu, ses hızını ve sesli anlatımı istedikleri an kontrol edebilir; açıklamayı dinleyip hazır hissettiklerinde **Devam Et** butonuna basarak ilerler.
  * *Yaşam Deneyimi:* Onay kutuları kâğıt formlardaki imzaya benzetilmiş, arayüzde basılı kullanım kılavuzu (*Nordic Instructional Manual*) estetiği benimsenmiştir.
  * *Problem Merkezlilik ve İçsel Motivasyon:* 17 mikro adım **4 ana aşamaya** bölünmüş, hatalı dokunuşlarda kullanıcıyı başa döndürmeyen sabırlı ve destekleyici geri bildirimler kullanılmıştır.
* **David Kolb (Deneyimsel Öğrenme Döngüsü):**
  * *Somut Yaşantı* (gerçek ekran görüntüleri üzerinde dokunarak uygulama), *Yansıtıcı Gözlem* (kademeli nazik uyarılar), *Soyut Kavramsallaştırma* (kapanış ekranında *Aile Hekimi Sorgulama* ve *Sağlık Sonuçları* gibi diğer hizmetlere beceri aktarımı) ve *Aktif Deneyimleme* (yönlendirmesiz mod ve gerçek e-Devlet pratiği) adımları bir arada sunulur.
* **Jane Vella (Diyalog Temelli Yetişkin Eğitimi):**
  * Buyurgan emir kipleri yerine saygılı **siz** dili ve yargılamayan, güven verici bir anlatım tonu kullanılır.

---

## Öne Çıkan Özellikler

* **İki Aşamalı Öğrenme Yapısı:**
  1. **Rehberli Eğitim:** Her adımda sesli ve yazılı açıklama kartı, **Tekrar** (sesi yeniden dinleme) butonu, turuncu hedef vurgusu ve ekran dışındaki butonlar için üstten açılan iki yönlü (*Aşağı / Yukarı kaydırınız*) kaydırma rehberi sunar.
  2. **Bağımsız Uygulama:** Rehberli eğitim tamamlandığında kilidi açılır. Yönlendirme olmadan pratik yapma imkânı tanır; 20 saniye hareketsizlikte veya hatalı dokunuşlarda kademeli nazik ipuçları verir.
* **Tıklanabilir 4 Aşamalı İlerleme Çubuğu:** Açılan aşamalar arasında tek dokunuşla geçiş yapılabilir.
* **Erişilebilirlik (WCAG 2.2 Uyumlu):**
  * Ekran okunabilirliği yüksek **Lexend** yazı tipi (`24pt` Normal Yazı ve `28pt` Büyük Yazı seçenekleri).
  * `0.85x` Yavaş Ses ve `1.0x` Normal Ses hızı ayarı.
  * Gerçek e-Devlet arayüzüyle karışmayı önleyen sıcak krem (`#FAF6F0`) ve çam yeşili (`#0F766E`) yüksek kontrastlı renk paleti.
* **Doğal İnsan Sesi ve Veri Güvenliği:** Yapay zekâ sesi veya avatarı kullanılmamış, toplam **21 adet ses kaydı** geliştiricinin kendi sesiyle oluşturulmuştur. Gerçek veriler yerine **Ahmet Yılmaz** örnek profili ve gizlilik uyarısı yer alır.

---

## Kullanılan Teknolojiler

* **HTML5 & CSS3:** 9:16 dikey mobil çerçeve, CSS değişkenleri ile canlı tipografi ölçekleme ve sabit üst navigasyon.
* **Vanilla JavaScript:** Piksel hassasiyetinde etkileşim alanları, iki yönlü görünürlük hesaplaması, 20 saniyelik hareketsizlik sayacı ve aşama kilidi yönetimi.
* **Web Audio API & HTML5 Audio:** Seslerin üst üste binmesini önleyen çakışmasız ses kontrolü ve yumuşak geri bildirim efektleri.
* **GitHub Pages:** Kurulum gerektirmeyen doğrudan mobil ve masaüstü web erişimi.

---

## Klasör Yapısı

```text
edevlet-ikametgah-kilavuzu/
├── index.html              # Ana uygulama arayüzü, ekranlar ve modallar
├── style.css               # Nordic Instructional Manual stil ve erişilebilirlik kuralları
├── app.js                  # 17 adımlık akış verisi, ses yönetimi ve etkileşim mantığı
├── README.md               # Proje dokümantasyonu
└── assets/
    ├── audio/              # 21 adet doğal Türkçe sesli yönlendirme ve uyarı kaydı (.mp3)
    └── images/             # e-Devlet mobil ekran görüntüleri ve logo (.jpg / .png)
