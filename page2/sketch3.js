let cx, cy;
let faceColor;
let smile = true;
let hatOn = true;
let blinking = false;
let frameCounter = 0;     // 프레임 카운터
let blinkInterval = 60;  // 깜박임 주기
let blinkDuration = 20;  // 눈 감는 시간

function setup() {
  createCanvas(600, 400);
  cx = width / 2;
  cy = height / 2;
  faceColor = color(255, 220, 180);
  frameRate(60); // 초당 60프레임 기준
}

function draw() {
  background(220);
  drawFace(cx, cy);

  // 시간을 재기 위한 변수
  frameCounter++;

  // 주기적으로 눈 깜박이기
  if (frameCounter % blinkInterval === 0) {
    blinking = true;
  }

  // 깜박이는 중일 때 blinckDuration이 지난 후 다시 눈 뜨기
  if ((blinking == true) && frameCounter % blinkInterval > blinkDuration) {
    blinking = false;
  }
}

// 얼굴 그리기 함수
function drawFace(x, y) {
  // 얼굴
  fill(faceColor);
  ellipse(x, y, 200, 250);

  // 머리카락
  fill(50, 30, 20); 
  arc(x, y - 50, 210, 200, PI, PI * 2, CHORD);

  // 귀
  fill(faceColor);
  ellipse(x - 100, y, 40, 60);
  ellipse(x + 100, y, 40, 60);

  // 눈
  fill(255);
  if (!blinking) {
    ellipse(x - 40, y - 10, 50, 30);
    ellipse(x + 40, y - 10, 50, 30);
    fill(0);
    ellipse(x - 40, y - 10, 20, 20);
    ellipse(x + 40, y - 10, 20, 20);
  } else {
    fill(0);
    rect(x - 65, y - 10, 50, 3, 3);
    rect(x + 15, y - 10, 50, 3, 3);
  }

  // 코
  strokeWeight(2);
  stroke(0);
  line(x, y - 10, x, y + 30);
  noStroke();
  fill(230, 180, 140);
  ellipse(x, y + 35, 25, 15);

  // 입
  fill(200, 50, 80);
  if (smile) {
    arc(x, y + 60, 80, 40, 0, PI, CHORD);
  } else {
    arc(x, y + 80, 80, 40, PI, PI * 2, CHORD);
  }

  // 모자
  if (hatOn) {
    fill(30, 60, 120);
    arc(x, y - 90, 220, 100, PI, PI * 2, CHORD);
    rect(x - 80, y - 160, 160, 70, 20);
  }
}

// 키보드로 이동
function keyPressed() {
  if (keyCode === LEFT_ARROW) cx -= 10;
  else if (keyCode === RIGHT_ARROW) cx += 10;
  else if (keyCode === UP_ARROW) cy -= 10;
  else if (keyCode === DOWN_ARROW) cy += 10;
  if (key === 's') {
    saveGif('mySketch', 10);
  }
}

// 마우스로 모자 토글
function mousePressed() {
  if (
    mouseX > cx - 110 && mouseX < cx + 110 &&
    mouseY > cy - 170 && mouseY < cy - 60
  ) {
    hatOn = !hatOn;
  } else {
    smile = !smile;
  }
}