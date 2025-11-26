const sketch1 = (p) => {

  p.setup = function () {
    p.createCanvas(600, 400);
    p.noLoop();
  };

  p.draw = function () {
    p.background(15, 15, 30);

    // 도시 배경
    p.noStroke();
    for (let i = 0; i < p.width; i += 40) {
      let h = p.random(80, 200);
      p.fill(30, 30, 50);
      p.rect(i, p.height - h, 40, h);
    }

    // 주인공
    p.push();
    p.translate(300, 350);

    p.fill(0);
    p.stroke(220);
    p.strokeWeight(2);

    // 몸통
    p.rect(-20, -80, 40, 80, 6);

    // 머리
    p.ellipse(0, -100, 35, 35);

    // 왼팔
    p.line(-20, -70, -50, -30);

    // 오른팔
    p.stroke(200, 60, 60);
    p.strokeWeight(4);
    p.line(20, -70, 50, -50);
    p.line(50, -50, 30, -20);

    // 다리
    p.stroke(220);
    p.strokeWeight(2);
    p.line(-10, 0, -20, 40);
    p.line(10, 0, 20, 40);

    p.pop();

    // 붉은 조명
    p.noStroke();
    p.fill(200, 50, 50, 100);
    p.ellipse(400, 150, 200, 200);
  };
};
