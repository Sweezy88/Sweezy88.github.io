(function () {
  const cv = document.getElementById('cv');
  const ctx = cv.getContext('2d');
  const W = cv.width;
  const H = cv.height;

  const BG = '#0a1014';
  const PRIMARY = '#e9edef';
  const SECONDARY = '#8e9498';
  const DESC = '#6c777f';
  const SLATE = '#8694a0';
  const PILL = '#22282c';
  const AVATAR_BG = '#092642';
  const PERSON = '#52a6fc';
  const FONT = 'Roboto, Arial, sans-serif';

  const CENTER_X = 291;

  const PATH_ARROW = new Path2D('M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z');
  const PATH_PERSON = new Path2D('M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z');
  const PATH_CALL = new Path2D('M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z');
  const PATH_SHIELD = new Path2D('M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z');

  const numInput = document.getElementById('num');
  const nameInput = document.getElementById('name');
  const photoInput = document.getElementById('photo');
  const dlButton = document.getElementById('dl');

  let photo = null;

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function circle(cx, cy, r) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
  }

  function fitFont(weight, size, text, maxWidth) {
    let s = size;
    while (s > 14) {
      ctx.font = weight + ' ' + s + 'px ' + FONT;
      if (ctx.measureText(text).width <= maxWidth) break;
      s -= 1;
    }
    return weight + ' ' + s + 'px ' + FONT;
  }

  function drawBackArrow() {
    ctx.save();
    ctx.translate(30, 62);
    ctx.scale(28 / 24, 28 / 24);
    ctx.fillStyle = PRIMARY;
    ctx.fill(PATH_ARROW);
    ctx.restore();
  }

  function drawDots() {
    ctx.fillStyle = PRIMARY;
    [64.5, 75.5, 86.5].forEach(function (cy) {
      circle(541, cy, 4);
      ctx.fill();
    });
  }

  function drawAvatar() {
    const cx = 290.5;
    const cy = 155;
    const r = 109;

    ctx.save();
    circle(cx, cy, r);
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
      ctx.save();
      ctx.translate(240, 104);
      ctx.scale(4.25, 4.25);
      ctx.fillStyle = PERSON;
      ctx.fill(PATH_PERSON);
      ctx.restore();
    }
    ctx.restore();
  }

  function drawPill(y, h) {
    ctx.fillStyle = PILL;
    rr(44, y, 116, h, h / 2);
    ctx.fill();
  }

  function drawMessageIcon() {
    ctx.save();
    ctx.strokeStyle = PRIMARY;
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    rr(85, 443, 33, 23, 7);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(93, 454.5);
    ctx.lineTo(110, 454.5);
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(99, 466);
    ctx.lineTo(92, 470);
    ctx.lineTo(90, 466);
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }

  function drawAudioIcon() {
    ctx.save();
    ctx.translate(80.5, 535.5);
    ctx.scale(33 / 18, 33 / 18);
    ctx.fillStyle = PRIMARY;
    ctx.fill(PATH_CALL);
    ctx.restore();
  }

  function drawVideoIcon() {
    ctx.save();
    ctx.strokeStyle = PRIMARY;
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    rr(84, 648, 27, 22, 3);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(111, 652);
    ctx.lineTo(119, 659);
    ctx.lineTo(111, 666);
    ctx.stroke();
    ctx.restore();
  }

  function drawToggle(cy) {
    ctx.save();
    ctx.strokeStyle = '#7f8a93';
    ctx.lineWidth = 3;
    rr(462, cy - 27, 90, 54, 27);
    ctx.stroke();
    ctx.fillStyle = '#99a3ac';
    circle(490, cy, 22);
    ctx.fill();
    ctx.strokeStyle = BG;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(482, cy);
    ctx.lineTo(498, cy);
    ctx.stroke();
    ctx.restore();
  }

  function drawShield() {
    ctx.save();
    ctx.translate(43.5, 878.4);
    ctx.scale(33 / 18, 35 / 22);
    ctx.fillStyle = SLATE;
    ctx.fill(PATH_SHIELD);
    ctx.restore();
  }

  function drawMediaIcon() {
    ctx.save();
    ctx.strokeStyle = SLATE;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(63, 1064);
    ctx.lineTo(63, 1082);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(55, 1074);
    ctx.lineTo(63, 1083);
    ctx.lineTo(71, 1074);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(54, 1092);
    ctx.lineTo(73, 1092);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(78, 1089, 4.5, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = SLATE;
    rr(71.5, 1089, 13, 9, 2);
    ctx.fill();
    ctx.restore();
  }

  function drawText(text, weight, size, color, x, baseline, align, maxWidth) {
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = 'alphabetic';
    ctx.font = maxWidth ? fitFont(weight, size, text, maxWidth) : weight + ' ' + size + 'px ' + FONT;
    ctx.fillText(text, x, baseline);
  }

  function render() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, W, H);

    drawBackArrow();
    drawDots();
    drawAvatar();

    const number = numInput.value;
    const nick = nameInput.value;

    drawText(number, '700', 48, PRIMARY, CENTER_X, 322, 'center', W - 80);
    drawText('~ ' + nick, '400', 38, SECONDARY, CENTER_X, 380, 'center', W - 80);

    drawPill(416, 79);
    drawPill(517, 80);
    drawPill(619, 80);
    drawMessageIcon();
    drawAudioIcon();
    drawVideoIcon();

    ctx.save();
    ctx.font = '500 26px ' + FONT;
    ctx.fillStyle = SECONDARY;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('Message', 198, 466);
    ctx.fillText('Audio', 198, 567);
    ctx.fillText('Video', 198, 668);
    ctx.restore();

    drawShield();
    drawText('Custom Privacy', '500', 34, PRIMARY, 132, 831, 'left');
    const descLines = [
      'Customize the',
      'privacy options',
      'for each contact/',
      'group separately'
    ];
    const descBaselines = [874, 911, 948, 985];
    descLines.forEach(function (line, i) {
      drawText(line, '400', 32, DESC, 132, descBaselines[i], 'left');
    });
    drawToggle(826);

    drawMediaIcon();
    drawText('Media auto-do...', '500', 34, PRIMARY, 132, 1094, 'left');
    drawToggle(1080);
  }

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
