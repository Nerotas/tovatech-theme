// Node.js script to generate circular-cropped PNGs for each person
// Requires: npm install canvas

const { createCanvas, loadImage } = require('canvas');
const fs = require('fs');
const path = require('path');

const people = [
  // 'Chaya.jpeg',
  // 'Dami.jpeg',
  // 'Jay.png',
  // 'Justin02.jpg',
  // 'Moshe.jpeg',
  // 'Rachel.jpeg',
  // 'Raffi.jpg',
  // 'Build-Front.jpeg',
  // 'Warehouse.jpeg',
  'Moshe.png'
];

const SIZE = 600; // Output square size

async function makeCircleImage(filename) {
  const img = await loadImage(path.join(__dirname, filename));
  const canvas = createCanvas(SIZE, SIZE);
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, SIZE, SIZE);
  ctx.save();
  ctx.beginPath();
  ctx.arc(SIZE/2, SIZE/2, SIZE/2, 0, Math.PI*2);
  ctx.closePath();
  ctx.clip();
  // Fit image to cover the circle (centered, no distortion)
  const aspect = img.width / img.height;
  let drawW, drawH, offsetX, offsetY;
  if (aspect > 1) {
    // Wider than tall
    drawH = SIZE;
    drawW = SIZE * aspect;
    offsetX = -(drawW - SIZE) / 2;
    offsetY = 0;
  } else {
    // Taller than wide or square
    drawW = SIZE;
    drawH = SIZE / aspect;
    offsetX = 0;
    offsetY = -(drawH - SIZE) / 2;
  }
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  ctx.restore();
  const outPath = path.join(__dirname, filename.replace(/\.(jpe?g|png)$/i, '_circle.png'));
  fs.writeFileSync(outPath, canvas.toBuffer('image/png'));
  console.log('Saved', outPath);
}

(async () => {
  for (const person of people) {
    await makeCircleImage(person);
  }
})();
