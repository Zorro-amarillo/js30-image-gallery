const galleryContainer = document.querySelector('.img-container'),
    search = document.querySelector('.search'),
    searchForm = document.querySelector('.search-form');

let url = 'https://www.flickr.com/services/rest/?method=flickr.photos.search&per_page=30&api_key=87e33cb77ef4a0bf137d857330aa1f11&tags=tenerif&tag_mode=all&extras=url_m&format=json&nojsoncallback=1';

// Get data from API

async function getData(url) {
    const res = await fetch(url);
    const data = await res.json();

    console.log(data);
    showData(data);
}

getData(url);

// Insert img in html

function showData(data) {
    if (data.photos.photo.length === 0) {
        const errorText = document.createElement('div');
        galleryContainer.append(errorText);
        errorText.classList.add('error-text');
        errorText.textContent = 'Nothing is found. Please, check your search query.';
    }

    for (let i = 0; i < data.photos.photo.length; i++) {
        const div = document.createElement('div'),
            img = document.createElement('img');

        galleryContainer.append(div);
        div.appendChild(img);
        div.classList.add('gallery-block');
        img.classList.add('gallery-img');
        img.src = data.photos.photo[i].url_m;
        img.alt = `image`;
    }
}

// Change images

search.addEventListener('submit', changeImages);

function changeImages(event) {
    url = `https://www.flickr.com/services/rest/?method=flickr.photos.search&per_page=30&api_key=87e33cb77ef4a0bf137d857330aa1f11&tags=${searchForm.value}&tag_mode=all&extras=url_m&format=json&nojsoncallback=1`;

    if (searchForm.value === '') {
        url = 'https://www.flickr.com/services/rest/?method=flickr.photos.search&per_page=30&api_key=87e33cb77ef4a0bf137d857330aa1f11&tags=tenerif&tag_mode=all&extras=url_m&format=json&nojsoncallback=1';
    }

    event.preventDefault();
    galleryContainer.innerHTML = '';

    getData(url);
}

// logo onclick

const logo = document.querySelector('.logo');

logo.addEventListener('click', function() {
    window.location.reload ();
});

// Self-check

console.log('Итого баллов: 45. Форма для проверки: https://image-galery-cross-check.netlify.app/\nНе выполнены пункты:\n- Если в поле поиска ввести слово и отправить поисковый запрос, на странице отобразятся изображения соответствующей тематики, если такие данные предоставляет API\n- после отправки поискового запроса и отображения результатов поиска, поисковый запрос продолжает отображаться в поле ввода\n- Очень высокое качество оформления приложения и/или дополнительный не предусмотренный в задании функционал, улучшающий качество приложения\nВсе остальные пункты выполнены.');