export function rotateCanvas90(sourceCanvas, direction = 'cw') {
  const out = document.createElement('canvas');
  out.width = sourceCanvas.height;
  out.height = sourceCanvas.width;
  const ctx = out.getContext('2d');
  ctx.save();
  if (direction === 'cw') {
    ctx.translate(out.width, 0);
    ctx.rotate(Math.PI / 2);
  } else {
    ctx.translate(0, out.height);
    ctx.rotate(-Math.PI / 2);
  }
  ctx.drawImage(sourceCanvas, 0, 0);
  ctx.restore();
  return out;
}

export function flipCanvas(sourceCanvas, axis = 'horizontal') {
  const out = document.createElement('canvas');
  out.width = sourceCanvas.width;
  out.height = sourceCanvas.height;
  const ctx = out.getContext('2d');
  ctx.save();
  if (axis === 'horizontal') {
    ctx.translate(out.width, 0);
    ctx.scale(-1, 1);
  } else {
    ctx.translate(0, out.height);
    ctx.scale(1, -1);
  }
  ctx.drawImage(sourceCanvas, 0, 0);
  ctx.restore();
  return out;
}

export function buildSvgFromBinaryGrid(grid, width, height, strokeColor = '#0a2540') {
  const rects = [];
  for (let y = 0; y < height; y++) {
    let runStart = -1;
    for (let x = 0; x <= width; x++) {
      const filled = x < width && grid[y * width + x] === 1;
      if (filled && runStart === -1) {
        runStart = x;
      } else if (!filled && runStart !== -1) {
        rects.push(`<rect x="${runStart}" y="${y}" width="${x - runStart}" height="1"/>`);
        runStart = -1;
      }
    }
  }
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">`,
    `<g fill="${strokeColor}">`,
    ...rects,
    '</g>',
    '</svg>'
  ].join('');
}

export function exportCanvasToSvgString(sourceCanvas, threshold = 180, maxDimension = 420) {
  const scale = Math.min(1, maxDimension / Math.max(sourceCanvas.width, sourceCanvas.height));
  const w = Math.max(1, Math.round(sourceCanvas.width * scale));
  const h = Math.max(1, Math.round(sourceCanvas.height * scale));

  const tmp = document.createElement('canvas');
  tmp.width = w;
  tmp.height = h;
  const ctx = tmp.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(sourceCanvas, 0, 0, w, h);

  const data = ctx.getImageData(0, 0, w, h).data;
  const grid = new Uint8Array(w * h);
  for (let i = 0, j = 0; i < data.length; i += 4, j++) {
    if (data[i + 3] < 20) continue;
    const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    if (gray < threshold) {
      grid[j] = 1;
    }
  }
  return buildSvgFromBinaryGrid(grid, w, h);
}

export function triggerFileDownload(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadCanvasAsFormat(sourceCanvas, baseName = 'poster', format = 'png', quality = 0.92) {
  const safeBase = String(baseName || 'poster').replace(/\.[^/.]+$/, '');
  if (format === 'svg') {
    const svgText = exportCanvasToSvgString(sourceCanvas);
    const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
    triggerFileDownload(blob, `${safeBase}_vector.svg`);
    return;
  }

  const mimeMap = {
    png: 'image/png',
    webp: 'image/webp',
    jpeg: 'image/jpeg'
  };
  const mime = mimeMap[format] || 'image/png';
  const ext = format === 'jpeg' ? 'jpg' : format;

  let exportCanvas = sourceCanvas;
  if (format === 'jpeg') {
    const flat = document.createElement('canvas');
    flat.width = sourceCanvas.width;
    flat.height = sourceCanvas.height;
    const ctx = flat.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, flat.width, flat.height);
    ctx.drawImage(sourceCanvas, 0, 0);
    exportCanvas = flat;
  }

  exportCanvas.toBlob(
    (blob) => {
      if (blob) {
        triggerFileDownload(blob, `${safeBase}.${ext}`);
      }
    },
    mime,
    quality
  );
}
