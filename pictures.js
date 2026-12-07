// 모든 그림은 0~100 좌표계에서 도형으로 그린 뒤, size×size 칸으로 바꿔서 번호를 매깁니다.
// palette 의 순서가 곧 색 번호(사용되지 않은 색은 자동으로 빠짐)입니다.
window.CBN_PICTURES = [
  {
    id: 'apple', title: '빨간 사과', cat: '음식', size: 24,
    palette: { bg: '#fff3d6', shadow: '#ecd3a0', dark: '#b3262a', red: '#e8403a', light: '#ff9a8a', stem: '#6b4423', leaf: '#4caf50' },
    draw(g) {
      g.fill('bg');
      g.ellipse(50, 90, 30, 5, 'shadow');
      g.circle(39, 58, 26, 'dark'); g.circle(61, 58, 26, 'dark');
      g.circle(37, 55, 24, 'red'); g.circle(59, 55, 23, 'red');
      g.ellipse(31, 46, 6, 11, 'light', -25);
      g.line([50, 36, 53, 18], 4.5, 'stem');
      g.ellipse(65, 22, 12, 5.5, 'leaf', -25);
    },
  },
  {
    id: 'mushroom', title: '숲속 버섯', cat: '기타', size: 24,
    palette: { bg: '#e6f4d7', grass: '#6cbf4a', grassd: '#4a9a33', stem: '#fff1d0', stemd: '#e8cfa0', capd: '#b71c1c', cap: '#e53935', dot: '#ffffff', eye: '#3a2a1a', cheek: '#ffab91' },
    draw(g) {
      g.fill('bg');
      g.rect(0, 82, 100, 18, 'grass');
      for (let x = 4; x < 100; x += 16) g.poly([x, 84, x + 5, 72, x + 10, 84], 'grassd');
      g.rrect(32, 48, 36, 40, 12, 'stem');
      g.ellipse(61, 70, 5, 15, 'stemd');
      g.ellipse(42, 66, 2.6, 4, 'eye'); g.ellipse(56, 66, 2.6, 4, 'eye');
      g.circle(37, 74, 3.2, 'cheek'); g.circle(61, 74, 3.2, 'cheek');
      g.ellipse(50, 53, 40, 7, 'capd');
      g.clipRect(0, 0, 100, 53, () => g.ellipse(50, 53, 43, 40, 'cap'));
      g.circle(50, 28, 7, 'dot'); g.circle(27, 42, 6, 'dot'); g.circle(73, 42, 6, 'dot');
      g.circle(34, 24, 4.5, 'dot'); g.circle(66, 24, 4.5, 'dot');
    },
  },
  {
    id: 'cat', title: '초록눈 고양이', cat: '동물', size: 32,
    palette: { bg: '#bfe6f7', fur: '#f5a54a', furd: '#d97a26', pink: '#f7a8c0', white: '#fffaf0', eyeg: '#7cc576', eye: '#3a2a1a' },
    draw(g) {
      g.fill('bg');
      g.poly([20, 46, 22, 10, 46, 32], 'fur'); g.poly([80, 46, 78, 10, 54, 32], 'fur');
      g.poly([26, 38, 27, 19, 40, 31], 'pink'); g.poly([74, 38, 73, 19, 60, 31], 'pink');
      g.ellipse(50, 58, 33, 28, 'fur');
      g.line([50, 31, 50, 41], 4, 'furd'); g.line([41, 32, 43, 40], 3.5, 'furd'); g.line([59, 32, 57, 40], 3.5, 'furd');
      g.line([17, 56, 26, 59], 3.2, 'furd'); g.line([83, 56, 74, 59], 3.2, 'furd');
      g.line([18, 66, 27, 66], 3.2, 'furd'); g.line([82, 66, 73, 66], 3.2, 'furd');
      g.ellipse(42, 70, 11, 8, 'white'); g.ellipse(58, 70, 11, 8, 'white'); g.ellipse(50, 78, 8, 5, 'white');
      g.ellipse(36, 54, 6.5, 7.5, 'eyeg'); g.ellipse(64, 54, 6.5, 7.5, 'eyeg');
      g.ellipse(36, 55, 2.6, 5.5, 'eye'); g.ellipse(64, 55, 2.6, 5.5, 'eye');
      g.circle(38.5, 51, 1.7, 'white'); g.circle(66.5, 51, 1.7, 'white');
      g.poly([45, 63, 55, 63, 50, 69], 'pink');
    },
  },
  {
    id: 'rainbow', title: '구름과 무지개', cat: '풍경', size: 32,
    palette: { sky: '#a9dcf5', sun: '#ffe36b', r: '#e53935', o: '#fb8c00', y: '#fdd835', gr: '#43a047', b: '#1e88e5', p: '#8e24aa', grass: '#7cc35a', grassd: '#5a9e3c', cloudS: '#d4e6f1', cloud: '#ffffff' },
    draw(g) {
      g.fill('sky');
      g.circle(86, 14, 8, 'sun');
      const cols = ['r', 'o', 'y', 'gr', 'b', 'p'];
      cols.forEach((c, i) => g.arc(50, 80, 41 - i * 6, 180, 360, 6.2, c));
      g.rect(0, 80, 100, 20, 'grass');
      g.ellipse(80, 98, 38, 9, 'grassd'); g.ellipse(10, 100, 25, 7, 'grassd');
      for (const cx of [20, 80]) {
        g.ellipse(cx, 83, 17, 4.5, 'cloudS');
        g.circle(cx - 10, 77, 7.5, 'cloud'); g.circle(cx, 72, 10, 'cloud'); g.circle(cx + 10, 77, 7.5, 'cloud');
      }
    },
  },
  {
    id: 'house', title: '햇살 가득 우리 집', cat: '풍경', size: 32,
    palette: { sky: '#9fd8f2', sun: '#ffd54f', cloud: '#ffffff', grass: '#76c043', path: '#e8c98d', wall: '#ffe0b2', chim: '#9e6b4a', roof: '#d84a3a', roofd: '#a8322a', door: '#8d5a35', win: '#7fc8f0', trunk: '#7a4b2a', tree: '#3f9b3a', flower: '#ff7eb3' },
    draw(g) {
      g.fill('sky');
      g.circle(85, 15, 9, 'sun');
      g.circle(17, 18, 6, 'cloud'); g.circle(25, 14, 8, 'cloud'); g.circle(33, 18, 6, 'cloud');
      g.rect(0, 72, 100, 28, 'grass');
      g.poly([43, 78, 54, 78, 62, 100, 35, 100], 'path');
      g.rect(59, 22, 8, 18, 'chim');
      g.rect(24, 46, 48, 32, 'wall');
      g.poly([17, 49, 48, 21, 79, 49], 'roof');
      g.line([18, 49, 78, 49], 3.5, 'roofd');
      g.rect(43, 58, 11, 20, 'door');
      g.rect(28.5, 55, 11, 10, 'cloud'); g.rect(30.5, 57, 7, 6, 'win');
      g.rect(57.5, 55, 11, 10, 'cloud'); g.rect(59.5, 57, 7, 6, 'win');
      g.rect(83, 58, 5, 22, 'trunk');
      g.circle(85.5, 48, 10, 'tree'); g.circle(79, 56, 7, 'tree'); g.circle(92, 56, 7, 'tree');
      for (const [x, y] of [[8, 84], [17, 91], [27, 86], [70, 88], [92, 93], [80, 96]]) g.circle(x, y, 2.2, 'flower');
    },
  },
  {
    id: 'fish', title: '줄무늬 물고기', cat: '동물', size: 32,
    palette: { water: '#3aa0d8', waterl: '#62b7e6', bubble: '#d6f1ff', sand: '#f2d48a', rock: '#8a8f99', weed: '#3cae5a', fin: '#e8641c', body: '#ff8c2e', stripe: '#ffffff', eye: '#222222' },
    draw(g) {
      g.fill('water');
      g.poly([60, 0, 74, 0, 52, 100, 40, 100], 'waterl');
      g.ellipse(50, 102, 72, 15, 'sand');
      g.ellipse(27, 92, 9, 6, 'rock');
      g.line([14, 98, 9, 85, 15, 72, 10, 60], 4, 'weed');
      g.line([87, 98, 91, 84, 85, 71, 90, 58], 4, 'weed');
      g.poly([68, 50, 90, 32, 85, 50, 90, 68], 'fin');
      g.poly([36, 37, 50, 23, 60, 37], 'fin');
      g.poly([44, 63, 52, 75, 58, 63], 'fin');
      g.ellipse(48, 50, 27, 17, 'body');
      g.clipEllipse(48, 50, 27, 17, () => { g.rect(39, 30, 5, 40, 'stripe'); g.rect(56, 30, 4.5, 40, 'stripe'); });
      g.circle(30, 46, 4.2, 'stripe'); g.circle(29, 46, 2.4, 'eye');
      g.circle(20, 31, 2.6, 'bubble'); g.circle(15, 20, 2.2, 'bubble'); g.circle(22, 9, 3.2, 'bubble');
    },
  },
  {
    id: 'icecream', title: '두 단 아이스크림', cat: '음식', size: 32,
    palette: { bg: '#ffe4ef', cone: '#e8a95b', coned: '#b9773a', mint: '#9ee6c4', pink: '#ff8fb5', cherry: '#e0233d', stemc: '#5b8a2e', spr1: '#4fb3ff', spr2: '#ffe14d', white: '#ffffff' },
    draw(g) {
      g.fill('bg');
      const cone = [33, 58, 67, 58, 50, 97];
      g.poly(cone, 'cone');
      g.clipPoly(cone, () => {
        for (let k = -40; k < 110; k += 9) { g.line([k, 55, k + 45, 100], 2.4, 'coned'); g.line([k + 45, 55, k, 100], 2.4, 'coned'); }
      });
      g.circle(50, 55, 17, 'mint');
      for (const x of [36, 46, 56, 65]) g.circle(x, 63, 5, 'mint');
      g.circle(50, 36, 15, 'pink');
      for (const x of [39, 50, 61]) g.circle(x, 46, 4.5, 'pink');
      g.line([43, 29, 46, 27], 2.8, 'spr1'); g.line([55, 31, 58, 33], 2.8, 'spr2');
      g.line([47, 40, 50, 41], 2.8, 'white'); g.line([58, 40, 60, 37], 2.8, 'spr1'); g.line([39, 37, 41, 34], 2.8, 'spr2');
      g.line([52, 15, 57, 5], 2.4, 'stemc');
      g.circle(51, 19, 5.5, 'cherry'); g.circle(49.5, 17.5, 1.6, 'white');
    },
  },
  {
    id: 'penguin', title: '목도리 펭귄', cat: '동물', size: 32,
    palette: { sky: '#bfe7ff', ice: '#8fd0f0', snow: '#ffffff', snowd: '#d7ecf7', black: '#24303f', beak: '#ffa726', cheek: '#ffb3c1', scarf: '#e53945', scarfd: '#b0263a' },
    draw(g) {
      g.fill('sky');
      g.poly([0, 70, 18, 40, 34, 70], 'ice'); g.poly([64, 70, 84, 34, 100, 62, 100, 70], 'ice');
      g.poly([13, 49, 18, 40, 23, 49], 'snow'); g.poly([78, 45, 84, 34, 90, 45], 'snow');
      g.ellipse(50, 100, 75, 30, 'snowd'); g.ellipse(50, 104, 70, 26, 'snow');
      g.ellipse(27, 62, 5.5, 14, 'black', 22); g.ellipse(73, 62, 5.5, 14, 'black', -22);
      g.ellipse(41, 88, 7, 3.8, 'beak'); g.ellipse(59, 88, 7, 3.8, 'beak');
      g.ellipse(50, 56, 24, 31, 'black');
      g.ellipse(50, 66, 17, 21, 'snow');
      g.ellipse(43, 36, 7.5, 8, 'snow'); g.ellipse(57, 36, 7.5, 8, 'snow');
      g.circle(44, 37, 2.6, 'black'); g.circle(56, 37, 2.6, 'black');
      g.circle(37.5, 44, 2.6, 'cheek'); g.circle(62.5, 44, 2.6, 'cheek');
      g.poly([45, 42, 55, 42, 50, 48], 'beak');
      g.rrect(28, 48, 44, 7, 3.5, 'scarf');
      g.poly([57, 52, 66, 70, 58, 70], 'scarfd');
    },
  },
  {
    id: 'sunflower', title: '화분 속 해바라기', cat: '기타', size: 32,
    palette: { bg: '#cdeefc', stem: '#3f9b3a', leaf: '#5cbf45', potd: '#b25a34', pot: '#d9774a', petald: '#f2a516', petal: '#ffd02b', center: '#7a4a22', centerd: '#4e2e14' },
    draw(g) {
      g.fill('bg');
      g.line([50, 50, 50, 86], 5, 'stem');
      g.ellipse(38, 70, 12, 5, 'leaf', -30); g.ellipse(62, 64, 12, 5, 'leaf', 30);
      g.poly([34, 82, 66, 82, 62, 100, 38, 100], 'pot');
      g.rect(30, 78, 40, 7, 'potd');
      for (let i = 0; i < 12; i++) {
        const a = (i * 30 + 15) * Math.PI / 180;
        g.ellipse(50 + 16 * Math.cos(a), 38 + 16 * Math.sin(a), 10, 5, 'petald', i * 30 + 15);
      }
      for (let i = 0; i < 12; i++) {
        const a = (i * 30) * Math.PI / 180;
        g.ellipse(50 + 15 * Math.cos(a), 38 + 15 * Math.sin(a), 10, 5, 'petal', i * 30);
      }
      g.circle(50, 38, 11, 'center');
      for (const [x, y] of [[45, 34], [55, 34], [50, 41], [44, 42], [56, 42], [50, 30]]) g.circle(x, y, 1.9, 'centerd');
    },
  },
  {
    id: 'rocket', title: '우주로 출발!', cat: '기타', size: 32,
    palette: { space: '#1b2550', star: '#ffe680', ring: '#f6c1e9', planet: '#b07ee8', flame: '#ff9f1c', flamey: '#ffe14d', red: '#e53945', body: '#f2f4f7', bodyd: '#c5ccd8', winf: '#8a96aa', win: '#5cc8ff' },
    draw(g) {
      g.fill('space');
      for (const [x, y, r] of [[10, 10, 1.9], [24, 26, 1.6], [12, 60, 1.9], [86, 58, 1.9], [70, 86, 1.6], [92, 82, 1.9], [60, 10, 1.6], [20, 88, 1.9], [80, 44, 1.5]]) g.circle(x, y, r, 'star');
      g.ellipse(78, 24, 21, 5, 'ring', -20);
      g.circle(78, 24, 11, 'planet');
      g.poly([32, 80, 42, 100, 52, 80], 'flame'); g.poly([37, 80, 42, 93, 47, 80], 'flamey');
      g.poly([30, 60, 17, 84, 31, 79], 'red'); g.poly([54, 60, 67, 84, 53, 79], 'red');
      g.ellipse(42, 52, 13, 31, 'body');
      g.clipEllipse(42, 52, 13, 31, () => { g.rect(47, 0, 20, 100, 'bodyd'); g.rect(0, 0, 100, 33, 'red'); });
      g.circle(42, 47, 7.5, 'winf'); g.circle(42, 47, 5, 'win');
      g.rect(39.5, 70, 5, 14, 'red');
    },
  },
  {
    id: 'cake', title: '생일 케이크', cat: '음식', size: 32,
    palette: { bg: '#fff6e6', table: '#e9c9a7', plate: '#cfd8dc', cake: '#f7c98b', pink: '#ff8fb1', cream: '#ffffff', berry: '#e53945', candle: '#7ec8f5', candle2: '#ffd54f', flame: '#ff9800' },
    draw(g) {
      g.fill('bg');
      g.rect(0, 84, 100, 16, 'table');
      g.ellipse(50, 85, 42, 6, 'plate');
      g.rect(18, 50, 64, 33, 'cake');
      g.rect(18, 64, 64, 5, 'pink');
      g.rect(38.5, 20, 5, 22, 'candle'); g.rect(56.5, 20, 5, 22, 'candle2');
      g.ellipse(41, 14, 3.2, 5.5, 'flame'); g.ellipse(59, 14, 3.2, 5.5, 'flame');
      g.rrect(15, 42, 70, 10, 4, 'cream');
      for (const [x, r] of [[22, 4.5], [34, 4], [46, 4.5], [58, 4], [70, 4.5], [79, 3.5]]) g.circle(x, 52, r, 'cream');
      g.circle(28, 40, 5, 'berry'); g.circle(50, 40, 5, 'berry'); g.circle(72, 40, 5, 'berry');
    },
  },
  {
    id: 'sunset', title: '노을 속 돛단배', cat: '풍경', size: 40,
    palette: { s5: '#7d4e8f', s4: '#c9628f', s3: '#f77f6e', s2: '#ffab5c', s1: '#ffd36b', sun: '#fff1a8', sea: '#2f4f8f', seal: '#4f74b8', refl: '#ffcf7a', hull: '#5a3a2a', mast: '#3a2a20', saild: '#e9dcc6', sail: '#fff8ec', bird: '#3b2b4a' },
    draw(g) {
      g.rect(0, 0, 100, 15, 's5'); g.rect(0, 15, 100, 14, 's4'); g.rect(0, 29, 100, 13, 's3');
      g.rect(0, 42, 100, 10, 's2'); g.rect(0, 52, 100, 11, 's1');
      g.circle(52, 63, 15, 'sun');
      g.rect(0, 63, 100, 37, 'sea');
      g.rect(40, 66, 24, 2.6, 'refl'); g.rect(44, 71, 16, 2.6, 'refl'); g.rect(47, 77, 10, 2.6, 'refl'); g.rect(49.5, 83, 5, 2.6, 'refl');
      for (const [x, y] of [[4, 74], [70, 72], [10, 88], [66, 86], [30, 94], [80, 96]]) g.line([x, y, x + 16, y], 2.6, 'seal');
      g.poly([12, 71, 44, 71, 39, 78, 17, 78], 'hull');
      g.line([28, 71, 28, 38], 2.6, 'mast');
      g.poly([30, 40, 30, 68, 45, 68], 'sail');
      g.poly([26, 45, 26, 68, 14, 68], 'saild');
      g.line([66, 28, 70, 31, 74, 28], 2.6, 'bird'); g.line([79, 21, 82, 23.5, 85, 21], 2.6, 'bird');
    },
  },
  {
    id: 'butterfly', title: '꽃밭의 나비', cat: '동물', size: 40,
    palette: { bg: '#d9f5d0', leaf: '#66bb6a', flower: '#ff80ab', fc: '#ffeb3b', w1: '#7e57c2', w2: '#42a5f5', spot: '#ffd54f', white: '#ffffff', body: '#3e2a1f' },
    draw(g) {
      g.fill('bg');
      for (const [x, y] of [[12, 88], [88, 86], [28, 96], [72, 97]]) {
        g.ellipse(x - 6, y + 4, 6, 2.8, 'leaf', 20);
        for (let i = 0; i < 5; i++) { const a = i * 72 * Math.PI / 180; g.circle(x + 5 * Math.cos(a), y + 5 * Math.sin(a), 3.6, 'flower'); }
        g.circle(x, y, 2.8, 'fc');
      }
      g.ellipse(31, 38, 21, 16, 'w1', -30); g.ellipse(69, 38, 21, 16, 'w1', 30);
      g.ellipse(36, 64, 14, 11, 'w2', 30); g.ellipse(64, 64, 14, 11, 'w2', -30);
      g.ellipse(32, 39, 11, 8, 'w2', -30); g.ellipse(68, 39, 11, 8, 'w2', 30);
      g.circle(30, 39, 4.5, 'spot'); g.circle(70, 39, 4.5, 'spot');
      g.circle(37, 66, 5, 'w1'); g.circle(63, 66, 5, 'w1');
      g.circle(37, 66, 2.6, 'spot'); g.circle(63, 66, 2.6, 'spot');
      g.circle(18, 28, 2.6, 'white'); g.circle(82, 28, 2.6, 'white');
      g.ellipse(50, 52, 4, 21, 'body'); g.circle(50, 30, 5, 'body');
      g.line([48, 27, 40, 14], 2.6, 'body'); g.line([52, 27, 60, 14], 2.6, 'body');
      g.circle(40, 14, 2.8, 'body'); g.circle(60, 14, 2.8, 'body');
    },
  },
  {
    id: 'whale', title: '물 뿜는 고래', cat: '동물', size: 40,
    palette: { sky: '#cdefff', sun: '#ffd54f', cloud: '#ffffff', sea: '#2b8fd1', seal: '#58b4ea', whale: '#3d5fa8', belly: '#cfe0f5', eye: '#1a1a2e', cheek: '#ff9eb5' },
    draw(g) {
      g.fill('sky');
      g.circle(86, 14, 8, 'sun');
      g.circle(14, 16, 5, 'cloud'); g.circle(21, 13, 7, 'cloud'); g.circle(28, 16, 5, 'cloud');
      g.circle(60, 12, 4, 'cloud'); g.circle(66, 10, 5.5, 'cloud'); g.circle(72, 12, 4, 'cloud');
      g.rect(0, 50, 100, 50, 'sea');
      g.line([4, 56, 20, 56], 2.6, 'seal'); g.line([80, 58, 96, 58], 2.6, 'seal');
      g.line([40, 44, 40, 32], 3, 'cloud');
      g.circle(33, 28, 4.5, 'cloud'); g.circle(40, 23, 5.5, 'cloud'); g.circle(47, 28, 4.5, 'cloud');
      g.poly([72, 56, 92, 36, 88, 54, 96, 66], 'whale');
      g.ellipse(46, 60, 32, 18, 'whale');
      g.clipEllipse(46, 60, 32, 18, () => g.ellipse(44, 75, 32, 10, 'belly'));
      g.ellipse(46, 70, 9, 4.2, 'whale', 25);
      g.circle(27, 56, 2.8, 'eye'); g.circle(24, 63, 3, 'cheek');
      g.rect(0, 76, 100, 24, 'sea');
      g.line([8, 84, 26, 84], 2.6, 'seal'); g.line([56, 90, 74, 90], 2.6, 'seal'); g.line([34, 80, 50, 80], 2.6, 'seal');
    },
  },
];
