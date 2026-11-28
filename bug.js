
const canvas = document.createElement("canvas");
canvas.id = "cyber-bug";
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");

let w, h, scale = 1;

function resize() {
  const dpr = window.devicePixelRatio || 1;
  w = innerWidth;
  h = innerHeight;

  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.width = w + "px";
  canvas.style.height = h + "px";

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  scale = Math.min(w / 800, h / 500, 1);
}

window.addEventListener("resize", resize);
resize();

function glow(color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.shadowColor = color;
  ctx.shadowBlur = 15;
}

function line(points, color = "#a8baff", width = 2) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);

  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i][0], points[i][1]);
  }

  glow(color, width);
  ctx.stroke();
}

function drawAntenna(x, y, angle, time) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-15, -35, -35, -65, -90, -90);

  glow("#b7c8ff", 2);
  ctx.stroke();

  // 더듬이 끝부분
  ctx.beginPath();
  ctx.arc(-90, -90, 3, 0, Math.PI * 2);
  ctx.fillStyle = "#d7aaff";
  ctx.shadowColor = "#a65cff";
  ctx.shadowBlur = 20;
  ctx.fill();

  ctx.restore();
}

function drawBinary(x, y, text) {
  ctx.font = "13px monospace";
  ctx.fillStyle = "#c6d6ff";
  ctx.shadowColor = "#8a62ff";
  ctx.shadowBlur = 9;
  ctx.fillText(text, x, y);
}

function drawBug(time) {
  ctx.clearRect(0, 0, w, h);

  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.scale(scale, scale);

  const t = time / 1000;

  // 몸통
  ctx.beginPath();
  ctx.ellipse(65, 30, 145, 72, 0, 0, Math.PI * 2);
  glow("#9baaff", 3);
  ctx.stroke();

  // 복부
  ctx.beginPath();
  ctx.ellipse(165, 25, 105, 58, 0, 0, Math.PI * 2);
  glow("#b28aff", 3);
  ctx.stroke();

  // 머리
  ctx.beginPath();
  ctx.ellipse(-175, 0, 48, 37, -.2, 0, Math.PI * 2);
  glow("#c2d7ff", 3);
  ctx.stroke();

  // 눈
  ctx.beginPath();
  ctx.moveTo(-210, -12);
  ctx.lineTo(-180, -29);
  ctx.lineTo(-155, -12);
  ctx.lineTo(-183, 7);
  ctx.closePath();
  ctx.fillStyle = "#b68aff";
  ctx.shadowColor = "#a34dff";
  ctx.shadowBlur = 25;
  ctx.fill();

  // 디지털 숫자 패턴
  for (let i = 0; i < 22; i++) {
    drawBinary(
      -230 + i * 18,
      -12 + Math.sin(i) * 35,
      i % 2 ? "0101" : "1010"
    );
  }

  // 날개
  ctx.beginPath();
  ctx.moveTo(-20, -20);
  ctx.bezierCurveTo(0, -180, 120, -210, 280, -180);
  ctx.bezierCurveTo(190, -100, 80, -70, -20, -20);
  glow("#a8baff", 3);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-20, -10);
  ctx.bezierCurveTo(70, -160, 220, -120, 300, -75);
  glow("#a66cff", 2);
  ctx.stroke();

  // 다리 6개
  const legs = [
    [-75, 20, -120, 90, -220, 145],
    [-25, 40, -55, 120, -105, 190],
    [30, 55, 25, 135, -5, 205],
    [75, 60, 105, 135, 150, 195],
    [125, 55, 180, 105, 220, 155],
    [170, 45, 235, 80, 270, 115]
  ];

  legs.forEach((p, i) => {
    const move = Math.sin(t * 3 + i) * 5;

    line([
      [p[0], p[1]],
      [p[2] + move, p[3]],
      [p[4] + move, p[5]]
    ], i % 2 ? "#a68aff" : "#a8caff", 2);
  });

  // 꼬리
  ctx.beginPath();
  ctx.moveTo(235, 25);
  ctx.bezierCurveTo(350, 60, 390, 0, 350, -60);
  glow("#b58aff", 3);
  ctx.stroke();

  // 움직이는 더듬이
  drawAntenna(
    -190, -28,
    Math.sin(t * 2.2) * 0.35 - 0.4
  );

  drawAntenna(
    -170, -30,
    Math.sin(t * 2.8 + 2) * 0.35 - 0.8
  );

  ctx.restore();
}

function animate(time) {
  drawBug(time);
  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
