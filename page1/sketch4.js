const sketch4 = (p) => {

  // config
  const W = 600, H = 400;
  const SLOT_W = 40;
  const NUM_SLOTS = 50;

  // state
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

  p.setup = function () {
    p.createCanvas(W, H);
    p.frameRate(60);
    p.noStroke();
    p.randomSeed(123456);

    for (let i = 0; i < NUM_SLOTS; i++) {
      slotHeights[i] = p.random(80, 200);
    }
  };

  p.draw = function () {

    if (isDay) drawSkyDay();
    else drawSkyNight();

    drawBuildings();
    drawHero();
    drawMoonOrSun();
    drawPocketWatch();

    if (isRunningLeft) {
      bgOffset -= runSpeed;
      runPhase += 0.12;
    } else {
      runPhase *= 0.95;
      if (Math.abs(runPhase) < 0.001) runPhase = 0;
    }

    if (attackActive) {
      attackTimer++;
      if (attackTimer >= attackDuration) {
        attackActive = false;
        attackTimer = 0;
      }
    }
  };

  function drawSkyDay() {
    p.noStroke();
    for (let y = 0; y < H; y++) {
      let t = y / H;
      const r = p.lerp(135, 180, t);
      const g = p.lerp(200, 225, t);
      const b = p.lerp(245, 255, t);
      p.fill(r, g, b);
      p.rect(0, y, W, 1);
    }
    // 구름
    p.fill(255, 255, 255, 120);
    p.ellipse(120 + 20 * p.sin(p.frameCount * 0.01), 80, 80, 30);
    p.ellipse(170 + 20 * p.sin(p.frameCount * 0.01 + 1.3), 90, 60, 24);
    p.ellipse(500 + 15 * p.sin(p.frameCount * 0.008 + 0.7), 70, 90, 32);
  }

  function drawSkyNight() {
    p.background(15, 15, 30);
    p.stroke(220, 220, 255, 70);
    for (let i = 0; i < 30; i++) {
      let x = p.noise(i * 0.13, p.frameCount * 0.005) * W;
      let y = p.noise(i * 0.27, 1000 + p.frameCount * 0.005) * H * 0.5;
      p.point(x, y);
    }
    p.noStroke();
  }

  function drawBuildings() {
    p.noStroke();
    p.fill(30, 30, 50);

    let baseIndex = Math.floor(bgOffset / SLOT_W);
    let offsetWithin = ((bgOffset % SLOT_W) + SLOT_W) % SLOT_W;

    for (let k = -2; k <= Math.ceil(W / SLOT_W) + 2; k++) {
      let x = Math.round(k * SLOT_W - offsetWithin);
      let idx = mod(baseIndex + k, NUM_SLOTS);
      let h = slotHeights[idx];

      p.rect(x, H - h, SLOT_W, h);

      if (!isDay) {
        p.fill(240, 220, 120, 100);
        for (let yy = H - h + 6; yy < H - 6; yy += 12) {
          for (let xx = x + 4; xx < x + SLOT_W - 6; xx += 10) {
            let f = 0.5 + 0.5 * p.sin(0.1 * xx + 0.2 * yy + p.frameCount * 0.015);
            if (f > 0.95) p.rect(xx, yy, 6, 8, 1);
          }
        }
        p.fill(30, 30, 50);
      }
    }
  }

  function drawHero() {
    p.push();
    p.translate(heroBaseX, heroBaseY);
    p.scale(-1, 1);

    let bob = isRunningLeft ? 3 * p.sin(p.frameCount * 0.15) : 1.5 * p.sin(p.frameCount * 0.05);
    p.translate(0, -bob);

    drawHeroTorsoHead();
    drawHeroArms();
    drawHeroLegs();

    p.pop();
  }

  function drawHeroTorsoHead() {
    p.fill(0);
    p.stroke(220);
    p.strokeWeight(2);
    p.rect(-20, -80, 40, 80, 6);

    p.push();
    p.translate(0, -100);
    p.rotate(0.05 * p.sin(p.frameCount * 0.06));
    p.noStroke();
    p.fill(0);
    p.ellipse(0, 0, 35, 35);
    p.pop();
  }

  function drawHeroArms() {
    p.stroke(220);
    p.strokeWeight(2);
    let lpx = -50 + (isRunningLeft ? 6 * p.sin(runPhase + p.PI) : 0);
    let lpy = -30 + (isRunningLeft ? 6 * p.cos(runPhase + p.PI) : 0);
    p.line(-20, -70, lpx, lpy);

    p.stroke(200, 60, 60);
    p.strokeWeight(4);

    if (attackActive) {
      let pr = attackTimer / attackDuration;
      let ext = p.sin(p.PI * pr);
      let upper = 36 + 16 * ext;
      let fore = 36 + 24 * ext;

      p.push();
      p.translate(20, -70);
      p.line(0, 0, upper, 0);
      p.translate(upper, 0);
      p.line(0, 0, fore, 0);
      p.circle(fore, 0, 12 + 4 * ext);
      p.pop();
    } else {
      let sway = isRunningLeft ? 0.6 * p.sin(runPhase) : 0.15 * p.sin(p.frameCount * 0.05);
      p.push();
      p.translate(20, -70);
      p.rotate(sway);
      p.line(0, 0, 30, -20);
      p.translate(30, -20);
      p.rotate(0.4 * p.sin(p.frameCount * 0.07 + 0.5));
      p.line(0, 0, -20, 30);
      p.pop();
    }
  }

  function drawHeroLegs() {
    p.stroke(220);
    p.strokeWeight(2);
    let A = isRunningLeft ? 6 : 1.5;
    p.line(-10, 0, -20 + A * p.sin(runPhase), 40);
    p.line(10, 0, 20 + A * p.cos(runPhase), 40);
  }

  function drawMoonOrSun() {
    p.noStroke();
    if (isDay) {
      let t = 1.0 + 0.05 * p.sin(p.frameCount * 0.05);
      p.fill(255, 240, 150, 200);
      p.ellipse(moonX, moonY, 36 * t, 36 * t);
      p.fill(255, 255, 255, 50);
      p.ellipse(moonX, moonY, 72 * t, 72 * t);
    } else {
      let t = 1.0 + 0.08 * p.sin(p.frameCount * 0.06);
      p.fill(200, 50, 50, 120);
      p.ellipse(moonX, moonY, 200 * t, 200 * t);
    }
  }

  function drawPocketWatch() {
    p.push();
    p.translate(70, 70);
    p.noFill();
    p.stroke(220);
    p.strokeWeight(2);
    p.circle(0, -28, 10);

    p.strokeWeight(1);
    p.noStroke();
    p.fill(245, 245, 245, 230);
    p.circle(0, 0, 46);

    p.noFill();
    p.stroke(60);
    p.circle(0, 0, 46);

    p.stroke(100);
    for (let i = 0; i < 12; i++) {
      let a = i * p.TWO_PI / 12;
      p.line(18 * p.cos(a), 18 * p.sin(a),
             21 * p.cos(a), 21 * p.sin(a));
    }

    let period = 10000;
    let theta = (p.millis() % period) / period * p.TWO_PI;
    p.stroke(30);
    p.strokeWeight(2);
    p.line(0, 0, 16 * p.cos(theta - p.HALF_PI),
                     16 * p.sin(theta - p.HALF_PI));
    p.pop();
  }

  p.keyPressed = function () {
    if (p.keyCode === p.LEFT_ARROW) isRunningLeft = true;

    if (p.key === 'a' || p.key === 'A') {
      if (!attackActive) {
        attackActive = true;
        attackTimer = 0;
      }
    }
  };

  p.keyReleased = function () {
    if (p.keyCode === p.LEFT_ARROW) isRunningLeft = false;
  };

  p.mousePressed = function () {
    let d = p.dist(p.mouseX, p.mouseY, moonX, moonY);
    if (!isDay && d <= moonR) isDay = true;
    else if (isDay && d <= 36) isDay = false;
  };

  function mod(n, m) { return ((n % m) + m) % m; }

};
