// ----- Galerie d’images tactile (TypeScript + Hammer.js, zoom centré sur la souris) -----

class Gallery {
  private hammer: HammerManager;
  private currentIndex = 0;
  private currentScale = 1;
  private readonly MIN_SCALE = 0.5;
  private readonly MAX_SCALE = 3;
  private readonly WHEEL_STEP = 0.12;

  private images: string[] = [
    "assets/img/photo1.jpg",
    "assets/img/photo2.jpg",
    "assets/img/photo3.jpg",
    "assets/img/photo4.jpg",
  ];

  private imageElement: HTMLImageElement;
  private zoomInfo: HTMLElement;
  private galleryContainer: HTMLElement;

  constructor() {
    this.imageElement = document.getElementById("gallery-image") as HTMLImageElement;
    this.zoomInfo = document.getElementById("zoom-info")!;
    this.galleryContainer = document.getElementById("gallery")!;
    this.hammer = new Hammer(this.imageElement);

    this.initializeGestures();
    this.initializeWheelZoom();
  }

  /** Initialise les gestes Hammer.js */
  private initializeGestures(): void {
    this.hammer.on("swipeleft", () => this.nextImage());
    this.hammer.on("swiperight", () => this.previousImage());
    this.hammer.on("doubletap", () => this.resetImage());
  }

  /** Gère le zoom à la molette (zoom centré sur la souris) */
  private initializeWheelZoom(): void {
    this.galleryContainer.addEventListener(
      "wheel",
      (e: WheelEvent) => {
        e.preventDefault();

        const rect = this.imageElement.getBoundingClientRect();

        // Coordonnées de la souris relatives à l’image
        const offsetX = ((e.clientX - rect.left) / rect.width) * 100;
        const offsetY = ((e.clientY - rect.top) / rect.height) * 100;

        // Ajuster le point d’origine du zoom
        this.imageElement.style.transformOrigin = `${offsetX}% ${offsetY}%`;

        // Appliquer le zoom
        const direction = Math.sign(e.deltaY);
        this.currentScale = this.clamp(
          this.currentScale - direction * this.WHEEL_STEP,
          this.MIN_SCALE,
          this.MAX_SCALE
        );

        this.applyTransform();
        this.showZoomInfo();
      },
      { passive: false }
    );
  }

  /** Passe à l’image suivante */
  private nextImage(): void {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
    this.updateImage();
  }

  /** Passe à l’image précédente */
  private previousImage(): void {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
    this.updateImage();
  }

  /** Réinitialise le zoom */
  private resetImage(): void {
    this.currentScale = 1;
    this.imageElement.style.transformOrigin = "center center";
    this.applyTransform();
    this.showZoomInfo();
  }

  /** Applique la transformation CSS */
  private applyTransform(): void {
    this.imageElement.style.transform = `scale(${this.currentScale})`;
  }

  /** Met à jour l’image actuelle avec transition fluide */
  private updateImage(): void {
    this.imageElement.style.opacity = "0";
    setTimeout(() => {
      this.imageElement.src = this.images[this.currentIndex];
      this.imageElement.style.opacity = "1";
      this.resetImage();
    }, 200);
  }

  /** Affiche temporairement le niveau de zoom */
  private showZoomInfo(): void {
    this.zoomInfo.textContent = `Zoom x${this.currentScale.toFixed(1)}`;
    this.zoomInfo.style.opacity = "1";
    clearTimeout((this.zoomInfo as any)._timeout);
    (this.zoomInfo as any)._timeout = setTimeout(() => {
      this.zoomInfo.style.opacity = "0";
    }, 800);
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
  }
}


new Gallery();
