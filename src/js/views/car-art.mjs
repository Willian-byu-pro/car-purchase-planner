function createPhoto(art) {
  const photo = document.createElement("img");
  photo.className = "car-photo";
  photo.loading = "lazy";
  photo.addEventListener("load", () => photo.classList.add("loaded"));
  photo.addEventListener("error", () => {
    const fallback = photo.dataset.fallback;
    if (fallback && photo.getAttribute("src") !== fallback) {
      photo.src = fallback;
    } else {
      photo.remove();
    }
  });
  art.appendChild(photo);
  return photo;
}

export function renderCarArt(art, car, altText) {
  const drawing = art.querySelector(".car-illustration");
  drawing.querySelector("use").setAttribute("href", `#car-${car.type}`);
  drawing.dataset.paint = car.paint;

  const existing = art.querySelector(".car-photo");
  if (!car.photo) {
    if (existing) {
      existing.remove();
    }
    return;
  }

  const photo = existing || createPhoto(art);
  if (photo.dataset.photo !== car.photo.src) {
    photo.dataset.photo = car.photo.src;
    photo.dataset.fallback = car.photo.fallback || "";
    photo.classList.remove("loaded");
    photo.alt = altText;
    photo.width = car.photo.width;
    photo.height = car.photo.height;
    photo.src = car.photo.src;
  }
}
