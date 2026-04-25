const API_KEY = "55396799-af467bce3dc1f029cc7ffe916";
const URL = "https://pixabay.com/api/";
let query = "cat";
const type = "horizontal";
let page = 1;
let per_page = 6;

const listRef = document.querySelector(".list")
const loadMoreBtn = document.querySelector(".btn")

function getImages() {
  return fetch(`${URL}?key=${API_KEY}&q=${query}&image_type=${type}&page=${page}&per_page=${per_page}`)
    .then(res => res.json())
}

getImages().then((res) => createImagesItems(res.hits));

function createImagesItems(array) {
  const item = array
    .map(({ largeImageURL, name }) => {
      return `<li class="item">
<img src="${largeImageURL}" alt="${name}">
</li>`;
    })
    .join("");
  listRef.insertAdjacentHTML("beforeend", item);
}

loadMoreBtn.addEventListener("click", () => {
  page += 1;
  getImages().then((res) => {
    const totalPages = Math.ceil(res.totalHits / per_page);

    console.log(totalPages);
    console.log();

    if (page >= totalPages) {
      loadMoreBtn.style.display = "none";
      return;
    }

    createImagesItems(res.hits);
  });
});