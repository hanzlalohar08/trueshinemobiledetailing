import sharp from "sharp";

const logoPath = "C:/Users/Hanzla Work/Desktop/Detailing web/trueshine/public/logo.png";
const outPath = "C:/Users/Hanzla Work/Desktop/Detailing web/trueshine/public/logo-cropped.png";

async function crop() {
  const raw = await sharp(logoPath).raw().toBuffer({ resolveWithObject: true });
  const { data, info } = raw;
  const { width, height, channels } = info;

  // Step 1: Find ONLY truly bright content (brightness > 100)
  // This skips the dark gradient entirely — only finds diamond, text, subtitle
  let minX = width, minY = height, maxX = 0, maxY = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * channels;
      const bright = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
      if (bright > 100) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  console.log(`Bright content (>100): (${minX},${minY})→(${maxX},${maxY}) = ${maxX-minX+1}x${maxY-minY+1}`);

  // Step 2: Expand by 8px padding
  const pad = 8;
  minX = Math.max(0, minX - pad);
  minY = Math.max(0, minY - pad);
  maxX = Math.min(width - 1, maxX + pad);
  maxY = Math.min(height - 1, maxY + pad);
  const cW = maxX - minX + 1;
  const cH = maxY - minY + 1;
  console.log(`With padding: ${cW}x${cH}`);

  // Step 3: Extract
  const croppedRaw = await sharp(logoPath)
    .extract({ left: minX, top: minY, width: cW, height: cH })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const cData = croppedRaw.data;
  const cCh = croppedRaw.info.channels;

  // Step 4: Aggressive transparency
  // Anything below brightness 90 = fully transparent
  // 90-130 = gradient fade in
  // Above 130 = fully opaque
  const rgba = Buffer.alloc(cW * cH * 4);
  for (let y = 0; y < cH; y++) {
    for (let x = 0; x < cW; x++) {
      const si = (y * cW + x) * cCh;
      const di = (y * cW + x) * 4;
      const bright = cData[si] * 0.299 + cData[si + 1] * 0.587 + cData[si + 2] * 0.114;
      rgba[di] = cData[si];
      rgba[di + 1] = cData[si + 1];
      rgba[di + 2] = cData[si + 2];
      if (bright >= 130) rgba[di + 3] = 255;
      else if (bright <= 90) rgba[di + 3] = 0;
      else rgba[di + 3] = Math.round(((bright - 90) / 40) * 255);
    }
  }

  // Step 5: Final tighten
  let tMinX = cW, tMinY = cH, tMaxX = 0, tMaxY = 0;
  for (let y = 0; y < cH; y++) {
    for (let x = 0; x < cW; x++) {
      if (rgba[(y * cW + x) * 4 + 3] > 10) {
        if (x < tMinX) tMinX = x;
        if (x > tMaxX) tMaxX = x;
        if (y < tMinY) tMinY = y;
        if (y > tMaxY) tMaxY = y;
      }
    }
  }

  const fW = tMaxX - tMinX + 1;
  const fH = tMaxY - tMinY + 1;
  console.log(`Final: ${cW}x${cH} → ${fW}x${fH}`);

  const finalPx = Buffer.alloc(fW * fH * 4);
  for (let y = 0; y < fH; y++) {
    const src = ((tMinY + y) * cW + tMinX) * 4;
    const dst = y * fW * 4;
    rgba.copy(finalPx, dst, src, src + fW * 4);
  }

  await sharp(finalPx, { raw: { width: fW, height: fH, channels: 4 } })
    .png()
    .toFile(outPath);

  const outMeta = await sharp(outPath).metadata();
  console.log(`Output: ${outMeta.width}x${outMeta.height}`);
}

crop().catch(console.error);
