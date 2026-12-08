/* An offline, read-only play visit to the player's current garden. */
function openHouseVisit({ art, plots, onClose } = {}) {
  if (!art || document.querySelector('.hv-dialog')) return;
  const previous = document.activeElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const styles = document.createElement('style');
  styles.textContent = `
.hv-dialog[open]{display:grid;grid-template-rows:auto minmax(0,1fr);position:fixed;inset:0;width:100%;height:100%;height:100dvh;max-width:none;max-height:none;box-sizing:border-box;margin:0;padding:0;border:0;border-radius:0;overflow:hidden;background:#f7f2e4;color:#254639;font-family:inherit;box-shadow:none}
.hv-dialog::backdrop{background:#243d31}.hv-head{position:relative;z-index:4;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px max(16px,env(safe-area-inset-right)) 10px max(16px,env(safe-area-inset-left));padding-top:max(10px,env(safe-area-inset-top));background:#fff9eb;border-bottom:2px solid #bcb18b}
.hv-head h2{margin:0;font:800 clamp(19px,3vw,28px)/1.25 inherit;font-size:clamp(19px,3vw,28px);line-height:1.25;color:#254639;letter-spacing:-.04em}.hv-head p{font:inherit;margin:2px 0 0;font-size:clamp(12px,1.6vw,16px);line-height:1.4;color:#526957}.hv-close{flex:none;min-height:44px;border:1.5px solid #a3ae91;border-radius:12px;padding:5px 14px;background:#edf0dd;color:#254c3c;font:inherit;font-size:15px;font-weight:750;cursor:pointer}.hv-close:focus-visible,.hv-piece:focus-visible,.hv-grass:focus-visible{outline:3px solid #174b4e;outline-offset:-3px;box-shadow:0 0 0 3px #fff9dc}
.hv-world{position:relative;isolation:isolate;overflow:hidden;min-height:0;background:#c3ce78;touch-action:manipulation;user-select:none}.hv-landscape,.hv-grass{position:absolute;inset:0;width:100%;height:100%}.hv-landscape{display:block;object-fit:cover;pointer-events:none}.hv-grass{border:0;border-radius:0;box-shadow:none;padding:0;background:transparent;cursor:crosshair}.hv-grass:focus-visible{outline-offset:-6px}
.hv-piece{position:absolute;display:block;margin:0;padding:0;min-width:44px;min-height:44px;border:0;background:transparent;box-shadow:none;border-radius:18%;cursor:pointer}.hv-piece img{position:absolute;max-width:none;max-height:none;display:block;pointer-events:none}.hv-shadow{position:absolute;transform:translate(-47%,-50%) rotate(-3deg);border-radius:50%;background:#58553855;filter:blur(2.5px);pointer-events:none}
.hv-guide{position:absolute;width:0;height:0;pointer-events:none}.hv-chick{position:absolute;left:0;bottom:-3px;translate:-50% 0;transform-origin:50% 96%;filter:drop-shadow(1px 2px 1px #58603860);line-height:1}.hv-chick img{display:block;width:100%;height:100%;object-fit:contain}.hv-guide[data-action=walk] .hv-chick{animation:hv-waddle .27s ease-in-out infinite alternate}.hv-guide[data-action=sniff] .hv-chick{animation:hv-sniff .56s ease-in-out 3}.hv-guide[data-action=sit] .hv-chick{transform:translateY(5%) scale(1.03,.84)}.hv-guide[data-action=read] .hv-chick{animation:hv-read .65s ease-in-out 3}.hv-guide[data-action=hop] .hv-chick{animation:hv-hop .42s ease-in-out 3}
.hv-say{position:absolute;z-index:210;width:max-content;max-width:min(265px,calc(100% - 16px));box-sizing:border-box;margin:0;padding:8px 13px;border:1.5px solid #aeb798;border-radius:16px 16px 16px 6px;box-shadow:0 2px 0 #7b815b55;background:#fffcef;color:#254437;font:inherit;font-size:clamp(14px,2.3vw,18px);font-weight:720;text-align:center;line-height:1.4;word-break:keep-all;pointer-events:none;transform:translate(-50%,-100%)}
.hv-token{position:absolute;display:block;top:-54%;left:43%;font:800 clamp(18px,4vw,34px)/1 system-ui;color:#ba6d41;transform:rotate(7deg);text-shadow:0 1px #ffefc8;animation:hv-token 1.5s ease-out forwards;pointer-events:none}.hv-guide[data-action=sit] .hv-token{color:#295f56}.hv-close:hover{background:#e5ebd1}
@keyframes hv-waddle{from{transform:rotate(-6deg) translateY(-4%)}to{transform:rotate(6deg) translateY(0)}}@keyframes hv-sniff{50%{transform:rotate(11deg) scale(.96,.96)}}@keyframes hv-read{50%{transform:rotate(-8deg)}}@keyframes hv-hop{50%{transform:translateY(-19%) rotate(5deg)}}@keyframes hv-token{0%{opacity:0;translate:0 6px}25%,78%{opacity:1}100%{opacity:0;translate:1px -18px}}
@media (max-width:430px){.hv-head{gap:6px}.hv-close{padding:5px 10px;font-size:14px}.hv-head p{max-width:225px}}@media (max-aspect-ratio:3/4){.hv-landscape{object-position:68% center}}@media(max-height:450px){.hv-head{padding-top:4px;padding-bottom:4px}.hv-head h2{font-size:19px}.hv-head p{font-size:12px}.hv-close{min-height:40px}}
.hv-guide[data-action=tiptoe] .hv-chick{animation:hv-tiptoe .48s ease-in-out 3}.hv-guide[data-action=wonder] .hv-chick{animation:hv-wonder .88s ease-in-out 2}.hv-guide[data-action=wonder] .hv-token{color:#bb8028;text-shadow:0 0 3px #fff3ac}
@keyframes hv-tiptoe{0%,100%{transform:rotate(0)}35%{transform:translate(3%,-5%) rotate(-7deg)}70%{transform:translate(7%,0) rotate(4deg)}}@keyframes hv-wonder{45%{transform:rotate(-10deg) translateY(-5%) scale(1,1.05)}}
@media(prefers-reduced-motion:reduce){.hv-dialog *, .hv-dialog *::before{animation:none!important;transition:none!important}.hv-token{display:none}}
`;
  const element = (name, cls, value) => {
    const node = document.createElement(name);
    node.className = cls;
    if (value) node.textContent = value;
    return node;
  };
  const makeImage = (source, cls) => {
    const img = element('img', cls);
    img.src = source;
    img.alt = '';
    img.draggable = false;
    return img;
  };
  const dialog = element('dialog','hv-dialog');
  dialog.setAttribute('aria-label','내 집 구경');
  const header = element('header','hv-head');
  const intro = element('div','');
  const instruction = element('p','','잔디나 물건을 눌러 꼬꼬와 놀아 봐.');
  intro.append(element('h2','','내 집 구경'), instruction);
  const closeButton = element('button','hv-close','공방으로 돌아가기');
  closeButton.type = 'button';
  header.append(intro,closeButton);
  const world = element('div','hv-world');
  if (art.meadow) world.append(makeImage(art.meadow,'hv-landscape'));
  const grass = element('button','hv-grass');
  grass.type = 'button';
  grass.setAttribute('aria-label','잔디밭 걷기. 방향키로 움직이거나 엔터로 산책하기');
  world.append(grass);
  const guide = element('div','hv-guide');
  const chick = element('div','hv-chick');
  guide.setAttribute('aria-hidden','true');
  if (art['chick-guide']) chick.append(makeImage(art['chick-guide'],''));
  guide.append(chick);
  const bubble = element('div','hv-say','우리 집에 놀러 왔구나!');
  bubble.setAttribute('role','status');
  bubble.setAttribute('aria-live','polite');
  world.append(guide,bubble);
  dialog.append(header,world);

  // Image coordinates and ground pivots from the exported sprites.
  const shapes = {
    'house-floor': [640,320,466.91,70,290,570,604,1],
    'house-walls': [640,320,466.91,70,132,570,604,1],
    'house-roof': [640,320,466.91,51,36,589,604,1],
    'house-roof-floral': [640,320,466.91,51,36,589,604,1],
    'flower-pot': [640,320,541.64,169,55,471,585,.37],
    'garden-bench': [384,192,280,20,39,364,345,.55],
    'mailbox': [640,320,515.8,167,55,473,585,.44],
    'rose-arch': [640,318.48,473.46,83,55,557,585,.70],
    'star-lantern': [640,342.66,564.65,130,55,510,585,.62]
  };
  const play = {
    'house-floor': ['마루에서 콩콩 뛰기','hop','♪','마루가 통통 울려!','여기서 한 번 더, 콩!'],
    'house-walls': ['문 두드리기','hop','♪','똑똑! 누구 계세요?','다음에는 살짝, 톡톡!'],
    'house-roof': ['집에 인사하기','hop','♡','다녀왔어, 우리 집!','문 앞이 참 포근해.'],
    'house-roof-floral': ['꽃지붕 구경하기','wonder','✿','우리 집 지붕에도 꽃이 폈어!','분홍 꽃 옆에 하얀 꽃도 있네.'],
    'garden-bench': ['벤치에 앉기','sit','♫','여기 앉아 바람을 들을래.','삐약, 내 옆에 앉을래?'],
    'flower-pot': ['꽃향기 맡기','sniff','✿','킁킁, 꽃향기가 나!','꽃잎이 살랑살랑해.'],
    'mailbox': ['우편함에서 편지 읽기','read','✉','편지가 왔어! “꼬꼬야, 안녕!”','내일 또 놀러 오겠대!'],
    'rose-arch': ['장미 덩굴문 아래 지나가기','tiptoe','❀','꽃문 아래로 살금살금!','장미꽃이 내 머리를 간질였어!'],
    'star-lantern': ['별빛 정원등 올려다보기','wonder','✦','여기 별이 내려와 있어!','반짝반짝, 별님 잘 자!']
  };
  const clamp = (v,lo,hi) => Math.max(lo,Math.min(hi,v));
  const pieces = [];
  (Array.isArray(plots) ? plots : []).forEach(plot => {
    if (!plot || !art[plot.asset] || !Number.isFinite(plot.x) || !Number.isFinite(plot.y)) return;
    const type = /^house-roof(?:-teal|-honey)?$/.test(plot.asset) ? 'house-roof' : plot.asset;
    if (!shapes[type]) return;
    const button = element('button','hv-piece');
    button.type = 'button';
    button.dataset.asset = plot.asset;
    button.setAttribute('aria-label',play[type][0]);
    const shadow = element('div','hv-shadow');
    const img = makeImage(art[plot.asset],'');
    button.append(img);
    world.append(shadow,button);
    const entry = {x:clamp(plot.x,0,100), y:clamp(plot.y,0,100), type, button, img, shadow, turns:0};
    pieces.push(entry);
    button.addEventListener('click',() => visit(entry));
  });

  let x = 49, y = 87, width=1, height=1, birdSize=50;
  let frame=0, timer=0, cleaned=false, grassTurns=0;
  const walkLines = ['풀잎이 발을 간질여!', '사박사박, 같이 걷자.', '여기서 보니 또 다르네!'];
  const stops = [[28,69],[71,65],[57,89],[34,78]];

  function drawGuide() {
    guide.style.left = x+'%';
    guide.style.top = y+'%';
    guide.style.zIndex = String(Math.round(y)+2);
    chick.style.width = birdSize+'px';
    chick.style.height = birdSize+'px';
    const xi = x/100*width;
    const half = bubble.offsetWidth/2;
    bubble.style.left = clamp(xi,half+6,Math.max(half+6,width-half-6))+'px';
    bubble.style.top = Math.max(bubble.offsetHeight+4,y/100*height-birdSize-6)+'px';
  }

  function layout() {
    width = world.clientWidth;
    height = world.clientHeight;
    if (!width || !height) return;
    const roomSize = Math.min(width*.34,height*.58);
    birdSize = Math.min(98,Math.max(52,roomSize*.25));
    pieces.forEach(p => {
      const [canvas,ax,ay,l,t,r,b,factor]=shapes[p.type];
      const size = roomSize*factor, scale = size/canvas;
      const px = p.x/100*width, py = p.y/100*height;
      const visibleW = (r-l)*scale, visibleH = (b-t)*scale;
      const hitW = Math.max(44,visibleW), hitH = Math.max(44,visibleH);
      const left = px+(l-ax)*scale-(hitW-visibleW)/2;
      const top = py+(t-ay)*scale-(hitH-visibleH)/2;
      Object.assign(p.button.style,{left:left+'px',top:top+'px',width:hitW+'px',height:hitH+'px',zIndex:String(Math.round(p.y))});
      Object.assign(p.img.style,{width:size+'px',height:size+'px',left:(px-ax*scale-left)+'px',top:(py-ay*scale-top)+'px'});
      Object.assign(p.shadow.style,{left:px+'px',top:py+'px',width:(visibleW*.78)+'px',height:(visibleW*.24)+'px',zIndex:'0'});
      p.size = size;
    });
    drawGuide();
  }

  function clearAction() {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    chick.querySelector('.hv-token')?.remove();
    guide.dataset.action = '';
  }

  function arrive(tx,ty,action,words,symbol,frontDepth) {
    clearAction();
    const fromX=x, fromY=y;
    const destX=clamp(tx,5,95), destY=clamp(ty,12,96);
    const distance = Math.hypot((destX-x)*width/100,(destY-y)*height/100);
    const duration = reduced.matches ? 0 : clamp(distance*1.75,160,1150);
    const start = performance.now();
    bubble.hidden = true;
    guide.dataset.action = 'walk';
    function finish() {
      guide.dataset.action = action;
      bubble.hidden = false;
      bubble.textContent = words;
      if (symbol) {
        const sign = element('span','hv-token',symbol);
        chick.append(sign);
        timer = setTimeout(() => sign.remove(),1600);
      }
      drawGuide();
      if (Number.isFinite(frontDepth)) guide.style.zIndex = String(Math.round(frontDepth)+2);
    }
    function walk(now) {
      if (cleaned) return;
      const ratio = duration ? Math.min(1,(now-start)/duration) : 1;
      const eased = ratio*(2-ratio);
      x = fromX+(destX-fromX)*eased;
      y = fromY+(destY-fromY)*eased;
      drawGuide();
      if (ratio < 1) frame=requestAnimationFrame(walk); else finish();
    }
    if (duration) frame=requestAnimationFrame(walk); else walk(start);
  }

  function visit(p) {
    const [,action,symbol,line1,line2]=play[p.type];
    let targetX=p.x, targetY=p.y;
    if (p.type==='garden-bench') targetY-=p.size*.22/height*100;
    else if (p.type==='flower-pot' || p.type==='mailbox' || p.type==='star-lantern') targetX-=p.size*.32/width*100;
    else if (p.type==='rose-arch') targetY+=p.size*.025/height*100;
    else if (p.type!=='house-floor') {
      targetX+=p.size*.12/width*100;
      targetY+=p.size*.16/height*100;
    }
    arrive(targetX,targetY,action,(p.turns++%2)?line2:line1,symbol,p.y);
  }

  function walkGrass(tx,ty) {
    arrive(tx,ty,'',walkLines[grassTurns++ % walkLines.length],'');
  }
  grass.addEventListener('click',event => {
    if (event.detail===0) {
      walkGrass(...stops[grassTurns % stops.length]);
      return;
    }
    const rect=world.getBoundingClientRect();
    walkGrass((event.clientX-rect.left)/width*100,(event.clientY-rect.top)/height*100);
  });
  grass.addEventListener('keydown',event => {
    const directions={ArrowUp:[0,-8],ArrowDown:[0,8],ArrowLeft:[-8,0],ArrowRight:[8,0]};
    if (directions[event.key]) {
      event.preventDefault();
      const [dx,dy]=directions[event.key];
      walkGrass(x+dx,y+dy);
    }
  });

  const observer = new ResizeObserver(layout);
  function dispose() {
    if (cleaned) return;
    cleaned=true;
    clearAction();
    observer.disconnect();
    dialog.remove();
    styles.remove();
    if (previous instanceof HTMLElement && previous.isConnected) previous.focus({preventScroll:true});
    if (typeof onClose==='function') onClose();
  }
  closeButton.addEventListener('click',() => dialog.close());
  dialog.addEventListener('close',dispose,{once:true});
  document.head.append(styles);
  document.body.append(dialog);
  dialog.showModal();
  observer.observe(world);
  layout();
  closeButton.focus({preventScroll:true});
}
