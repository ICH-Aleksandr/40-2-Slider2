const root = document.querySelector("#root");

let activeIndex = 0;

const images = [
  "https://artworld.ru/images/cms/content/catalog2/kartina_v_interier_pejzazh_maslom_v_lesnoj_tishi_ki200106.jpg",
  "https://images.ctfassets.net/hrltx12pl8hq/a2hkMAaruSQ8haQZ4rBL9/8ff4a6f289b9ca3f4e6474f29793a74a/nature-image-for-website.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Altdorfer-Donau.jpg/220px-Altdorfer-Donau.jpg",
  "https://artworld.ru/images/cms/content/catalog2/kartina_v_interier_pejzazh_maslom_rannej_vesnoj_v_lesu_ki200102.jpg",
];

const slider = document.createElement("div");
const main = document.createElement("div");
const thumbs = document.createElement("div");

slider.className = "slider";
main.className = "main";
thumbs.className = "thumbs";

slider.append(main, thumbs);
root.append(slider);

// Главное изображение
const mainImg = document.createElement("img");
mainImg.src = images[0];
main.append(mainImg);

// Миниатюры
images.forEach((src, index) => {
  const thumb = document.createElement("img");
  thumb.src = src;
  thumb.className = "thumb";

  if (index === 0) thumb.classList.add("active");

  thumb.addEventListener("click", () => {
    activeIndex = index;
    mainImg.src = src;
    updateThumbs();
  });

  thumbs.append(thumb);
});

function updateThumbs() {
  [...thumbs.children].forEach((t, i) => {
    t.classList.toggle("active", i === activeIndex);
  });
}
