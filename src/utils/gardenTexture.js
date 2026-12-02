import * as THREE from 'three';

let gardenTexture = null;

/**
 * A small hand-drawn garden seen through the windows.
 * Muted greens, cream sky and warm brown branches keep it inside the palette.
 */
export const getGardenTexture = () => {
    if (gardenTexture || typeof document === 'undefined') return gardenTexture;

    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // Warm cream sky
    const sky = ctx.createLinearGradient(0, 0, 0, size);
    sky.addColorStop(0, '#f7f0dd');
    sky.addColorStop(0.55, '#eef0dd');
    sky.addColorStop(1, '#dfe6cf');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, size, size);

    // Warm sunlight in the garden
    const sun = ctx.createRadialGradient(105, 95, 8, 105, 95, 210);
    sun.addColorStop(0, 'rgba(243, 235, 221, 0.95)');
    sun.addColorStop(0.45, 'rgba(216, 201, 178, 0.42)');
    sun.addColorStop(1, 'rgba(216, 201, 178, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, size, size);

    // Distant hedge
    ctx.fillStyle = '#9aa982';
    ctx.beginPath();
    ctx.ellipse(120, 300, 150, 70, 0, 0, Math.PI * 2);
    ctx.ellipse(320, 290, 170, 80, 0, 0, Math.PI * 2);
    ctx.ellipse(460, 320, 110, 60, 0, 0, Math.PI * 2);
    ctx.fill();

    // A soft tree trunk and branches
    ctx.strokeStyle = '#6b4a3a';
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(250, 512);
    ctx.quadraticCurveTo(238, 390, 250, 300);
    ctx.stroke();
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(248, 360);
    ctx.quadraticCurveTo(190, 300, 150, 270);
    ctx.moveTo(252, 340);
    ctx.quadraticCurveTo(320, 290, 370, 250);
    ctx.stroke();

    // Canopy
    ctx.fillStyle = '#7f9268';
    ctx.beginPath();
    ctx.ellipse(250, 235, 150, 85, 0, 0, Math.PI * 2);
    ctx.ellipse(155, 255, 85, 55, 0, 0, Math.PI * 2);
    ctx.ellipse(350, 250, 95, 60, 0, 0, Math.PI * 2);
    ctx.fill();

    // Mid and foreground bushes
    ctx.fillStyle = '#6f8257';
    ctx.beginPath();
    ctx.ellipse(70, 400, 100, 75, 0, 0, Math.PI * 2);
    ctx.ellipse(190, 420, 120, 80, 0, 0, Math.PI * 2);
    ctx.ellipse(330, 430, 130, 85, 0, 0, Math.PI * 2);
    ctx.ellipse(470, 405, 95, 75, 0, 0, Math.PI * 2);
    ctx.fill();

    // A pale garden path
    ctx.fillStyle = 'rgba(232, 222, 196, 0.85)';
    ctx.beginPath();
    ctx.moveTo(215, 512);
    ctx.quadraticCurveTo(235, 430, 275, 370);
    ctx.quadraticCurveTo(300, 420, 310, 512);
    ctx.closePath();
    ctx.fill();

    // Grass strokes
    ctx.strokeStyle = '#5f7350';
    ctx.lineWidth = 2;
    for (let i = 0; i < 80; i += 1) {
        const x = Math.random() * size;
        const y = 380 + Math.random() * 130;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + 3, y - 10, x + (Math.random() * 8 - 4), y - 18);
        ctx.stroke();
    }

    // Tiny flowers
    const flowerColors = ['#f3e3c8', '#d9a6a0', '#e8d9b4'];
    for (let i = 0; i < 26; i += 1) {
        ctx.fillStyle = flowerColors[i % flowerColors.length];
        const x = 30 + Math.random() * (size - 60);
        const y = 400 + Math.random() * 100;
        ctx.beginPath();
        ctx.arc(x, y, 2.5 + Math.random() * 1.5, 0, Math.PI * 2);
        ctx.fill();
    }

    gardenTexture = new THREE.CanvasTexture(canvas);
    gardenTexture.colorSpace = THREE.SRGBColorSpace;
    return gardenTexture;
};



let houseInteriorTexture = null;

/**
 * The house chambers seen through the entrance window.
 * Warm cream walls, wood floor, burgundy runner and softly lit doorways.
 */
export const getHouseInteriorTexture = () => {
    if (houseInteriorTexture || typeof document === 'undefined') return houseInteriorTexture;

    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // Warm interior wash
    const room = ctx.createLinearGradient(0, 0, 0, size);
    room.addColorStop(0, '#fbf3e4');
    room.addColorStop(0.62, '#f0e2cc');
    room.addColorStop(1, '#d9bfa1');
    ctx.fillStyle = room;
    ctx.fillRect(0, 0, size, size);

    // Ceiling and warm pendant glow
    ctx.fillStyle = '#f7eddc';
    ctx.fillRect(0, 0, size, 110);
    const lamp = ctx.createRadialGradient(size / 2, 92, 4, size / 2, 92, 160);
    lamp.addColorStop(0, 'rgba(255, 242, 205, 0.98)');
    lamp.addColorStop(0.35, 'rgba(255, 216, 150, 0.52)');
    lamp.addColorStop(1, 'rgba(255, 205, 130, 0)');
    ctx.fillStyle = lamp;
    ctx.fillRect(0, 0, size, 300);
    ctx.fillStyle = '#422a28';
    ctx.fillRect(size / 2 - 2, 58, 4, 26);
    ctx.fillStyle = '#f3ebdd';
    ctx.beginPath();
    ctx.moveTo(size / 2 - 26, 84);
    ctx.lineTo(size / 2 + 26, 84);
    ctx.lineTo(size / 2 + 15, 106);
    ctx.lineTo(size / 2 - 15, 106);
    ctx.closePath();
    ctx.fill();

    // Wood floor with a central runner
    const floor = ctx.createLinearGradient(0, 330, 0, size);
    floor.addColorStop(0, '#c79a6f');
    floor.addColorStop(1, '#8a5a3e');
    ctx.fillStyle = floor;
    ctx.beginPath();
    ctx.moveTo(0, 340);
    ctx.lineTo(size, 340);
    ctx.lineTo(size, size);
    ctx.lineTo(0, size);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(74, 44, 30, 0.35)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 12; i += 1) {
        const y = 350 + i * 15;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(size, y);
        ctx.stroke();
    }

    // Burgundy runner
    ctx.fillStyle = '#632b3b';
    ctx.beginPath();
    ctx.moveTo(size / 2 - 18, 330);
    ctx.lineTo(size / 2 + 18, 330);
    ctx.lineTo(size / 2 + 112, size);
    ctx.lineTo(size / 2 - 112, size);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(243, 235, 221, 0.55)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(size / 2 - 7, 334);
    ctx.lineTo(size / 2 - 88, size);
    ctx.moveTo(size / 2 + 7, 334);
    ctx.lineTo(size / 2 + 88, size);
    ctx.stroke();

    // Side wall panels and gently lit doors
    const drawDoor = (x, w, h, y) => {
        ctx.fillStyle = '#422a28';
        ctx.fillRect(x, y, w, h);
        ctx.fillStyle = '#6b4333';
        ctx.fillRect(x + 6, y + 6, w - 12, h - 12);
        ctx.fillStyle = '#f3ebdd';
        ctx.fillRect(x + 14, y + 18, w - 28, h * 0.42);
        ctx.fillRect(x + 14, y + h * 0.55, w - 28, h * 0.32);
        const glow = ctx.createRadialGradient(x + w / 2, y + h / 2, 2, x + w / 2, y + h / 2, w * 1.4);
        glow.addColorStop(0, 'rgba(255, 225, 170, 0.42)');
        glow.addColorStop(1, 'rgba(255, 225, 170, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(x - 30, y - 30, w + 60, h + 60);
    };

    drawDoor(38, 108, 250, 120);
    drawDoor(size - 146, 108, 250, 120);

    // Far chamber doorway
    ctx.fillStyle = '#422a28';
    ctx.fillRect(size / 2 - 44, 152, 88, 188);
    ctx.fillStyle = '#f7ecd8';
    ctx.fillRect(size / 2 - 34, 162, 68, 168);
    const farGlow = ctx.createRadialGradient(size / 2, 250, 4, size / 2, 250, 110);
    farGlow.addColorStop(0, 'rgba(255, 228, 174, 0.72)');
    farGlow.addColorStop(1, 'rgba(255, 228, 174, 0)');
    ctx.fillStyle = farGlow;
    ctx.fillRect(size / 2 - 120, 130, 240, 240);

    // Wall sconces
    [86, size - 86].forEach((x) => {
        ctx.fillStyle = '#3e2a24';
        ctx.fillRect(x - 3, 180, 6, 28);
        ctx.fillStyle = '#ffe9bb';
        ctx.beginPath();
        ctx.ellipse(x, 176, 11, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        const halo = ctx.createRadialGradient(x, 174, 2, x, 174, 60);
        halo.addColorStop(0, 'rgba(255, 236, 190, 0.55)');
        halo.addColorStop(1, 'rgba(255, 236, 190, 0)');
        ctx.fillStyle = halo;
        ctx.fillRect(x - 60, 114, 120, 120);
    });

    // Soft vignette
    const vignette = ctx.createRadialGradient(size / 2, size / 2, size * 0.2, size / 2, size / 2, size * 0.75);
    vignette.addColorStop(0, 'rgba(66, 42, 40, 0)');
    vignette.addColorStop(1, 'rgba(66, 42, 40, 0.22)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, size, size);

    houseInteriorTexture = new THREE.CanvasTexture(canvas);
    houseInteriorTexture.colorSpace = THREE.SRGBColorSpace;
    return houseInteriorTexture;
};

let sunGlowTexture = null;

export const getSunGlowTexture = () => {
    if (sunGlowTexture || typeof document === 'undefined') return sunGlowTexture;
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const glow = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
    glow.addColorStop(0, 'rgba(243, 235, 221, 1)');
    glow.addColorStop(0.35, 'rgba(216, 201, 178, 0.62)');
    glow.addColorStop(1, 'rgba(216, 201, 178, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, size, size);
    sunGlowTexture = new THREE.CanvasTexture(canvas);
    sunGlowTexture.colorSpace = THREE.SRGBColorSpace;
    return sunGlowTexture;
};

export default getGardenTexture;
