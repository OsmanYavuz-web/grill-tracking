// Veri yapısı
let items = JSON.parse(localStorage.getItem('yemekTakip')) || {};

// Sayfa yüklendiğinde mevcut verileri göster
document.addEventListener('DOMContentLoaded', function () {
    loadCustomItems();
    loadItems();
});

// Yeni öğe ekleme fonksiyonu
function addItem(inputId, itemName) {
    const input = document.getElementById(inputId);
    const quantity = parseInt(input.value);

    if (quantity <= 0 || isNaN(quantity)) {
        alert('Lütfen geçerli bir miktar girin!');
        return;
    }

    // Mevcut öğeyi güncelle veya yeni öğe oluştur
    if (items[itemName]) {
        items[itemName].total += quantity;
        items[itemName].completed = items[itemName].completed || 0;
    } else {
        items[itemName] = {
            total: quantity,
            completed: 0
        };
    }

    // LocalStorage'a kaydet
    saveToLocalStorage();

    // Arayüzü güncelle
    loadItems();

    // Input'u temizle
    input.value = '';
}

// Kutucuk tıklama fonksiyonu
function toggleBox(itemName, boxIndex) {
    if (!items[itemName]) return;

    const item = items[itemName];
    const box = document.querySelector(`[data-item="${itemName}"][data-index="${boxIndex}"]`);

    if (box.classList.contains('completed')) {
        // Kutucuğu geri al
        box.classList.remove('completed');
        box.innerHTML = '';
        item.completed--;
    } else {
        // Kutucuğu işaretle
        box.classList.add('completed');
        box.innerHTML = '<i class="bi bi-check-lg"></i>';
        item.completed++;
    }

    // LocalStorage'a kaydet
    saveToLocalStorage();

    // Sadece sayı bilgilerini güncelle
    updateCountInfo(itemName);
}

// Öğeleri yükleme fonksiyonu
function loadItems() {
    const container = document.getElementById('items-container');
    container.innerHTML = '';

    let hasItems = false;

    for (const [itemName, itemData] of Object.entries(items)) {
        if (itemData.total > 0) {
            hasItems = true;
            const itemRow = document.createElement('div');
            itemRow.className = 'item-row';

            // Sol taraf - Yemek adı ve sıfırlama butonu
            const leftSection = document.createElement('div');
            leftSection.className = 'left-section';

            // Yemek adı
            const itemNameDiv = document.createElement('div');
            itemNameDiv.className = 'item-name';
            itemNameDiv.innerHTML = `${itemName}`;

            // Butonlar için ayrı div
            const buttonsDiv = document.createElement('div');
            buttonsDiv.className = 'item-buttons';

            const resetButton = document.createElement('button');
            resetButton.className = 'btn btn-outline-warning btn-sm';
            resetButton.innerHTML = '<i class="bi bi-arrow-repeat"></i>';
            resetButton.title = `${itemName} sıfırla`;
            resetButton.onclick = () => resetItem(itemName);

            const deleteButton = document.createElement('button');
            deleteButton.className = 'btn btn-outline-danger btn-sm ms-1';
            deleteButton.innerHTML = '<i class="bi bi-trash"></i>';
            deleteButton.title = `${itemName} sil`;
            deleteButton.onclick = () => deleteItem(itemName);

            buttonsDiv.appendChild(resetButton);
            buttonsDiv.appendChild(deleteButton);

            const nameRow = document.createElement('div');
            nameRow.className = 'name-row';
            nameRow.appendChild(itemNameDiv);
            nameRow.appendChild(buttonsDiv);

            // Sayı bilgileri
            const remaining = itemData.total - itemData.completed;
            const countInfo = document.createElement('div');
            countInfo.className = 'count-info';
            countInfo.innerHTML = `
                <div class="count-item">
                    <span class="count-label">KALAN</span>
                    <span class="count-value kalan">${remaining}</span>
                </div>
                <div class="count-item">
                    <span class="count-label">SATILAN</span>
                    <span class="count-value satilan">${itemData.completed}</span>
                </div>
                <div class="count-item">
                    <span class="count-label">TOPLAM</span>
                    <span class="count-value">${itemData.total}</span>
                </div>
            `;

            leftSection.appendChild(nameRow);
            leftSection.appendChild(countInfo);

            // Sağ taraf - Kutucuklar
            const boxesContainer = document.createElement('div');
            boxesContainer.className = 'boxes-container';

            // Toplam kutucuk sayısı kadar kutucuk oluştur
            for (let i = 0; i < itemData.total; i++) {
                const box = document.createElement('div');
                box.className = 'box';
                box.setAttribute('data-item', itemName);
                box.setAttribute('data-index', i);

                // Eğer bu kutucuk tamamlanmışsa işaretle
                if (i < itemData.completed) {
                    box.classList.add('completed');
                    box.innerHTML = '<i class="bi bi-check-lg"></i>';
                }

                box.addEventListener('click', () => toggleBox(itemName, i));
                boxesContainer.appendChild(box);
            }

            itemRow.appendChild(leftSection);
            itemRow.appendChild(boxesContainer);
            container.appendChild(itemRow);
        }
    }

    // Eğer hiç öğe yoksa bilgi mesajı göster
    if (!hasItems) {
        const emptyMessage = document.createElement('div');
        emptyMessage.className = 'empty-message';
        emptyMessage.innerHTML = `
            <div class="empty-content">
                <i class="bi bi-clipboard-x"></i>
                <h4>Henüz Izgara Eklenmemiş</h4>
                <p>Izgara takibi yapmak için yukarıdaki "Hızlı Ekle" bölümünden ızgara ekleyin.</p>
            </div>
        `;
        container.appendChild(emptyMessage);
    }
    
    // Raporu güncelle
    updateReport();
}

// Sayı bilgilerini güncelleme fonksiyonu
function updateCountInfo(itemName) {
    const itemData = items[itemName];
    if (!itemData) return;
    
    const countInfo = document.querySelector(`[data-item="${itemName}"]`).closest('.item-row').querySelector('.count-info');
    
    if (countInfo) {
        const remaining = itemData.total - itemData.completed;
        countInfo.innerHTML = `
            <div class="count-item">
                <span class="count-label">KALAN</span>
                <span class="count-value kalan">${remaining}</span>
            </div>
            <div class="count-item">
                <span class="count-label">SATILAN</span>
                <span class="count-value satilan">${itemData.completed}</span>
            </div>
            <div class="count-item">
                <span class="count-label">TOPLAM</span>
                <span class="count-value">${itemData.total}</span>
            </div>
        `;
    }
    
    // Raporu güncelle
    updateReport();
}

// Özet güncelleme fonksiyonu
function updateReport() {
    let totalItems = 0;
    let totalRemaining = 0;
    let totalSold = 0;

    // Tüm öğeleri döngüye al
    for (const [itemName, itemData] of Object.entries(items)) {
        if (itemData.total > 0) {
            totalItems += itemData.total;
            totalSold += itemData.completed;
            totalRemaining += (itemData.total - itemData.completed);
        }
    }

    // Header rapor değerlerini güncelle
    document.getElementById('header-total').textContent = totalItems;
    document.getElementById('header-remaining').textContent = totalRemaining;
    document.getElementById('header-sold').textContent = totalSold;
}

// LocalStorage'a kaydetme fonksiyonu
function saveToLocalStorage() {
    localStorage.setItem('yemekTakip', JSON.stringify(items));
}

// Tümünü temizleme fonksiyonu
function clearAll() {
    if (confirm('Tüm verileri silmek istediğinizden emin misiniz?')) {
        items = {};
        localStorage.removeItem('yemekTakip');
        loadItems();
    }
}

// Enter tuşu ile ekleme
document.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        const activeElement = document.activeElement;
        if (activeElement.tagName === 'INPUT' && activeElement.type === 'number') {
            const inputId = activeElement.id;
            const itemName = getItemNameById(inputId);
            if (itemName) {
                addItem(inputId, itemName);
            }
        }
    }
});

// Input ID'sinden yemek adını alma
function getItemNameById(inputId) {
    const itemMap = {
        'tavuk-sis': 'Tavuk Şiş',
        'tavuk-kanat': 'Tavuk Kanat',
        'adana-kebap': 'Adana Kebap',
        'kuzu-sis': 'Kuzu Şiş'
    };

    // Özel öğeler için kontrol
    if (inputId.startsWith('custom-')) {
        try {
            const customItems = JSON.parse(localStorage.getItem('customItems')) || [];
            if (Array.isArray(customItems)) {
                const customItem = customItems.find(item => item.id === inputId);
                return customItem ? customItem.name : null;
            }
        } catch (error) {
            return null;
        }
    }

    return itemMap[inputId];
}

// Yeni öğe ekleme modalını göster
function showAddItemModal() {
    const modal = new bootstrap.Modal(document.getElementById('addItemModal'));
    modal.show();
}

// Yeni öğe ekleme fonksiyonu
function addNewItem() {
    const itemName = document.getElementById('newItemName').value.trim();
    const itemIcon = document.getElementById('newItemIcon').value;

    if (!itemName) {
        alert('Lütfen bir isim girin!');
        return;
    }

    // Yeni öğeyi localStorage'a kaydet
    const newItem = {
        name: itemName,
        icon: itemIcon,
        id: 'custom-' + Date.now()
    };

    try {
        let customItems = JSON.parse(localStorage.getItem('customItems')) || [];
        if (!Array.isArray(customItems)) {
            customItems = [];
        }
        customItems.push(newItem);
        localStorage.setItem('customItems', JSON.stringify(customItems));
    } catch (error) {
        console.error('Özel öğe eklenirken hata:', error);
        localStorage.removeItem('customItems');
        // Yeni dizi oluştur ve tekrar dene
        localStorage.setItem('customItems', JSON.stringify([newItem]));
    }

    // Yeni input alanı oluştur
    createCustomInput(newItem);

    // Modal'ı kapat
    const modal = bootstrap.Modal.getInstance(document.getElementById('addItemModal'));
    modal.hide();

    // Form'u temizle
    document.getElementById('newItemName').value = '';
    document.getElementById('newItemIcon').value = 'bi-fire';
}

// Özel input alanı oluştur
function createCustomInput(item) {
    const container = document.getElementById('quick-add-items');
    const col = document.createElement('div');
    col.className = 'col-md-3 col-sm-6';

    col.innerHTML = `
        <div class="quick-add-item">
            <div class="d-flex justify-content-between align-items-center mb-1">
                <label>${item.name}</label>
                <button class="btn btn-outline-danger btn-sm" onclick="deleteCustomItem('${item.id}', '${item.name}')" title="Sil">
                    <i class="bi bi-trash"></i>
                </button>
            </div>
            <div class="input-group input-group-sm">
                <input type="number" class="form-control" id="${item.id}" min="0" placeholder="0">
                <button class="btn btn-primary btn-sm" onclick="addItem('${item.id}', '${item.name}')">
                    <i class="bi bi-plus"></i>
                </button>
            </div>
        </div>
    `;

    container.appendChild(col);
}

// Sayfa yüklendiğinde özel öğeleri yükle
document.addEventListener('DOMContentLoaded', function () {
    loadCustomItems();
    loadItems();
});

// Özel öğeleri yükle
function loadCustomItems() {
    try {
        const customItems = JSON.parse(localStorage.getItem('customItems')) || [];
        if (Array.isArray(customItems)) {
            customItems.forEach(item => {
                createCustomInput(item);
            });
        }
    } catch (error) {
        console.error('Özel öğeler yüklenirken hata:', error);
        localStorage.removeItem('customItems');
    }
}

// Özel öğe silme fonksiyonu
function deleteCustomItem(itemId, itemName) {
    if (confirm(`"${itemName}" ızgarasını silmek istediğinizden emin misiniz?`)) {
        try {
            // LocalStorage'dan özel öğeyi kaldır
            let customItems = JSON.parse(localStorage.getItem('customItems')) || [];
            if (Array.isArray(customItems)) {
                customItems = customItems.filter(item => item.id !== itemId);
                localStorage.setItem('customItems', JSON.stringify(customItems));
            }

            // Eğer bu öğeden takip edilen veri varsa onu da kaldır
            if (items[itemName]) {
                delete items[itemName];
                saveToLocalStorage();
            }

                // Arayüzü yeniden yükle
    refreshCustomItems();
    loadItems();

        } catch (error) {
            console.error('Özel öğe silinirken hata:', error);
            alert('Silme işlemi sırasında bir hata oluştu.');
        }
    }
}

// Özel öğeleri yeniden yükle (silme işlemi için)
function refreshCustomItems() {
    const container = document.getElementById('quick-add-items');
    // Sadece varsayılan öğeleri tut, özel öğeleri kaldır
    const defaultItems = container.querySelectorAll('.col-md-3.col-sm-6');
    defaultItems.forEach((item, index) => {
        // İlk 4 öğe varsayılan öğelerdir (Tavuk Şiş, Tavuk Kanat, Adana Kebap, Kuzu Şiş)
        if (index >= 4) {
            item.remove();
        }
    });

    // Özel öğeleri tekrar yükle
    loadCustomItems();
}

// Tekil öğe sıfırlama fonksiyonu
function resetItem(itemName) {
    if (confirm(`"${itemName}" ızgarasının tiklerini sıfırlamak istediğinizden emin misiniz?`)) {
        try {
            // Sadece completed sayısını sıfırla
            if (items[itemName]) {
                items[itemName].completed = 0;
                saveToLocalStorage();

                // Arayüzü güncelle
                loadItems();
            }
        } catch (error) {
            console.error('Öğe sıfırlanırken hata:', error);
            alert('Sıfırlama işlemi sırasında bir hata oluştu.');
        }
    }
}

// Tekil öğe silme fonksiyonu
function deleteItem(itemName) {
    if (confirm(`"${itemName}" ızgarasını tamamen silmek istediğinizden emin misiniz? Bu işlem geri alınamaz!`)) {
        try {
            // Öğeyi tamamen sil
            if (items[itemName]) {
                delete items[itemName];
                saveToLocalStorage();

                // Arayüzü güncelle
                loadItems();
            
            }
        } catch (error) {
            console.error('Öğe silinirken hata:', error);
            alert('Silme işlemi sırasında bir hata oluştu.');
        }
    }
} 