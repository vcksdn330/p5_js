function setup() {
  createCanvas(600, 400);
  noLoop();
}

function draw() {
  background(220);

  // 중심 좌표
  let cx = width / 2;
  let cy = height / 2;

  // 얼굴
  fill(255, 220, 180); // 피부색
  ellipse(cx, cy, 200, 250);

  // 머리카락
  fill(50, 30, 20); 
  arc(cx, cy - 50, 210, 200, PI, TWO_PI, CHORD); // 윗머리

  // 귀
  fill(255, 220, 180);
  ellipse(cx - 100, cy, 40, 60);
  ellipse(cx + 100, cy, 40, 60);

  // 눈
  fill(255);
  ellipse(cx - 40, cy - 10, 50, 30);
  ellipse(cx + 40, cy - 10, 50, 30);

  fill(0); // 눈동자
  ellipse(cx - 40, cy - 10, 20, 20);
  ellipse(cx + 40, cy - 10, 20, 20);

  // 코
  strokeWeight(2);
  line(cx, cy - 10, cx, cy + 30);
  noStroke();
  fill(230, 180, 140);
  ellipse(cx, cy + 35, 25, 15);

  // 입
  fill(200, 50, 80);
  arc(cx, cy + 60, 80, 40, 0, PI, CHORD);

  // 모자 (개성 요소)
  fill(30, 60, 120);
  arc(cx, cy - 90, 220, 100, PI, TWO_PI, CHORD); // 모자챙
  rect(cx - 80, cy - 160, 160, 70, 20); // 모자 위

}
