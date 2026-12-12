(function () {
  const cv = document.getElementById('cv');
  const ctx = cv.getContext('2d');

  const FONT = 'Roboto, Arial, sans-serif';

  const STYLES = {
    '1': {
      w: 582, h: 1186, base: 'base.jpg',
      avatar: { cx: 290.5, cy: 155, r: 109 },
      cover: { dx: 54, dy: 274, dw: 474, dh: 126 },
      feather: { l: 18, r: 18 },
      number: { weight: '700', size: 48, color: '#e9edef', baseline: 322, centerX: 291 },
      nick: { prefix: '~ ', weight: '400', size: 38, color: '#8e9498', baseline: 380, centerX: 291 }
    },
    '2': {
      w: 591, h: 1280, base: 'style2.jpg',
      avatar: { cx: 295, cy: 271, r: 86 },
      cover: { dx: 86, dy: 376, dw: 419, dh: 86 },
      feather: { l: 18, r: 18 },
      number: { weight: '700', size: 44, color: '#000000', baseline: 415, centerX: 295 },
      nick: { prefix: '~', weight: '400', size: 25, color: '#6b6b6b', baseline: 451, centerX: 295 }
    },
    '3': {
      w: 582, h: 1154, base: 'style3.jpg',
      avatar: { cx: 290.5, cy: 233.5, r: 109 },
      cover: { dx: 110, dy: 368, dw: 362, dh: 90 },
      feather: { l: 18, r: 18 },
      number: { weight: '400', size: 37, color: '#8e9498', baseline: 450, centerX: 291 },
      nick: { prefix: '', weight: '700', size: 47, color: '#e9edef', baseline: 400, centerX: 291 }
    }
  };

  const DEFAULTS = {
    '1': { num: '+31 97010227286', name: 'S Tier Carte¿' },
    '2': { num: '+1 (709) 200-4412', name: 'Pandoranin Sikicisi' },
    '3': { num: '+960 985-5158', name: 'zean' }
  };

  const styleInput = document.getElementById('style');
  const numInput = document.getElementById('num');
  const nameInput = document.getElementById('name');
  const photoInput = document.getElementById('photo');
  const qualityInput = document.getElementById('quality');
  const dlButton = document.getElementById('dl');
  const previewWrap = document.getElementById('previewWrap');

  let photo = null;
  const baseImages = {};
  let tmpCanvas = null;

  Object.keys(STYLES).forEach(function (key) {
    const img = new Image();
    img.onload = function () { render(); };
    img.src = STYLES[key].base;
    baseImages[key] = img;
  });

  function fitFont(weight, size, text, maxWidth) {
    let s = size;
    while (s > 12) {
      ctx.font = weight + ' ' + s + 'px ' + FONT;
      if (ctx.measureText(text).width <= maxWidth) break;
      s -= 1;
    }
    return weight + ' ' + s + 'px ' + FONT;
  }

  function drawText(text, cfg, maxWidth) {
    ctx.fillStyle = cfg.color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.font = fitFont(cfg.weight, cfg.size, text, maxWidth);
    ctx.fillText(text, cfg.centerX, cfg.baseline);
  }

  function featherStrip(base, sx, sy, sw, sh, dx, dy, horizontal, flip) {
    if (!tmpCanvas) tmpCanvas = document.createElement('canvas');
    tmpCanvas.width = sw;
    tmpCanvas.height = sh;
    const tctx = tmpCanvas.getContext('2d');
    tctx.clearRect(0, 0, sw, sh);
    tctx.drawImage(base, sx, sy, sw, sh, 0, 0, sw, sh);
    tctx.globalCompositeOperation = 'destination-in';
    const g = horizontal ? tctx.createLinearGradient(0, 0, 0, sh) : tctx.createLinearGradient(0, 0, sw, 0);
    if (!flip) {
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
    } else {
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(1, 'rgba(255,255,255,1)');
    }
    tctx.fillStyle = g;
    tctx.fillRect(0, 0, sw, sh);
    tctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(tmpCanvas, dx, dy);
  }

  function coverText(st, base) {
    const c = st.cover;
    const f = st.feather;
    const mid = c.dy + (c.dh >> 1);
    ctx.drawImage(base, c.dx, c.dy - 1, c.dw, 1, c.dx, c.dy, c.dw, mid - c.dy);
    ctx.drawImage(base, c.dx, c.dy + c.dh, c.dw, 1, c.dx, mid, c.dw, c.dy + c.dh - mid);
    featherStrip(base, c.dx - f.l, c.dy, f.l, c.dh, c.dx - f.l, c.dy, false, false);
    featherStrip(base, c.dx + c.dw, c.dy, f.r, c.dh, c.dx + c.dw, c.dy, false, true);
  }

  function isShown() {
    return numInput.value.trim() !== '' || nameInput.value.trim() !== '' || photo !== null;
  }

  function updatePreview() {
    const show = isShown();
    previewWrap.classList.toggle('show', show);
    dlButton.disabled = !show;
    cv.style.cursor = show ? 'pointer' : 'default';
  }

  function updatePlaceholders() {
    const d = DEFAULTS[styleInput.value];
    if (!d) return;
    numInput.placeholder = d.num;
    nameInput.placeholder = d.name;
  }

  function render() {
    const key = styleInput.value;
    const st = STYLES[key] || STYLES['1'];
    if (cv.width !== st.w || cv.height !== st.h) {
      cv.width = st.w;
      cv.height = st.h;
    }

    ctx.clearRect(0, 0, st.w, st.h);
    const base = baseImages[key];
    const baseReady = base && base.complete && base.naturalWidth > 0;

    if (baseReady) {
      ctx.drawImage(base, 0, 0, st.w, st.h);
      if (key === '1') {
        ctx.fillStyle = '#0a1014';
        ctx.fillRect(579, 0, 3, st.h);
      }
      coverText(st, base);
    }

    if (photo) {
      const a = st.avatar;
      ctx.save();
      ctx.beginPath();
      ctx.arc(a.cx, a.cy, a.r, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      const ratio = Math.max((a.r * 2) / photo.width, (a.r * 2) / photo.height);
      const w = photo.width * ratio;
      const h = photo.height * ratio;
      ctx.drawImage(photo, a.cx - w / 2, a.cy - h / 2, w, h);
      ctx.restore();
    }

    drawText(numInput.value, st.number, st.cover.dw);
    drawText(st.nick.prefix + nameInput.value, st.nick, st.cover.dw);
  }

  function downloadPNG() {
    if (!isShown()) return;
    const scale = parseFloat(qualityInput.value || '1') || 1;
    let out = cv;
    if (scale !== 1) {
      const oc = document.createElement('canvas');
      oc.width = Math.max(1, Math.round(cv.width * scale));
      oc.height = Math.max(1, Math.round(cv.height * scale));
      const octx = oc.getContext('2d');
      octx.imageSmoothingEnabled = true;
      octx.imageSmoothingQuality = 'high';
      octx.drawImage(cv, 0, 0, oc.width, oc.height);
      out = oc;
    }
    out.toBlob(function (blob) {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'profil.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    }, 'image/png');
  }

  styleInput.addEventListener('change', function () {
    updatePlaceholders();
    render();
  });
  numInput.addEventListener('input', function () {
    updatePreview();
    render();
  });
  nameInput.addEventListener('input', function () {
    updatePreview();
    render();
  });

  photoInput.addEventListener('change', function () {
    const file = photoInput.files && photoInput.files[0];
    if (!file) {
      photo = null;
      updatePreview();
      render();
      return;
    }
    const img = new Image();
    img.onload = function () {
      photo = img;
      updatePreview();
      render();
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(file);
  });

  dlButton.addEventListener('click', downloadPNG);
  cv.addEventListener('click', downloadPNG);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(render);
  }
  updatePlaceholders();
  updatePreview();
  render();
})();
