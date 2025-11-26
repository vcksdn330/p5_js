function setup() {
  createCanvas(600, 400);
  noLoop();
}

function draw() {
  background(15, 15, 30);

  // 도시 배경 (직사각형 빌딩 실루엣)
  noStroke();
  for (let i = 0; i < width; i += 40) {
    let h = random(80, 200);
    fill(30, 30, 50);
    rect(i, height - h, 40, h);
  }

  // 주인공 실루엣
  translate(300, 350);
  fill(0);
  stroke(220);
  strokeWeight(2);

  // 몸통
  rect(-20, -80, 40, 80, 6);

  // 머리
  ellipse(0, -100, 35, 35);

  // 왼팔
  line(-20, -70, -50, -30);

  // 오른팔
  stroke(200, 60, 60);
  strokeWeight(4);
  line(20, -70, 50, -50);
  line(50, -50, 30, -20);

  // 다리
  stroke(220);
  strokeWeight(2);
  line(-10, 0, -20, 40);
  line(10, 0, 20, 40);
  
  // 붉은 조명(도시느낌)
  translate(-300,-350);
  noStroke();
  fill(200, 50, 50, 100);
  ellipse(400, 150, 200, 200);


}