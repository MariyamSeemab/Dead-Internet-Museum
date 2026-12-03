import {
  Group, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PlaneGeometry, BoxGeometry, TextureLoader, SRGBColorSpace, Texture, CanvasTexture
} from 'three';
import type { ArtworkMeta } from './types';

const loader = new TextureLoader();

function captionTexture(text: string): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 200;
  const g = c.getContext('2d')!;
  g.clearRect(0,0,c.width,c.height);
  g.font = '600 60px system-ui, Arial, Helvetica, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.shadowColor = 'rgba(0,0,0,0.85)';
  g.shadowBlur = 8;
  g.fillStyle = '#ffffff';
  g.fillText(text, c.width/2, c.height/2);
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

export class Frame extends Group {
  public imageMesh: Mesh;
  public captionMesh: Mesh;
  private imageUrl: string;
  private isLoaded: boolean = false;
  private imgMat: MeshBasicMaterial;

  constructor(meta: ArtworkMeta, imageUrl: string, width = 1.8) {
    super();

    this.imageUrl = imageUrl;
    const frameDepth = 0.05;
    const imgH = width * 0.66;

    const bezel = new Mesh(
      new BoxGeometry(width + 0.12, imgH + 0.12, frameDepth),
      new MeshStandardMaterial({ color: 0x4b372a, roughness: 0.7, metalness: 0.1 })
    );
    bezel.castShadow = true; bezel.receiveShadow = true;
    this.add(bezel);

    // Start with placeholder
    const posterName = this.getPosterName(meta.file, meta.title);
    const placeholderTex = this.createPlaceholderTexture(posterName);
    this.imgMat = new MeshBasicMaterial({ map: placeholderTex });
    const picture = new Mesh(new PlaneGeometry(width, imgH), this.imgMat);
    picture.position.z = frameDepth * 0.5 + 0.0025;
    this.add(picture);
    this.imageMesh = picture;

    // centered caption, directly under picture (same Z plane)
    const label = this.getPosterName(meta.file, meta.title);
    const capTex = captionTexture(label);
    const capMat = new MeshBasicMaterial({ map: capTex, transparent: true });
    const capH = 0.20;
    const caption = new Mesh(new PlaneGeometry(width, capH), capMat);
    caption.position.set(0, -imgH/2 - capH/2 - 0.06, picture.position.z + 0.001);
    caption.renderOrder = 2;
    this.add(caption);
    this.captionMesh = caption;
  }

  private getPosterName(file: string, title?: string): string {
    const fromFile = file
      .replace(/\.[^.]+$/, '')
      .replace(/^\d+[_-]?/, '')
      .replace(/[_-]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase())
      .trim();
    return fromFile || title || file;
  }

  private createPlaceholderTexture(title: string): CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 384;
    const g = c.getContext('2d')!;

    const gradient = g.createLinearGradient(0, 0, 512, 384);
    gradient.addColorStop(0, '#667eea');
    gradient.addColorStop(1, '#764ba2');
    g.fillStyle = gradient;
    g.fillRect(0, 0, 512, 384);

    g.fillStyle = 'rgba(255, 255, 255, 0.95)';
    g.font = 'bold 28px Arial';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const words = title.split(/\s+/);
    const lines: string[] = [];
    let line = '';
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (g.measureText(test).width > 440 && line) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    const startY = 192 - ((lines.length - 1) * 18);
    lines.slice(0, 4).forEach((l, i) => g.fillText(l, 256, startY + i * 36));

    const tex = new CanvasTexture(c);
    tex.colorSpace = SRGBColorSpace;
    return tex;
  }

  // Call this method when user gets near
  public loadImage(): void {
    if (this.isLoaded) return;
    this.isLoaded = true;

    loader.setCrossOrigin('anonymous');
    if (this.imageUrl.startsWith('data:')) {
      // Data URL - load directly
      const img = new Image();
      img.onload = () => {
        const tex = new Texture(img);
        tex.colorSpace = SRGBColorSpace;
        tex.needsUpdate = true;
        this.imgMat.map = tex;
        this.imgMat.needsUpdate = true;
      };
      img.src = this.imageUrl;
    } else {
      // Regular URL - use loader
      loader.load(
        this.imageUrl,
        (t) => {
          t.colorSpace = SRGBColorSpace;
          this.imgMat.map = t;
          this.imgMat.needsUpdate = true;
        },
        undefined,
        (e) => {
          console.warn('Failed to load', this.imageUrl, e);
          // Keep placeholder on error
        }
      );
    }
  }

  public isImageLoaded(): boolean {
    return this.isLoaded;
  }
}