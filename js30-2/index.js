const galleryContainer = document.querySelector('.img-container'),
    search = document.querySelector('.search'),
    searchForm = document.querySelector('.search-form');

let url = 'https://www.flickr.com/services/rest/?method=flickr.photos.search&per_page=30&api_key=87e33cb77ef4a0bf137d857330aa1f11&tags=tenerif&tag_mode=all&extras=url_c&format=json&nojsoncallback=1';
let modalBg;

// Get data from API

async function getData(url) {
    const res = await fetch(url);
    const data = await res.json();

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
        img.src = data.photos.photo[i].url_c;
        img.alt = `image`;
    }
}

// Change images

search.addEventListener('submit', changeImages);

function changeImages(event) {
    url = `https://www.flickr.com/services/rest/?method=flickr.photos.search&per_page=30&api_key=87e33cb77ef4a0bf137d857330aa1f11&tags=${searchForm.value}&tag_mode=all&extras=url_c&format=json&nojsoncallback=1`;

    if (searchForm.value === '') {
        url = 'https://www.flickr.com/services/rest/?method=flickr.photos.search&per_page=30&api_key=87e33cb77ef4a0bf137d857330aa1f11&tags=tenerif&tag_mode=all&extras=url_c&format=json&nojsoncallback=1';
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

// Scale on a click

galleryContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('gallery-img')) {
        showModal(e);
    }
});

function showModal(e) {
    const modalWrap = document.createElement('div'),
        modalCloseBtn = document.createElement('div');
    modalBg = document.createElement('div'),
    modalImg = document.createElement('img');

    document.body.prepend(modalBg);
    modalBg.append(modalWrap);
    modalWrap.append(modalCloseBtn, modalImg);

    modalBg.classList.add('modal-bg');
    modalWrap.classList.add('modal-wrap');
    modalCloseBtn.classList.add('modal-close-btn');
    modalImg.src = e.target.src;
    modalImg.classList.add('modal-img');

    setTimeout(() => {
        modalBg.classList.add('modal-bg_active');
    }, 0);

    document.body.style.overflow = 'hidden';

    modalBg.addEventListener('click', (e) => {
        if (!e.target.classList.contains('modal-img')) {
            hideModal(e);
        }
    });
}

function hideModal(e) {
    modalBg.classList.remove('modal-bg_active');

    setTimeout(() => {
        modalBg.remove();
    }, 500);

    document.body.style.overflow = '';
}

// Self-check

console.log(`
Баллы за задание - 60 (из максимально возможных 60 баллов). Все пункты выполнены.

Баллы по пунктам:
[+] 1) Вёрстка +10
> на странице есть несколько фото и строка поиска +5
> в футере приложения есть ссылка на гитхаб автора приложения, год создания приложения, логотип курса со ссылкой на курс +5
[+] 2) При загрузке приложения на странице отображаются полученные от API изображения +10
[+] 3) Если в поле поиска ввести слово и отправить поисковый запрос, на странице отобразятся изображения соответствующей тематики, если такие данные предоставляет API +10
[+] 4) Поиск +30
при открытии приложения курсор находится в поле ввода +5
> есть placeholder +5
> автозаполнение поля ввода отключено (нет выпадающего списка с предыдущими запросами) +5
> поисковый запрос можно отправить нажатием клавиши Enter +5
> после отправки поискового запроса и отображения результатов поиска, поисковый запрос продолжает отображаться в поле ввода +5
> в поле ввода есть крестик, при клике по которому поисковый запрос из поля ввода удаляется и отображается placeholder +5
[+] 5) Дополнительный, не предусмотренный в задании функционал, улучшающий качество приложения +10
`);