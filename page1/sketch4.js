// 소프트웨어학부 20201757 이찬우
// ==================================================
// config
// ==================================================
const W = 600, H = 400;
const SLOT_W = 40;
const NUM_SLOTS = 50;

// ==================================================
// state
// ==================================================
let slotHeights = [];
let bgOffset = 0;
let runSpeed = 2.0;
let isRunningLeft = false;
let runPhase = 0;

let isDay = false;
const moonX = 400, moonY = 150, moonR = 100;

let attackActive = false;
let attackTimer = 0;
const attackDuration = 28;

const heroBaseX = 300, heroBaseY = 350;

// ==================================================
// setup
// ==================================================
function setup() {
  createCanvas(W, H);
  frameRate(60);
  noStroke();
  randomSeed(123456);
  for (let i = 0; i < NUM_SLOTS; i++) {
    slotHeights[i] = random(80, 200);
  }
}

// ==================================================
// draw loop
// ==================================================
function draw() {
  // --- 하늘(낮/밤 분기) ---
  if (isDay) drawSkyDay();
  else drawSkyNight();

  // --- 도시 실루엣(패럴랙스/창문) ---
  drawBuildings();

  // --- 주인공(몸통/머리, 팔, 다리) ---
  drawHero();

  // --- 달/해(클릭 토글) ---
  drawMoonOrSun();

  // --- 좌상단 회중시계 ---
  drawPocketWatch();

  // --- 상태 업데이트(달리기/공격) ---
  if (isRunningLeft) {
    bgOffset -= runSpeed;
    runPhase += 0.12;
  } else {
    runPhase *= 0.95;
    if (abs(runPhase) < 0.001) runPhase = 0;
  }
  if (attackActive) {
    attackTimer++;
    if (attackTimer >= attackDuration) {
      attackActive = false;
      attackTimer = 0;
    }
  }
}

// ==================================================
// sky - 낮
// ==================================================
function drawSkyDay() {
  noStroke();
  for (let y = 0; y < H; y++) {
    let t = y / H;
    const r = lerp(135, 180, t);
    const g = lerp(200, 225, t);
    const b = lerp(245, 255, t);
    fill(r, g, b);
    rect(0, y, W, 1);
  }
  // 구름
  fill(255, 255, 255, 120);
  ellipse(120 + 20*sin(frameCount*0.01), 80, 80, 30);
  ellipse(170 + 20*sin(frameCount*0.01 + 1.3), 90, 60, 24);
  ellipse(500 + 15*sin(frameCount*0.008 + 0.7), 70, 90, 32);
}

// ==================================================
// sky - 밤
// ==================================================
function drawSkyNight() {
  background(15, 15, 30);
  // 별
  stroke(220, 220, 255, 70);
  for (let i = 0; i < 30; i++) {
    let x = noise(i*0.13, frameCount*0.005)*W;
    let y = noise(i*0.27, 1000 + frameCount*0.005)*H*0.5;
    point(x, y);
  }
  noStroke();
}

// ==================================================
// buildings (parallax, window flicker slow)
// ==================================================
function drawBuildings() {
  noStroke();
  fill(30, 30, 50);

  let baseIndex = Math.floor(bgOffset / SLOT_W);
  let offsetWithin = ((bgOffset % SLOT_W) + SLOT_W) % SLOT_W;

  let startK = -2;
  let endK = Math.ceil(W / SLOT_W) + 2;

  for (let k = startK; k <= endK; k++) {
    let x = Math.round(k * SLOT_W - offsetWithin); // 떨림 방지(정수 좌표)
    let idx = mod(baseIndex + k, NUM_SLOTS);
    let h = slotHeights[idx];

    rect(x, H - h, SLOT_W, h);

    // 밤: 창문 반짝임(매우 느리게)
    if (!isDay) {
      fill(240, 220, 120, 100);
      for (let yy = H - h + 6; yy < H - 6; yy += 12) {
        for (let xx = x + 4; xx < x + SLOT_W - 6; xx += 10) {
          let flicker = 0.5 + 0.5 * sin(0.1 * xx + 0.2 * yy + frameCount * 0.015);
          if (flicker > 0.95) rect(xx, yy, 6, 8, 1);
        }
      }
      fill(30, 30, 50);
    }
  }
}

// ==================================================
// hero (몸통/머리 + 팔 + 다리)
// ==================================================
function drawHero() {
  push();
  translate(heroBaseX, heroBaseY);
  scale(-1, 1); // 좌향

  // --- 공통 바운스 ---
  let bob = isRunningLeft ? 3 * sin(frameCount * 0.15) : 1.5 * sin(frameCount * 0.05);
  translate(0, -bob);

  // --- 몸통/머리 ---
  drawHeroTorsoHead();

  // --- 팔(공격/비공격) ---
  drawHeroArms();

  // --- 다리(러닝/정지) ---
  drawHeroLegs();

  pop();
}

// ==================================================
// hero - 몸통/머리
// ==================================================
function drawHeroTorsoHead() {
  // 몸통
  fill(0);
  stroke(220);
  strokeWeight(2);
  rect(-20, -80, 40, 80, 6);

  // 머리
  push();
  translate(0, -100);
  rotate(0.05 * sin(frameCount * 0.06));
  noStroke();
  fill(0);
  ellipse(0, 0, 35, 35);
  pop();
}

// ==================================================
// hero - 팔 (왼팔: 스윙 / 오른팔: 정권지르기)
// ==================================================
function drawHeroArms() {
  // 왼팔(스윙)
  stroke(220);
  strokeWeight(2);
  let lpx = -50 + (isRunningLeft ? 6 * sin(runPhase + PI) : 0);
  let lpy = -30 + (isRunningLeft ? 6 * cos(runPhase + PI) : 0);
  line(-20, -70, lpx, lpy);

  // 오른팔
  stroke(200, 60, 60);
  strokeWeight(4);

  if (attackActive) {
    // 정권지르기: 두 선이 일자로 뻗었다가 복귀
    let p = attackTimer / attackDuration; // 0..1
    let ext = sin(PI * p);                // 0→1→0
    let upperLen = 36 + 16 * ext;
    let foreLen  = 36 + 24 * ext;

    push();
    translate(20, -70);         // 어깨 기준
    line(0, 0, upperLen, 0);    // 상완(일자)
    translate(upperLen, 0);
    line(0, 0, foreLen, 0);     // 전완(일자)
    // 주먹
    push();
    translate(foreLen, 0);
    stroke(200, 60, 60);
    fill(200, 60, 60);
    circle(0, 0, 12 + 4 * ext);
    pop();
    pop();
  } else {
    // 평상시 스윙(달릴 때만 크게)
    let sway = isRunningLeft ? 0.6 * sin(runPhase) : 0.15 * sin(frameCount * 0.05);
    push();
    translate(20, -70);
    rotate(sway);
    line(0, 0, 30, -20);
    translate(30, -20);
    rotate(0.4 * sin(frameCount * 0.07 + 0.5));
    line(0, 0, -20, 30);
    pop();
  }
}

// ==================================================
// hero - 다리
// ==================================================
function drawHeroLegs() {
  stroke(220);
  strokeWeight(2);
  let legAmp = isRunningLeft ? 6 : 1.5;
  line(-10, 0, -20 + legAmp * sin(runPhase), 40);
  line(10, 0,  20 + legAmp * cos(runPhase), 40);
}

// ==================================================
// moon/sun (click to toggle)
// ==================================================
function drawMoonOrSun() {
  noStroke();
  if (isDay) {
    let pulse = 1.0 + 0.05 * sin(frameCount * 0.05);
    fill(255, 240, 150, 200);
    ellipse(moonX, moonY, 36 * pulse, 36 * pulse);
    fill(255, 255, 255, 50);
    ellipse(moonX, moonY, 72 * pulse, 72 * pulse);
  } else {
    let pulse = 1.0 + 0.08 * sin(frameCount * 0.06);
    fill(200, 50, 50, 120);
    ellipse(moonX, moonY, 200 * pulse, 200 * pulse);
  }
}

// ==================================================
// pocket watch (top-left, continuous rotate)
// ==================================================
function drawPocketWatch() {
  push();
  translate(70, 70);
  noFill();
  stroke(220);
  strokeWeight(2);
  circle(0, -28, 10);
  strokeWeight(1);
  noStroke();
  fill(245, 245, 245, 230);
  circle(0, 0, 46);
  noFill();
  stroke(60);
  circle(0, 0, 46);
  stroke(100);
  for (let i = 0; i < 12; i++) {
    let a = i * TWO_PI / 12;
    let x1 = 18 * cos(a), y1 = 18 * sin(a);
    let x2 = 21 * cos(a), y2 = 21 * sin(a);
    line(x1, y1, x2, y2);
  }
  let period = 10000; // 10초/회전
  let theta = (millis() % period) / period * TWO_PI;
  stroke(30);
  strokeWeight(2);
  line(0, 0, 16 * cos(theta - HALF_PI), 16 * sin(theta - HALF_PI));
  pop();
}

// ==================================================
// input
// ==================================================
function keyPressed() {
  if (keyCode === LEFT_ARROW) isRunningLeft = true;
  if (key === 'a' || key === 'A') {
    if (!attackActive) {
      attackActive = true;
      attackTimer = 0;
    }
  }
    if (key === 's') {
    saveGif('20201757', 10);
  }
}
function keyReleased() {
  if (keyCode === LEFT_ARROW) isRunningLeft = false;
}
function mousePressed() {
  let d = dist(mouseX, mouseY, moonX, moonY);
  if (!isDay && d <= moonR) isDay = true;
  else if (isDay && d <= 36) isDay = false;
}

// ==================================================
// utils
// ==================================================
function mod(n, m) { return ((n % m) + m) % m; }
