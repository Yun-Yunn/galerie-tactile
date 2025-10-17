"use strict";
// ----- Galerie d’images tactile (TypeScript + Hammer.js, zoom centré sur la souris) -----
class Gallery {
    constructor() {
        this.currentIndex = 0;
        this.currentScale = 1;
        this.MIN_SCALE = 0.5;
        this.MAX_SCALE = 3;
        this.WHEEL_STEP = 0.12;
        this.images = [
            "assets/img/photo1.jpg",
            "assets/img/photo2.jpg",
            "assets/img/photo3.jpg",
            "assets/img/photo4.jpg",
        ];
        this.imageElement = document.getElementById("gallery-image");
        this.zoomInfo = document.getElementById("zoom-info");
        this.galleryContainer = document.getElementById("gallery");
        this.hammer = new Hammer(this.imageElement);
        this.initializeGestures();
        this.initializeWheelZoom();
    }
    /** Initialise les gestes Hammer.js */
    initializeGestures() {
        this.hammer.on("swipeleft", () => this.nextImage());
        this.hammer.on("swiperight", () => this.previousImage());
        this.hammer.on("doubletap", () => this.resetImage());
    }
    /** Gère le zoom à la molette (zoom centré sur la souris) */
    initializeWheelZoom() {
        this.galleryContainer.addEventListener("wheel", (e) => {
            e.preventDefault();
            const rect = this.imageElement.getBoundingClientRect();
            // Coordonnées de la souris relatives à l’image
            const offsetX = ((e.clientX - rect.left) / rect.width) * 100;
            const offsetY = ((e.clientY - rect.top) / rect.height) * 100;
            // Ajuster le point d’origine du zoom
            this.imageElement.style.transformOrigin = `${offsetX}% ${offsetY}%`;
            // Appliquer le zoom
            const direction = Math.sign(e.deltaY);
            this.currentScale = this.clamp(this.currentScale - direction * this.WHEEL_STEP, this.MIN_SCALE, this.MAX_SCALE);
            this.applyTransform();
            this.showZoomInfo();
        }, { passive: false });
    }
    /** Passe à l’image suivante */
    nextImage() {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.updateImage();
    }
    /** Passe à l’image précédente */
    previousImage() {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.updateImage();
    }
    /** Réinitialise le zoom */
    resetImage() {
        this.currentScale = 1;
        this.imageElement.style.transformOrigin = "center center";
        this.applyTransform();
        this.showZoomInfo();
    }
    /** Applique la transformation CSS */
    applyTransform() {
        this.imageElement.style.transform = `scale(${this.currentScale})`;
    }
    /** Met à jour l’image actuelle avec transition fluide */
    updateImage() {
        this.imageElement.style.opacity = "0";
        setTimeout(() => {
            this.imageElement.src = this.images[this.currentIndex];
            this.imageElement.style.opacity = "1";
            this.resetImage();
        }, 200);
    }
    /** Affiche temporairement le niveau de zoom */
    showZoomInfo() {
        this.zoomInfo.textContent = `Zoom x${this.currentScale.toFixed(1)}`;
        this.zoomInfo.style.opacity = "1";
        clearTimeout(this.zoomInfo._timeout);
        this.zoomInfo._timeout = setTimeout(() => {
            this.zoomInfo.style.opacity = "0";
        }, 800);
    }
    /** Empêche le zoom excessif ou négatif */
    clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }
}
// ----- Initialisation -----
new Gallery();
