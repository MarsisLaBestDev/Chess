// Rook Room upgrade: load after the main game script
const THEME = "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap');\n:root{--panel:#1d2b36;--soft:#273946;--accent:#5fd08a;--light:#eeeed2;--dark:#6f9a56}\nbody{background:#121c24;color:#eef4f3;font-family:Inter,system-ui,sans-serif}\nnav{position:sticky;top:0;z-index:20;padding:12px;background:#0d151bee;align-items:center;flex-wrap:wrap}\nnav strong{font-size:1.25rem;font-weight:800;margin-right:18px}\nnav a{background:none;transition:background .25s,transform .2s}\nnav a:hover{transform:translateY(-2px);background:var(--soft)}\nnav a.on{background:var(--accent);color:#08200f}\nmain#playView{display:grid;grid-template-columns:minmax(200px,290px) minmax(0,auto) minmax(250px,330px);gap:20px;align-items:start;justify-content:center}\n#wrap{width:min(100vw - 32px,640px,100vh - 180px);min-width:300px}\n#stage{position:relative;padding-left:20px}\n#eval{position:absolute;left:0;top:2px;bottom:2px;width:12px;border-radius:6px;overflow:hidden;background:#05080a}\n#eval i{position:absolute;left:0;right:0;bottom:0;height:50%;background:#f4f4ea;transition:height .8s cubic-bezier(.3,1.4,.5,1)}\n#eval.flip i{bottom:auto;top:0}\naside,.card,#profile,#settings{background:var(--panel);border-radius:14px;padding:16px;animation:rise .45s both}\naside{width:auto;align-self:stretch}\n.card{margin-bottom:14px}\nh2,h3,.title{font-size:1.05rem;font-weight:800;margin:0 0 10px}\n#settings{max-width:640px;margin:16px auto}\nbutton{background:var(--accent);box-shadow:0 3px 0 #2c8a50;transition:transform .12s,filter .2s;position:relative;overflow:hidden}\nbutton:hover:enabled{filter:brightness(1.1);transform:translateY(-2px)}\nbutton:active:enabled{transform:translateY(3px);box-shadow:none}\nbutton::after{content:\"\";position:absolute;inset:0;background:linear-gradient(110deg,#0000 35%,#fff7 50%,#0000 65%);transform:translateX(-120%);transition:transform .5s}\nbutton:hover::after{transform:translateX(120%)}\n#find{width:100%;font-size:1.2rem;padding:14px;margin:0 0 10px}\n#find.searching{animation:pulse .7s infinite alternate}\ninput,select{background:var(--soft);color:#fff;border:1px solid #ffffff22;border-radius:8px}\n.bar{font-weight:600}\n.clock{background:var(--panel);border-radius:8px;padding:4px 14px;transition:.3s}\n.clock.live{background:var(--accent);color:#08200f;transform:scale(1.1)}\n#log{max-height:340px;grid-auto-rows:min-content;row-gap:6px;margin-top:10px}\n#log span:nth-last-child(-n+1){animation:slide .4s}\n.stats div{background:var(--soft);border-radius:10px;padding:10px 2px;transition:transform .2s}\n.stats div:hover{transform:translateY(-4px)}\n#mini{grid-template-columns:repeat(3,1fr);margin:10px 0 0}\n#tally div{display:grid;grid-template-columns:24px 1fr auto;gap:8px;align-items:center;padding:4px 0;text-transform:capitalize}\n#tally .badge,#log .badge{position:static;animation:none;width:20px}\n#tip{min-height:4.5em;line-height:1.5;margin:0}\n#tip.swap{animation:slide .5s}\n#recent{list-style:none;padding:0}\n#recent li{padding:8px 12px;margin-bottom:6px;background:var(--soft);border-radius:8px;border-left:5px solid #999}\n#recent li.win{border-color:var(--accent)}\n#recent li.loss{border-color:#e0667a}\n.swatches{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:18px}\n.swatches button{background:var(--soft);color:#fff;box-shadow:none;border:2px solid transparent;margin:0}\n.swatches button.on{border-color:var(--accent)}\n.swatches i{display:block;width:64px;height:32px;margin-bottom:4px;border-radius:5px}\n#preview{display:flex;width:max-content;margin-bottom:18px;border-radius:8px;overflow:hidden}\n#preview span{width:56px;height:56px;background:var(--light)}\n#preview span:nth-child(even){background:var(--dark)}\n#preview img{width:100%}\n#board .white-1e1d7{background-color:var(--light);color:var(--dark);transition:background-color .5s}\n#board .black-3c85d{background-color:var(--dark);color:var(--light);transition:background-color .5s}\n#board [data-square].check{background-color:#d9534f;animation:pulse .5s 4 alternate}\n#board .ghost img{visibility:hidden}\nimg[data-piece],.fx,#preview img{filter:var(--finish,none)}\n.fx{position:absolute;z-index:40;pointer-events:none}\n.spark{position:absolute;z-index:41;width:9px;height:9px;border-radius:2px;pointer-events:none}\n#banner{position:fixed;left:50%;top:42%;z-index:50;pointer-events:none;font-size:clamp(2rem,7vw,4.5rem);font-weight:800;white-space:nowrap;text-shadow:0 6px 24px #000,0 0 30px var(--accent);opacity:0;transform:translate(-50%,-50%)}\nbody::before{content:\"\";position:fixed;inset:0;pointer-events:none;z-index:30;box-shadow:inset 0 0 180px 60px #000;opacity:0;transition:opacity .4s}\nbody.slowmo::before{opacity:1}\n.float{position:fixed;bottom:-90px;z-index:-1;color:#ffffff0d;animation:float linear infinite!important}\n@keyframes float{to{transform:translateY(-120vh) rotate(360deg)}}\n@keyframes rise{from{opacity:0;transform:translateY(20px)}}\n@keyframes slide{from{opacity:0;transform:translateX(-18px)}}\n@keyframes pulse{to{filter:brightness(1.35)}}\n@media(max-width:1000px){main#playView{grid-template-columns:minmax(0,640px)}#wrap{order:-2;justify-self:center}aside{order:-1}}\n@media(prefers-reduced-motion:reduce){.float,.card,aside{animation:none!important}}\n";
const LEFT = "<div>\n  <div class=\"card\"><h3 id=\"meName\"></h3><div class=\"stats\" id=\"mini\"></div></div>\n  <div class=\"card\"><h3>Your move quality</h3><div id=\"tally\"></div></div>\n  <div class=\"card\"><h3>Tip</h3><p id=\"tip\"></p></div>\n</div>\n";
const SETTINGS = "<section id=\"settings\" hidden>\n  <h2>Board colors</h2><div class=\"swatches\" data-key=\"colors\"></div>\n  <h2>Piece set</h2><div class=\"swatches\" data-key=\"set\"></div>\n  <h2>Piece finish</h2><div class=\"swatches\" data-key=\"finish\"></div>\n  <div id=\"preview\"></div>\n  <h2>Slow-motion captures</h2><div class=\"swatches\" data-key=\"cine\"></div>\n  <h2>Sound</h2><div class=\"swatches\" data-key=\"sound\"></div>\n</section>\n<div id=\"banner\" aria-live=\"polite\"></div>\n";
const COLORS = {Green:['#eeeed2','#6f9a56'], Wood:['#f0d9b5','#b58863'], Ocean:['#dee8ef','#5b87a8'], Grape:['#ece4f4','#8467a8'], Slate:['#d5dbe0','#66737f'], Candy:['#ffe3ec','#d9779b']};
const FINISH = {Normal:'none', Gold:'sepia(1) saturate(3.5) hue-rotate(-10deg)', Neon:'drop-shadow(0 0 5px #3df5e0)', Frost:'sepia(1) hue-rotate(170deg) saturate(2.5)'};
const OPTIONS = {colors: Object.keys(COLORS), set: {wikipedia:'Classic', cburnett:'Modern', merida:'Merida', fantasy:'Fantasy', pixel:'Pixel'}, finish: Object.keys(FINISH),
  cine: {good:'Good moves and better', great:'Best and brilliant only', off:'Off'}, sound: {on:'On', off:'Off'}};
let cfg = {colors:'Green', set:'wikipedia', finish:'Normal', cine:'good', sound:'on'};
try { Object.assign(cfg, JSON.parse(localStorage.getItem('settings'))); } catch (e) {}
const classic = p => `https://chessboardjs.com/img/chesspieces/wikipedia/${p}.png`;
const pieceUrl = p => cfg.set === 'wikipedia' ? classic(p) : `https://lichess1.org/assets/piece/${cfg.set}/${p}.svg`;
moved = function () {
  sel = null;
  const m = game.history({verbose: true}).pop();
  beep(game.in_check() ? 660 : m && m.captured ? 180 : 330);
  if (m) {
    board.position(game.fen(), !m.captured);
    analyse();
    cinema(m, game.history().length - 1, queue, round);
  }
  if (!gameRef && game.game_over()) finish(game.in_checkmate() ? (game.turn() === me ? 0 : 1) : 0.5);
  render();
}
function route2() {
  const page = ['#account', '#settings'].includes(location.hash) ? location.hash : '#play';
  $('#profile').prop('hidden', page !== '#account');
  $('#settings').prop('hidden', page !== '#settings');
  $('#playView').prop('hidden', page !== '#play');
  $('nav a').removeClass('on').filter(`[href="${page}"]`).addClass('on');
  if (page === '#account') drawProfile();
  if (page === '#play') { board.resize(); render(); }
}
// ---- Slow-motion captures and banners ----
let busy = 0;
const wait = ms => new Promise(r => setTimeout(r, ms));
function toast(text) {
  const at = s => 'translate(-50%,-50%) scale(' + s + ')';
  $('#banner').text(text)[0].animate([{opacity:0, transform:at(3)}, {opacity:1, transform:at(1), offset:.15},
    {opacity:1, transform:at(1.08), offset:.8}, {opacity:0, transform:at(1.3)}], 1600);
}
function sparks(x, y, color) {
  for (let i = 0; i < 22; i++) {
    const d = $('<div class="spark">').css({left:x, top:y, background: i % 2 ? color : '#fff'}).appendTo('body')[0];
    const a = i / 22 * 6.283, r = 50 + Math.random() * 80;
    d.animate([{transform:'none', opacity:1}, {transform:`translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) rotate(400deg) scale(0)`, opacity:0}],
      {duration:800, easing:'ease-out'}).onfinish = () => d.remove();
  }
}
async function cinema(m, ply, graded, id) {
  if (!m.captured || cfg.cine === 'off') { if (m.captured) board.position(game.fen(), false); return; }
  const el = s => document.querySelector('#board [data-square="' + s + '"]');
  const vs = m.flags.includes('e') ? m.to[0] + m.from[1] : m.to;
  const box = s => el(s).getBoundingClientRect();
  const a = box(m.from), b = box(m.to), v = box(vs), made = [];
  if (!a.width) return;
  const fx = (r, code) => {
    const i = new Image();
    i.className = 'fx'; i.dataset.p = code; i.src = pieceUrl(code);
    Object.assign(i.style, {left: r.left + scrollX + 'px', top: r.top + scrollY + 'px', width: r.width + 'px'});
    document.body.append(i); made.push(i); return i;
  };
  busy++;
  const victim = fx(v, (m.color === 'w' ? 'b' : 'w') + m.captured.toUpperCase());
  const hero = fx(a, m.color + m.piece.toUpperCase());
  el(m.to).classList.add('ghost');
  const dx = b.left - a.left, dy = b.top - a.top;
  const at = (f, lift, turn, size) => `translate(${dx * f}px,${dy * f - lift}px) rotate(${turn}deg) scale(${size})`;
  try {
    await Promise.race([graded, wait(2000)]);
    const tag = tags[ply], good = cfg.cine === 'good' ? ['brilliant','best','good'] : ['brilliant','best'];
    if (id !== round) return;
    if (!good.includes(tag)) {
      await hero.animate([{transform: at(0,0,0,1)}, {transform: at(1,0,0,1)}], {duration:280, easing:'ease-in', fill:'forwards'}).finished;
      return;
    }
    const color = TAGS[tag][0];
    const path = [{transform: at(0,0,0,1)}, {transform: at(.35,40,540,2.2), offset:.4}, {transform: at(.75,30,900,2), offset:.8}, {transform: at(1,0,1080,1)}];
    const time = {duration:2400, easing:'cubic-bezier(.4,.1,.4,1)', fill:'both'};
    $('body').addClass('slowmo');
    toast(tag[0].toUpperCase() + tag.slice(1) + (tag === 'brilliant' ? '!!' : '!'));
    beep(110);
    for (let i = 1; i < 4; i++) {
      const trail = fx(a, m.color + m.piece.toUpperCase());
      trail.style.opacity = .4 / i;
      trail.animate(path, {...time, delay: i * 90});
    }
    hero.style.zIndex = 42;
    await hero.animate(path, time).finished;
    beep(880);
    sparks(b.left + scrollX + b.width / 2, b.top + scrollY + b.height / 2, color);
    victim.animate([{transform:'none', opacity:1}, {transform:`translate(${dx < 0 ? -140 : 140}px,-120px) rotate(720deg) scale(.2)`, opacity:0}], {duration:700, easing:'ease-out', fill:'forwards'});
    victim.style.zIndex = 43;
    $('#wrap')[0].animate({transform:['none','translate(-9px,4px)','translate(8px,-5px)','translate(-4px,2px)','none']}, 350);
    await wait(750);
  } finally {
    made.forEach(i => i.remove());
    el(m.to).classList.remove('ghost');
    $('body').removeClass('slowmo');
    busy--;
  }
}

// ---- Settings ----
function applySettings() {
  const root = document.documentElement.style, c = COLORS[cfg.colors] || COLORS.Green;
  root.setProperty('--light', c[0]);
  root.setProperty('--dark', c[1]);
  root.setProperty('--finish', FINISH[cfg.finish]);
  $('#preview').empty().append(['wK','bQ','wN','bB','wR','bP'].map(p => $('<span>').append($('<img>').attr({'data-p': p, src: pieceUrl(p), alt: p}))));
  $('.swatches').each(function () {
    const key = this.dataset.key, opts = OPTIONS[key];
    $(this).empty().append(Object.entries(opts).map(([k, label]) => {
      const value = Array.isArray(opts) ? label : k;
      const btn = $('<button>').text(label).toggleClass('on', cfg[key] === value).on('click', () => {
        cfg[key] = value;
        try { localStorage.setItem('settings', JSON.stringify(cfg)); } catch (e) {}
        applySettings();
        if (key === 'set') { board.position(game.fen(), false); highlight(); }
      });
      if (key === 'colors') btn.prepend($('<i>').css('background', `linear-gradient(90deg,${COLORS[value][0]} 50%,${COLORS[value][1]} 50%)`));
      return btn;
    }));
  });
}

const TIPS = ['Control the center early with your pawns and knights.', 'Castle before you start an attack.', 'Before each move, check what your opponent is threatening.', 'Rooks are strongest on open files.', 'In the endgame, bring your king forward.'];
let tipAt = 0;
function nextTip() {
  const t = $('#tip').removeClass('swap').text(TIPS[tipAt++ % TIPS.length])[0];
  void t.offsetWidth;
  t.classList.add('swap');
}
setInterval(nextTip, 8000);
for (let i = 0; i < 12; i++) $('<span class="float">').text('♜♞♝♛♚♟'[i % 6] + '\uFE0E')
  .css({left: i * 8.5 + '%', fontSize: 30 + i * 17 % 50, animationDuration: 18 + i * 7 % 20 + 's', animationDelay: -i * 3 + 's'}).appendTo('body');



// ---- Hook into the existing game ----
document.querySelectorAll('style')[1].remove();
$('<style>').text(THEME).appendTo('head');
$('nav').append('<a href="#settings">Settings</a>');
$('#playView').prepend(LEFT);
$('#board').wrap('<div id="stage"></div>').before('<div id="eval" title="Who is ahead"><i></i></div>');
$('#profile').before(SETTINGS);
function reskin() {
  document.querySelectorAll('img[data-piece]:not([data-fail])').forEach(i => {
    const url = pieceUrl(i.dataset.piece);
    if (i.getAttribute('src') !== url) i.src = url;
  });
}
new MutationObserver(reskin).observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ['src']});
// If an extra piece set can't load, fall back to the classic pieces
document.addEventListener('error', e => {
  const t = e.target, p = t.dataset && (t.dataset.piece || t.dataset.p);
  if (p && t.src !== classic(p)) { t.dataset.fail = 1; t.src = classic(p); }
}, true);
const old = {tryMove, beep, finish, botMove, drawClocks, render, reset, evaluate};
tryMove = (from, to) => !busy && old.tryMove(from, to);
beep = f => { if (cfg.sound === 'on') old.beep(f); };
finish = r => { const was = playing; old.finish(r); if (was) toast(r === 1 ? 'You win!' : r === 0 ? 'You lost' : 'Draw'); };
botMove = () => { if (busy) botTimer = setTimeout(botMove, 400); else old.botMove(); };
drawClocks = () => {
  old.drawClocks();
  const mine = game.turn() === (board.orientation() === 'white' ? 'w' : 'b');
  $('.clock').removeClass('live');
  if (playing) $(mine ? '#clockBottom' : '#clockTop').addClass('live');
};
setInterval(() => { if (busy && playing && !over() && game.history().length) clocks[game.turn()] += 0.2; }, 200);
evaluate = fen => old.evaluate(fen).then(r => {
  const white = fen.split(' ')[1] === 'w' ? r.cp : -r.cp;
  if (fen === game.fen()) $('#eval i').css('height', 50 + 50 * Math.tanh(white / 500) + '%');
  return r;
});
reset = () => { $('#eval i').css('height', '50%'); old.reset(); };
render = () => {
  old.render();
  $('#eval').toggleClass('flip', me === 'b');
  $('#meName').text(prof.name + ', ' + elo);
  $('#mini').html(`<div><b>${prof.w}</b>Wins</div><div><b>${prof.l}</b>Losses</div><div><b>${prof.d}</b>Draws</div>`);
  $('#tally').html(Object.keys(TAGS).map(t => `<div>${badge(t)}<span>${t}</span><b>${tags.filter((x, i) => x === t && i % 2 === (me === 'w' ? 0 : 1)).length}</b></div>`).join(''));
};
$(window).on('hashchange', route2);
route2();
applySettings();
nextTip();
