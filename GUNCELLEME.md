# Netly v1.5.1
GitHub'da app.js, version.js ve config.js dosyalarını üzerine yazarak yükleyin. Başka bir şey gerekmez.

Bu sürümle birlikte tablo/formül/giriş alanı değişiklikleri artık sadece GitHub'daki config.js ile yapılır:
- config.js içindeki "dataVersion" sayısı Firebase'deki yayından büyükse herkes GitHub'daki yapıyı kullanır (JSON yüklemeye gerek yok).
- Her yapı değişikliğinde dataVersion 1 artırılır (bunu ben yapıp veriyorum). Şu an: 0.
- Yönetici panelinden yapılan değer değişiklikleri (zam, limitler) yine çalışır; "Herkese yayınla" ile yayınlanır.
