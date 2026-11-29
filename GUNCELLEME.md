# Netly güncellemesi (v1.5.0)

## 1) GitHub'a yükleme
Bu klasördeki şu dosyaları GitHub'da aynı yerlere yükleyin (üzerine yazın):
app.js, app.css, index.html, sw.js, **version.js (yeni)**, config.js
`firebase-config.js` dosyasına dokunmayın.

## 2) Yeni tabloyu yayınlama (önemli)
Uygulama canlı olarak Firebase'deki yayını gösterir; tablo değişikliklerinin herkese gitmesi için yayınlamanız gerekir:
1. Uygulamada Yönetici girişi yapın → **Yayınla & geçmiş** sekmesi.
2. **Yedek yükle** → `netly-yapilandirma.json` dosyasını seçin (taslağa yüklenir).
3. Not yazıp **Herkese yayınla**'ya basın.
Not: Hızlı ayarlardaki değerler (zam, vergi limitleri vb.) yeni tablodakilerle değişir. Önceden panelden elle değiştirdiğiniz bir değer varsa yayından sonra kontrol edin.

## 3) Bundan sonra güncelleme bildirimi
Bu sürümden itibaren GitHub'a yeni dosyalar yüklendiğinde uygulama açıkken veya tekrar açıldığında "Netly'nin yeni sürümü hazır — Güncelle" çubuğu çıkar. Güncelle'ye basmanız yeterli; uygulamayı silmek gerekmez.
Kural: her güncellemede **version.js** içindeki sürüm numarası artırılır (ben her pakette artırıp veriyorum). Bu dosya değişmezse bildirim çıkmaz.
Bu sürüme geçişin kendisi bildirimsiz olabilir; sayfayı bir kez kapatıp açmanız yeterli. Altta "v1.5.0" yazısı görünüyorsa güncel sürümdesiniz.
