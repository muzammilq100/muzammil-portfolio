// Muzammil's handwriting: draws a text stroke by stroke from his own letter shapes (hand.json)

function lT(i) {
  let e = i >>> 0 || 1;
  return function() {
    return e = e * 1664525 + 1013904223 >>> 0, e / 4294967296
  }
}
var _v = {
    stroke: .05,
    letter: .045,
    word: .15,
    comma: .28,
    stop: .45,
    line: .25,
    para: .6
  },
  hT = ["th", "ng", "er"];

function uT(i, e, t) {
  t = Object.assign({
    ink: "#2a1d12",
    xh: 14,
    speed: 23,
    lineHeight: 2.85,
    seed: 7,
    width: .12,
    pace: .45
  }, t || {});
  let n = i.getContext("2d"),
    s = {};
  Object.keys(_v).forEach(b => {
    s[b] = _v[b] * t.pace
  });
  let r = [],
    a = 0,
    o = 0,
    c = 0,
    l = [];

  function h(b, g) {
    let m = lT(t.seed),
      x = t.xh,
      _ = {},
      v = L => {
        let I = e[L];
        if (!I) return null;
        let U = Math.floor(m() * I.length);
        return I.length > 1 && U === _[L] && (U = (U + 1) % I.length), _[L] = U, I[U]
      },
      M = L => {
        if (e[L]) return {
          g: v(L),
          sc: 1
        };
        let I = L.toLowerCase();
        return e[I] ? {
          g: v(I),
          sc: /[A-Z]/.test(L) ? 1.32 : 1
        } : null
      },
      S = [],
      y = .15,
      w = 0,
      R = 0,
      E = (m() - .5) * .02,
      P = g / x,
      N = b.split(/\n\s*\n/);
    N.forEach((L, I) => {
      L.replace(/\s+/g, " ").trim().split(" ").forEach(F => {
        let V = [];
        for (let le = 0; le < F.length; le++) {
          let re = F.substr(le, 2).toLowerCase();
          if (hT.indexOf(re) >= 0 && e[re] && m() < .55 && F[le] === F[le].toLowerCase()) {
            V.push({
              ch: re,
              gl: {
                g: v(re),
                sc: 1
              }
            }), le++;
            continue
          }
          let X = M(F[le]);
          X && X.g && V.push({
            ch: F[le],
            gl: X
          })
        }
        let k = V.map((z, q) => .17 + m() * .07 + ((t.kern || {})[z.ch + (V[q + 1] ? V[q + 1].ch : "")] || 0)),
          W = V.reduce((le, re, X) => le + re.gl.g.w * re.gl.sc + k[X], 0);
        w > 0 && w + W > P && (w = 0, R++, y += s.line, E = (m() - .5) * .02), V.forEach((le, re) => {
          let X = le.gl.g,
            de = le.gl.sc * (.95 + m() * .1),
            xe = (m() - .5) * .06,
            ze = (m() - .5) * .08 + E * w,
            ge = w,
            Ge = R * t.lineHeight + 1.9 + ze,
            Ot = Math.cos(xe),
            Je = Math.sin(xe),
            ot = Q => [(ge + (Q[0] * Ot - Q[1] * Je) * de) * x, (Ge + (Q[0] * Je + Q[1] * Ot) * de) * x],
            ht = (Q, he) => {
              let ue = 0;
              for (let ve = 1; ve < Q.length; ve++) ue += Math.hypot(Q[ve][0] - Q[ve - 1][0], Q[ve][1] - Q[ve - 1][1]);
              let Ne = Math.max(t.minDur || (he ? .06 : .07), ue / (t.speed * x));
              S.push({
                pts: Q,
                L: ue,
                start: y,
                dur: Ne,
                dot: he
              }), y += Ne
            };
          if (X.s.forEach((Q, he) => {
              he > 0 && (y += s.stroke), ht(Q.map(ot), !1)
            }), X.dot) {
            let Q = X.s[0][0];
            X.s.forEach(ue => ue.forEach(Ne => {
              Ne[1] < Q[1] && (Q = Ne)
            }));
            let he = ot([Q[0] + .1, -1.36]);
            y += s.stroke * 1.4, ht([he, [he[0] + x * .05, he[1] + x * .03]], !0)
          }
          y += s.letter * (.6 + m() * .8), w += X.w * de + k[re]
        });
        let J = F[F.length - 1];
        y += /[.!?]/.test(J) ? s.stop : /[,;:]/.test(J) ? s.comma : s.word, w += .55 + m() * .2
      }), I < N.length - 1 && (w = 0, R += 1.6, y += s.para)
    });
    let z = (R + 1) * t.lineHeight * x + x * 1.55;
    return {
      strokes: S,
      total: y,
      height: z
    }
  }

  function d(b, g) {
    if (t.fixed) {
      let m = t.fixed;
      n.setTransform(1, 0, 0, 1, m.mx, m.my), n.clearRect(-m.mx, -m.my, i.width, i.height)
    } else {
      let m = Math.min(window.devicePixelRatio || 1, 2);
      i.width = Math.round(b * m), i.height = Math.round(g * m), i.style.height = g + "px", i.style.width = b + "px", n.setTransform(m, 0, 0, m, 0, 0), n.clearRect(0, 0, b, g)
    }
    n.strokeStyle = t.ink, n.fillStyle = t.ink, n.lineCap = "round", n.lineJoin = "round", t.shadow && (n.shadowColor = t.shadow, n.shadowBlur = t.shadowBlur || 6)
  }
  let u = b => b < .5 ? 2 * b * b : 1 - Math.pow(-2 * b + 2, 2) / 2;

  function f(b, g) {
    let m = l[b.i] || 0;
    if (g <= m) return;
    let x = t.width * t.xh,
      _ = 0;
    for (let v = 1; v < b.pts.length; v++) {
      let M = b.pts[v - 1],
        S = b.pts[v],
        y = Math.hypot(S[0] - M[0], S[1] - M[1]),
        w = _,
        R = _ + y;
      if (_ = R, R <= m || y === 0) continue;
      if (w >= g) break;
      let E = Math.max(0, (m - w) / y),
        P = Math.min(1, (g - w) / y),
        N = [M[0] + (S[0] - M[0]) * E, M[1] + (S[1] - M[1]) * E],
        z = [M[0] + (S[0] - M[0]) * P, M[1] + (S[1] - M[1]) * P],
        L = (w + R) / 2 / (b.L || 1),
        I = .72 + .28 * Math.sin(Math.PI * Math.min(1, Math.max(0, L)));
      n.lineWidth = x * I, n.globalAlpha = .86 + .14 * I, n.beginPath(), n.moveTo(N[0], N[1]), n.lineTo(z[0], z[1]), n.stroke()
    }
    b.dot && m === 0 && (n.globalAlpha = 1, n.beginPath(), n.arc(b.pts[0][0], b.pts[0][1], x * .75, 0, Math.PI * 2), n.fill()), l[b.i] = g
  }

  function p(b) {
    let g = (b - c) / 1e3;
    for (let m = 0; m < r.length; m++) {
      let x = r[m];
      if (x.start > g) break;
      let _ = Math.min(1, (g - x.start) / x.dur);
      f(x, u(_) * x.L)
    }
    if (t.onPen) {
      let m = 0;
      for (; m + 1 < r.length && r[m + 1].start <= g;) m++;
      r[m] && t.onPen(r[m].pts[0][1])
    }
    g < a ? o = requestAnimationFrame(p) : t.onDone && t.onDone()
  }
  return {
    /** the strokes of a text, in order, in the picture's own points (nothing is drawn) */
    layout(b) {
      let g = t.fixed || { mx: 0, my: 0 };
      return h(b, i.width - 2 * g.mx).strokes.map(m => ({ pts: m.pts.map(x => [x[0] + g.mx, x[1] + g.my]), dot: m.dot }))
    },
    write(b, g) {
      cancelAnimationFrame(o);
      let m = t.fixed ? i.width - 2 * t.fixed.mx : i.parentElement.clientWidth,
        x = h(b, m);
      r = x.strokes, a = x.total;
      let _ = typeof t.maxTime == "function" ? t.maxTime(b) : t.maxTime;
      if (_ && a > _) {
        let M = _ / a;
        r.forEach(S => {
          S.start *= M, S.dur *= M
        }), a = _
      }
      r.forEach((M, S) => {
        M.i = S
      }), l = [], d(m, x.height);
      let v = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (g || v) {
        r.forEach(M => f(M, M.L));
        return
      }
      return c = performance.now(), o = requestAnimationFrame(p), a
    },
    finish() {
      cancelAnimationFrame(o), r.forEach(b => f(b, b.L)), t.onDone && t.onDone()
    },
    stop() {
      cancelAnimationFrame(o)
    }
  }
}

export { uT as handwrite };
