(function () {
  const cv = document.getElementById('cv');
  const ctx = cv.getContext('2d');
  const W = cv.width;
  const H = cv.height;

  const BG = '#0a1014';
  const PRIMARY = '#e9edef';
  const SECONDARY = '#8e9498';
  const FONT = 'Roboto, Arial, sans-serif';
  const CENTER_X = 291;

  const numInput = document.getElementById('num');
  const nameInput = document.getElementById('name');
  const photoInput = document.getElementById('photo');
  const dlButton = document.getElementById('dl');

  const base = new Image();
  let baseLoaded = false;
  let photo = null;

  function fitFont(weight, size, text, maxWidth) {
    let s = size;
    while (s > 14) {
      ctx.font = weight + ' ' + s + 'px ' + FONT;
      if (ctx.measureText(text).width <= maxWidth) break;
      s -= 1;
    }
    return weight + ' ' + s + 'px ' + FONT;
  }

  function coverTextZone() {
    ctx.save();
    try { ctx.filter = 'blur(1px)'; } catch (e) {}
    ctx.drawImage(base, 54, 702, 474, 96, 54, 274, 474, 126);
    ctx.restore();
  }

  function drawAvatarPhoto() {
    const cx = 290.5;
    const cy = 155;
    const r = 109;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    const ratio = Math.max((r * 2) / photo.width, (r * 2) / photo.height);
    const w = photo.width * ratio;
    const h = photo.height * ratio;
    ctx.drawImage(photo, cx - w / 2, cy - h / 2, w, h);
    ctx.restore();
  }

  function drawText(text, weight, size, color, x, baseline, maxWidth) {
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.font = fitFont(weight, size, text, maxWidth);
    ctx.fillText(text, x, baseline);
  }

  function render() {
    ctx.clearRect(0, 0, W, H);
    if (baseLoaded) {
      ctx.drawImage(base, 0, 0, W, H);
      coverTextZone();
    } else {
      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, W, H);
    }

    if (photo) drawAvatarPhoto();

    drawText(numInput.value, '700', 48, PRIMARY, CENTER_X, 322, 474);
    drawText('~ ' + nameInput.value, '400', 38, SECONDARY, CENTER_X, 380, 474);
  }

  base.onload = function () {
    baseLoaded = true;
    render();
  };
  base.src = 'base.jpg';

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
