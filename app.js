// MuseFrame Agent v2 — Component-Scoped Renderer, MVU Radar Chart, Ambient Particle Engine & Surgical Patch Stack

const WORKS = {
  cyber: {
    id: 'KL-09',
    emblem: 'KL',
    title: '霓虹九龙：雨夜义体档案',
    subtitle: 'CASE // KL-09 · 赛博悬疑 · MVU 实时状态同步',
    genre: '赛博朋克战术推理 / 状态驱动互动剧',
    charName: '林烬 · 义体法医',
    charRole: '九龙城寨 B4 层 · 临时行动干员',
    affinity: 4,
    affinityLabel: '信赖度 82%',
    weather: '酸雨 23:42',
    threat: '警戒等级：ORANGE',
    bg: './assets/cyber_bg.jpg',
    portrait: './assets/cyber_char.jpg',
    radarLabels: ['理智', '黑客', '格斗', '潜行', '交涉'],
    radarValues: [42, 88, 74, 81, 65],
    stats: [
      { id: 'sanity', label: '神经理智 SAN', value: 42, max: 100, color: '#f6540e' },
      { id: 'hp', label: '生命体征 VIT', value: 78, max: 100, color: '#46c47c' },
      { id: 'sync', label: '义体同步 SYNC', value: 64, max: 100, color: '#4aabea' },
      { id: 'credit', label: '黑市信用 CRED', value: 85, max: 100, color: '#f1c644' },
    ],
    inventory: ['加密神经核 #09', 'EMP 干扰雷 ×1', '旧式左轮 (4发)', '神经冷却剂 ×2', '九龙黑卡'],
    dialogues: [
      {
        speaker: '全息通讯 · 沈岚',
        meta: 'CH-256 // ENCRYPTED // 00:41',
        text: '「别碰那颗还在跳动的记忆核，林烬。城防局的重型无人机三分钟前已经封锁了 B4 层电梯井——如果你现在强行接入，你的神经理智会立刻跌穿警戒线。」',
      },
      {
        speaker: '战术态势感知',
        meta: 'ENV-SCAN // THREAT APPROACHING',
        text: '酸雨顺着诊所玻璃滑落，卷帘门外传来液压足落地的沉重闷响。桌上的加密神经核泛起幽蓝电弧，留给你的窗口期不足九十秒。',
      },
    ],
    choices: [
      { text: '强行接入脑机接口读取核心记忆', tag: 'SAN -14 / 关键线索', effect: { sanity: -14, sync: +12 }, radarDelta: [ -12, +8, 0, 0, 0 ], reply: '高压电流穿透视神经，你在雪花噪点中截获了幕后财团的真实代号——『白昼协议』！' },
      { text: '引爆 EMP 干扰雷并从通风竖井脱身', tag: '稳健撤离 / 消耗道具', effect: { hp: +6, sync: -10 }, radarDelta: [ 0, 0, +4, +9, 0 ], reply: '蓝白电弧瞬间瘫痪门外巡逻机，你顺着锈蚀管道悄无声息滑入九龙地下暗河。' },
      { text: '先注射神经冷却剂稳住同步率', tag: 'SAN +14 / 稳定状态', effect: { sanity: +14, sync: -14 }, radarDelta: [ +12, 0, 0, 0, +4 ], reply: '冰凉的抑制液顺着颈动脉流遍全身，战术目镜重新锁定清晰视野。' },
    ],
  },
  xianxia: {
    id: 'QL-14',
    emblem: '问道',
    title: '青峦问剑：云海问道录',
    subtitle: '宋韵青绿修仙 · 灵脉推演与道心抉择',
    genre: '东方仙侠 / 境界养成与分支叙事',
    charName: '沈清璃 · 剑阁亲传',
    charRole: '青峦剑冢 · 筑基巅峰剑修',
    affinity: 5,
    affinityLabel: '契合度 94%',
    weather: '亥时初 · 云海翻涌',
    threat: '灵气潮汐：乙上',
    bg: './assets/xianxia_bg.jpg',
    portrait: './assets/xianxia_char.jpg',
    radarLabels: ['剑意', '真元', '道心', '身法', '机缘'],
    radarValues: [86, 84, 68, 79, 73],
    stats: [
      { id: 'sword', label: '剑意共鸣', value: 52, max: 100, color: '#a82e25' },
      { id: 'qi', label: '丹田真元', value: 84, max: 100, color: '#1b6b68' },
      { id: 'mind', label: '道心澄明', value: 68, max: 100, color: '#b47b2b' },
      { id: 'karma', label: '宗门声望', value: 74, max: 100, color: '#475569' },
    ],
    inventory: ['青霜断剑', '寒玉清心佩', '太清吐纳残卷', '百年石钟乳 ×1'],
    dialogues: [
      {
        speaker: '沈清璃 · 拂袖按剑',
        meta: '青峦古亭 · 剑意初鸣',
        text: '「三百年未鸣的青霜剑竟在你袖中震颤，这既是机缘，也是劫数。今夜云海灵潮倒灌，你若敢借此叩开筑基关隘，成则一步登天，败则经脉尽碎。」',
      },
      {
        speaker: '天地异象',
        meta: '灵脉感知 · 劫云汇聚',
        text: '松涛骤止，金色云海之上悬起一道青色剑虹。腰间佩剑发出清越龙吟，静候你的决断。',
      },
    ],
    choices: [
      { text: '拔出青霜断剑，引灵潮入体破境', tag: '剑意 +20 / 高风险', effect: { sword: +20, qi: -14 }, radarDelta: [ +14, -8, 0, 0, +6 ], reply: '万道青光汇聚剑锋，你强行稳住经脉，剑意一举踏入『剑心通明』之境！' },
      { text: '取出寒玉清心佩，稳守道心观潮', tag: '道心 +16 / 稳健', effect: { mind: +16, qi: +8 }, radarDelta: [ 0, +6, +12, 0, 0 ], reply: '寒玉微凉，灵潮如春雨润物汇入丹田，道基愈发澄澈稳固。' },
      { text: '执剑礼向清璃请教剑冢三百年旧事', tag: '声望 +12 / 隐藏线', effect: { karma: +12, mind: +6 }, radarDelta: [ 0, 0, +4, 0, +10 ], reply: '沈清璃眸光微动，玉指轻点剑柄，为你揭开剑阁尘封三百年的秘辛。' },
    ],
  },
  occult: {
    id: 'LDN-26',
    emblem: 'XIX',
    title: '重返雾都：1926 秘仪档案',
    subtitle: 'ACT XIV · LONDON · 神秘学推演与理智档案',
    genre: '复古电影感神秘学 / 维多利亚调查 RPG',
    charName: '伊芙琳 · 秘仪学者',
    charRole: '伦敦雨夜书斋 · 星象钟表匠',
    affinity: 4,
    affinityLabel: '信任度 78%',
    weather: '伦敦浓雾 · 22:15',
    threat: '异常指数：IV 级',
    bg: './assets/occult_bg.jpg',
    portrait: './assets/occult_char.jpg',
    radarLabels: ['神秘', '洞察', '意志', '学识', '优雅'],
    radarValues: [91, 82, 63, 89, 85],
    stats: [
      { id: 'will', label: '理智防线 SANITY', value: 58, max: 100, color: '#c9a24b' },
      { id: 'arcana', label: '秘仪共鸣 ARCANA', value: 86, max: 100, color: '#2b8a78' },
      { id: 'clue', label: '档案解析 CLUES', value: 71, max: 100, color: '#b45309' },
      { id: 'favor', label: '绅士会声望 REP', value: 64, max: 100, color: '#7c3aed' },
    ],
    inventory: ['黄铜袖珍星盘', '火漆密信（未拆）', '1926 银怀表', '星象羊皮残页 ×3'],
    dialogues: [
      {
        speaker: '伊芙琳 · 执星盘低语',
        meta: 'ARCHIVE #1926 // CANDLELIGHT',
        text: '「听见窗外的钟声了吗？大本钟刚刚敲响了第十三下。如果你现在转动这枚黄铜星盘的逆时针刻度，整条泰晤士河的雨滴都会为我们停滞三分钟。」',
      },
      {
        speaker: '异常观测记录',
        meta: 'ARCANE METER // RESONATING',
        text: '书桌上的烛火忽然拉长成琥珀色细线，古老羊皮卷轴自行展开，浮现出三道指向不同命运的星象支路。',
      },
    ],
    choices: [
      { text: '逆时针拨动黄铜星盘，冻结雨夜时间', tag: '秘仪 +14 / 理智 -12', effect: { arcana: +14, will: -12 }, radarDelta: [ +10, +5, -8, 0, 0 ], reply: '齿轮发出清脆咬合声，窗外雨滴悬停在半空，你捕捉到了潜伏在雾中的银色剪影！' },
      { text: '借烛光拆开火漆密信，核对星象坐标', tag: '线索 +18 / 稳妥', effect: { clue: +18, will: +6 }, radarDelta: [ 0, +10, +4, +8, 0 ], reply: '密信中夹着一张 1899 年天文台手绘星图，直指伦敦塔地下的秘密回廊。' },
      { text: '先以红茶稳住心神，试探伊芙琳的真实来意', tag: '理智 +14 / 好感提升', effect: { will: +14, favor: +10 }, radarDelta: [ 0, +4, +10, 0, +8 ], reply: '伊芙琳唇角微扬，轻轻合上怀表，终于向你透露了钟表匠协会的真正委托。' },
    ],
  },
};

const REGION_FOR_KEY = {
  layout: 'reg-layout',
  portraitRound: 'reg-portrait',
  portraitGlow: 'reg-portrait',
  hideHeaderTags: 'reg-header',
  statPulse: 'reg-mvu',
  statCompact: 'reg-mvu',
  showRadar: 'reg-mvu',
  dialogueLarge: 'reg-dialogue',
  dialogueGold: 'reg-dialogue',
  choicesTwoCol: 'reg-choices',
  particlesOn: 'reg-header',
};

const REGION_LABELS = {
  'reg-header': '顶部章回栏',
  'reg-portrait': '角色立绘卡',
  'reg-mvu': 'MVU状态抽屉',
  'reg-dialogue': '剧情对白流',
  'reg-choices': '交互选项组',
  'reg-layout': '整体布局壳',
};

let currentWorkKey = 'cyber';
let data = clone(WORKS.cyber);
let theme = 'arknights';
let viewport = 'desktop';
let turnNo = 14;
let stressActive = false;

let uiState = {
  layout: 'tactical',
  portraitRound: false,
  portraitGlow: false,
  hideHeaderTags: false,
  statPulse: false,
  statCompact: false,
  showRadar: true,
  dialogueLarge: false,
  dialogueGold: false,
  choicesTwoCol: false,
  particlesOn: true,
};

let undoStack = [];
let redoStack = [];
let renderCounts = {
  'reg-header': 0,
  'reg-portrait': 0,
  'reg-mvu': 0,
  'reg-dialogue': 0,
  'reg-choices': 0,
  'reg-layout': 0,
};

function clone(o) { return JSON.parse(JSON.stringify(o)); }

/* ==================== ISOLATED REGION RENDERERS ==================== */
function bumpRegion(id, flash = false) {
  renderCounts[id] = (renderCounts[id] || 0) + 1;
  renderInvTable(flash ? id : null);
  if (flash) {
    const el = document.getElementById(id);
    if (el) {
      el.classList.remove('patched-flash');
      void el.offsetWidth;
      el.classList.add('patched-flash');
    }
  }
}

function renderHeader(flash = false) {
  const el = document.getElementById('reg-header');
  el.innerHTML = `
    <div class="g-title-group">
      <div class="g-emblem">${data.emblem || 'UI'}</div>
      <div style="min-width:0;">
        <div class="g-title">${data.title}</div>
        <div class="g-sub">${data.subtitle}</div>
      </div>
    </div>
    <div class="g-badges" style="display:${uiState.hideHeaderTags ? 'none' : 'flex'}">
      <span class="g-badge" title="${data.weather}">${data.weather}</span>
      <span class="g-badge" title="${data.threat}">${data.threat}</span>
    </div>
  `;
  bumpRegion('reg-header', flash);
}

function renderPortrait(flash = false) {
  const el = document.getElementById('reg-portrait');
  const hearts = '♥'.repeat(data.affinity || 4) + '♡'.repeat(Math.max(0, 5 - (data.affinity || 4)));
  el.innerHTML = `
    <div class="portrait-img-wrap ${uiState.portraitRound ? 'round' : ''} ${uiState.portraitGlow ? 'glow' : ''}">
      <img src="${data.portrait}" alt="${data.charName}" />
    </div>
    <div class="portrait-info">
      <div class="portrait-name">${data.charName}</div>
      <div class="portrait-role">${data.charRole}</div>
      <div class="affinity-row">
        <span style="color:#f43f5e;letter-spacing:1px;">${hearts}</span>
        <span style="opacity:0.82;">${data.affinityLabel || '信赖中'}</span>
      </div>
    </div>
  `;
  bumpRegion('reg-portrait', flash);
}

function buildRadarSvg(labels, values) {
  const cx = 54, cy = 54, R = 36;
  const accent = theme === 'xianxia' ? '#1b6b68' : theme === 'occult' ? '#e2bc59' : '#4aabea';
  const gridColor = theme === 'xianxia' ? 'rgba(25,69,71,0.22)' : 'rgba(255,255,255,0.18)';
  const labelColor = theme === 'xianxia' ? '#3c2e1f' : '#e2e8f0';
  const n = Math.min(labels.length, values.length);
  const pt = (i, frac) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return [cx + Math.cos(a) * R * frac, cy + Math.sin(a) * R * frac];
  };
  const rings = [0.35, 0.7, 1.0].map(f => {
    const pts = Array.from({ length: n }, (_, i) => pt(i, f).map(v => v.toFixed(1)).join(',')).join(' ');
    return `<polygon points="${pts}" fill="none" stroke="${gridColor}" stroke-width="0.9"/>`;
  }).join('');
  const poly = Array.from({ length: n }, (_, i) => pt(i, Math.max(0.1, Math.min(1, values[i] / 100))).map(v => v.toFixed(1)).join(',')).join(' ');
  const lbls = Array.from({ length: n }, (_, i) => {
    const [x, y] = pt(i, 1.28);
    return `<text x="${x.toFixed(1)}" y="${(y + 3).toFixed(1)}" font-size="8.5" fill="${labelColor}" text-anchor="middle">${labels[i]}</text>`;
  }).join('');
  return `<svg width="108" height="108" viewBox="0 0 108 108" style="flex-shrink:0;">
    ${rings}
    <polygon points="${poly}" fill="${accent}" fill-opacity="0.32" stroke="${accent}" stroke-width="1.6"/>
    ${lbls}
  </svg>`;
}

function renderMvu(flash = false) {
  const el = document.getElementById('reg-mvu');
  const firstStat = data.stats[0];
  const summaryBadge = firstStat ? `${firstStat.label.slice(0, 6)}: ${firstStat.value}/${firstStat.max}` : '';
  const statsHtml = data.stats.map((st, idx) => {
    const pct = Math.max(0, Math.min(100, (st.value / Math.max(1, st.max)) * 100));
    const pulse = uiState.statPulse && idx === 0;
    return `
      <div class="stat-item">
        <div class="stat-head">
          <span class="stat-name" title="${st.label}">${st.label}</span>
          <span class="stat-num">${st.value} / ${st.max}</span>
        </div>
        <div class="gauge-track">
          <div class="gauge-fill ${pulse ? 'pulse-alert' : ''}" style="width:${pct}%;background:${st.color};"></div>
        </div>
      </div>
    `;
  }).join('');

  const invHtml = data.inventory.map(it => `<span class="inv-tag" title="${it}">${it}</span>`).join('');
  const radarSvg = buildRadarSvg(data.radarLabels || ['A','B','C','D','E'], data.radarValues || [70,70,70,70,70]);

  el.innerHTML = `
    <summary>
      <span>MVU 状态仪 · 第 ${turnNo} 幕</span>
      <span style="opacity:0.75;font-size:10px;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${summaryBadge}</span>
    </summary>
    <div class="mvu-body">
      <div class="stat-grid ${uiState.statCompact ? 'compact' : ''}">${statsHtml}</div>
      <div class="radar-wrap ${uiState.showRadar ? '' : 'hidden'}">
        ${radarSvg}
        <div style="min-width:0;flex:1;">
          <div style="font-size:10px;font-weight:700;opacity:0.72;margin-bottom:5px;">随身线索 / 物品 (${data.inventory.length})</div>
          <div class="inv-wrap">${invHtml}</div>
        </div>
      </div>
      ${uiState.showRadar ? '' : `<div class="inv-wrap">${invHtml}</div>`}
    </div>
  `;
  bumpRegion('reg-mvu', flash);
}

function renderDialogue(flash = false) {
  const el = document.getElementById('reg-dialogue');
  el.innerHTML = data.dialogues.map(m => `
    <div class="msg-box ${uiState.dialogueLarge ? 'large-font' : ''} ${uiState.dialogueGold ? 'gold-frame' : ''}">
      <div class="msg-hdr">
        <span class="msg-speaker">${m.speaker}</span>
        <span class="msg-meta">${m.meta}</span>
      </div>
      <div>${m.text}</div>
    </div>
  `).join('');
  bumpRegion('reg-dialogue', flash);
}

function renderChoices(flash = false) {
  const el = document.getElementById('reg-choices');
  el.innerHTML = `
    <div class="choices-hdr">
      <span>交互抉择（实时驱动 MVU 数值与雷达图）</span>
      <span>点击即可试玩</span>
    </div>
    <div class="choices-grid ${uiState.choicesTwoCol ? 'two-col' : ''}">
      ${data.choices.map((c, i) => `
        <button class="g-choice" onclick="chooseOption(${i})">
          <span>${c.text}</span>
          <span class="g-choice-tag">${c.tag}</span>
        </button>
      `).join('')}
    </div>
  `;
  bumpRegion('reg-choices', flash);
}

function renderLayout(flash = false) {
  const stage = document.getElementById('gameStage');
  stage.className = `game-stage theme-${theme} layout-${uiState.layout}`;
  document.getElementById('cgBackdrop').style.backgroundImage = `url('${data.bg}')`;
  bumpRegion('reg-layout', flash);
}

function renderStudioChrome() {
  const tNames = { arknights: '明日战术·霓虹终端 (ak-ui)', xianxia: '青绿山水·宋韵卷轴', occult: '重返雾都·秘仪星盘' };
  const lNames = { tactical: '双栏战术仪表', cinema: '沉浸电影剧场', tavern: '酒馆楼层流' };
  const vp = viewport === 'mobile' ? '390×844 手机真机视口' : '桌面宽屏视口';
  document.getElementById('stageMeta').textContent = `${vp} · ${tNames[theme]} · ${lNames[uiState.layout]}`;
  document.getElementById('verBadge').textContent = `v${undoStack.length}`;
  document.getElementById('undoNum').textContent = undoStack.length;
  document.getElementById('btnUndo').disabled = undoStack.length === 0;
  document.getElementById('btnRedo').disabled = redoStack.length === 0;
  document.getElementById('stackLabel').textContent = `${undoStack.length} 步`;

  document.getElementById('agentAnalysis').innerHTML = `
    <div><strong>题材解析：</strong>${data.genre}</div>
    <div><strong>交互组件：</strong>立绘卡 + 折叠 MVU 状态仪 + 五维雷达 + 剧情流 + 分支选项</div>
    <div><strong>隔离策略：</strong>6 大区域独立渲染函数，局部修改零连带破版</div>
  `;

  document.querySelectorAll('#themeList .theme-opt').forEach(b => b.classList.toggle('active', b.dataset.t === theme));
  document.querySelectorAll('#layoutChips .pchip').forEach(b => b.classList.toggle('on', b.dataset.lay === uiState.layout));
  document.querySelectorAll('#patchChips .pchip').forEach(b => b.classList.toggle('on', !!uiState[b.dataset.key]));
}

function renderInvTable(hitId) {
  const tbl = document.getElementById('invTable');
  tbl.innerHTML = Object.entries(REGION_LABELS).map(([id, name]) => `
    <div class="inv-cell ${hitId === id ? 'hit' : ''}">
      <span>${name}</span><strong>r=${renderCounts[id]}</strong>
    </div>
  `).join('');
}

function renderAllFull() {
  renderLayout(false);
  renderHeader(false);
  renderPortrait(false);
  renderMvu(false);
  renderDialogue(false);
  renderChoices(false);
  renderStudioChrome();
}

/* ==================== SURGICAL PATCH ENGINE (RFC 6902) ==================== */
function dispatchRegion(regionId, flash = true) {
  if (regionId === 'reg-header') renderHeader(flash);
  else if (regionId === 'reg-portrait') renderPortrait(flash);
  else if (regionId === 'reg-mvu') renderMvu(flash);
  else if (regionId === 'reg-dialogue') renderDialogue(flash);
  else if (regionId === 'reg-choices') renderChoices(flash);
  else if (regionId === 'reg-layout') renderLayout(flash);
  renderStudioChrome();
}

function applyPatch(key, newVal, desc) {
  const prevVal = uiState[key];
  if (prevVal === newVal) return;
  uiState[key] = newVal;
  const region = REGION_FOR_KEY[key] || 'reg-layout';
  undoStack.push({ key, prevVal, newVal, desc, region, ts: new Date().toTimeString().slice(0, 8) });
  redoStack = [];
  dispatchRegion(region, true);
  renderDiffFeed();
}

function togglePatch(key, desc) {
  applyPatch(key, !uiState[key], desc);
}

function undoPatch() {
  if (!undoStack.length) return;
  const item = undoStack.pop();
  redoStack.push(item);
  uiState[item.key] = item.prevVal;
  dispatchRegion(item.region, true);
  renderDiffFeed(`↩ 已撤回：${item.desc}`);
}

function redoPatch() {
  if (!redoStack.length) return;
  const item = redoStack.pop();
  undoStack.push(item);
  uiState[item.key] = item.newVal;
  dispatchRegion(item.region, true);
  renderDiffFeed(`↪ 已重做：${item.desc}`);
}

function resetPatches() {
  undoStack = [];
  redoStack = [];
  uiState = {
    layout: 'tactical', portraitRound: false, portraitGlow: false, hideHeaderTags: false,
    statPulse: false, statCompact: false, showRadar: true, dialogueLarge: false,
    dialogueGold: false, choicesTwoCol: false, particlesOn: true,
  };
  renderAllFull();
  renderDiffFeed('🔄 已重置全部局部修改');
}

function renderDiffFeed(notice = null) {
  const box = document.getElementById('diffFeed');
  const rows = undoStack.slice().reverse().map((h, i) => `
    <div class="diff-entry">
      <div><strong>#${undoStack.length - i}</strong> ${h.desc}</div>
      <div><code>{"op":"replace","path":"/${h.region}/${h.key}","value":${JSON.stringify(h.newVal)}}</code></div>
      <div class="diff-sub">${h.ts} · 仅刷新 ${REGION_LABELS[h.region]}，其余 5 区零重绘</div>
    </div>
  `).join('');
  box.innerHTML = (notice ? `<div class="diff-entry" style="border-left-color:#f1c644;color:#fde68a;">${notice}</div>` : '') + (rows || '<div style="font-size:10.5px;color:var(--st-muted);">暂无局部修改记录。</div>');
}

function runNL() {
  const inp = document.getElementById('nlInput');
  const q = inp.value.trim();
  if (!q) return;
  inp.value = '';
  if (/撤回|撤销|undo/i.test(q)) return undoPatch();
  if (/重做|redo/i.test(q)) return redoPatch();
  if (/剧场|电影|全幅/.test(q)) return applyPatch('layout', 'cinema', `自然语言：「${q}」`);
  if (/酒馆|楼层/.test(q)) return applyPatch('layout', 'tavern', `自然语言：「${q}」`);
  if (/双栏|仪表/.test(q)) return applyPatch('layout', 'tactical', `自然语言：「${q}」`);
  if (/圆|头像/.test(q)) return togglePatch('portraitRound', `自然语言：「${q}」`);
  if (/辉光|发光/.test(q)) return togglePatch('portraitGlow', `自然语言：「${q}」`);
  if (/隐藏|角标|天气/.test(q)) return togglePatch('hideHeaderTags', `自然语言：「${q}」`);
  if (/脉冲|警示|红/.test(q)) return togglePatch('statPulse', `自然语言：「${q}」`);
  if (/紧凑|双列状态|网格/.test(q)) return togglePatch('statCompact', `自然语言：「${q}」`);
  if (/雷达/.test(q)) return togglePatch('showRadar', `自然语言：「${q}」`);
  if (/字号|大字|放大/.test(q)) return togglePatch('dialogueLarge', `自然语言：「${q}」`);
  if (/金边|鎏金|边框/.test(q)) return togglePatch('dialogueGold', `自然语言：「${q}」`);
  if (/双列|两列|选项/.test(q)) return togglePatch('choicesTwoCol', `自然语言：「${q}」`);
  if (/粒子|雨|特效/.test(q)) return togglePatch('particlesOn', `自然语言：「${q}」`);
  togglePatch('dialogueGold', `语义定位精修：「${q}」`);
}

/* ==================== PRESETS, VIEWPORT, STRESS, INTERACTION ==================== */
function loadPreset(key) {
  currentWorkKey = key;
  stressActive = false;
  data = clone(WORKS[key]);
  document.getElementById('jsonEditor').value = JSON.stringify(data, null, 2);
  document.getElementById('jsonMsg').textContent = `✓ 已载入：${data.title}`;
  document.getElementById('jsonMsg').style.color = '#6ee7b7';
  const themeMap = { cyber: 'arknights', xianxia: 'xianxia', occult: 'occult' };
  theme = themeMap[key] || 'arknights';
  renderAllFull();
}

function applyJsonInput() {
  try {
    const parsed = JSON.parse(document.getElementById('jsonEditor').value);
    if (!parsed.title || !Array.isArray(parsed.stats)) throw new Error('JSON 需包含 title 与 stats 数组');
    data = { ...clone(WORKS[currentWorkKey]), ...parsed };
    document.getElementById('jsonMsg').textContent = '✓ 解析成功，已同步渲染';
    document.getElementById('jsonMsg').style.color = '#6ee7b7';
    renderAllFull();
  } catch (e) {
    document.getElementById('jsonMsg').textContent = '✗ ' + e.message;
    document.getElementById('jsonMsg').style.color = '#fb7185';
  }
}

function setTheme(t) {
  theme = t;
  const bgMap = { arknights: './assets/cyber_bg.jpg', xianxia: './assets/xianxia_bg.jpg', occult: './assets/occult_bg.jpg' };
  const charMap = { arknights: './assets/cyber_char.jpg', xianxia: './assets/xianxia_char.jpg', occult: './assets/occult_char.jpg' };
  data.bg = bgMap[t];
  data.portrait = charMap[t];
  renderAllFull();
}

function setViewport(v) {
  viewport = v;
  document.getElementById('viewportFrame').classList.toggle('mobile', v === 'mobile');
  document.getElementById('btnDesktop').classList.toggle('active', v === 'desktop');
  document.getElementById('btnMobile').classList.toggle('active', v === 'mobile');
  renderStudioChrome();
}

function toggleStress() {
  stressActive = !stressActive;
  if (stressActive) {
    data.stats[0].label = '超长属性名极限防溢出校验·神经链路稳定性指标';
    data.stats[0].value = 99999; data.stats[0].max = 99999;
    data.stats[1].value = 2; data.stats[1].max = 100;
    data.inventory.push('极长道具名称测试：第三纪元高维观测者遗留秘仪核心组件-Mk.IX');
    data.weather = '极限数据防破版压测中 · 99999 极值校验';
  } else {
    data = clone(WORKS[currentWorkKey]);
    const bgMap = { arknights: './assets/cyber_bg.jpg', xianxia: './assets/xianxia_bg.jpg', occult: './assets/occult_bg.jpg' };
    const charMap = { arknights: './assets/cyber_char.jpg', xianxia: './assets/xianxia_char.jpg', occult: './assets/occult_char.jpg' };
    data.bg = bgMap[theme]; data.portrait = charMap[theme];
  }
  document.getElementById('jsonEditor').value = JSON.stringify(data, null, 2);
  renderHeader(true);
  renderMvu(true);
}

function chooseOption(idx) {
  const ch = data.choices[idx];
  if (!ch) return;
  turnNo++;
  if (ch.effect) {
    for (const [k, d] of Object.entries(ch.effect)) {
      const st = data.stats.find(s => s.id === k);
      if (st) st.value = Math.max(0, Math.min(st.max, st.value + d));
    }
  }
  if (ch.radarDelta && data.radarValues) {
    data.radarValues = data.radarValues.map((v, i) => Math.max(10, Math.min(100, v + (ch.radarDelta[i] || 0))));
  }
  data.dialogues = [
    data.dialogues[data.dialogues.length - 1],
    { speaker: `行动反馈 · 第 ${turnNo} 幕`, meta: 'MVU STAT_DATA SYNCED', text: ch.reply },
  ];
  document.getElementById('jsonEditor').value = JSON.stringify(data, null, 2);
  renderMvu(true);
  renderDialogue(true);
}

/* ==================== AMBIENT CANVAS PARTICLES ==================== */
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  const pts = Array.from({ length: 42 }, () => ({
    x: Math.random(), y: Math.random(), v: 0.3 + Math.random() * 0.9, s: 1 + Math.random() * 2.2, ph: Math.random() * 6.28,
  }));
  function tick() {
    const w = canvas.width = canvas.offsetWidth || 900;
    const h = canvas.height = canvas.offsetHeight || 680;
    ctx.clearRect(0, 0, w, h);
    if (uiState.particlesOn) {
      for (const p of pts) {
        p.ph += 0.02;
        if (theme === 'arknights') {
          p.y += 0.012 * p.v; p.x -= 0.002 * p.v;
          if (p.y > 1) { p.y = 0; p.x = Math.random(); }
          ctx.strokeStyle = 'rgba(74,171,234,0.28)';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x * w, p.y * h); ctx.lineTo(p.x * w - 4, p.y * h + 14); ctx.stroke();
        } else if (theme === 'xianxia') {
          p.y += 0.0018 * p.v; p.x += Math.sin(p.ph) * 0.0012;
          if (p.y > 1) { p.y = 0; p.x = Math.random(); }
          ctx.fillStyle = 'rgba(218,175,92,0.52)';
          ctx.beginPath(); ctx.ellipse(p.x * w, p.y * h, p.s * 1.6, p.s * 0.8, p.ph, 0, Math.PI * 2); ctx.fill();
        } else {
          p.y -= 0.0012 * p.v; p.x += Math.cos(p.ph) * 0.0008;
          if (p.y < 0) { p.y = 1; p.x = Math.random(); }
          ctx.fillStyle = 'rgba(244,214,133,0.45)';
          ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.s * 0.9, 0, Math.PI * 2); ctx.fill();
        }
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

/* ==================== BOOTSTRAP & URL PARAMS ==================== */
const qs = new URLSearchParams(location.search);
loadPreset(WORKS[qs.get('preset')] ? qs.get('preset') : 'cyber');
if (qs.get('theme')) setTheme(qs.get('theme'));
if (qs.get('layout')) applyPatch('layout', qs.get('layout'), `布局切换：${qs.get('layout')}`);
if (qs.get('patches')) {
  for (const k of qs.get('patches').split(',')) {
    if (k && k in uiState) togglePatch(k.trim(), `局部精修：${k.trim()}`);
  }
}
if (qs.get('stress') === '1') toggleStress();
if (qs.get('mobile') === '1') setViewport('mobile');
