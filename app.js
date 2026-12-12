(function () {
  const cv = document.getElementById('cv');
  const ctx = cv.getContext('2d');
  const W = cv.width;
  const H = cv.height;

  const BG = '#0b141a';
  const TEXT = '#e9edef';
  const MUTED = '#8696a0';
  const ICON = '#e9edef';
  const AVATAR_BG = '#1f2c34';

  const FONT = 'Roboto, -apple-system, "Segoe UI", Arial, sans-serif';

  const numInput = document.getElementById('num');
  const nameInput = document.getElementById('name');
  const orderInput = document.getElementById('order');
  const clockInput = document.getElementById('clock');
  const photoInput = document.getElementById('photo');
  const dlButton = document.getElementById('dl');

  const now = new Date();
  clockInput.value = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');

  let photo = null;

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawStatusBar(clock) {
    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = ICON;
    ctx.font = '500 40px ' + FONT;
    ctx.fillText(clock || '', 72, 66);

    const batW = 58;
    const batH = 30;
    const batX = W - 64 - batW;
    const batY = 49 - batH / 2;

    ctx.strokeStyle = ICON;
    ctx.lineWidth = 3.5;
    roundRect(batX, batY, batW, batH, 7);
    ctx.stroke();

    ctx.fillStyle = ICON;
    roundRect(batX + 6, batY + 6, (batW - 12) * 0.82, batH - 12, 3);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(batX + batW + 5, batY + 9);
    ctx.lineTo(batX + batW + 5, batY + batH - 9);
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.stroke();

    const wifiCx = batX - 82;
    const wifiCy = 55;
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(wifiCx, wifiCy, 10 + i * 11, Math.PI * 1.25, Math.PI * 1.75);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(wifiCx, wifiCy, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = ICON;
    ctx.fill();

    const bars = [10, 18, 26, 34];
    const barW = 7;
    const gap = 6;
    const barBottom = 64;
    let bx = wifiCx - 62 - (bars.length * (barW + gap));
    bars.forEach(function (h) {
      roundRect(bx, barBottom - h, barW, h, 2);
      ctx.fillStyle = ICON;
      ctx.fill();
      bx += barW + gap;
    });

    ctx.restore();
  }

  function drawAppBar() {
    const cx = 84;
    const cy = 96 + 78;
    ctx.save();
    ctx.strokeStyle = ICON;
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(cx + 14, cy - 18);
    ctx.lineTo(cx - 12, cy);
    ctx.lineTo(cx + 14, cy + 18);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 10, cy);
    ctx.lineTo(cx + 38, cy);
    ctx.stroke();
    ctx.restore();
  }

  function drawAvatar(name) {
    const cx = W / 2;
    const cy = 720;
    const r = 220;

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.closePath();

    if (photo) {
      ctx.clip();
      const ratio = Math.max((r * 2) / photo.width, (r * 2) / photo.height);
      const w = photo.width * ratio;
      const h = photo.height * ratio;
      ctx.drawImage(photo, cx - w / 2, cy - h / 2, w, h);
    } else {
      ctx.fillStyle = AVATAR_BG;
      ctx.fill();
      const letter = (name.trim().charAt(0) || '?').toUpperCase();
      ctx.fillStyle = '#93a1a8';
      ctx.font = '600 190px ' + FONT;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(letter, cx, cy + 10);
    }
    ctx.restore();
  }

  function fitText(text, font, maxWidth) {
    const size = parseInt(font.match(/(\d+)px/)[1], 10);
    let s = size;
    while (s > 24) {
      ctx.font = font.replace(size + 'px', s + 'px');
      if (ctx.measureText(text).width <= maxWidth) break;
      s -= 2;
    }
    return font.replace(size + 'px', s + 'px');
  }

  function drawLines(number, name) {
    const numberLine = { text: number || '+', size: 52, weight: 400, color: MUTED };
    const nameLine = { text: name || 'İsimsiz', size: 66, weight: 600, color: TEXT };

    const isNumberTop = orderInput.value === 'numtop';
    const lines = isNumberTop
      ? [{ line: numberLine, y: 1080 }, { line: nameLine, y: 1196 }]
      : [{ line: nameLine, y: 1080 }, { line: numberLine, y: 1196 }];

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    lines.forEach(function (item) {
      const font = item.line.weight + ' ' + item.line.size + 'px ' + FONT;
      const safeFont = fitText(item.line.text, font, W - 220);
      ctx.font = safeFont;
      ctx.fillStyle = item.line.color;
      ctx.fillText(item.line.text, W / 2, item.y);
    });
    ctx.restore();
  }

  function render() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, W, H);

    const number = numInput.value.trim();
    const name = nameInput.value.trim();

    drawStatusBar(clockInput.value.trim());
    drawAppBar();
    drawAvatar(name);
    drawLines(number, name);
  }

  numInput.addEventListener('input', render);
  nameInput.addEventListener('input', render);
  orderInput.addEventListener('change', render);
  clockInput.addEventListener('input', render);

  photoInput.addEventListener('change', function () {
    const file = photoInput.files && photoInput.files[0];
    if (!file) {
      photo = null;
      render();
      return;
    }
    const img = new Image();
    img.onload = function () {
      photo = img;
      render();
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(file);
  });

  dlButton.addEventListener('click', function () {
    cv.toBlob(function (blob) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'profil.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    }, 'image/png');
  });

  render();
})();
