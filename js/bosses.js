'use strict';
// 노을과 밤의 보스 여덟. 그림은 FOE에, 움직임은 AI에 더한다
const hc = (e, col) => e.hitT > 0 ? '#fff' : col;
const pt = (c, ...a) => { c.beginPath(); c.moveTo(a[0], a[1]); for (let i = 2; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]); };
const dot = (c, x, y, r, r2 = r) => { c.beginPath(); c.ellipse(x, y, r, r2, 0, 0, TAU); c.fill(); };
const INK = '#1c1a1e', PAPER = '#fff6e4', RED = '#d3301f', GOLD = '#e9b64c';
Object.assign(FOE, {
  // 노을 봄: 꽃무늬 등을 가진 거미
  spider(c, e, p) {
    const z = e.z || 0; if (z < 300) { c.fillStyle = '#0003'; dot(c, 0, 30, 44 * (1 - z / 400), 10 * (1 - z / 400)); } c.translate(0, -z); if (z > 4) { c.strokeStyle = PAPER; c.lineWidth = 1.5; pt(c, 0, -30, 0, -700); c.stroke(); }
    c.lineCap = c.lineJoin = 'round'; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const w = Math.sin(e.t * 9 + i * 1.7 + s) * 5, a = -.75 + i * .5; const kx = s * (38 + i * 3), ky = Math.sin(a) * 34 - 20 + w; for (const [lw, col] of [[8, INK], [4, hc(e, '#5b1f3d')]]) { c.strokeStyle = col; c.lineWidth = lw; pt(c, s * 12, Math.sin(a) * 12, kx, ky, s * (56 + i * 2), Math.sin(a) * 40 + 30 + w); c.stroke(); } }
    c.strokeStyle = INK; c.lineWidth = 2.5; c.fillStyle = hc(e, '#7a234b'); c.beginPath(); c.ellipse(0, -14, 33, 29, 0, 0, TAU); c.fill(); c.stroke();
    for (const [x, y, r] of [[0, -20, 9], [-17, -9, 6], [17, -9, 6], [-13, -30, 5], [13, -30, 5]]) { c.fillStyle = '#ffd9e0'; for (let i = 0; i < 5; i++) { const a = i / 5 * TAU - 1.57; dot(c, x + Math.cos(a) * r * .55, y + Math.sin(a) * r * .55, r * .45); } c.fillStyle = GOLD; dot(c, x, y, r * .26); }
    c.fillStyle = hc(e, PAPER); c.beginPath(); c.ellipse(0, 17, 19, 16, 0, 0, TAU); c.fill(); c.stroke(); c.fillStyle = INK; for (const [x, y, r] of [[-7, 13, 3.6], [7, 13, 3.6], [-13, 9, 2], [13, 9, 2]]) dot(c, x, y, r); c.fillStyle = RED; for (const s of [-1, 1]) dot(c, s * 12, 20, 3.6); dot(c, 0, 4, 2.6); dot(c, 0, 24, 3.4, 2.2);
    c.fillStyle = INK; c.beginPath(); c.moveTo(-19, 12); c.quadraticCurveTo(-14, -3, 0, 0); c.quadraticCurveTo(14, -3, 19, 12); c.quadraticCurveTo(9, 2, 0, 6); c.quadraticCurveTo(-9, 2, -19, 12); c.fill();
  },
  // 노을 여름: 등껍질에 숨는 자라
  jara(c, e, p) {
    c.fillStyle = '#0003'; dot(c, 0, 30, 50, 12); const back = e.st === 3, spin = e.st === 1; c.lineWidth = 2.5; c.strokeStyle = INK; if (spin) c.rotate(e.t * 14); else if (back) c.rotate(Math.sin(e.t * 9) * .12);
    if (!spin) { c.fillStyle = hc(e, '#7fa06a'); for (const [x, y] of [[-34, -22], [34, -22], [-34, 24], [34, 24]]) { c.beginPath(); c.ellipse(x + (back ? Math.sin(e.t * 16 + y) * 5 : 0), y, 14, 10, x * y > 0 ? .6 : -.6, 0, TAU); c.fill(); c.stroke(); } if (!back) { c.beginPath(); c.ellipse(e.dx * 6, 44, 15, 17, 0, 0, TAU); c.fill(); c.stroke(); c.beginPath(); c.moveTo(e.dx * 6 - 5, 58); c.quadraticCurveTo(e.dx * 6, 70, e.dx * 6 + 5, 58); c.fill(); c.stroke(); for (const s of [-1, 1]) { c.fillStyle = '#ffe27a'; dot(c, e.dx * 6 + s * 7, 41, 4.6); c.fillStyle = INK; dot(c, e.dx * 6 + s * 7, 42, 2); } } }
    c.fillStyle = hc(e, back ? '#f0dfae' : '#2f6f63'); c.beginPath(); c.ellipse(0, 0, 44, 38, 0, 0, TAU); c.fill(); c.stroke(); c.strokeStyle = back ? '#b99b5c' : '#9fd8b4'; c.lineWidth = 3; c.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, b = (i + 1) / 6 * TAU; c.moveTo(Math.cos(a) * 18, Math.sin(a) * 16); c.lineTo(Math.cos(b) * 18, Math.sin(b) * 16); c.moveTo(Math.cos(a) * 18, Math.sin(a) * 16); c.lineTo(Math.cos(a) * 40, Math.sin(a) * 34); } c.stroke();
    if (back) { c.strokeStyle = RED; c.lineWidth = 3; for (const s of [-1, 1]) { pt(c, s * 9 - 4, -4, s * 9 + 4, 4); c.stroke(); pt(c, s * 9 + 4, -4, s * 9 - 4, 4); c.stroke(); } } else { c.fillStyle = GOLD; c.font = '24px "East Sea Dokdo",serif'; c.textAlign = 'center'; c.fillText('왕', 0, 9); }
    if (e.armor) { c.strokeStyle = p.ac; c.lineWidth = 2.5; c.setLineDash([6, 6]); c.lineDashOffset = -e.t * 20; c.beginPath(); c.arc(0, 0, 56, 0, TAU); c.stroke(); c.setLineDash([]); }
  },
  // 노을 가을: 낫을 든 허수아비
  scare(c, e, p) {
    const z = e.z || 0, w = Math.sin(e.t * 3) * .07; c.fillStyle = '#0004'; dot(c, 0, 48, 26, 7); c.translate(0, -z); c.rotate(w); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 9; pt(c, 0, 50, 0, -20); c.stroke(); c.strokeStyle = '#9a6a35'; c.lineWidth = 5; pt(c, 0, 50, 0, -20); c.stroke();
    c.save(); c.translate(e.dx * 40, -6); c.rotate(e.dx * (.3 + (e.st ? Math.sin(e.t * 22) * .5 : 0))); c.strokeStyle = '#6b431d'; c.lineWidth = 5; pt(c, 0, 34, 0, -52); c.stroke(); c.fillStyle = '#f4f1e6'; c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -52); c.quadraticCurveTo(e.dx * 36, -60, e.dx * 46, -22); c.quadraticCurveTo(e.dx * 28, -44, 0, -42); c.closePath(); c.fill(); c.stroke(); c.restore();
    c.strokeStyle = INK; c.lineWidth = 2.5; c.fillStyle = hc(e, '#32507a'); pt(c, -46, -14, 46, -14, 44, 6, 17, 4, 24, 34, -24, 34, -17, 4, -44, 6); c.closePath(); c.fill(); c.stroke(); c.fillStyle = RED; c.fillRect(-19, 12, 38, 7); c.strokeStyle = '#ffd46b'; c.lineWidth = 2.5; for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { pt(c, s * 45, -10 + i * 3.5, s * (57 + (i % 2) * 4), -14 + i * 5); c.stroke(); } for (let i = -4; i < 5; i++) { pt(c, i * 5, 33, i * 6, 43 + (i & 1) * 3); c.stroke(); }
    c.strokeStyle = INK; c.lineWidth = 2.5; c.fillStyle = hc(e, '#efd394'); c.beginPath(); c.arc(0, -32, 19, 0, TAU); c.fill(); c.stroke(); c.fillStyle = INK; for (const s of [-1, 1]) { pt(c, s * 3, -35, s * 13, -40, s * 11, -31); c.fill(); } c.lineWidth = 2; c.beginPath(); c.moveTo(-10, -23); for (let i = 1; i <= 6; i++) c.lineTo(-10 + i * 3.3, i % 2 ? -19 : -24); c.stroke(); c.fillStyle = '#c79a45'; c.beginPath(); c.moveTo(-34, -42); c.quadraticCurveTo(-8, -52, 0, -76); c.quadraticCurveTo(8, -52, 34, -42); c.quadraticCurveTo(0, -34, -34, -42); c.fill(); c.stroke(); c.lineWidth = 1; for (const x of [-18, -6, 6, 18]) { pt(c, 0, -74, x, -40); c.stroke(); }
  },
  // 노을 겨울: 쇠를 먹는 불가사리
  bulga(c, e, p) {
    const s = e.dx < 0 ? -1 : 1, run = e.st === 2, q = Math.sin(e.t * (run ? 24 : 3)), eat = e.st === 4; c.fillStyle = '#0003'; dot(c, 0, 42, 58, 11); c.scale(s, 1); c.strokeStyle = INK; c.lineWidth = 2.5; c.lineCap = c.lineJoin = 'round'; const b = hc(e, '#5d6474'), d = hc(e, '#424858');
    c.fillStyle = d; for (const [x, o] of [[-34, 1], [-14, -1], [14, -1], [32, 1]]) { c.beginPath(); c.roundRect(x - 10 + o * q * (run ? 9 : 0), 8, 21, 34, 6); c.fill(); c.stroke(); }
    c.fillStyle = b; c.beginPath(); c.moveTo(-54, 8); c.quadraticCurveTo(-54, -36, -8, -36); c.quadraticCurveTo(36, -38, 46, -8); c.quadraticCurveTo(48, 24, 10, 24); c.lineTo(-34, 24); c.quadraticCurveTo(-54, 24, -54, 8); c.fill(); c.stroke(); c.fillStyle = '#c9ced8'; for (const [x, y] of [[-38, -26], [-24, -36], [-8, -39], [8, -37]]) { pt(c, x - 7, y + 4, x - 3, y - 15, x + 6, y + 2); c.closePath(); c.fill(); c.stroke(); } for (const [x, y] of [[-36, -8], [-18, -14], [-20, 6], [0, -4], [-40, 10]]) { c.fillStyle = '#9aa2b2'; dot(c, x, y, 3.4); }
    c.fillStyle = b; c.beginPath(); c.ellipse(40, -16, 25, 24, 0, 0, TAU); c.fill(); c.stroke(); c.beginPath(); c.ellipse(26, -36, 9, 11, -.5, 0, TAU); c.fill(); c.stroke();
    for (const [w, col] of [[17, INK], [12, b]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(56, -10); if (eat) c.bezierCurveTo(74, -6, 78, -24, 92, -26 + q * 6); else c.bezierCurveTo(76, 0, 66, 24, 78, 30 + q * 3); c.stroke(); } c.strokeStyle = INK; c.lineWidth = 2; c.fillStyle = '#f4f1e6'; pt(c, 50, 0, 66, 10, 54, 8); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#ffde59'; dot(c, 46, -20, 6, 5); c.fillStyle = RED; dot(c, 48, -20, 2.6); c.strokeStyle = INK; c.lineWidth = 4; pt(c, 38, -29, 53, -25); c.stroke();
  },
  // 밤 봄: 볼수록 커지는 어둠
  geusen(c, e, p) {
    const k = e.r / 30, h = Math.sin(e.t * 2) * 3; c.scale(k, k); c.fillStyle = '#0006'; dot(c, 0, 32, 34, 8); c.lineWidth = 2 / k + .6; c.strokeStyle = p.ink; c.fillStyle = hc(e, '#0b0714'); c.beginPath(); c.moveTo(-24, 34); for (let i = 0; i < 6; i++) c.lineTo(-24 + i * 9.6, 34 - (i % 2 ? 7 + Math.sin(e.t * 5 + i) * 3 : 0)); c.quadraticCurveTo(34, 0, 20, -28 + h); c.quadraticCurveTo(0, -50 + h, -20, -28 + h); c.quadraticCurveTo(-34, 0, -24, 34); c.fill(); c.stroke();
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 23, -6); c.quadraticCurveTo(s * 44, -10 + h * 2, s * 40, 16 + h); c.lineTo(s * 36, 8 + h); c.lineTo(s * 33, 17 + h); c.lineTo(s * 30, 7 + h); c.quadraticCurveTo(s * 32, 2, s * 22, 8); c.fill(); c.stroke(); } c.fillStyle = p.ac; for (const s of [-1, 1]) dot(c, s * 8 + e.dx * 2, -18 + h, 5.4, 6.6); c.fillStyle = '#fff'; for (const s of [-1, 1]) dot(c, s * 8 + e.dx * 3.4, -18 + h, 2); c.fillStyle = p.ac; c.beginPath(); c.moveTo(-13, -4 + h); c.quadraticCurveTo(0, 14 + h, 13, -4 + h); c.quadraticCurveTo(0, 3 + h, -13, -4 + h); c.fill();
  },
  // 밤 여름: 머리 푼 물귀신
  mul(c, e, p) {
    c.fillStyle = '#7fd6d055'; dot(c, 0, 34, 46 + Math.sin(e.t * 4) * 4, 13); c.strokeStyle = '#bff3ee'; c.lineWidth = 2; for (const r of [30, 46]) { c.beginPath(); c.ellipse(0, 34, r + Math.sin(e.t * 4) * 4, r * .28, 0, 0, TAU); c.stroke(); } if (e.hide) { c.fillStyle = INK; for (const s of [-1, 1]) dot(c, s * 8, 30, 3); return; }
    c.strokeStyle = INK; c.lineWidth = 2.2; c.lineJoin = 'round'; c.fillStyle = hc(e, '#e6f3ec'); c.beginPath(); c.moveTo(-15, -12); c.quadraticCurveTo(-28, 14, -25, 34); c.quadraticCurveTo(0, 42, 25, 34); c.quadraticCurveTo(28, 14, 15, -12); c.closePath(); c.fill(); c.stroke(); for (const s of [-1, 1]) { const w = Math.sin(e.t * 3 + s) * 5; c.beginPath(); c.moveTo(s * 14, -6); c.quadraticCurveTo(s * 40, -14 + w, s * 46, 8 + w); c.lineTo(s * 34, 12 + w); c.quadraticCurveTo(s * 30, 2, s * 18, 10); c.fill(); c.stroke(); c.fillStyle = '#9fc9bf'; for (let i = 0; i < 3; i++) dot(c, s * (36 + i * 4), 13 + w, 2, 5); c.fillStyle = hc(e, '#e6f3ec'); }
    c.fillStyle = '#c9e6dc'; c.beginPath(); c.ellipse(0, -24, 16, 19, 0, 0, TAU); c.fill(); c.stroke(); c.fillStyle = '#0c1c22'; c.strokeStyle = '#6fb8b0'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, -48); c.quadraticCurveTo(-30, -44, -25, -8); c.quadraticCurveTo(-24, 14, -17 + Math.sin(e.t * 3) * 3, 26); c.quadraticCurveTo(-13, 0, -6, -30); c.quadraticCurveTo(3, -36, 8, -28); c.quadraticCurveTo(14, 0, 18 + Math.sin(e.t * 3 + 1) * 3, 24); c.quadraticCurveTo(28, 0, 25, -14); c.quadraticCurveTo(28, -44, 0, -48); c.fill(); c.stroke(); c.fillStyle = RED; dot(c, 3, -23, 4.4, 5.4); c.fillStyle = '#fff'; dot(c, 4, -24, 1.6); c.fillStyle = INK; dot(c, 1, -11, 4, 2.4);
  },
  // 밤 가을: 방망이를 든 도깨비 대장
  dokk(c, e, p) {
    const z = e.z || 0; c.fillStyle = '#0005'; dot(c, 0, 46, 46 * (1 - z / 300), 11 * (1 - z / 300)); c.translate(0, -z); if (e.st === 5) c.globalAlpha *= .22; c.scale(e.dx, 1); c.lineJoin = c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 2.5; const b = hc(e, '#c8482f'), up = e.st === 1 ? -.25 : e.st === 2 ? 1.7 : .45 + Math.sin(e.t * 3) * .08;
    c.fillStyle = b; for (const s of [-1, 1]) { c.beginPath(); c.roundRect(s * 16 - 10, 18, 20, 28, 7); c.fill(); c.stroke(); } c.beginPath(); c.ellipse(-36, 4, 11, 20, .45, 0, TAU); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0, -2, 34, 32, 0, 0, TAU); c.fill(); c.stroke();
    c.fillStyle = '#e9b64c'; pt(c, -33, 10, 33, 10, 27, 34, 14, 27, 4, 37, -8, 27, -20, 35); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = INK; c.lineWidth = 4; for (const x of [-20, -4, 12]) { pt(c, x, 14, x + 7, 24); c.stroke(); } c.lineWidth = 2.5;
    c.fillStyle = b; c.beginPath(); c.ellipse(4, -34, 26, 23, 0, 0, TAU); c.fill(); c.stroke(); c.fillStyle = PAPER; c.beginPath(); c.moveTo(-2, -56); c.quadraticCurveTo(2, -78, 14, -82); c.quadraticCurveTo(12, -66, 14, -54); c.closePath(); c.fill(); c.stroke(); c.fillStyle = INK; c.beginPath(); c.moveTo(-22, -36); c.quadraticCurveTo(-30, -62, -4, -57); c.lineTo(-10, -50); c.lineTo(-13, -40); c.fill(); for (const s of [0, 1]) { c.fillStyle = '#ffe27a'; dot(c, -1 + s * 17, -36, 6.5); c.fillStyle = INK; dot(c, 1 + s * 17, -36, 2.8); } c.lineWidth = 4; pt(c, -8, -46, 5, -43); c.stroke(); pt(c, 24, -46, 12, -43); c.stroke(); c.fillStyle = '#5c1410'; c.lineWidth = 2; c.beginPath(); c.moveTo(-9, -26); c.quadraticCurveTo(7, -10, 23, -26); c.quadraticCurveTo(7, -22, -9, -26); c.fill(); c.stroke(); c.fillStyle = '#fff'; for (const x of [-3, 15]) { pt(c, x - 3, -24, x + 3, -23, x, -31); c.closePath(); c.fill(); c.stroke(); }
    c.save(); c.translate(32, -4); c.rotate(up); c.fillStyle = b; c.lineWidth = 2.5; c.beginPath(); c.ellipse(4, 0, 15, 11, 0, 0, TAU); c.fill(); c.stroke(); c.fillStyle = '#7a4a22'; pt(c, 6, -5, 14, 3, 14, 6, 6, 6); c.save(); c.translate(12, 0); c.beginPath(); c.moveTo(-4, 6); c.lineTo(-10, -44); c.quadraticCurveTo(0, -62, 13, -46); c.lineTo(5, 6); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#ffd46b'; for (const [x, y] of [[-4, -44], [6, -40], [-2, -30], [5, -24], [0, -14]]) dot(c, x, y, 3); c.restore(); c.restore();
  },
  // 밤 겨울: 나를 닮은 마지막 적
  shadow(c, e, p) {
    if (e.fake) c.globalAlpha *= .6; const sc = Array.from({ length: 8 }, (_, i) => ({ x: -e.dx * (4 + i * 11), y: -10 + Math.sin(e.t * 5 - i * .8) * i * 1.7 })); c.fillStyle = '#ff5a3c33'; blob(c, 0, 0, 44, 2, e.t, .16); c.fill(); c.lineCap = c.lineJoin = 'round'; for (const [w, col] of [[14, p.ink], [10, '#160c24']]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); sc.forEach((q, i) => i ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y)); c.stroke(); }
    c.scale(e.dx * 1.75, 1.75); if (e.st === 2) c.rotate(.45); c.strokeStyle = '#6b4a86'; c.lineWidth = 4; pt(c, -11, 18, 15, -30); c.stroke(); c.fillStyle = hc(e, '#e9e2f2'); c.beginPath(); c.moveTo(11, -28); c.quadraticCurveTo(12, -42, 24, -47); c.quadraticCurveTo(26, -34, 19, -24); c.fill(); c.fillStyle = RED; c.beginPath(); c.moveTo(15, -38); c.quadraticCurveTo(18, -44, 24, -47); c.quadraticCurveTo(25, -38, 22, -32); c.fill();
    c.strokeStyle = p.ink; c.lineWidth = 1.5; c.fillStyle = hc(e, '#120a1f'); c.beginPath(); c.moveTo(-6, -8); c.quadraticCurveTo(-13, 4, -15, 17); for (let i = 0; i < 6; i++) c.lineTo(-10 + i * 4.6, i % 2 ? 15 : 22 + Math.sin(e.t * 7 + i) * 2); c.quadraticCurveTo(11, 3, 6, -8); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#5a2b7a'; pt(c, -9.5, 3, 9.5, 2, 10, 6.5, -10.5, 7.5); c.closePath(); c.fill(); c.fillStyle = '#120a1f'; dot(c, 1, -11, 7); c.fillStyle = hc(e, '#2a1b40'); c.beginPath(); c.moveTo(-19, -11); c.quadraticCurveTo(-7, -20, 0, -29); c.quadraticCurveTo(8, -20, 20, -12); c.quadraticCurveTo(0, -5, -19, -11); c.fill(); c.stroke(); c.fillStyle = '#ff5a3c'; dot(c, 5, -8.5, 2.6, 1.8); dot(c, -1.5, -8.2, 2.2, 1.6);
  }
});

// ───── 움직임
const drop = (x, y, r, fuse, o) => { const h = { k: 'drop', x: clamp(x, 10, W - 10), y: clamp(y, H * .12, H - 14), r, fuse, t: 0, d: fuse + .28, ...o }; G.haz.push(h); return h; };
const glide = function* (b, x1, y1, step = .04) { const x0 = b.x, y0 = b.y; for (let t = 0; t < 1; t += step) { const u = t * t * (3 - 2 * t); b.x = lerp(x0, x1, u); b.y = lerp(y0, y1, u); yield .025; } b.x = x1; b.y = y1; };
const leap = function* (b, x1, y1, h, dur) { const x0 = b.x, y0 = b.y, n = 32; G.haz.push({ k: 'spot', x: x1, y: y1 + 20, r: 46, t: 0, d: dur }); for (let i = 0; i <= n; i++) { const t = i / n; b.x = lerp(x0, x1, t); b.y = lerp(y0, y1, t); b.z = Math.sin(t * Math.PI) * h; yield dur / n; } b.z = 0; };
const toHero = b => Math.atan2(hero.y - b.y, hero.x - b.x);
const fakes = (b, k, spots, r) => spots.map(q => { const f = { k, fake: 1, x: q.x, y: q.y, r, hp: 1, max: 1, t: R() * 5, c: P.ink, dx: 1, st: 0, hitT: 0, slow: 0, pt: 0, seed: 1, ai: null, v: 0 }; G.foes.push(f); return f; });
const unfake = f => { for (const q of f) if (!q.gone) { q.gone = 1; const i = G.foes.indexOf(q); if (i >= 0) G.foes.splice(i, 1); spark(q.x, q.y, '#fff6e4', 10); } };
const inX = v => clamp(v, 55, W - 55), inY = v => clamp(v, H * .25, H - 80);
Object.assign(AI, {
  *spider(b) {
    for (;;) {
      for (let i = 0; i < 2; i++) { yield* glide(b, rnd(60, W - 60), rnd(H * .2, H * .6), .055); fan(b, rage(b) ? 7 : 5, 1.1, 125); yield .5; }
      const n = rage(b) ? 8 : 6; for (let k = 0; k < 2; k++) { const o = toHero(b) + k * Math.PI / n; for (let i = 0; i < n; i++) line(b.x, b.y, o + i / n * TAU, 640, 8, .95); Snd.warn(); yield .95; Snd.slash(.5); yield .35; }
      for (let j = 0; j < (rage(b) ? 2 : 1); j++) { for (let t = 0; t < 1; t += .06) { b.z = t * t * H; yield .02; } const s = { k: 'spot', x: hero.x, y: hero.y + 20, r: 50, t: 0, d: 1.35 }; G.haz.push(s); for (let t = 0; t < 1; t += .03) { if (t < .78) { s.x += (hero.x - s.x) * .16; s.y += (hero.y + 20 - s.y) * .16; } yield .035; } b.x = inX(s.x); b.y = inY(s.y - 20); for (let t = 1; t > 0; t -= .12) { b.z = t * H * .8; yield .018; } b.z = 0; ring(b.x, b.y + 10, 170, 190); if (dist(b, hero) < 54) wound(); yield .9; }
      adds('blob', 4); yield .7;
    }
  },
  *jara(b) {
    for (;;) {
      b.st = 0; b.armor = 5; text(b.x, b.y - 62, '빙 둘러 봉인하면 뒤집힌다', 16);
      yield* glide(b, inX(hero.x + rnd(-90, 90)), rnd(H * .2, H * .45), .04); for (let i = 0; i < 2 && b.armor; i++) { radial(b, rage(b) ? 13 : 10, 105, i * .16); yield .6; }
      if (b.armor) { b.st = 1; line(b.x, b.y, toHero(b), 300, 26, .7).soft = 1; Snd.warn(); let a = toHero(b); yield .7; let vx = Math.cos(a), vy = Math.sin(a), n = rage(b) ? 6 : 4; const sp = rage(b) ? 420 : 350; for (let i = 0; i < 400 && n > 0 && b.armor; i++) { b.x += vx * sp * .02; b.y += vy * sp * .02; let hit = 0; if (b.x < 44 || b.x > W - 44) { vx *= -1; hit = 1; } if (b.y < H * .18 || b.y > H - 50) { vy *= -1; hit = 1; } if (hit) { b.x = clamp(b.x, 44, W - 44); b.y = clamp(b.y, H * .18, H - 50); n--; G.shake = 5; Snd.clang(); radial(b, rage(b) ? 7 : 5, 95, R()); a = toHero(b); if (R() < .6) { vx = Math.cos(a); vy = Math.sin(a); } } yield .02; } }
      if (!b.armor) { b.st = 3; text(b.x, b.y - 58, '뒤집혔다!', 24, 1); Snd.boom(); yield 3; } else { b.st = 3; b.armor = 0; yield 1.7; }
      adds('split', 2); yield .2;
    }
  },
  *scare(b) {
    for (;;) {
      for (let i = 0; i < (rage(b) ? 3 : 2); i++) { yield* leap(b, inX(hero.x + rnd(-120, 120)), inY(hero.y + rnd(-150, 30)), 90, .6); ring(b.x, b.y + 30, 120, 170); yield .5; }
      for (let k = 0; k < (rage(b) ? 2 : 1); k++) { b.st = 1; const dir = R() < .5 ? -1 : 1, a = toHero(b) - dir * 1.15; b.dx = Math.cos(toHero(b)) < 0 ? -1 : 1; for (let i = 0; i < 9; i++) { line(b.x, b.y, a + dir * i * .29, 330, 14, .75); if (i % 3 === 0) Snd.warn(); yield .085; } yield .5; Snd.slash(.8); yield .7; b.st = 0; }
      if (G.foes.length < 6) for (let i = 0; i < (rage(b) ? 4 : 3); i++) spawnAt('crow', i % 2 ? 24 : W - 24, H * (.2 + .15 * i)); yield .5;
      const gap = R() * TAU; for (let j = 0; j < (rage(b) ? 5 : 3); j++) { for (let i = 0; i < 20; i++) { const a = i / 20 * TAU, g = Math.abs(((a - gap - j * .4 + Math.PI * 5) % TAU) - Math.PI); if (g < 2.6) shoot(b.x, b.y, a, 100); } Snd.shot(); yield .55; } yield .7;
    }
  },
  *bulga(b) {
    for (;;) {
      for (let i = 0; i < (rage(b) ? 3 : 2); i++) { const a = toHero(b); b.dx = Math.cos(a) < 0 ? -1 : 1; b.st = 1; line(b.x, b.y, a, 620, 36, .75).soft = 1; Snd.warn(); yield .75; b.st = 2; for (let j = 0; j < 60; j++) { b.x += Math.cos(a) * 13; b.y += Math.sin(a) * 13; if (b.x < 50 || b.x > W - 50 || b.y < H * .2 || b.y > H - 55) break; yield .022; } b.x = clamp(b.x, 52, W - 52); b.y = clamp(b.y, H * .2, H - 57); b.st = 0; G.shake = 11; Snd.boom(); for (let j = 0; j < (rage(b) ? 7 : 5); j++) drop(j ? rnd(30, W - 30) : hero.x, j ? rnd(H * .2, H - 40) : hero.y, 38, .8 + j * .07); yield 1; }
      yield* glide(b, W / 2, H * .3, .04); b.dx = hero.x < b.x ? -1 : 1; b.st = 4; text(b.x, b.y - 66, '빨아들인다', 18); for (let t = 0; t < 2.2; t += .03) { const a = toHero(b); if (!dash && !drawP) { hero.x -= Math.cos(a) * 3.1; hero.y -= Math.sin(a) * 3.1; } for (const q of G.bul) { const l = Math.hypot(b.x - q.x, b.y - q.y) || 1; q.vx += (b.x - q.x) / l * 9; q.vy += (b.y - q.y) / l * 9; } if (R() < .4) { const c = R() * TAU; G.parts.push({ x: b.x + Math.cos(c) * 150, y: b.y + Math.sin(c) * 150, vx: -Math.cos(c) * 420, vy: -Math.sin(c) * 420, t: 0, d: .34, r: 3, c: P.ink }); } yield .03; }
      b.st = 0; for (let i = 0; i < (rage(b) ? 4 : 3); i++) { radial(b, rage(b) ? 16 : 13, 130, i * .13); yield .42; } adds('totem', 1); yield .8;
    }
  },
  *geusen(b) {
    b.r = 30; const grow = function* (T, v) { for (let t = 0; t < T; t += .03) { b.r = Math.min(76, b.r + (rage(b) ? .1 : .075)); const a = toHero(b); b.x += Math.cos(a) * v * .03; b.y = Math.max(H * .22 + b.r * .6, b.y + Math.sin(a) * v * .03); yield .03; } };
    text(b.x, b.y - 60, '봉인하면 작아진다', 17);
    for (;;) {
      yield* grow(1.6, 55); for (let i = 0; i < 3; i++) { fan(b, 3 + (b.r / 14 | 0), 1.2, 125); yield* grow(.5, 30); }
      const n = rage(b) ? 6 : 4; for (let i = 0; i < n; i++) { const s = i % 2, y = clamp(hero.y + (i - n / 2) * 46 + 20, H * .15, H - 25); line(s ? W + 5 : -5, y, s ? Math.PI : 0, W * .72, 15, .85); if (i % 2 === 0) Snd.warn(); yield .16; } yield .7; Snd.slash(.6); yield* grow(1, 40);
      if (b.r > 58) { text(b.x, b.y - b.r * 1.6, '어둠이 넘친다', 22, 1); yield .7; for (let i = 0; i < 3; i++) { ring(b.x, b.y, 420, 200); yield .55; } b.r = 32; yield 1.2; }
      spark(b.x, b.y, '#0b0714', 26); b.hide = 1; yield .1; const x = inX(hero.x + rnd(-130, 130)), y = inY(hero.y + (hero.y > H * .5 ? -150 : 150)); drop(x, y, b.r + 16, .8); b.x = x; b.y = y; yield .8; b.hide = 0; G.shake = 6; Snd.boom(); adds('wisp', 2); yield .7;
    }
  },
  *mul(b) {
    for (;;) {
      b.hide = 1; Snd.warn(); for (let i = 0; i < (rage(b) ? 9 : 6); i++) { drop(hero.x + rnd(-14, 14), hero.y + rnd(-14, 14), 36, .72, { hand: 1 }); yield rage(b) ? .24 : .32; } yield .5;
      b.x = inX(hero.x + (hero.x < W / 2 ? 130 : -130)); b.y = inY(hero.y + rnd(-90, 60)); drop(b.x, b.y, 44, .6, { hand: 1 }); yield .6; b.hide = 0; G.shake = 5; Snd.boom();
      for (let i = 0; i < 2; i++) { radial(b, 12, 85, 0); radial(b, 12, 128, .26); yield .8; }
      for (let i = 0; i < (rage(b) ? 26 : 18); i++) { const a = i * .5; shoot(b.x, b.y, a, 115); shoot(b.x, b.y, -a, 115); if (i % 4 === 0) Snd.shot(); yield .085; }
      if (rage(b)) { for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + r * .5, l = 62 + r * 62; drop(b.x + Math.cos(a) * l, b.y + Math.sin(a) * l, 32, .7 + r * .3, { hand: 1 }); } yield 1.6; }
      adds('crow', 3); yield 1.3;
    }
  },
  *dokk(b) {
    for (;;) {
      for (let i = 0; i < (rage(b) ? 4 : 3); i++) { b.dx = hero.x < b.x ? -1 : 1; b.st = 1; yield .28; yield* leap(b, inX(hero.x - b.dx * 30), inY(hero.y - 20), 130, .72); b.st = 2; G.shake = 12; ring(b.x, b.y + 30, 150, 210); if (dist(b, hero) < 56) wound(); const a = toHero(b); for (const o of [-.5, 0, .5]) line(b.x, b.y, a + o, 420, 13, .55); yield .55; Snd.slash(.7); yield .35; b.st = 0; }
      b.st = 1; text(b.x, b.y - 96, '금 나와라 뚝딱', 20); yield .7; b.st = 2; Snd.gong(); for (let i = 0; i < (rage(b) ? 5 : 4); i++) { fan(b, 9, 2.4, 95 + i * 22); yield .22; } b.st = 0; yield .5;
      if (G.foes.length < 6) { const t = pick2(['toad', 'wisp', 'toad']); for (let i = 0; i < 3; i++) spawnAt(t, rnd(40, W - 40), rnd(H * .2, H - 60)); } yield .5;
      b.st = 5; text(b.x, b.y - 90, '감투를 썼다', 18); for (let i = 0; i < 3; i++) { yield* glide(b, rnd(60, W - 60), rnd(H * .22, H * .72), .05); fan(b, rage(b) ? 6 : 4, .8, 140); } b.st = 0; yield .8;
    }
  },
  *shadow(b) {
    const cut = function* (n, fuse) { // 나처럼 획을 긋는다
      let q = { x: b.x, y: b.y }; const P2 = [q]; for (let i = 0; i < n; i++) { const a = Math.atan2(hero.y - q.y, hero.x - q.x) + (i ? rnd(-.5, .5) : 0), l = clamp(dist(q, hero) + 90, 170, 380); const x = clamp(q.x + Math.cos(a) * l, 34, W - 34), y = clamp(q.y + Math.sin(a) * l, H * .16, H - 40); line(q.x, q.y, Math.atan2(y - q.y, x - q.x), Math.hypot(x - q.x, y - q.y), 15, fuse + i * .13); q = { x, y }; P2.push(q); if (i % 2 === 0) Snd.warn(); yield .05; } yield fuse - n * .05; b.st = 2; Snd.slash(1); for (let i = 1; i < P2.length; i++) { b.dx = P2[i].x < P2[i - 1].x ? -1 : 1; for (let t = .25; t <= 1; t += .25) { b.x = lerp(P2[i - 1].x, P2[i].x, t); b.y = lerp(P2[i - 1].y, P2[i].y, t); yield .031; } } b.st = 0; G.shake = 7;
    };
    for (;;) {
      const mad = b.hp < b.max * .3; for (let i = 0; i < (mad ? 4 : 3); i++) { yield* cut(rage(b) ? 4 : 3, mad ? .55 : .7); yield mad ? .45 : .7; }
      for (let i = 0; i < (rage(b) ? 3 : 2); i++) { drop(hero.x, hero.y, 92, 1.05, { seal: 1 }); Snd.warn(); yield .75; fan(b, 5, .9, 130); yield .5; }
      yield* glide(b, W / 2, H * .33, .05); for (let i = 0; i < (rage(b) ? 34 : 22); i++) { for (let j = 0; j < (mad ? 4 : 3); j++) shoot(b.x, b.y, i * .19 * (i > 16 ? -1 : 1) + j * TAU / (mad ? 4 : 3), 118); if (i % 4 === 0) Snd.shot(); yield .09; } yield .7;
      if (rage(b)) { text(b.x, b.y - 70, '붉은 숨이 도는 쪽이 진짜', 16); const s = [0, 1, 2].map(i => ({ x: W * (.2 + .3 * i), y: H * (i === 1 ? .25 : .5) })).sort(() => R() - .5), f = fakes(b, 'shadow', s.slice(1), 26); Object.assign(b, s[0]); yield 1; for (let i = 0; i < 3; i++) { for (const q of [b, ...f]) if (!q.gone) fan(q, 4, .7, 130); yield .85; } unfake(f); }
      adds(mad ? 'mask' : 'crow', mad ? 1 : 4); yield 1;
    }
  }
});
const pick2 = a => a[R() * a.length | 0];
