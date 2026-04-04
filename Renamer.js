/**
 * NotebookLM Kaynak Listesi İsim Değiştirme Scripti
 */
const renameSources = () => {
    // Tüm kaynak konteynerlerini seçiyoruz
    const sourceContainers = document.querySelectorAll('.single-source-container');
    
    if (sourceContainers.length === 0) {
        console.error("Kaynak dosyaları bulunamadı. Lütfen kaynak panelinin açık olduğundan emin olun.");
        return;
    }

    sourceContainers.forEach((container, index) => {
        const weekName = `${index + 1}. Hafta`;
        
        // 1. Görünür başlığı değiştir (span içerisindeki metin)
        const titleSpan = container.querySelector('.source-title span');
        if (titleSpan) {
            titleSpan.innerText = weekName;
        }

        // 2. Erişilebilirlik etiketlerini ve tooltipleri güncelle (Opsiyonel ama temizlik için iyi olur)
        const titleDiv = container.querySelector('.source-title');
        if (titleDiv) titleDiv.setAttribute('aria-label', weekName);

        const mainButton = container.querySelector('.source-stretched-button');
        if (mainButton) mainButton.setAttribute('aria-label', weekName);

        const moreButton = container.querySelector('.source-item-more-button');
        if (moreButton) {
            moreButton.setAttribute('aria-description', weekName);
            moreButton.setAttribute('aria-label', weekName);
        }

        const checkboxInput = container.querySelector('input[type="checkbox"]');
        if (checkboxInput) checkboxInput.setAttribute('aria-label', weekName);
    });

    console.log(`${sourceContainers.length} adet dosya ismi başarıyla güncellendi.`);
};

renameSources();
