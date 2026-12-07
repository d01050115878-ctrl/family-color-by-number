// 애니메이션풍 오리지널 캐릭터 도안 (직접 그린 캐릭터 — 기존 작품의 캐릭터가 아닙니다)
// 0~100 좌표계, palette 순서가 색 번호.
(function () {
  const star = (g, x, y, r, c, rot = -90) => {
    const p = [];
    for (let i = 0; i < 10; i++) {
      const a = (rot + i * 36) * Math.PI / 180, rr = i % 2 ? r * 0.45 : r;
      p.push(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    g.poly(p, c);
  };
  // 애니메이션풍 큰 눈 (팔레트에 line, white 필요)
  const eye = (g, x, y, iris, s = 1) => {
    g.ellipse(x, y, 4.3 * s, 5.8 * s, 'line');
    g.ellipse(x, y + 0.9 * s, 3.2 * s, 4.5 * s, iris);
    g.ellipse(x, y + 1.6 * s, 1.7 * s, 2.6 * s, 'line');
    g.circle(x - 1.4 * s, y - 1.9 * s, 1.5 * s, 'white');
  };
  const smile = (g, x, y, w = 3.5) => g.arc(x, y, w, 20, 160, 1.5, 'line');

  window.CBN_CHARACTERS = [
    {
      id: 'ch_magic', title: '별빛 마법소녀', cat: '캐릭터', size: 48,
      palette: { bg: '#ffe4f2', star: '#fff176', hair: '#ff8cc0', haird: '#e0508f', skin: '#ffe3d1', blush: '#ff9db5', line: '#3b2340', white: '#ffffff', iris: '#8e5bd9', dress: '#b89cff', dressd: '#7c4dff', ribbon: '#ff4f8b', gold: '#ffb300' },
      draw(g) {
        g.fill('bg');
        star(g, 12, 14, 6, 'star'); star(g, 88, 12, 5, 'star'); star(g, 10, 80, 4, 'star'); star(g, 90, 44, 3.5, 'star');
        g.ellipse(21, 64, 10, 26, 'hair', 12); g.ellipse(79, 64, 10, 26, 'hair', -12);
        g.ellipse(19, 70, 4, 16, 'haird', 12); g.ellipse(81, 70, 4, 16, 'haird', -12);
        g.poly([37, 76, 63, 76, 74, 100, 26, 100], 'dress');
        g.poly([40, 76, 60, 76, 50, 88], 'white');
        g.poly([44, 80, 56, 80, 50, 90], 'ribbon');
        g.rect(26, 94, 48, 6, 'dressd');
        g.rect(46, 66, 8, 12, 'skin');
        g.circle(50, 42, 25, 'hair');
        g.ellipse(50, 50, 19, 18, 'skin');
        g.poly([27, 48, 30, 28, 50, 19, 70, 28, 73, 48, 65, 35, 58, 41, 52, 31, 45, 41, 38, 33, 33, 44], 'hair');
        g.poly([22, 24, 32, 30, 22, 36], 'ribbon'); g.poly([38, 24, 28, 30, 38, 36], 'ribbon'); g.circle(30, 30, 3, 'gold');
        g.poly([78, 24, 68, 30, 78, 36], 'ribbon'); g.poly([62, 24, 72, 30, 62, 36], 'ribbon'); g.circle(70, 30, 3, 'gold');
        eye(g, 42, 51, 'iris'); eye(g, 58, 51, 'iris');
        g.ellipse(36, 59, 3.5, 2, 'blush'); g.ellipse(64, 59, 3.5, 2, 'blush');
        smile(g, 50, 58, 3);
        g.line([74, 98, 84, 72], 2.8, 'gold');
        g.circle(76, 90, 3.8, 'skin');
        star(g, 86, 66, 8, 'star', -80); star(g, 86, 66, 3.5, 'ribbon', -80);
      },
    },
    {
      id: 'ch_hero', title: '바람의 소년', cat: '캐릭터', size: 48,
      palette: { sky: '#9fd9ff', cloud: '#ffffff', hill: '#7cc95a', hilld: '#5aa845', hair: '#3a3a64', hairl: '#5f5f9a', skin: '#ffdcc2', line: '#2a2030', white: '#ffffff', iris: '#2f7de1', blush: '#ffa0a0', scarf: '#e53935', scarfd: '#b71c1c', shirt: '#ffca28', shirtd: '#f9a825' },
      draw(g) {
        g.fill('sky');
        g.circle(14, 18, 6, 'cloud'); g.circle(22, 14, 8, 'cloud'); g.circle(30, 18, 6, 'cloud');
        g.circle(76, 12, 4, 'cloud'); g.circle(82, 9, 6, 'cloud'); g.circle(88, 12, 4, 'cloud');
        g.ellipse(20, 100, 40, 16, 'hill'); g.ellipse(85, 100, 35, 12, 'hilld');
        g.poly([29, 100, 34, 76, 66, 76, 71, 100], 'shirt');
        g.rect(48, 80, 4, 20, 'shirtd');
        g.rect(45, 64, 10, 12, 'skin');
        g.poly([62, 70, 92, 58, 86, 70, 96, 78, 66, 78], 'scarf');
        g.line([70, 72, 88, 64], 1.6, 'scarfd');
        g.rrect(33, 68, 34, 8, 4, 'scarf');
        g.circle(50, 44, 22, 'hair');
        g.ellipse(50, 52, 18, 17, 'skin');
        g.poly([27, 50, 24, 30, 33, 33, 32, 16, 43, 25, 50, 9, 57, 25, 68, 16, 67, 33, 76, 30, 73, 50, 67, 38, 60, 43, 53, 34, 46, 43, 38, 38], 'hair');
        g.poly([43, 25, 50, 9, 53, 22], 'hairl'); g.poly([32, 16, 43, 25, 36, 26], 'hairl');
        g.line([36, 44, 45, 46], 1.6, 'line'); g.line([64, 44, 55, 46], 1.6, 'line');
        eye(g, 42, 52, 'iris', 0.95); eye(g, 58, 52, 'iris', 0.95);
        g.ellipse(36, 60, 3, 1.8, 'blush'); g.ellipse(64, 60, 3, 1.8, 'blush');
        smile(g, 50, 58, 4);
      },
    },
    {
      id: 'ch_robot', title: '꼬마 로봇 삐삐', cat: '캐릭터', size: 40,
      palette: { bg: '#d7f0ff', grid: '#bfe3f7', floor: '#9fbfd2', metal: '#d3dbe3', metald: '#8a98a6', line: '#2d3a45', screen: '#1f3b4d', eyec: '#4dfcff', red: '#ff5252', yellow: '#ffd54f', pink: '#ff9ec4' },
      draw(g) {
        g.fill('bg');
        for (let x = 10; x < 100; x += 20) g.rect(x, 0, 1.5, 86, 'grid');
        g.rect(0, 86, 100, 14, 'floor');
        g.line([50, 22, 50, 10], 2.5, 'metald'); g.circle(50, 9, 4.5, 'red');
        g.rect(22, 30, 7, 14, 'metald'); g.rect(71, 30, 7, 14, 'metald');
        g.rrect(27, 18, 46, 36, 9, 'metal');
        g.rrect(32, 24, 36, 24, 6, 'screen');
        g.ellipse(43, 34, 4, 5, 'eyec'); g.ellipse(57, 34, 4, 5, 'eyec');
        g.arc(50, 39, 5, 20, 160, 1.8, 'eyec');
        g.ellipse(37, 42, 2.5, 1.4, 'pink'); g.ellipse(63, 42, 2.5, 1.4, 'pink');
        g.rect(44, 54, 12, 5, 'metald');
        g.rrect(16, 60, 11, 22, 5, 'metald'); g.rrect(73, 60, 11, 22, 5, 'metald');
        g.circle(21.5, 84, 4.5, 'metal'); g.circle(78.5, 84, 4.5, 'metal');
        g.rrect(29, 58, 42, 30, 7, 'metal');
        g.rrect(37, 63, 26, 15, 3, 'metald');
        g.circle(43, 70.5, 3.2, 'red'); g.circle(50, 70.5, 3.2, 'yellow'); g.circle(57, 70.5, 3.2, 'eyec');
        g.rrect(35, 87, 11, 9, 2, 'line'); g.rrect(54, 87, 11, 9, 2, 'line');
      },
    },
    {
      id: 'ch_dragon', title: '아기 용 뭉치', cat: '캐릭터', size: 44,
      palette: { bg: '#fff6d8', cloud: '#ffffff', body: '#6ccf6a', bodyd: '#3f9b4a', belly: '#fff3b0', wing: '#ff9f68', wingd: '#e8743a', horn: '#fff0c8', line: '#2b2b2b', white: '#ffffff', iris: '#ff8f00', blush: '#ff9db5' },
      draw(g) {
        g.fill('bg');
        g.circle(12, 16, 5, 'cloud'); g.circle(19, 13, 7, 'cloud'); g.circle(26, 16, 5, 'cloud');
        g.circle(78, 20, 4, 'cloud'); g.circle(85, 17, 6, 'cloud'); g.circle(92, 20, 4, 'cloud');
        g.poly([60, 84, 86, 80, 96, 64, 92, 84, 66, 94], 'body');
        g.poly([88, 70, 96, 64, 94, 74], 'bodyd');
        g.poly([36, 62, 10, 44, 16, 60, 6, 64, 18, 70, 34, 72], 'wing');
        g.poly([64, 62, 90, 44, 84, 60, 94, 64, 82, 70, 66, 72], 'wing');
        g.line([34, 64, 14, 50], 1.5, 'wingd'); g.line([66, 64, 86, 50], 1.5, 'wingd');
        g.ellipse(50, 78, 20, 17, 'body');
        g.ellipse(50, 81, 12, 13, 'belly');
        g.line([42, 76, 58, 76], 1.2, 'bodyd'); g.line([41, 83, 59, 83], 1.2, 'bodyd');
        g.ellipse(39, 94, 7, 4, 'bodyd'); g.ellipse(61, 94, 7, 4, 'bodyd');
        g.ellipse(33, 76, 4, 6, 'body', 30); g.ellipse(67, 76, 4, 6, 'body', -30);
        g.poly([34, 30, 30, 12, 43, 26], 'horn'); g.poly([66, 30, 70, 12, 57, 26], 'horn');
        g.poly([44, 24, 50, 14, 56, 24], 'bodyd');
        g.ellipse(50, 44, 25, 21, 'body');
        g.ellipse(50, 55, 12, 7, 'belly');
        g.circle(46, 53, 1.3, 'line'); g.circle(54, 53, 1.3, 'line');
        eye(g, 39, 42, 'iris'); eye(g, 61, 42, 'iris');
        g.ellipse(31, 51, 3.4, 2, 'blush'); g.ellipse(69, 51, 3.4, 2, 'blush');
        smile(g, 50, 57, 3.5);
      },
    },
    {
      id: 'ch_fox', title: '달밤의 아기 구미호', cat: '캐릭터', size: 48,
      palette: { bg: '#2b2d5c', moon: '#fff4b8', star: '#ffe57a', fox: '#ff9a3c', foxd: '#e0702a', cream: '#fff8ee', pinkear: '#ffb3a7', line: '#2a1a1a', white: '#ffffff', iris: '#8e5bd9', flame: '#7ee8ff', flamed: '#3fb8e0', grass: '#3a4f7a' },
      draw(g) {
        g.fill('bg');
        g.circle(80, 18, 12, 'moon');
        star(g, 14, 12, 3.5, 'star'); star(g, 34, 22, 2.5, 'star'); star(g, 60, 8, 3, 'star');
        g.rect(0, 90, 100, 10, 'grass');
        g.ellipse(70, 72, 9, 24, 'fox', 50); g.ellipse(76, 58, 9, 24, 'fox', 80); g.ellipse(70, 86, 9, 22, 'fox', 20);
        g.circle(86, 56, 5, 'cream'); g.circle(88, 66, 5, 'cream'); g.circle(82, 92, 5, 'cream');
        g.ellipse(48, 78, 19, 15, 'fox');
        g.ellipse(48, 80, 9, 11, 'cream');
        g.ellipse(38, 92, 6, 3.5, 'foxd'); g.ellipse(58, 92, 6, 3.5, 'foxd');
        g.poly([28, 42, 24, 16, 42, 32], 'fox'); g.poly([68, 42, 72, 16, 54, 32], 'fox');
        g.poly([30, 36, 28, 22, 38, 32], 'pinkear'); g.poly([66, 36, 68, 22, 58, 32], 'pinkear');
        g.ellipse(48, 48, 21, 17, 'fox');
        g.ellipse(38, 56, 10, 7, 'cream'); g.ellipse(58, 56, 10, 7, 'cream');
        g.circle(48, 54, 2.2, 'line');
        eye(g, 40, 46, 'iris', 0.95); eye(g, 56, 46, 'iris', 0.95);
        smile(g, 48, 58, 2.5);
        for (const [x, y] of [[16, 60], [20, 40], [12, 82]]) {
          g.ellipse(x, y, 4.5, 6, 'flame'); g.poly([x - 4, y - 2, x, y - 12, x + 4, y - 2], 'flame'); g.circle(x, y + 1, 2, 'flamed');
        }
      },
    },
    {
      id: 'ch_spacebunny', title: '우주비행사 토끼', cat: '캐릭터', size: 48,
      palette: { space: '#1b1f4a', star: '#ffe57a', planet: '#ff8a65', ring: '#ffd180', suit: '#ffffff', suitd: '#c5cae9', visor: '#a6e6ff', fur: '#ffe4ef', earin: '#ff9ec4', line: '#262040', white: '#ffffff', iris: '#3949ab', badge: '#ff5252', blush: '#ff8fb0' },
      draw(g) {
        g.fill('space');
        star(g, 10, 12, 3, 'star'); star(g, 92, 40, 2.5, 'star'); star(g, 8, 60, 2.5, 'star'); star(g, 40, 6, 2, 'star');
        g.circle(84, 16, 9, 'planet'); g.ellipse(84, 16, 16, 3.5, 'ring', -20); g.clipRect(60, 0, 40, 15, () => g.circle(84, 16, 9, 'planet'));
        g.rrect(22, 66, 14, 22, 6, 'suitd');
        g.rrect(30, 64, 40, 34, 12, 'suit');
        g.rrect(40, 72, 20, 12, 3, 'suitd');
        g.circle(45, 78, 2.6, 'badge'); g.circle(55, 78, 2.6, 'ring');
        g.rrect(64, 66, 12, 18, 6, 'suit');
        g.circle(50, 40, 27, 'suitd');
        g.circle(50, 40, 24, 'visor');
        g.ellipse(42, 24, 4.5, 12, 'fur', -8); g.ellipse(58, 24, 4.5, 12, 'fur', 8);
        g.ellipse(42, 25, 2, 8, 'earin', -8); g.ellipse(58, 25, 2, 8, 'earin', 8);
        g.ellipse(50, 46, 15, 13, 'fur');
        eye(g, 44, 44, 'iris', 0.8); eye(g, 56, 44, 'iris', 0.8);
        g.ellipse(40, 51, 2.6, 1.6, 'blush'); g.ellipse(60, 51, 2.6, 1.6, 'blush');
        g.poly([48, 49, 52, 49, 50, 51.5], 'earin');
        smile(g, 50, 52, 2.2);
        g.ellipse(36, 26, 3, 6, 'white', 30);
      },
    },
    {
      id: 'ch_ninja', title: '대나무숲 꼬마 닌자', cat: '캐릭터', size: 40,
      palette: { bg: '#d9f0c8', bamboo: '#6cb85a', bambood: '#4a8f3c', suit: '#37474f', suitl: '#546e7a', band: '#e53935', skin: '#ffdcc2', line: '#1e1e1e', white: '#ffffff', iris: '#6d4c41', steel: '#b0bec5' },
      draw(g) {
        g.fill('bg');
        for (const x of [8, 26, 82, 94]) { g.rect(x - 3, 0, 6, 100, 'bamboo'); for (let y = 12; y < 100; y += 22) g.rect(x - 3, y, 6, 1.6, 'bambood'); }
        g.ellipse(18, 30, 7, 2.5, 'bambood', -30); g.ellipse(88, 50, 7, 2.5, 'bambood', 30);
        g.poly([32, 100, 36, 70, 64, 70, 68, 100], 'suit');
        g.rect(34, 80, 32, 5, 'band');
        g.ellipse(30, 80, 5, 9, 'suitl', 20); g.ellipse(70, 80, 5, 9, 'suitl', -20);
        g.poly([66, 30, 86, 22, 80, 32, 90, 38, 68, 36], 'band');
        g.circle(50, 42, 24, 'suit');
        g.rect(26, 26, 48, 7, 'band');
        g.rrect(31, 37, 38, 15, 7, 'skin');
        eye(g, 42, 44, 'iris', 0.85); eye(g, 58, 44, 'iris', 0.85);
        g.line([36, 38, 45, 40], 1.5, 'line'); g.line([64, 38, 55, 40], 1.5, 'line');
        star(g, 82, 80, 7, 'steel', 0); g.circle(82, 80, 1.8, 'line');
      },
    },
    {
      id: 'ch_princess', title: '꽃밭의 공주', cat: '캐릭터', size: 48,
      palette: { bg: '#e6f5ff', grass: '#8fd47a', flower: '#ffffff', fcenter: '#ffd54f', hair: '#ffcc4d', haird: '#e6a817', crown: '#ffd700', gem: '#ff4081', skin: '#ffe3d1', line: '#3a2a20', white: '#ffffff', iris: '#00897b', blush: '#ff9db5', dress: '#ff8ab5', dressd: '#e0457f' },
      draw(g) {
        g.fill('bg');
        g.rect(0, 84, 100, 16, 'grass');
        for (const [x, y] of [[10, 90], [24, 96], [80, 92], [92, 86]]) { for (let a = 0; a < 360; a += 72) g.circle(x + Math.cos(a * Math.PI / 180) * 3, y + Math.sin(a * Math.PI / 180) * 3, 2.4, 'flower'); g.circle(x, y, 1.8, 'fcenter'); }
        g.ellipse(50, 66, 30, 30, 'hair');
        g.poly([34, 100, 40, 76, 60, 76, 66, 100], 'dress');
        g.ellipse(50, 100, 26, 8, 'dressd');
        g.ellipse(38, 78, 6, 4, 'dressd'); g.ellipse(62, 78, 6, 4, 'dressd');
        g.rect(46, 66, 8, 11, 'skin');
        g.circle(50, 44, 24, 'hair');
        g.ellipse(50, 50, 18, 18, 'skin');
        g.poly([28, 54, 30, 30, 50, 22, 70, 30, 72, 54, 66, 38, 56, 34, 44, 38, 34, 40], 'hair');
        g.line([32, 40, 30, 54], 2, 'haird'); g.line([68, 40, 70, 54], 2, 'haird');
        g.poly([36, 28, 36, 12, 43, 20, 50, 10, 57, 20, 64, 12, 64, 28], 'crown');
        g.circle(50, 21, 2.8, 'gem'); g.circle(40, 23, 1.8, 'gem'); g.circle(60, 23, 1.8, 'gem');
        eye(g, 43, 51, 'iris'); eye(g, 57, 51, 'iris');
        g.ellipse(37, 59, 3.4, 2, 'blush'); g.ellipse(63, 59, 3.4, 2, 'blush');
        smile(g, 50, 58, 3);
      },
    },
    {
      id: 'ch_ghost', title: '부끄럼쟁이 유령', cat: '캐릭터', size: 40,
      palette: { bg: '#3d2b5e', moon: '#fff4b8', star: '#ffe57a', ghost: '#ffffff', shadow: '#d6d6f5', line: '#2a1f3d', blush: '#ff8fb0', pumpkin: '#ff8f00', pumpkind: '#e65100', stem: '#5b8c3a', ground: '#2a1f45' },
      draw(g) {
        g.fill('bg');
        g.circle(82, 16, 10, 'moon'); g.circle(77, 13, 9, 'bg');
        star(g, 12, 14, 3, 'star'); star(g, 30, 30, 2.2, 'star'); star(g, 60, 8, 2.5, 'star');
        g.rect(0, 86, 100, 14, 'ground');
        g.circle(50, 42, 24, 'ghost');
        g.rect(26, 42, 48, 30, 'ghost');
        for (const x of [30, 42, 54, 66]) g.circle(x + 2, 72, 6.5, 'ghost');
        g.ellipse(66, 52, 6, 16, 'shadow');
        g.ellipse(26, 54, 7, 4, 'ghost', -30); g.ellipse(74, 54, 7, 4, 'ghost', 30);
        g.ellipse(42, 40, 3, 4.5, 'line'); g.ellipse(58, 40, 3, 4.5, 'line');
        g.circle(41, 38.5, 1.2, 'ghost'); g.circle(57, 38.5, 1.2, 'ghost');
        g.ellipse(36, 48, 4, 2.2, 'blush'); g.ellipse(64, 48, 4, 2.2, 'blush');
        g.ellipse(50, 50, 2.5, 3, 'line');
        g.ellipse(18, 88, 11, 9, 'pumpkin'); g.ellipse(18, 88, 4, 9, 'pumpkind'); g.rect(17, 76, 3, 5, 'stem');
        g.ellipse(84, 90, 9, 7, 'pumpkin'); g.ellipse(84, 90, 3, 7, 'pumpkind'); g.rect(83, 80, 3, 4, 'stem');
      },
    },
    {
      id: 'ch_catwizard', title: '마법사 고양이', cat: '캐릭터', size: 48,
      palette: { bg: '#2e3a7a', star: '#ffe57a', hat: '#8e44c9', hatd: '#5e2a8f', band: '#ffd54f', cat: '#fafafa', patch: '#ffb259', pinkear: '#ffb3c6', line: '#2a2030', white: '#ffffff', iris: '#4caf50', cape: '#e53950', book: '#4fc3f7', paper: '#fff8e1' },
      draw(g) {
        g.fill('bg');
        star(g, 10, 12, 3.5, 'star'); star(g, 88, 30, 3, 'star'); star(g, 14, 56, 2.5, 'star'); star(g, 90, 70, 3.5, 'star');
        g.poly([28, 100, 34, 72, 66, 72, 72, 100], 'cape');
        g.ellipse(50, 92, 14, 10, 'cat');
        g.rrect(36, 82, 28, 14, 2, 'book'); g.rect(49, 82, 2, 14, 'paper'); g.rect(38, 84, 10, 10, 'paper'); g.rect(52, 84, 10, 10, 'paper');
        g.poly([28, 50, 26, 30, 42, 40], 'cat'); g.poly([72, 50, 74, 30, 58, 40], 'cat');
        g.poly([30, 46, 29, 35, 38, 41], 'pinkear'); g.poly([70, 46, 71, 35, 62, 41], 'pinkear');
        g.ellipse(50, 56, 23, 19, 'cat');
        g.ellipse(62, 50, 9, 8, 'patch');
        eye(g, 41, 56, 'iris'); eye(g, 59, 56, 'iris');
        g.poly([48, 62, 52, 62, 50, 64.5], 'pinkear');
        smile(g, 48, 65, 2); smile(g, 52, 65, 2);
        g.line([26, 62, 34, 63], 1.2, 'line'); g.line([74, 62, 66, 63], 1.2, 'line');
        g.ellipse(50, 38, 30, 6, 'hatd');
        g.poly([30, 37, 70, 37, 58, 6, 76, 2, 52, 4], 'hat');
        g.rect(31, 31, 38, 5, 'band');
        star(g, 50, 22, 4.5, 'star');
      },
    },
    {
      id: 'ch_mermaid', title: '바닷속 인어', cat: '캐릭터', size: 48,
      palette: { sea: '#4fb8ec', seal: '#86d3f6', sand: '#ffe0a3', weed: '#3bb37a', hair: '#ff6f43', haird: '#d84315', skin: '#ffe3d1', line: '#2a2030', white: '#ffffff', iris: '#1e88e5', blush: '#ff9db5', tail: '#26a69a', taild: '#00796b', shell: '#f8bbd0', bubble: '#e3f7ff' },
      draw(g) {
        g.fill('sea');
        g.line([0, 20, 30, 18, 60, 22, 100, 18], 2, 'seal');
        g.rect(0, 88, 100, 12, 'sand');
        g.line([10, 100, 6, 80, 12, 66, 8, 54], 3, 'weed'); g.line([92, 100, 96, 84, 90, 70], 3, 'weed');
        for (const [x, y, r] of [[80, 20, 3], [86, 30, 2], [76, 40, 2.5], [20, 30, 2]]) g.circle(x, y, r, 'bubble');
        g.ellipse(50, 50, 26, 28, 'hair');
        g.poly([40, 64, 60, 64, 62, 80, 74, 92, 56, 90, 46, 82, 38, 74], 'tail');
        g.poly([70, 88, 90, 80, 84, 92, 92, 100, 70, 96], 'taild');
        g.line([46, 72, 56, 72], 1.3, 'taild'); g.line([48, 78, 60, 80], 1.3, 'taild');
        g.rrect(40, 56, 20, 12, 5, 'skin');
        g.circle(44, 60, 3.6, 'shell'); g.circle(56, 60, 3.6, 'shell');
        g.circle(50, 34, 22, 'hair');
        g.ellipse(50, 40, 17, 17, 'skin');
        g.poly([30, 46, 32, 24, 50, 17, 68, 24, 70, 46, 62, 30, 50, 26, 38, 32], 'hair');
        g.line([30, 40, 26, 62], 2, 'haird'); g.line([70, 40, 74, 62], 2, 'haird');
        eye(g, 43, 41, 'iris', 0.95); eye(g, 57, 41, 'iris', 0.95);
        g.ellipse(37, 48, 3, 1.8, 'blush'); g.ellipse(63, 48, 3, 1.8, 'blush');
        smile(g, 50, 48, 2.8);
        g.circle(64, 20, 3, 'shell');
      },
    },
    {
      id: 'ch_hamster', title: '볼빵빵 햄스터', cat: '캐릭터', size: 36,
      palette: { bg: '#fff1d6', dot: '#ffe0a8', fur: '#f5b971', furd: '#d98f3e', cream: '#fffaf0', pinkear: '#ffb3c6', line: '#2a1a12', white: '#ffffff', seed: '#6d4c41', seedl: '#a1887f' },
      draw(g) {
        g.fill('bg');
        for (let y = 8; y < 100; y += 18) for (let x = (y / 18) % 2 ? 8 : 17; x < 100; x += 18) g.circle(x, y, 2.5, 'dot');
        g.circle(30, 34, 9, 'fur'); g.circle(70, 34, 9, 'fur');
        g.circle(30, 34, 5, 'pinkear'); g.circle(70, 34, 5, 'pinkear');
        g.ellipse(50, 62, 32, 30, 'fur');
        g.ellipse(50, 72, 22, 20, 'cream');
        g.ellipse(30, 62, 9, 7, 'cream'); g.ellipse(70, 62, 9, 7, 'cream');
        g.ellipse(50, 40, 8, 4, 'furd');
        g.circle(40, 54, 3.8, 'line'); g.circle(60, 54, 3.8, 'line');
        g.circle(39, 52.5, 1.4, 'white'); g.circle(59, 52.5, 1.4, 'white');
        g.ellipse(30, 64, 4, 2.4, 'pinkear'); g.ellipse(70, 64, 4, 2.4, 'pinkear');
        g.poly([47, 60, 53, 60, 50, 63], 'pinkear');
        g.ellipse(50, 78, 7, 9, 'seed'); g.ellipse(50, 77, 2.5, 6, 'seedl');
        g.ellipse(42, 80, 4, 3, 'fur'); g.ellipse(58, 80, 4, 3, 'fur');
        g.ellipse(38, 92, 6, 3, 'furd'); g.ellipse(62, 92, 6, 3, 'furd');
      },
    },
  ];
})();
