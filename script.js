
/* =================================
   1. IMAGE DATA
================================= */

const images = [
    {
        id: 1,
        category: "nature",
        url: "photo-1470252649378-9c29740c9fa8",
        alt: "Beautiful sunset landscape"
    },
    {
        id: 2,
        category: "mountains",
        url: "photo-1464822759023-fed622ff2c3b",
        alt: "Snow covered mountains"
    },
    {
        id: 3,
        category: "ocean",
        url: "photo-1507525428034-b723cf961d3e",
        alt: "Beautiful ocean beach"
    },
    {
        id: 4,
        category: "nature",
        url: "photo-1441974231531-c6227db76b6e",
        alt: "Green forest"
    },
    {
        id: 5,
        category: "mountains",
        url: "photo-1501785888041-af3ef285b470",
        alt: "Mountain lake"
    },
    {
        id: 6,
        category: "architecture",
        url: "photo-1511818966892-d7d671e672a2",
        alt: "Modern architecture"
    },
    {
        id: 7,
        category: "ocean",
        url: "photo-1518837695005-2083093ee35b",
        alt: "Ocean waves"
    },
    {
        id: 8,
        category: "architecture",
        url: "photo-1519608487953-e999c86e7455",
        alt: "City architecture"
    },
    {
        id: 9,
        category: "nature",
        url: "photo-1500530855697-b586d89ba3ee",
        alt: "Beautiful nature landscape"
    }
];


/* =================================
   2. HTML ELEMENTS
================================= */

const gallery = document.getElementById("gallery");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

const closeBtn = document.getElementById("closeBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const imageCounter = document.getElementById("imageCounter");

const filterButtons = document.querySelectorAll(".filter-btn");


/* =================================
   3. VARIABLES
================================= */

// Images currently visible in the gallery
let filteredImages = [...images];

// Current image index
let currentIndex = 0;


/* =================================
   4. IMAGE URL FUNCTION
================================= */

function getImageUrl(image, size = 800) {

    return `https://images.unsplash.com/${image.url}?auto=format&fit=crop&w=${size}&q=85`;

}


/* =================================
   5. DISPLAY GALLERY
================================= */

function displayImages() {

    gallery.innerHTML = "";

    filteredImages.forEach((image, index) => {

        const imageItem = document.createElement("div");

        imageItem.classList.add("gallery-item");

        const img = document.createElement("img");

        img.src = getImageUrl(image);
        img.alt = image.alt;
        img.loading = "lazy";

        // Open lightbox when clicked
        imageItem.addEventListener("click", () => {

            openLightbox(index);

        });

        imageItem.appendChild(img);

        gallery.appendChild(imageItem);

    });

}


/* =================================
   6. CATEGORY FILTERS
================================= */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate clicked button
        button.classList.add("active");

        const category = button.dataset.category;

        // Filter images
        if (category === "all") {

            filteredImages = [...images];

        } else {

            filteredImages = images.filter(image => {
                return image.category === category;
            });

        }

        // Update gallery
        displayImages();

    });

});


/* =================================
   7. OPEN LIGHTBOX
================================= */

function openLightbox(index) {

    currentIndex = index;

    updateLightbox();

    lightbox.classList.add("active");

}


/* =================================
   8. UPDATE LIGHTBOX IMAGE
================================= */

function updateLightbox() {

    const image = filteredImages[currentIndex];

    lightboxImage.src = getImageUrl(image, 1600);

    lightboxImage.alt = image.alt;

    // Update image counter
    imageCounter.textContent =
        `${currentIndex + 1} / ${filteredImages.length}`;

}


/* =================================
   9. NEXT IMAGE
================================= */

function showNextImage() {

    currentIndex++;

    // Go back to first image at the end
    if (currentIndex >= filteredImages.length) {

        currentIndex = 0;

    }

    updateLightbox();

}


/* =================================
   10. PREVIOUS IMAGE
================================= */

function showPreviousImage() {

    currentIndex--;

    // Go to last image if at the beginning
    if (currentIndex < 0) {

        currentIndex = filteredImages.length - 1;

    }

    updateLightbox();

}


/* =================================
   11. CLOSE LIGHTBOX
================================= */

function closeLightbox() {

    lightbox.classList.remove("active");

}


/* =================================
   12. BUTTON EVENTS
================================= */

nextBtn.addEventListener("click", showNextImage);

prevBtn.addEventListener("click", showPreviousImage);

closeBtn.addEventListener("click", closeLightbox);


// Close when clicking outside the image
lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


/* =================================
   13. KEYBOARD NAVIGATION
================================= */

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "ArrowRight") {

        showNextImage();

    }

    if (event.key === "ArrowLeft") {

        showPreviousImage();

    }

    if (event.key === "Escape") {

        closeLightbox();

    }

});


/* =================================
   14. INITIALIZE GALLERY
================================= */

displayImages();
