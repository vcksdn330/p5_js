const sketch2 = (p) => {

  p.setup = function () {
    p.createCanvas(600, 400);
    p.noLoop();
  };

  p.draw = function () {
    p.background(220);

    let cx = p.width / 2;
    let cy = p.height / 2;

    p.fill(255, 220, 180);
    p.ellipse(cx, cy, 200, 250);

    p.fill(50, 30, 20);
    p.arc(cx, cy - 50, 210, 200, p.PI, p.TWO_PI, p.CHORD);

    p.fill(255, 220, 180);
    p.ellipse(cx - 100, cy, 40, 60);
    p.ellipse(cx + 100, cy, 40, 60);

    p.fill(255);
    p.ellipse(cx - 40, cy - 10, 50, 30);
    p.ellipse(cx + 40, cy - 10, 50, 30);

    p.fill(0);
    p.ellipse(cx - 40, cy - 10, 20, 20);
    p.ellipse(cx + 40, cy - 10, 20, 20);

    p.strokeWeight(2);
    p.line(cx, cy - 10, cx, cy + 30);
    p.noStroke();
    p.fill(230, 180, 140);
    p.ellipse(cx, cy + 35, 25, 15);

    p.fill(200, 50, 80);
    p.arc(cx, cy + 60, 80, 40, 0, p.PI, p.CHORD);

    p.fill(30, 60, 120);
    p.arc(cx, cy - 90, 220, 100, p.PI, p.TWO_PI, p.CHORD);
    p.rect(cx - 80, cy - 160, 160, 70, 20);
  };

};
