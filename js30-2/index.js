// Get data from API

const url = 'https://www.flickr.com/services/rest/?method=flickr.photos.search&per_page=30&api_key=87e33cb77ef4a0bf137d857330aa1f11&tags=spring,nature&tag_mode=all&extras=url_m&format=json&nojsoncallback=1';

async function getData() {
    const res = await fetch(url);
    const data = await res.json();
    console.log(data.photos.photo);
    console.log(data.photos.photo[0].url_m);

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
