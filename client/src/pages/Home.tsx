import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronRight,
  CircleDot,
  Clipboard,
  Eye,
  Feather,
  FlaskConical,
  Leaf,
  MapPin,
  Menu,
  Share2,
  Sparkles,
  Volume2,
  Waves,
  X,
} from "lucide-react";

type NoteProps = {
  children: React.ReactNode;
  tone?: "rust" | "green";
};

function Note({ children, tone = "rust" }: NoteProps) {
  return <span className={`scribble scribble-${tone}`}>{children}</span>;
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${visible ? "is-visible" : ""} ${className}`}>
      {children}
    </div>
  );
}

function DodoMark({ small = false }: { small?: boolean }) {
  return (
    <div className={`dodo-mark ${small ? "dodo-mark-small" : ""}`} aria-hidden="true">
      <span className="dodo-mark-eye" />
      <span className="dodo-mark-beak" />
    </div>
  );
}

function FrogDiagram() {
  return (
    <div className="frog-diagram" aria-label="ドードーの二つの頭と鳴き声を示す図解">
      <div className="diagram-orbit orbit-one" />
      <div className="diagram-orbit orbit-two" />
      <div className="frog-head head-left"><span className="eye" /><span className="eye eye-right" /></div>
      <div className="frog-head head-right"><span className="eye" /><span className="eye eye-right" /></div>
      <div className="frog-body"><span className="chest-line" /></div>
      <div className="frog-leg leg-left" /><div className="frog-leg leg-right" />
      <div className="sound-wave wave-left"><Volume2 size={17} /><span>低音</span></div>
      <div className="sound-wave wave-right"><Volume2 size={17} /><span>高音</span></div>
      <div className="diagram-label label-left"><span>01</span> 群れを呼ぶ</div>
      <div className="diagram-label label-right"><span>02</span> 危険を知らせる</div>
      <div className="diagram-crosshair crosshair-one" />
      <div className="diagram-crosshair crosshair-two" />
    </div>
  );
}

function EvolutionDiagram() {
  return (
    <div className="evolution-diagram" aria-label="水辺から草原へ適応するドードーの進化図">
      <div className="evolution-line"><span /><span /><span /></div>
      <div className="evo-step">
        <div className="evo-icon water-icon"><Waves size={28} /></div>
        <small>PHASE 01</small>
        <strong>水辺の祖先</strong>
        <p>池のほとりで、鳴き声を交わす。</p>
      </div>
      <div className="evo-step">
        <div className="evo-icon grass-icon"><Leaf size={28} /></div>
        <small>PHASE 02</small>
        <strong>湿地の走者</strong>
        <p>天敵を避け、脚が長くなる。</p>
      </div>
      <div className="evo-step">
        <div className="evo-icon sun-icon"><Sparkles size={28} /></div>
        <small>PHASE 03</small>
        <strong>草原のドードー</strong>
        <p>跳ぶより先に、走る。</p>
      </div>
    </div>
  );
}

function TriHeadDiagram() {
  return (
    <div className="trihead-diagram" aria-label="ドードリオの三つの頭の役割分担図">
      <div className="trihead-ground" />
      <div className="tri-neck neck-left" /><div className="tri-neck neck-center" /><div className="tri-neck neck-right" />
      <div className="tri-head tri-left"><span /><span /></div>
      <div className="tri-head tri-center"><span /><span /></div>
      <div className="tri-head tri-right"><span /><span /></div>
      <div className="tri-label tri-label-left"><b>聴く</b><small>周囲の音</small></div>
      <div className="tri-label tri-label-center"><b>決める</b><small>進行方向</small></div>
      <div className="tri-label tri-label-right"><b>返す</b><small>合唱の声</small></div>
    </div>
  );
}

export default function Home() {
  const [bookmarked, setBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0);
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  const shareArticle = async () => {
    const shareData = { title: "ポケモンのドードーは鳥ではなくカエルだった。", url: window.location.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      }
    } catch {
      // Share sheets may be dismissed; no message is needed.
    }
  };

  const jumpTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="site-shell">
      <div className="reading-progress" style={{ width: `${progress}%` }} />
      <header className="topbar">
        <a className="brand" href="#top" onClick={() => jumpTo("top")}>
          <DodoMark small />
          <span><b>FIELD</b> / 02</span>
        </a>
        <div className="topbar-center">架空の生物学ニュース</div>
        <div className="topbar-actions">
          <button className={`icon-button ${bookmarked ? "is-active" : ""}`} onClick={() => setBookmarked(!bookmarked)} aria-label="記事を保存">
            <Bookmark size={17} fill={bookmarked ? "currentColor" : "none"} />
          </button>
          <button className="icon-button menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="目次を開く">
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="toc-popover" aria-label="記事の目次">
            <span className="toc-kicker">ON THIS PAGE</span>
            <button onClick={() => jumpTo("evidence")}>01　二つの頭の声</button>
            <button onClick={() => jumpTo("adaptation")}>02　走るカエルの生態</button>
            <button onClick={() => jumpTo("evolution")}>03　三つの頭の合唱</button>
            <button onClick={() => jumpTo("afterword")}>04　観察者のあとがき</button>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="hero-section page-width">
          <div className="hero-meta reveal is-visible">
            <span className="eyebrow"><CircleDot size={10} /> FIELD REPORT / 02</span>
            <span className="issue-date">2026.12.01　—　SPECULATIVE BIOLOGY</span>
          </div>
          <div className="hero-grid">
            <div className="hero-copy reveal is-visible">
              <div className="stamp">HYPOTHESIS<br /><b>FILED</b></div>
              <p className="kicker">分類学の盲点を追う</p>
              <h1>ポケモンの<br /><em>ドードーは</em><br /><span>鳥ではなく、</span><br />カエルだった。</h1>
              <p className="hero-deck">二つの頭、飛べない身体、そして雨を待つような鳴き声。<br />見過ごされてきた特徴を、ひとつずつ拾い直す。</p>
              <div className="hero-byline">
                <div className="avatar-mark"><Eye size={17} /></div>
                <div><span>観察記録　No. 014</span><b>フィールド編集部</b></div>
                <div className="hero-time">読了 06 min</div>
              </div>
            </div>
            <div className="hero-visual reveal is-visible">
              <div className="visual-note note-top"><span>OBS. 01</span>翼の痕跡、なし。</div>
              <div className="visual-plate">
                <div className="plate-grid" />
                <div className="dodo-illustration">
                  <div className="dodo-head dodo-head-one"><span className="illustration-eye" /></div>
                  <div className="dodo-head dodo-head-two"><span className="illustration-eye" /></div>
                  <div className="dodo-beak" />
                  <div className="dodo-neck" />
                  <div className="dodo-torso"><span className="torso-texture" /></div>
                  <div className="dodo-leg dodo-leg-one" /><div className="dodo-leg dodo-leg-two" />
                  <div className="dodo-foot foot-one" /><div className="dodo-foot foot-two" />
                </div>
                <div className="plate-caption">DODUO / field sketch<br /><small>reclassified, provisionally</small></div>
                <div className="plate-number">014</div>
              </div>
              <div className="visual-note note-bottom"><span>NOTE</span>“跳ぶ”より先に、<br />“走る”を選んだ。</div>
              <div className="arrow-annotation"><ArrowUpRight size={28} /></div>
            </div>
          </div>
          <div className="hero-scroll"><span>SCROLL TO INVESTIGATE</span><ArrowDown size={14} /></div>
        </section>

        <section className="article-intro page-width">
          <div className="intro-rule"><span>01</span><div /><span>THE CASE</span></div>
          <Reveal className="intro-grid">
            <div className="intro-lead">
              <p className="section-kicker">THE CASE FOR A FROG</p>
              <h2>鳥にしては、<br /><em>変なところが多すぎる。</em></h2>
            </div>
            <div className="intro-body">
              <p className="lead-paragraph">ドードーは、二つの頭を持つ走るポケモンとして知られている。図鑑には「飛べない鳥」と記され、誰もそれを疑わなかった。</p>
              <p>だが、現場で観察を続けると、ひとつの別の可能性が浮かび上がる。丸い胴。濡れた地面を好む足取り。雨の前にだけ揃う、低く湿った声。</p>
              <p>これは、鳥の特徴を失った鳥ではない。<Note>鳥の姿を借りたカエル</Note>なのではないか。</p>
              <div className="intro-callout"><FlaskConical size={18} /><span>ここから先は、公式設定ではなく<br /><b>ひとつの架空の仮説</b>として読んでほしい。</span></div>
            </div>
          </Reveal>
        </section>

        <section className="evidence-section paper-section" id="evidence">
          <div className="paper-inner page-width">
            <div className="section-number">01 <span>VOICE / VOLUME</span></div>
            <Reveal className="section-heading-row">
              <div><p className="section-kicker">FIELD NOTE — 01</p><h2>二つの頭は、<br /><em>鳴くためにある。</em></h2></div>
              <p className="heading-aside">複数の声を同時に操る。<br />それは、捕食者から逃げるよりも<br />群れを保つための進化だった。</p>
            </Reveal>
            <Reveal className="evidence-grid">
              <div className="diagram-card"><FrogDiagram /><div className="diagram-caption"><span>図 01 / vocal anatomy</span><b>湿地性両生類の鳴き声パターンを参照</b></div></div>
              <div className="evidence-copy">
                <div className="margin-note"><span>RECORD / 06:42</span>雨の30分前、<br />左の頭が先に鳴いた。</div>
                <p className="drop-cap">まず、二つの頭について考えたい。鳥の仲間で、ひとつの身体に二つの頭がある例はほとんどない。まして、それぞれが別方向を向き、別々に鳴く。</p>
                <p>しかしカエルにとって、声は視覚よりも重要な情報だ。草むらの向こうにいる仲間へ、雨の気配を知らせる。水場の場所を伝える。捕食者が近いと警告する。</p>
                <blockquote>「片方が呼び、片方が返す。<br /><b>ドードーの頭は、二本のマイクだ。</b>」<cite>— 未整理フィールドノートより</cite></blockquote>
                <p>二つの声帯は、群れの中で異なる周波数を担当する。低い声は遠くまで届き、高い声は近くの仲間にだけ届く。私たちが「鳴き声」と呼んでいたものは、実際には精密な音響通信だった。</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="adaptation-section page-width" id="adaptation">
          <div className="section-number">02 <span>HABITAT / ADAPTATION</span></div>
          <Reveal className="section-heading-row adaptation-heading">
            <div><p className="section-kicker">FIELD NOTE — 02</p><h2>水辺を離れた。<br /><em>走るために。</em></h2></div>
            <p className="heading-aside">環境が変われば、<br />カエルの定義も変わる。<br /><Note tone="green">跳躍から疾走へ。</Note></p>
          </Reveal>
          <Reveal className="adaptation-feature">
            <div className="adaptation-map">
              <div className="map-wash" />
              <div className="contour contour-a" /><div className="contour contour-b" /><div className="contour contour-c" />
              <div className="map-path"><span /><span /><span /></div>
              <div className="map-pin pin-water"><MapPin size={18} /><span>旧・水場</span></div>
              <div className="map-pin pin-grass"><MapPin size={18} /><span>現在地</span></div>
              <div className="map-compass">N<br /><span>✦</span></div>
              <div className="map-note">migration<br /><b>WETLAND → GRASSLAND</b></div>
            </div>
            <div className="adaptation-copy">
              <span className="chapter-label">THE RUNNING FROG</span>
              <h3>長い脚は、<br />跳ぶためではない。</h3>
              <p>ドードーの祖先は、かつて水場の近くで暮らしていた。けれど、そこには捕食者も多かった。逃げるには、水へ戻るより、地面を走り抜けたほうが速い。</p>
              <p>世代を重ねるごとに後ろ脚は伸び、指の間の膜は薄くなり、胴体は水を切る形から風を受け流す形へ変わっていった。</p>
              <div className="stat-strip"><div><b>× 2.4</b><span>脚の伸長率</span></div><div><b>08:10</b><span>草原での観察</span></div><div><b>0</b><span>翼の痕跡</span></div></div>
            </div>
          </Reveal>
          <Reveal className="evolution-flow"><EvolutionDiagram /></Reveal>
        </section>

        <section className="evolution-section paper-section" id="evolution">
          <div className="paper-inner page-width">
            <div className="section-number">03 <span>EVOLUTION / CHORUS</span></div>
            <Reveal className="section-heading-row">
              <div><p className="section-kicker">FIELD NOTE — 03</p><h2>ドードリオは、<br /><em>合唱する一匹だ。</em></h2></div>
              <p className="heading-aside">三つの頭は、三匹分の意識ではない。<br />一匹の身体に生まれた、<br /><Note>三つの聴き方</Note>だ。</p>
            </Reveal>
            <Reveal className="evolution-grid">
              <div className="evolution-copy">
                <p>進化は、数を増やすことではない。役割を分けることだ。</p>
                <p>ドードリオの三つの頭は、同時に同じものを見ているわけではない。ひとつは周囲を聴き、ひとつは走路を決め、ひとつは群れへ声を返す。</p>
                <p>三つの声が重なると、遠くからは一つの長い鳴き声に聞こえる。けれど、その内部には、異なる判断と応答が折り重なっている。</p>
                <div className="role-list"><div><span>01</span><b>聴く</b><small>周囲の音を拾う</small></div><div><span>02</span><b>決める</b><small>進行方向を定める</small></div><div><span>03</span><b>返す</b><small>群れに声を返す</small></div></div>
              </div>
              <div className="trihead-card"><TriHeadDiagram /><span className="trihead-footnote">DODRIO / social acoustics study</span></div>
            </Reveal>
          </div>
        </section>

        <section className="closing-section page-width" id="afterword">
          <Reveal className="closing-grid">
            <div className="closing-quote"><span className="quote-mark">“</span><h2>見た目は、<br /><em>分類ではない。</em></h2><p>生きものの正体は、形の奥にある。<br />声を聞き、足跡を追い、雨を待つ時間の中にある。</p></div>
            <div className="closing-notes"><div className="note-card"><span>OBSERVER'S NOTE / 014</span><p>次回は、ドードーが雨の日にだけ見せる「喉のふくらみ」について調べる。仮説はまだ仮説のままだが、観察は続いている。</p><div className="signature">— F. EDITORIAL UNIT</div></div><div className="classification-stamp"><span>PROVISIONAL</span><b>FROG-LIKE</b><small>NOT OFFICIAL / NOT CANON</small></div></div>
          </Reveal>
        </section>

        <section className="disclaimer-section page-width">
          <div className="disclaimer-box"><FlaskConical size={18} /><p><b>DISCLAIMER</b>　本記事は、ポケモンのドードーをカエルと仮定して構成した架空の考察・創作記事です。公式設定や生物学的な分類を示すものではありません。</p><button className="share-button" onClick={shareArticle}>{copied ? <Check size={16} /> : <Share2 size={16} />}{copied ? "リンクをコピーしました" : "この記事を共有"}</button></div>
        </section>
      </main>

      <footer className="site-footer page-width"><div className="footer-brand"><DodoMark small /><span>FIELD / 02</span></div><span>SPECULATIVE BIOLOGY · MADE FOR CURIOUS MINDS</span><a href="#top" onClick={() => jumpTo("top")}>上へ戻る <ArrowUpRight size={14} /></a></footer>
    </div>
  );
}
