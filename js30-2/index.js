let url = 'https://www.flickr.com/services/rest/?method=flickr.photos.search&per_page=30&api_key=87e33cb77ef4a0bf137d857330aa1f11&tags=spring,nature&tag_mode=all&extras=url_m&format=json&nojsoncallback=1';

// Get data from API

async function getData() {
    const res = await fetch(url);
    const data = await res.json();

    // Insert img in html

    const galleryContainer = document.querySelector('.img-container');

    function showData() {
        for (let i = 0; i < data.photos.photo.length; i++) {
            const div = document.createElement('div');
            div.classList.add('gallery-block')
            const img = document.createElement('img');
            img.classList.add('gallery-img')
            img.src = data.photos.photo[i].url_m;
            img.alt = `image`;
            div.appendChild(img)
            galleryContainer.append(div);
        }
    }
    showData();
}
getData();

// Change images

const input = document.querySelector('.search-form');

function changeImages() {
    input.addEventListener('change', function() {
        url = `https://www.flickr.com/services/rest/?method=flickr.photos.search&per_page=30&api_key=87e33cb77ef4a0bf137d857330aa1f11&tags=${input.value}&tag_mode=all&extras=url_m&format=json&nojsoncallback=1`;
        getData()
    });
}

// Self-check

console.log('Итого баллов: 45. Форма для проверки: https://image-galery-cross-check.netlify.app/\nНе выполнены пункты:\n- Если в поле поиска ввести слово и отправить поисковый запрос, на странице отобразятся изображения соответствующей тематики, если такие данные предоставляет API\n- после отправки поискового запроса и отображения результатов поиска, поисковый запрос продолжает отображаться в поле ввода\n- Очень высокое качество оформления приложения и/или дополнительный не предусмотренный в задании функционал, улучшающий качество приложения\nВсе остальные пункты выполнены.');