(function () {
  const cv = document.getElementById('cv');
  const ctx = cv.getContext('2d');

  const FONT = 'Roboto, Arial, sans-serif';

  const STYLES = {
    '1': {
      w: 582, h: 1186, base: 'base.jpg',
      avatar: { cx: 290.5, cy: 155, r: 109 },
      cover: { dx: 54, dy: 274, dw: 474, dh: 126, sx: 54, sy: 702, sw: 474, sh: 96 },
      number: { weight: '700', size: 48, color: '#e9edef', baseline: 322, centerX: 291 },
      nick: { prefix: '~ ', weight: '400', size: 38, color: '#8e9498', baseline: 380, centerX: 291 }
    },
    '2': {
      w: 591, h: 1280, base: 'style2.jpg',
      avatar: { cx: 295, cy: 271, r: 86 },
      cover: { dx: 86, dy: 376, dw: 419, dh: 86, sx: 86, sy: 110, sw: 419, sh: 72 },
      number: { weight: '700', size: 44, color: '#000000', baseline: 415, centerX: 295 },
      nick: { prefix: '~', weight: '400', size: 25, color: '#6b6b6b', baseline: 451, centerX: 295 }
    },
    '3': {
      w: 582, h: 1154, base: 'style3.jpg',
      avatar: { cx: 290.5, cy: 233.5, r: 109 },
      cover: { dx: 110, dy: 368, dw: 362, dh: 90, sx: 110, sy: 1035, sw: 362, sh: 72 },
      number: { weight: '400', size: 37, color: '#8e9498', baseline: 450, centerX: 291 },
      nick: { prefix: '', weight: '700', size: 47, color: '#e9edef', baseline: 400, centerX: 291 }
    }
  };

  const styleInput = document.getElementById('style');
  const numInput = document.getElementById('num');
  const nameInput = document.getElementById('name');
  const photoInput = document.getElementById('photo');
  const dlButton = document.getElementById('dl');

  let photo = null;
  const baseImages = {};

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

  function render() {
    const st = STYLES[styleInput.value] || STYLES['1'];
    if (cv.width !== st.w || cv.height !== st.h) {
      cv.width = st.w;
      cv.height = st.h;
    }

    ctx.clearRect(0, 0, st.w, st.h);
    const base = baseImages[styleInput.value];
    const baseReady = base && base.complete && base.naturalWidth > 0;

    if (baseReady) {
      ctx.drawImage(base, 0, 0, st.w, st.h);
      const c = st.cover;
      ctx.save();
      try { ctx.filter = 'blur(1px)'; } catch (e) {}
      ctx.drawImage(base, c.sx, c.sy, c.sw, c.sh, c.dx, c.dy, c.dw, c.dh);
      ctx.restore();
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

  styleInput.addEventListener('change', render);
  numInput.addEventListener('input', render);
  nameInput.addEventListener('input', render);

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

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(render);
  }
  render();
})();
