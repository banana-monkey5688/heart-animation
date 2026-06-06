var c = document.getElementById('alx');
var b =document.body;
var a = c.getContext("2d");
e = [];
h = [];
WIDTH = c.width = innerWidth;
HEIGHT = c.height = innerHeight;
v = 32 + 16 + 8; 
R = Math.random;
C = Math.cos;
V = Math.PI * 2;

function addHeartPoints(sizeX, sizeY, step) {
  for (let i = 0; i < V; i += step) {
    h.push([
      WIDTH / 2 + sizeX * Math.pow(Math.sin(i), 3),
      HEIGHT / 2 + sizeY * -(
        15 * C(i) -
        5 * C(2 * i) -
        2 * C(3 * i) -
        C(4 * i)
      )
    ]);
  }
}

addHeartPoints(210, 13, 0.2);
addHeartPoints(150, 9, 0.4);
addHeartPoints(90, 5, 0.8);

for (i = 0; i < v;) {
    x = R() * WIDTH;
    y = R() * HEIGHT;
    H = 80 * (i / v) + Math.random * 100;
    S = 40 * R() + 60;
    B = 60 * R() + 20;
    f = [];
  for ( k = 0; k < v;) 
    f[k++] = {
      x: x,
      y: y,
      X: 0,
      Y: 0,
      R: 1 - k / v + 1,
      S: R() + 1,
      q: ~~(R() * h.length),
      D: 2 * (i % 2) -1,
      F: 0.2 * R() + 0.7,
      f: "hsla(" + ~~H + "," + ~~S + "%," + ~~B + "%,.5)"
    };
    e[ i++] = f
}



function path(d) {
  a.fillStyle = d.f;
  a.beginPath();
  a.arc(d.x, d.y, d.R, 0, V, 1);
  a.closePath();
  a.fill();
}

setInterval(function () {
  a.fillStyle = "rgba(0,0,0,.2)";
  a.fillRect(0, 0, WIDTH, HEIGHT);

  for ( i = v; i--;) {
    f = e[i];
    u = f[0];
    q = h[u.q];
    D = u.x - q[0];
    E = u.y - q[1];
    G = Math.sqrt(D * D + E * E);

    if (G < 10) {
      if (0.95 < R()) {
        u.q = Math.floor(R() * h.length);
      } else {
        if (0.99 < R()) {
          u.D *= -1;
        }
        u.q += u.D;
        u.q %= h.length;
        if (u.q < 0) {
          u.q += h.length;
        }
      }
    }

    
    u.X += (-D / G) * u.S;
    u.Y += (-E / G) * u.S;
    u.x += u.X;
    u.y += u.Y;

    path(u);

    u.X *= u.F;
    u.Y *= u.F;

    for (let k = 0; k < v - 1;) {
      let T = f[k];
      let N = f[++k];

      N.x -= 0.7 * (N.x - T.x);
      N.y -= 0.7 * (N.y - T.y);

      path(N);
    }
  }
}, 25);