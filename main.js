
const photos = document.querySelectorAll(".photo");

photos.forEach(photo => {
    photo.addEventListener("error", () => {
        console.log("Sekil tapilmadi: " + photo.src);
    });
});

console.log("Animation started");
