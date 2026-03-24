// Sayfadaki tüm linkleri topla
let allLinks = Array.from(document.querySelectorAll('a')).map(a => a.href);

// Sadece aynı domaine/yola ait olanları filtrele ve '#' (anchor) linklerini temizle
let docLinks = allLinks
    .filter(link => link.startsWith(window.location.origin)) 
    .map(link => link.split('#')[0]) // Sayfa içi atlama linklerini temizler
    .filter((value, index, array) => array.indexOf(value) === index); // Tekrarlananları siler

// Sonucu alt alta yazdır
console.log(docLinks.join('\n'));