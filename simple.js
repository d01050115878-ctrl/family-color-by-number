// 간단한 그림 도안: 큰 면 위주로 그려서 작은 칸에서도 또렷하게 (직접 그린 그림)
(function () {
  const star = (g, x, y, r, c) => {
    const p = [];
    for (let i = 0; i < 10; i++) {
      const a = (-90 + i * 36) * Math.PI / 180, rr = i % 2 ? r * 0.45 : r;
      p.push(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    g.poly(p, c);
  };
  const cloud = (g, x, y, s, c) => { g.circle(x - 8 * s, y + 2 * s, 6 * s, c); g.circle(x, y - 2 * s, 8 * s, c); g.circle(x + 8 * s, y + 2 * s, 6 * s, c); g.rect(x - 8 * s, y + 2 * s, 16 * s, 6 * s, c); };
  const pine = (g, x, y, s, c, t) => { g.rect(x - 1.5 * s, y, 3 * s, 6 * s, t); g.poly([x - 9 * s, y + 1 * s, x, y - 18 * s, x + 9 * s, y + 1 * s], c); };

  window.CBN_PICTURES.push(
    // ---------------- 동물 ----------------
    {
      id: 's_poodle', title: '리본 단 푸들', cat: '동물', size: 32,
      palette: { bg: '#d8f1ff', floor: '#a5d6a7', fur: '#e8a86e', furd: '#c27c45', muzzle: '#f6d2a8', nose: '#3b2a20', tongue: '#ff7b8a', bow: '#ff4f8b' },
      draw(g) {
        g.fill('bg'); g.rect(0, 84, 100, 16, 'floor');
        g.circle(73, 72, 8, 'furd');
        g.ellipse(50, 76, 21, 16, 'fur');
        g.rrect(35, 78, 11, 17, 5, 'furd'); g.rrect(54, 78, 11, 17, 5, 'furd');
        g.ellipse(29, 48, 10, 17, 'furd'); g.ellipse(71, 48, 10, 17, 'furd');
        g.circle(50, 44, 20, 'fur');
        g.circle(50, 24, 12, 'fur');
        g.ellipse(50, 56, 10, 7.5, 'muzzle');
        g.circle(41, 44, 3.2, 'nose'); g.circle(59, 44, 3.2, 'nose');
        g.ellipse(50, 52, 4, 3, 'nose');
        g.ellipse(50, 60, 3.2, 3, 'tongue');
        g.poly([38, 8, 50, 14, 38, 20], 'bow'); g.poly([62, 8, 50, 14, 62, 20], 'bow'); g.circle(50, 14, 3.2, 'bow');
      },
    },
    {
      id: 's_shiba', title: '웃는 시바견', cat: '동물', size: 32,
      palette: { bg: '#fff3c4', grass: '#9ccc65', fur: '#e8913a', cream: '#fff4e0', dark: '#3a2a20', pink: '#ff8a95', collar: '#e53935', tag: '#ffd54f' },
      draw(g) {
        g.fill('bg'); g.rect(0, 88, 100, 12, 'grass');
        g.ellipse(50, 96, 30, 18, 'fur'); g.ellipse(50, 96, 14, 14, 'cream');
        g.rrect(30, 72, 40, 6, 3, 'collar'); g.circle(50, 80, 3.5, 'tag');
        g.poly([22, 44, 26, 10, 46, 30], 'fur'); g.poly([78, 44, 74, 10, 54, 30], 'fur');
        g.poly([28, 36, 29, 18, 41, 30], 'cream'); g.poly([72, 36, 71, 18, 59, 30], 'cream');
        g.ellipse(50, 50, 29, 24, 'fur');
        g.ellipse(37, 60, 12, 10, 'cream'); g.ellipse(63, 60, 12, 10, 'cream'); g.ellipse(50, 66, 13, 8, 'cream');
        g.circle(37, 37, 3, 'cream'); g.circle(63, 37, 3, 'cream');
        g.ellipse(38, 47, 3.2, 3.8, 'dark'); g.ellipse(62, 47, 3.2, 3.8, 'dark');
        g.ellipse(50, 56, 4.5, 3.2, 'dark');
        g.ellipse(50, 66, 4, 3.5, 'pink');
      },
    },
    {
      id: 's_catbox', title: '상자 속 아기고양이', cat: '동물', size: 32,
      palette: { bg: '#ffe6ee', box: '#d9a066', boxd: '#b07a40', cat: '#a3a3a3', catd: '#6d6d6d', white: '#ffffff', eye: '#7cc576', pupil: '#2b2b2b', pink: '#ff9db5' },
      draw(g) {
        g.fill('bg');
        g.poly([28, 40, 30, 14, 45, 30], 'cat'); g.poly([72, 40, 70, 14, 55, 30], 'cat');
        g.poly([31, 34, 32, 21, 40, 29], 'pink'); g.poly([69, 34, 68, 21, 60, 29], 'pink');
        g.ellipse(50, 46, 25, 19, 'cat');
        g.rect(47.5, 28, 5, 9, 'catd'); g.rect(40, 30, 3.5, 6, 'catd'); g.rect(56.5, 30, 3.5, 6, 'catd');
        g.ellipse(50, 55, 9, 6, 'white');
        g.ellipse(40, 46, 5, 5.5, 'eye'); g.ellipse(60, 46, 5, 5.5, 'eye');
        g.ellipse(40, 46, 1.8, 4.5, 'pupil'); g.ellipse(60, 46, 1.8, 4.5, 'pupil');
        g.poly([47, 52, 53, 52, 50, 55], 'pink');
        g.rect(16, 60, 68, 34, 'box');
        g.poly([16, 60, 6, 50, 30, 50, 34, 60], 'boxd'); g.poly([84, 60, 94, 50, 70, 50, 66, 60], 'boxd');
        g.ellipse(36, 60, 7, 4.5, 'white'); g.ellipse(64, 60, 7, 4.5, 'white');
        g.circle(46, 78, 4, 'pink'); g.circle(54, 78, 4, 'pink'); g.poly([42.5, 79.5, 57.5, 79.5, 50, 87], 'pink');
      },
    },
    {
      id: 's_sleepcat', title: '쿨쿨 자는 치즈냥', cat: '동물', size: 32,
      palette: { bg: '#2f3a6b', moon: '#fff4b8', star: '#ffe57a', cushion: '#ef7b7b', cushiond: '#c64545', cat: '#f5a54a', catd: '#d07022', white: '#fff6ea', line: '#3b2a1a' },
      draw(g) {
        g.fill('bg');
        g.circle(80, 20, 10, 'moon'); g.circle(75, 16, 9, 'bg');
        star(g, 16, 16, 4, 'star'); star(g, 40, 10, 3, 'star'); star(g, 58, 28, 2.5, 'star');
        g.ellipse(50, 82, 42, 13, 'cushiond'); g.ellipse(50, 77, 42, 12, 'cushion');
        g.ellipse(28, 72, 16, 6, 'catd', -8);
        g.ellipse(48, 64, 26, 14, 'cat');
        g.rect(38, 52, 3, 9, 'catd'); g.rect(46, 51, 3, 9, 'catd'); g.rect(54, 52, 3, 9, 'catd');
        g.poly([62, 52, 64, 40, 71, 50], 'cat'); g.poly([82, 52, 80, 40, 73, 50], 'cat');
        g.ellipse(72, 60, 13, 11, 'cat');
        g.ellipse(72, 66, 7, 4.5, 'white');
        g.line([64, 59, 68, 60], 1.6, 'line'); g.line([76, 60, 80, 59], 1.6, 'line');
        g.ellipse(52, 74, 8, 4, 'white');
      },
    },
    {
      id: 's_leopardgecko', title: '점박이 레오파드 게코', cat: '동물', size: 36,
      palette: { sand: '#ffe9b8', sandd: '#f2cf86', rock: '#b9a48a', body: '#ffd54f', tail: '#ffb74d', spot: '#4a3b2a', eye: '#2b2b2b', tongue: '#ff7b8a' },
      draw(g) {
        g.fill('sand');
        g.ellipse(14, 86, 12, 7, 'sandd'); g.ellipse(86, 14, 12, 7, 'sandd'); g.ellipse(84, 84, 13, 9, 'rock');
        g.line([42, 38, 28, 28, 22, 32], 4.5, 'body'); g.line([58, 38, 72, 28, 78, 32], 4.5, 'body');
        g.line([42, 62, 28, 72, 22, 68], 4.5, 'body'); g.line([58, 62, 72, 72, 78, 68], 4.5, 'body');
        g.line([50, 70, 54, 84, 46, 94, 36, 96], 11, 'tail');
        g.ellipse(50, 50, 13, 20, 'body');
        g.ellipse(50, 24, 12, 11, 'body');
        for (const [x, y] of [[45, 42], [55, 42], [50, 50], [44, 56], [56, 56], [50, 63], [46, 18], [54, 18], [50, 30], [52, 80], [44, 92]]) g.circle(x, y, 2.4, 'spot');
        g.circle(43, 24, 3, 'eye'); g.circle(57, 24, 3, 'eye');
        g.ellipse(50, 13, 2, 3, 'tongue');
      },
    },
    {
      id: 's_crestedgecko', title: '나뭇가지 위 크레스티드 게코', cat: '동물', size: 36,
      palette: { bg: '#d4f1d0', leaf: '#66bb6a', leafd: '#2e7d32', branch: '#8d6e63', gecko: '#f08a3a', geckod: '#c25e1a', crest: '#ffd08a', eye: '#ffd54f', pupil: '#3a2a1a' },
      draw(g) {
        g.fill('bg');
        g.ellipse(14, 20, 12, 6, 'leaf', 30); g.ellipse(88, 16, 12, 6, 'leafd', -30); g.ellipse(80, 88, 14, 6, 'leaf', 20); g.ellipse(14, 88, 12, 5, 'leafd', -20);
        g.line([-5, 74, 105, 60], 9, 'branch');
        g.arc(24, 62, 10, 60, 330, 6, 'gecko');
        g.ellipse(48, 58, 22, 9, 'gecko', -8);
        g.ellipse(76, 50, 12, 9, 'gecko', -8);
        g.line([38, 64, 34, 72], 4, 'geckod'); g.line([60, 62, 64, 68], 4, 'geckod');
        for (const x of [34, 42, 50, 58, 66]) g.poly([x - 3, 52 - (x - 34) * 0.14, x, 45 - (x - 34) * 0.14, x + 3, 51 - (x - 34) * 0.14], 'crest');
        g.circle(79, 47, 4, 'eye'); g.ellipse(79, 47, 1.3, 3.2, 'pupil');
        g.line([80, 55, 86, 53], 1.4, 'geckod');
      },
    },
    {
      id: 's_panda', title: '대나무 먹는 판다', cat: '동물', size: 32,
      palette: { bg: '#d4f5d4', bamboo: '#8bc34a', bambood: '#558b2f', white: '#ffffff', black: '#2b2b2b', pink: '#ff9db5', ground: '#a5d6a7' },
      draw(g) {
        g.fill('bg');
        for (const x of [10, 90]) { g.rect(x - 3, 0, 6, 100, 'bamboo'); for (let y = 15; y < 100; y += 25) g.rect(x - 3, y, 6, 2, 'bambood'); }
        g.rect(0, 90, 100, 10, 'ground');
        g.ellipse(50, 76, 26, 20, 'white');
        g.ellipse(36, 94, 11, 7, 'black'); g.ellipse(64, 94, 11, 7, 'black');
        g.ellipse(29, 74, 8, 13, 'black', 25); g.ellipse(71, 74, 8, 13, 'black', -25);
        g.line([70, 90, 84, 52], 4, 'bamboo'); g.ellipse(86, 50, 8, 3, 'bambood', -60);
        g.circle(28, 26, 9, 'black'); g.circle(72, 26, 9, 'black');
        g.ellipse(50, 44, 27, 22, 'white');
        g.ellipse(39, 44, 7, 9, 'black', 30); g.ellipse(61, 44, 7, 9, 'black', -30);
        g.circle(40, 43, 2.6, 'white'); g.circle(60, 43, 2.6, 'white');
        g.ellipse(50, 53, 4.5, 3.2, 'black');
        g.ellipse(32, 54, 4, 2.6, 'pink'); g.ellipse(68, 54, 4, 2.6, 'pink');
      },
    },
    {
      id: 's_bunny', title: '당근 든 아기 토끼', cat: '동물', size: 32,
      palette: { bg: '#fff0f5', grass: '#a5d6a7', bunny: '#ffffff', shade: '#e2e2ee', pink: '#ffb3c6', eye: '#3a2a3a', carrot: '#ff8f00', leaf: '#43a047' },
      draw(g) {
        g.fill('bg'); g.rect(0, 88, 100, 12, 'grass');
        g.ellipse(39, 22, 7, 19, 'bunny', -10); g.ellipse(61, 22, 7, 19, 'bunny', 10);
        g.ellipse(39, 24, 3.5, 13, 'pink', -10); g.ellipse(61, 24, 3.5, 13, 'pink', 10);
        g.ellipse(50, 78, 22, 17, 'shade');
        g.ellipse(50, 76, 20, 16, 'bunny');
        g.ellipse(50, 50, 21, 17, 'bunny');
        g.circle(42, 48, 3, 'eye'); g.circle(58, 48, 3, 'eye');
        g.poly([47, 54, 53, 54, 50, 57], 'pink');
        g.ellipse(35, 56, 4, 2.6, 'pink'); g.ellipse(65, 56, 4, 2.6, 'pink');
        g.poly([56, 70, 72, 64, 62, 92], 'carrot');
        g.ellipse(68, 60, 3, 7, 'leaf', 30); g.ellipse(74, 62, 3, 7, 'leaf', 70);
        g.ellipse(58, 74, 5, 4, 'bunny');
      },
    },
    {
      id: 's_ducks', title: '연못의 오리 가족', cat: '동물', size: 32,
      palette: { sky: '#bfe9ff', cloud: '#ffffff', grass: '#8bc34a', water: '#4fa8e0', waterl: '#8fd3fa', duck: '#ffe14d', wing: '#ffb300', beak: '#ff7a1a', eye: '#2b2b2b', lily: '#5fae5a', flower: '#f48fb1' },
      draw(g) {
        g.fill('sky'); cloud(g, 24, 16, 0.9, 'cloud'); cloud(g, 78, 22, 0.7, 'cloud');
        g.rect(0, 46, 100, 8, 'grass');
        g.rect(0, 54, 100, 46, 'water');
        g.line([6, 88, 22, 88], 2.5, 'waterl'); g.line([60, 92, 78, 92], 2.5, 'waterl'); g.line([8, 64, 20, 64], 2.5, 'waterl');
        g.ellipse(44, 66, 22, 12, 'duck'); g.circle(62, 48, 11, 'duck');
        g.ellipse(74, 50, 6, 3.2, 'beak'); g.circle(64, 46, 2.2, 'eye');
        g.ellipse(40, 64, 12, 6, 'wing', -10);
        g.ellipse(20, 82, 9, 5.5, 'duck'); g.circle(28, 74, 5.5, 'duck'); g.ellipse(34, 75, 3, 1.8, 'beak'); g.circle(29, 73, 1.3, 'eye');
        g.ellipse(80, 80, 13, 5, 'lily'); g.circle(80, 77, 3.5, 'flower');
      },
    },
    {
      id: 's_owl', title: '달밤의 부엉이', cat: '동물', size: 32,
      palette: { bg: '#283a6e', moon: '#fff3b0', star: '#ffe57a', branch: '#6d4c41', owl: '#a1887f', owld: '#6d4c41', belly: '#efdcc5', eyew: '#ffffff', eyey: '#ffca28', pupil: '#2b2b2b', beak: '#ff8f00', leaf: '#43a047' },
      draw(g) {
        g.fill('bg');
        g.circle(82, 18, 10, 'moon'); star(g, 14, 14, 3.5, 'star'); star(g, 36, 24, 2.5, 'star'); star(g, 90, 46, 2.5, 'star');
        g.line([-5, 86, 105, 82], 7, 'branch'); g.ellipse(14, 80, 7, 3, 'leaf', -20); g.ellipse(88, 76, 7, 3, 'leaf', 20);
        g.poly([30, 36, 32, 20, 42, 32], 'owld'); g.poly([70, 36, 68, 20, 58, 32], 'owld');
        g.ellipse(29, 60, 7, 16, 'owld', 12); g.ellipse(71, 60, 7, 16, 'owld', -12);
        g.ellipse(50, 56, 22, 27, 'owl');
        g.ellipse(50, 66, 13, 15, 'belly');
        g.line([44, 62, 47, 65, 50, 62, 53, 65, 56, 62], 1.5, 'owld'); g.line([44, 70, 47, 73, 50, 70, 53, 73, 56, 70], 1.5, 'owld');
        g.circle(41, 44, 8.5, 'eyew'); g.circle(59, 44, 8.5, 'eyew');
        g.circle(41, 44, 5.5, 'eyey'); g.circle(59, 44, 5.5, 'eyey');
        g.circle(41, 44, 2.6, 'pupil'); g.circle(59, 44, 2.6, 'pupil');
        g.poly([46, 50, 54, 50, 50, 57], 'beak');
        g.ellipse(43, 84, 4, 2.5, 'beak'); g.ellipse(57, 84, 4, 2.5, 'beak');
      },
    },
    {
      id: 's_turtle', title: '헤엄치는 바다거북', cat: '동물', size: 32,
      palette: { sea: '#3fb3e8', seal: '#86d3f6', sand: '#ffe0a3', weed: '#26a69a', shell: '#7cc56b', shelld: '#2e7d32', skin: '#b5dd8a', eye: '#1e1e1e', bubble: '#e1f5fe' },
      draw(g) {
        g.fill('sea');
        g.line([0, 14, 30, 12, 60, 16, 100, 12], 2.5, 'seal');
        g.rect(0, 88, 100, 12, 'sand');
        g.line([10, 100, 6, 82, 12, 70], 3.5, 'weed'); g.line([90, 100, 94, 84, 88, 74], 3.5, 'weed');
        g.circle(84, 24, 3, 'bubble'); g.circle(90, 32, 2.2, 'bubble'); g.circle(18, 36, 2.6, 'bubble');
        g.ellipse(34, 36, 11, 5, 'skin', -35); g.ellipse(64, 34, 11, 5, 'skin', 35);
        g.ellipse(32, 68, 11, 5, 'skin', 35); g.ellipse(66, 70, 11, 5, 'skin', -35);
        g.ellipse(80, 50, 10, 7.5, 'skin');
        g.ellipse(50, 52, 25, 18, 'shelld');
        g.ellipse(50, 52, 21, 14.5, 'shell');
        g.poly([44, 44, 56, 44, 60, 52, 56, 60, 44, 60, 40, 52], 'shelld');
        g.poly([46, 47, 54, 47, 57, 52, 54, 57, 46, 57, 43, 52], 'shell');
        g.circle(84, 48, 2, 'eye');
      },
    },
    // ---------------- 풍경 ----------------
    {
      id: 's_snowlake', title: '설산과 호수', cat: '풍경', size: 32,
      palette: { sky: '#a8dcff', sun: '#ffe082', snow: '#ffffff', mtn: '#8293ad', mtnd: '#5c6b82', grass: '#8bc34a', tree: '#2e7d32', trunk: '#6d4c41', lake: '#3f97d6', lakel: '#8fd0ff' },
      draw(g) {
        g.fill('sky'); g.circle(16, 16, 8, 'sun');
        g.poly([30, 64, 68, 14, 106, 64], 'mtnd'); g.poly([56, 30, 68, 14, 80, 30, 74, 34, 68, 28, 62, 34], 'snow');
        g.poly([-6, 64, 30, 22, 66, 64], 'mtn'); g.poly([19, 35, 30, 22, 41, 35, 35, 39, 30, 34, 25, 39], 'snow');
        g.rect(0, 62, 100, 10, 'grass');
        pine(g, 10, 64, 0.9, 'tree', 'trunk'); pine(g, 22, 66, 0.7, 'tree', 'trunk'); pine(g, 86, 64, 0.9, 'tree', 'trunk');
        g.rect(0, 72, 100, 28, 'lake');
        g.line([14, 80, 34, 80], 2.5, 'lakel'); g.line([56, 86, 80, 86], 2.5, 'lakel'); g.line([30, 94, 46, 94], 2.5, 'lakel');
      },
    },
    {
      id: 's_beach', title: '야자수 해변', cat: '풍경', size: 32,
      palette: { sky: '#8fd8ff', cloud: '#ffffff', sun: '#ffeb3b', sea: '#1e88e5', seal: '#64b5f6', sand: '#ffe0a3', trunk: '#8d6e63', leaf: '#43a047', coconut: '#6d4c41', umb: '#ff5252', umb2: '#fff3e0', ball: '#ffca28' },
      draw(g) {
        g.fill('sky'); g.circle(84, 14, 9, 'sun'); cloud(g, 30, 16, 0.8, 'cloud');
        g.rect(0, 52, 100, 18, 'sea'); g.line([10, 58, 26, 58], 2.5, 'seal'); g.line([54, 63, 72, 63], 2.5, 'seal');
        g.poly([0, 70, 100, 64, 100, 100, 0, 100], 'sand');
        g.line([24, 96, 22, 70, 28, 44, 34, 30], 5, 'trunk');
        g.ellipse(22, 28, 15, 5, 'leaf', 20); g.ellipse(46, 26, 15, 5, 'leaf', -20); g.ellipse(30, 20, 14, 5, 'leaf', -70); g.ellipse(18, 38, 12, 4.5, 'leaf', 50); g.ellipse(48, 38, 12, 4.5, 'leaf', -40);
        g.circle(32, 33, 3, 'coconut'); g.circle(37, 32, 3, 'coconut');
        g.line([72, 94, 74, 64], 2, 'trunk');
        g.clipRect(0, 0, 100, 66, () => { g.circle(74, 68, 18, 'umb'); });
        g.poly([62, 66, 70, 52, 74, 66], 'umb2'); g.poly([80, 66, 78, 52, 86, 66], 'umb2');
        g.circle(50, 86, 6, 'ball'); g.rect(44, 85, 12, 2.5, 'umb');
      },
    },
    {
      id: 's_lighthouse', title: '바닷가 등대', cat: '풍경', size: 32,
      palette: { sky: '#87ceeb', cloud: '#ffffff', sea: '#1565c0', wave: '#e3f2fd', rock: '#78808a', grass: '#7cb342', tower: '#ffffff', stripe: '#e53935', light: '#ffeb3b', roof: '#37474f', bird: '#455a64' },
      draw(g) {
        g.fill('sky'); cloud(g, 22, 18, 0.8, 'cloud'); cloud(g, 80, 30, 0.6, 'cloud');
        g.line([62, 16, 66, 19, 70, 16], 1.6, 'bird'); g.line([74, 10, 77, 12, 80, 10], 1.6, 'bird');
        g.rect(0, 64, 100, 36, 'sea');
        g.line([8, 74, 24, 74], 2.5, 'wave'); g.line([70, 86, 90, 86], 2.5, 'wave'); g.line([40, 94, 56, 94], 2.5, 'wave');
        g.poly([20, 100, 28, 70, 46, 62, 66, 66, 78, 100], 'rock');
        g.poly([30, 70, 46, 62, 66, 66, 68, 72], 'grass');
        g.poly([40, 68, 44, 26, 56, 26, 60, 68], 'tower');
        g.poly([41.5, 54, 58.5, 54, 59.4, 62, 40.6, 62], 'stripe'); g.poly([43, 38, 57, 38, 57.8, 46, 42.2, 46], 'stripe');
        g.rect(43, 18, 14, 9, 'light');
        g.poly([40, 19, 50, 8, 60, 19], 'roof');
      },
    },
    {
      id: 's_nightcity', title: '반짝이는 밤의 도시', cat: '풍경', size: 32,
      palette: { sky: '#1a237e', moon: '#fff4b8', star: '#ffe57a', b1: '#37474f', b2: '#546e7a', b3: '#263238', win: '#ffd54f', road: '#212121', line: '#ffffff', car: '#e53935' },
      draw(g) {
        g.fill('sky'); g.circle(80, 16, 9, 'moon');
        star(g, 12, 12, 3, 'star'); star(g, 36, 20, 2.5, 'star'); star(g, 56, 8, 2.5, 'star');
        g.rect(4, 40, 20, 46, 'b2'); g.rect(26, 26, 18, 60, 'b1'); g.poly([30, 26, 35, 14, 40, 26], 'b1');
        g.rect(46, 46, 18, 40, 'b3'); g.rect(66, 32, 16, 54, 'b2'); g.rect(84, 50, 16, 36, 'b1');
        const W = (x0, y0, cols, rows) => { for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if ((r * 3 + c * 5) % 4) g.rect(x0 + c * 6, y0 + r * 8, 3.5, 4.5, 'win'); };
        W(8, 46, 3, 4); W(29, 32, 3, 6); W(49, 52, 3, 4); W(69, 38, 2, 5); W(87, 56, 2, 3);
        g.rect(0, 86, 100, 14, 'road');
        for (let x = 4; x < 100; x += 18) g.rect(x, 92, 9, 2, 'line');
        g.rrect(60, 84, 18, 7, 3, 'car');
      },
    },
    {
      id: 's_cherry', title: '벚꽃길 산책', cat: '풍경', size: 32,
      palette: { sky: '#e1f5fe', blossom: '#f8bbd0', blossomd: '#f48fb1', trunk: '#6d4c41', path: '#ffe0b2', grass: '#aed581', bench: '#8d6e63', petal: '#ec407a' },
      draw(g) {
        g.fill('sky');
        g.rect(0, 60, 100, 40, 'grass');
        g.poly([40, 60, 60, 60, 84, 100, 16, 100], 'path');
        for (const [x, s] of [[14, 1], [86, 1], [30, 0.7], [70, 0.7]]) {
          g.rect(x - 2.5 * s, 38, 5 * s, 26 * s + 8, 'trunk');
          g.circle(x, 30, 16 * s, 'blossom'); g.circle(x - 10 * s, 38, 10 * s, 'blossomd'); g.circle(x + 10 * s, 36, 11 * s, 'blossom');
        }
        g.rect(6, 76, 18, 3, 'bench'); g.rect(8, 79, 2.5, 6, 'bench'); g.rect(20, 79, 2.5, 6, 'bench');
        for (const [x, y] of [[46, 70], [56, 80], [40, 90], [64, 92], [50, 50]]) g.ellipse(x, y, 2, 1.3, 'petal');
      },
    },
    {
      id: 's_windmill', title: '풍차와 튤립 마을', cat: '풍경', size: 32,
      palette: { sky: '#bde8ff', cloud: '#ffffff', hill: '#8bc34a', hilld: '#689f38', mill: '#fff3d6', roof: '#d84315', blade: '#8d6e63', door: '#6d4c41', red: '#e53935', yellow: '#fdd835', pink: '#f06292', leaf: '#388e3c' },
      draw(g) {
        g.fill('sky'); cloud(g, 20, 16, 0.8, 'cloud');
        g.ellipse(80, 66, 50, 18, 'hilld'); g.ellipse(20, 68, 50, 16, 'hill');
        g.poly([54, 66, 58, 34, 72, 34, 76, 66], 'mill');
        g.poly([54, 36, 65, 22, 76, 36], 'roof');
        g.rrect(61, 52, 8, 14, 3, 'door');
        g.line([65, 30, 45, 10], 3.5, 'blade'); g.line([65, 30, 85, 10], 3.5, 'blade'); g.line([65, 30, 45, 50], 3.5, 'blade'); g.line([65, 30, 85, 50], 3.5, 'blade');
        g.circle(65, 30, 3, 'roof');
        g.rect(0, 70, 100, 30, 'leaf');
        const cols = ['red', 'yellow', 'pink'];
        for (let r = 0; r < 3; r++) for (let x = 4 + r * 3; x < 100; x += 10) g.ellipse(x, 76 + r * 9, 3.5, 3, cols[r]);
      },
    },
    {
      id: 's_camping', title: '별빛 캠핑', cat: '풍경', size: 32,
      palette: { sky: '#1a2a5a', star: '#ffe57a', moon: '#fff4b8', mtn: '#2e3b6b', tree: '#1b5e20', ground: '#3e5c3a', tent: '#ff7043', tentd: '#c44a1d', door: '#3e2723', fire: '#ffca28', fired: '#ff5722', log: '#6d4c41' },
      draw(g) {
        g.fill('sky');
        g.circle(82, 16, 8, 'moon');
        for (const [x, y, r] of [[12, 12, 3], [30, 22, 2.5], [50, 10, 3], [64, 26, 2], [92, 36, 2.5], [8, 36, 2]]) star(g, x, y, r, 'star');
        g.poly([-10, 66, 26, 34, 62, 66], 'mtn'); g.poly([40, 66, 74, 40, 110, 66], 'mtn');
        g.rect(0, 64, 100, 36, 'ground');
        pine(g, 8, 66, 1.1, 'tree', 'log'); pine(g, 92, 68, 1.2, 'tree', 'log');
        g.poly([20, 88, 40, 50, 60, 88], 'tent'); g.poly([40, 50, 60, 88, 66, 84, 46, 50], 'tentd');
        g.poly([34, 88, 40, 66, 46, 88], 'door');
        g.line([66, 92, 84, 86], 3, 'log'); g.line([66, 86, 84, 92], 3, 'log');
        g.poly([68, 88, 75, 70, 82, 88], 'fired'); g.poly([71, 88, 75, 78, 79, 88], 'fire');
      },
    },
    {
      id: 's_balloons', title: '열기구 여행', cat: '풍경', size: 32,
      palette: { sky: '#90d5ff', cloud: '#ffffff', b1: '#ff5252', b1s: '#ffeb3b', b2: '#7e57c2', b2s: '#4dd0e1', b3: '#66bb6a', basket: '#8d6e63', hill: '#9ccc65', hilld: '#7cb342' },
      draw(g) {
        g.fill('sky'); cloud(g, 18, 20, 0.8, 'cloud'); cloud(g, 84, 54, 0.7, 'cloud');
        g.ellipse(25, 100, 45, 14, 'hilld'); g.ellipse(80, 100, 40, 12, 'hill');
        const bal = (x, y, r, c, s) => {
          g.line([x - r * 0.5, y + r * 0.9, x - r * 0.3, y + r * 1.4], 1, 'basket'); g.line([x + r * 0.5, y + r * 0.9, x + r * 0.3, y + r * 1.4], 1, 'basket');
          g.circle(x, y, r, c); g.poly([x - r * 0.85, y + r * 0.5, x + r * 0.85, y + r * 0.5, x + r * 0.35, y + r * 1.05, x - r * 0.35, y + r * 1.05], c);
          g.ellipse(x, y + r * 0.1, r * 0.35, r, s);
          g.rect(x - r * 0.3, y + r * 1.35, r * 0.6, r * 0.4, 'basket');
        };
        bal(56, 34, 20, 'b1', 'b1s'); bal(20, 60, 11, 'b2', 'b2s'); bal(84, 22, 9, 'b3', 'b1s');
      },
    },
  );
})();
