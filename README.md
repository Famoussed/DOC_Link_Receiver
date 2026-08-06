# DOC Link Receiver

> Bir dokümantasyon sitesinin **tüm iç linklerini tek seferde çıkaran** ve bunları NotebookLM'e
> kaynak olarak eklerken **düzenli isimlendiren** iki küçük tarayıcı konsolu scripti.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![NotebookLM](https://img.shields.io/badge/NotebookLM-4285F4?logo=googlegemini&logoColor=white)
![No install](https://img.shields.io/badge/kurulum-gerekmiyor-brightgreen)

---

## Problem

Bir dokümantasyon sitesinin tamamını NotebookLM'e kaynak olarak vermek istiyorsun. Ama linkleri
tek tek kopyalamak onlarca sayfada işkenceye dönüşüyor — ve eklediğin kaynaklar NotebookLM'de
anlamsız uzun başlıklarla listeleniyor.

Bu depoda o iki sorunu çözen iki script var.

---

## 1) `script.js` — Link toplayıcı

Hedef dokümantasyon sitesinde tarayıcı konsolunu aç, scripti yapıştır ve çalıştır.

Ne yapıyor:

- Sayfadaki **tüm** `<a>` linklerini toplar,
- Yalnızca **aynı domaine** ait olanları bırakır (dış bağlantıları eler),
- `#` ile başlayan **sayfa içi atlama** parçalarını temizler,
- **Tekrar eden** linkleri siler,
- Sonucu konsola alt alta yazdırır — doğrudan kopyalayıp NotebookLM'e yapıştırabilirsin.

```js
// Doküman sitesinde F12 → Console → yapıştır → Enter
```

## 2) `Renamer.js` — NotebookLM kaynak isimlendirici

NotebookLM'de kaynak paneli açıkken konsolda çalıştır.

Ne yapıyor:

- Yüklü tüm kaynakları sırayla bulur,
- Her birini `1. Hafta`, `2. Hafta`, `3. Hafta` … biçiminde yeniden adlandırır,
- Görünen başlığın yanı sıra `aria-label` ve tooltip etiketlerini de günceller
  (erişilebilirlik etiketleri eski adla kalmaz).

Ders notları gibi sıralı kaynaklarla çalışırken listeyi okunabilir hale getirir.

---

## Kullanım

Her iki script de kurulum gerektirmez:

1. İlgili sayfayı aç (dokümantasyon sitesi ya da NotebookLM).
2. `F12` → **Console** sekmesi.
3. Scriptin içeriğini yapıştır, `Enter`.

---

## Notlar

- `Renamer.js`, NotebookLM'in mevcut arayüz sınıf adlarına (`.single-source-container`,
  `.source-title`) bağlıdır. Google arayüzü değişirse seçicilerin güncellenmesi gerekebilir.
- Scriptler yalnızca senin tarayıcında, senin oturumunda çalışır; hiçbir veri dışarı gönderilmez.

---

## İletişim

**Ahmet Selim Çiftci** — [GitHub](https://github.com/Famoussed) · [LinkedIn](https://www.linkedin.com/in/ahmet-selim-çiftci-51472035b)
