let shapes = [];
let palette;
let particles = []; // <-- new particle system

function setup() {
  createCanvas(600, 600);

  // limited color palette
  palette = [
    color(255, 0, 0),      // red
    color(255, 128, 0),    // orange
    color(255, 255, 0),    // yellow
    color(0, 200, 0),      // green
    color(0, 100, 255),    // blue
    color(150, 0, 255),    // purple
    color(255, 105, 180)   // pink
  ];

  // --- DEFINE ALL QUADS AS SHAPES ---
  addShape([300,600, 300,500, 0,300, 0,300]);
  addShape([100,300,200,300,300,0, 300,0]);
  addShape([0,0,300,0,0,100, 0,100]);
  addShape([300,200,300,300,600,300, 600,300]);
  addShape([400,0,500,0,600,300, 600,300]);
  addShape([300,600,600,300,600,400, 600,400]);

  addShape([300,500,300,400,0,300, 0,300]);
  addShape([0,600,0,300,100,600, 100,600]);
  addShape([0,100,0,200,300,0, 300,0]);
  addShape([200,300,300,300,300,0, 300,0]);
  addShape([300,0,400,0,600,300, 600,300]);
  addShape([300,600,500,300,600,300, 600,300]);

  addShape([400,300,500,300,300,600, 300,600]);
  addShape([300,600,600,600,600,500, 600,500]);
  addShape([0,300,100,600,200,600, 200,600]);
  addShape([0,200,0,300,300,0, 300,0]);
  addShape([300,0,300,100,600,300, 600,300]);
  addShape([0,300,300,300,300,400, 300,400]);

  addShape([0,300,100,300,300,0, 300,0]);
  addShape([300,100,300,200,600,300, 600,300]);
  addShape([500,0,600,0,600,300, 600,300]);
  addShape([0,300,200,600,300,600, 300,600]);
  addShape([300,300,400,300,300,600, 300,600]);
  addShape([300,600,600,400,600,500, 600,500]);
}

function draw() {
  background(220);

  // draw shapes
  for (let s of shapes) {
    fill(s.col);
    noStroke();
    quad(
      s.v[0], s.v[1],
      s.v[2], s.v[3],
      s.v[4], s.v[5],
      s.v[6], s.v[7]
    );
  }

  // draw particle trail
  updateParticles();
}

function mousePressed() {
  recolorShapesUnderMouse();
}

function mouseDragged() {
  recolorShapesUnderMouse();
  spawnParticle(mouseX, mouseY); // <-- create glowing particles
}

// ----------------------------
// COLOR CHANGE LOGIC
// ----------------------------

function recolorShapesUnderMouse() {
  for (let s of shapes) {
    if (pointInQuad(mouseX, mouseY, s.v)) {
      s.col = random(palette);
    }
  }
}

// ----------------------------
// PARTICLE SYSTEM (COOL EFFECT)
// ----------------------------

function spawnParticle(x, y) {
  particles.push({
    x: x,
    y: y,
    vx: random(-1, 1),
    vy: random(-1, 1),
    size: random(10, 25),
    life: 255,
    col: color(
      random([255, 0, 255, 0]),
      random([0, 255, 128, 200]),
      random([255, 0, 200, 255]),
      255
    )
  });
}

function updateParticles() {
  noStroke();
  for (let i = particles.length - 1; i >= 0; i--) {
    let p = particles[i];

    p.x += p.vx;
    p.y += p.vy;

    p.life -= 4;
    p.size *= 0.97;

    fill(red(p.col), green(p.col), blue(p.col), p.life);
    ellipse(p.x, p.y, p.size);

    if (p.life <= 0 || p.size < 1) {
      particles.splice(i, 1);
    }
  }
}

// ----------------------------
// SHAPE + HIT TEST UTILITIES
// ----------------------------

function addShape(v) {
  shapes.push({
    v: v,
    col: random(palette)
  });
}

function pointInQuad(px, py, v) {
  let x1=v[0], y1=v[1];
  let x2=v[2], y2=v[3];
  let x3=v[4], y3=v[5];
  let x4=v[6], y4=v[7];

  let areaQuad =
    triArea(x1,y1,x2,y2,x3,y3) +
    triArea(x1,y1,x3,y3,x4,y4);

  let areaTest =
    triArea(px,py,x1,y1,x2,y2) +
    triArea(px,py,x2,y2,x3,y3) +
    triArea(px,py,x3,y3,x4,y4) +
    triArea(px,py,x4,y4,x1,y1);

  return abs(areaQuad - areaTest) < 0.5;
}

function triArea(x1,y1,x2,y2,x3,y3) {
  return abs((x1*(y2-y3) + x2*(y3-y1) + x3*(y1-y2)) / 2);
}
