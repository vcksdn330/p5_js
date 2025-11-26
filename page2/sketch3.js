const sketch3 = (p) => {

  let cx, cy;
  let faceColor;
  let smile = true;
  let hatOn = true;
  let blinking = false;
  let frameCounter = 0;
  let blinkInterval = 60;
  let blinkDuration = 20;

  p.setup = function () {
    p.createCanvas(600, 400);
    cx = p.width / 2;
    cy = p.height / 2;
    faceColor = p.color(255, 220, 180);
    p.frameRate(60);
  };

  p.draw = function () {
    p.background(220);
    drawFace(cx, cy);

    frameCounter++;

    if (frameCounter % blinkInterval === 0) blinking = true;

    if (blinking && frameCounter % blinkInterval > blinkDuration) blinking = false;
  };

  function drawFace(x, y) {
    p.fill(faceColor);
    p.ellipse(x, y, 200, 250);

    p.fill(50, 30, 20);
    p.arc(x, y - 50, 210, 200, p.PI, p.PI * 2, p.CHORD);

    p.fill(faceColor);
    p.ellipse(x - 100, y, 40, 60);
    p.ellipse(x + 100, y, 40, 60);

    p.fill(255);
    if (!blinking) {
      p.ellipse(x - 40, y - 10, 50, 30);
      p.ellipse(x + 40, y - 10, 50, 30);
      p.fill(0);
      p.ellipse(x - 40, y - 10, 20, 20);
      p.ellipse(x + 40, y - 10, 20, 20);
    } else {
      p.fill(0);
      p.rect(x - 65, y - 10, 50, 3, 3);
      p.rect(x + 15, y - 10, 50, 3, 3);
    }

    p.strokeWeight(2);
    p.stroke(0);
    p.line(x, y - 10, x, y + 30);
    p.noStroke();
    p.fill(230, 180, 140);
    p.ellipse(x, y + 35, 25, 15);

    p.fill(200, 50, 80);
    if (smile) {
      p.arc(x, y + 60, 80, 40, 0, p.PI, p.CHORD);
    } else {
      p.arc(x, y + 80, 80, 40, p.PI, p.PI * 2, p.CHORD);
    }

    if (hatOn) {
      p.fill(30, 60, 120);
      p.arc(x, y - 90, 220, 100, p.PI, p.PI * 2, p.CHORD);
      p.rect(x - 80, y - 160, 160, 70, 20);
    }
  }

  p.keyPressed = function () {
    if (p.keyCode === p.LEFT_ARROW) cx -= 10;
    else if (p.keyCode === p.RIGHT_ARROW) cx += 10;
    else if (p.keyCode === p.UP_ARROW) cy -= 10;
    else if (p.keyCode === p.DOWN_ARROW) cy += 10;
  };

  p.mousePressed = function () {
    if (
      p.mouseX > cx - 110 && p.mouseX < cx + 110 &&
      p.mouseY > cy - 170 && p.mouseY < cy - 60
    ) {
      hatOn = !hatOn;
    } else {
      smile = !smile;
    }
  };

};
