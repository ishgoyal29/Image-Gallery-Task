// Get all gallery images
const galleryImages = document.querySelectorAll('.gallery img');
const body = document.body;

// Create the lightbox container and elements
const lightbox = document.createElement('div');
lightbox.classList.add('lightbox');
body.appendChild(lightbox);

const lightboxImage = document.createElement('img');
const closeBtn = document.createElement('span');
closeBtn.innerHTML = '&times;';
const prevBtn = document.createElement('button');
prevBtn.innerText = '‹';
const nextBtn = document.createElement('button');
nextBtn.innerText = '›';

lightbox.appendChild(lightboxImage);
lightbox.appendChild(closeBtn);
lightbox.appendChild(prevBtn);
lightbox.appendChild(nextBtn);

// Keep track of the current image
let currentIndex = 0;

// Add a click event to each image
galleryImages.forEach((image, index) => {
    image.addEventListener('click', () => {
        currentIndex = index;
        updateLightbox();
        lightbox.classList.add('active');
    });
});

// Close the lightbox when the 'x' is clicked
closeBtn.addEventListener('click', () => {
    lightbox.classList.remove('active');
});

// Navigate to the next image
nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % galleryImages.length;
    updateLightbox();
});

// Navigate to the previous image
prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightbox();
});

// Update the lightbox image source
function updateLightbox() {
    const currentImageSrc = galleryImages[currentIndex].src;
    lightboxImage.src = currentImageSrc;
}

// Add CSS for the lightbox (can also be put in style.css)
const lightboxStyle = document.createElement('style');
lightboxStyle.innerHTML = `
    .lightbox {
        position: fixed;
        z-index: 1000;
        top: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.9);
        display: flex;
        justify-content: center;
        align-items: center;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.3s ease;
    }
    .lightbox.active {
        opacity: 1;
        pointer-events: auto;
    }
    .lightbox img {
        max-width: 90%;
        max-height: 80%;
        box-shadow: 0 0 25px rgba(0, 0, 0, 0.5);
    }
    .lightbox button, .lightbox span {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        font-size: 50px;
        color: white;
        background: none;
        border: none;
        cursor: pointer;
        user-select: none;
        padding: 10px;
    }
    .lightbox span {
        top: 20px;
        right: 30px;
        font-size: 60px;
    }
    .lightbox button:first-of-type {
        left: 20px;
    }
    .lightbox button:last-of-type {
        right: 20px;
    }
`;
body.appendChild(lightboxStyle);