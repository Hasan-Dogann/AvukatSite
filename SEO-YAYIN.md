# SEO ve yayın sonrası takip

## Hazırlanan teknik temel

Mevcut adresler korunarak 25 sayfa önceden HTML olarak oluşturulur. Canonical adresleri www sürümünde birleştirilir. 24 adresli sitemap makale sayfalarını da içerir. Gerçek büro iletişim bilgileri ve yapılandırılmış veriler birbiriyle tutarlıdır. Her sayfada tek H1, taranabilir iç bağlantılar, açıklama ve paylaşım görseli vardır. 3D sahne ayrı JavaScript parçasında yüklenir ve WebGL olmadan anlamlı yedek görsel gösterilir.

## Yayın kontrolü

1. Vercel projesinin gerçekten bu depoya ve üretim dalına bağlı olduğunu doğrulayın. Önizleme çalıştıktan sonra üretim dalına birleştirin.
2. Üretimde `/`, `/about`, `/contact`, bir hizmet ve bir makale adresinin HTML yanıtında doğru başlık ve içerik bulunduğunu kontrol edin. Var olmayan adres 404 dönmelidir.
3. www dışındaki alan adı ve sondaki slash varyantlarını doğrulayın. Yönlendirme döngüsü olmamalıdır. HTTP sürümü HTTPS'e yönlenmelidir.
4. `/robots.txt`, `/sitemap.xml` ve `/social-preview.jpg` yanıtlarını doğrulayın. Üretim yanıtında noindex olmamalıdır.
5. Google Rich Results Test ile ana sayfa ve makale verilerini kontrol edin. Yapılandırılmış veri, özel arama görünümü garantisi sağlamaz.
6. PageSpeed Insights ile gerçek üretim adresini mobil ve masaüstünde ölçün. Yerel testler gerçek kullanıcı Core Web Vitals verisi sağlamaz.

## Hesap sahibi erişimiyle yapılacaklar

- Google Search Console'da alan adı mülkünü doğrulayın veya mevcut mülkü kullanın. Yeni mülk gerekmiyorsa mevcut geçmişi koruyun.
- Sitemap olarak `https://www.doganhukukburosu.com/sitemap.xml` gönderin; anasayfa ve önemli hizmetler için URL Denetimi'ni kullanın.
- Dizin oluşturma, seçilen canonical ve tarama hatalarını kontrol edin. Tekrar tarama ve sıralama değişikliği anlık değildir.
- Mevcut Google İşletme Profili'nde isim, adres, telefon ve web sitesi bilgilerini gerçek büro bilgileriyle eşleştirin. Doğrulanmış çalışma saatleri ve gerçek büro görselleri hesap sahibi tarafından eklenebilir. Bu çalışmada profil değiştirilmemiştir.
- Search Console performansında `Lüleburgaz avukat` ve hizmet sorgularını sayfa, cihaz ve ülkeye göre izleyin. Değişiklik öncesi dönemle eşit uzunlukta dönemleri karşılaştırın; ortalama sıra tek başına yeterli değildir.
- Makaleler mevcut kaynak içerikten korunmuştur. Yayın tarihi ileri alınmamıştır. Hukuki içerikler mevzuat ve uygulama bakımından Avukat Mehmet Doğan tarafından gözden geçirilmelidir.

## İddiaların sınırı

Google'da birinci sıra veya belirli süre içinde sıralama artışı garanti edilmez. Teknik SEO'nun yanında alaka düzeyi, rekabet, konum, büro profili, dış referanslar ve Google'ın değerlendirmesi etkilidir. Sahte yorum, bağlantı satın alma veya anahtar kelimeyle doldurulmuş seri sayfalar önerilmez.

## Kaynaklar

- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- https://developers.google.com/search/docs/appearance/structured-data/local-business
- https://vercel.com/docs/project-configuration/vercel-json
