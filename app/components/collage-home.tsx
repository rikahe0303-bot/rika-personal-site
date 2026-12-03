"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Camera, Check, ChevronLeft, ChevronRight, Copy, Disc3, HeartHandshake, Menu, Radio, X } from "lucide-react";
import s from "./collage-home.module.css";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
const photos = [
  { image: "cutouts/cafe-original.jpeg", cutout: "cutouts/cafe-color.webp", title: "自在一点 就很好", caption: "白衬衫和一个小小的眨眼，都是生活里的我。", label: "A LITTLE HELLO" },
  { image: "image2.jpeg", cutout: "mountain-svg", title: "把自己 还给山野", caption: "吹吹风，走走路。在大自然里，找回自己的节奏。", label: "SOMEWHERE OUTSIDE" },
  { image: "cutouts/forest-original.jpeg", cutout: "cutouts/forest-color.webp", title: "出发吧 保持好奇", caption: "走进林间，给自己一点自在又热闹的时间。", label: "WILD AT HEART" },
  { image: "image11.jpeg", cutout: "cutouts/panghu-color.webp", title: "和胖虎 一起慢慢走", caption: "这是胖虎，我的干儿子，也是日常的小快乐。", label: "GOOD COMPANY" },
  { image: "image10.jpeg", cutout: "cutouts/beads-color.webp", title: "小小的事 也值得投入", caption: "沉浸在拼豆的时间里，收藏小快乐。", label: "LITTLE JOYS" },
];
const sections = [ ["home", "首页"], ["about", "关于我"], ["moments", "日常放映"], ["contact", "联系我"] ];

function reactToPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const node = event.currentTarget;
  const box = node.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width;
  const y = (event.clientY - box.top) / box.height;
  node.style.setProperty("--px", `${x * 100}%`);
  node.style.setProperty("--py", `${y * 100}%`);
  node.style.setProperty("--rx", `${(0.5 - y) * 5}deg`);
  node.style.setProperty("--ry", `${(x - 0.5) * 5}deg`);
}
function resetPointer(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--rx", "0deg");
  event.currentTarget.style.setProperty("--ry", "0deg");
}

function MountainCutout({clipId}:{clipId:string}) {
  return <svg viewBox="390 590 445 850" role="img" aria-label="何丽江在山野间的剪纸照片">
                <defs><clipPath id={clipId}><path d="M575 661 L575 644 591 628 613 619 635 622 652 633 660 657 659 684 673 714 692 743 685 766 693 794 693 842 705 856 739 868 769 866 784 870 799 884 792 896 771 900 737 895 712 890 687 881 673 870 674 905 691 941 700 989 696 1045 681 1086 674 1135 660 1184 645 1251 635 1316 644 1366 649 1396 641 1425 613 1437 587 1432 583 1414 586 1376 596 1320 596 1269 607 1190 618 1115 619 1080 601 1100 592 1124 580 1158 565 1173 545 1170 537 1153 541 1134 531 1123 499 1118 474 1103 461 1081 463 1061 482 1037 505 1014 519 978 529 947 540 921 550 905 540 876 532 842 520 817 511 831 503 853 489 867 471 875 454 882 443 875 442 863 456 852 475 847 485 818 494 787 502 755 514 727 531 719 547 723 554 699 Z"/></clipPath></defs>
                <image href={asset("/photos/image2.jpeg")} width="1080" height="1440" clipPath={`url(#${clipId})`}/>
              </svg>;
}

export default function CollageHome() {
  const [menu, setMenu] = useState(false);
  const [section, setSection] = useState("home");
  const [active, setActive] = useState(0);
  const [copy, setCopy] = useState("复制号码");
  const dialog = useRef<HTMLDialogElement>(null);
  const nav = useRef<HTMLElement>(null);
  const navButton = useRef<HTMLButtonElement>(null);
  const photoTrigger = useRef<HTMLButtonElement | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [indicator, setIndicator] = useState({ left: 4, width: 68 });

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio);
      if (visible[0]) setSection(visible[0].target.id);
    }, { rootMargin: "-15% 0px -45% 0px", threshold: [0, .15, .4] });
    sections.forEach(([id]) => { const node = document.getElementById(id); if(node) observer.observe(node); });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const update = () => {
      const link = nav.current?.querySelector<HTMLElement>(`[href="#${section}"]`);
      if (link) setIndicator({left:link.offsetLeft, width:link.offsetWidth});
    };
    update();
    const observer = new ResizeObserver(update);
    if(nav.current) observer.observe(nav.current);
    return () => observer.disconnect();
  }, [section,menu]);
  useEffect(() => {
    if (!menu) return;
    const escape = (event: KeyboardEvent) => { if(event.key === "Escape") { setMenu(false); navButton.current?.focus(); } };
    window.addEventListener("keydown",escape);
    return () => window.removeEventListener("keydown",escape);
  }, [menu]);
  useEffect(() => () => { if(copyTimer.current) clearTimeout(copyTimer.current); },[]);
  const move = (direction:number) => setActive(index => (index + direction + photos.length) % photos.length);
  function openPhoto(button: HTMLButtonElement) { photoTrigger.current=button; dialog.current?.showModal(); }
  async function copyPhone() {
    try { await navigator.clipboard.writeText("19526880781"); setCopy("已复制"); }
    catch { setCopy("请选中号码手动复制"); }
    if(copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current=setTimeout(()=>setCopy("复制号码"),3000);
  }

  return <div className={s.site}>
    <a href="#content" className={s.skip}>跳到正文</a>
    <header className={s.header}>
      <a href="#home" className={s.brand} aria-label="Rika 何丽江首页"><span className={s.brandIcon} aria-hidden="true">✳</span><b>RIKA<span>.</span></b><span className={s.brandName}>何丽江的个人空间</span></a>
      <nav ref={nav} className={`${s.nav} ${menu?s.navOpen:""}`} id="collage-navigation" aria-label="主导航">
        <span className={s.navIndicator} style={{left:indicator.left,width:indicator.width}} aria-hidden="true"/>
        {sections.map(([id,label])=><a href={`#${id}`} key={id} aria-current={section===id?"location":undefined} onClick={()=>{setSection(id);setMenu(false);}}>{label}</a>)}
      </nav>
      <button className={s.menuButton} ref={navButton} onClick={()=>setMenu(!menu)} aria-label={menu?"关闭菜单":"打开菜单"} aria-controls="collage-navigation" aria-expanded={menu}>{menu?<X/>:<Menu/>}</button>
      <a href="https://github.com/rikahe0303-bot" target="_blank" rel="noreferrer" className={s.github}>GITHUB</a>
    </header>

    <main id="content">
      <section className={s.hero} id="home" aria-labelledby="collage-title">
        <div className={s.heroMeta}><span>PERSONAL JOURNAL / IN MY OWN TIME</span><span>云南出发 · 西安生活</span></div>
        <div className={s.heroLayout}>
          <div className={s.heroCopy}>
            <span className={s.eyebrow}>一份还在更新的个人说明书</span>
            <h1 id="collage-title"><span className={s.hello}>Hello,</span><span className={s.chineseName}>我是<span className={s.namePaper}>水水</span><i aria-hidden="true">✳</i></span></h1>
            <p className={s.realName}>何丽江 <span>HE LIJIANG / RIKA</span></p>
            <p className={s.heroDescription}>慢热的外表 装着一颗好奇的心<br/>认真表达 也认真倾听<br/>把日子 过成喜欢的样子</p>
            <div className={s.actions}><a className={s.primary} href="#about">翻开我的这一页</a><a className={s.secondary} href="#moments">看看生活里的我</a></div>
            <div className={s.marginNote}><span aria-hidden="true">✎</span><span>不需要时刻精彩<br/>喜欢自己的生活就很好</span></div>
          </div>
          <div className={s.heroCollage}>
            <div className={s.newsprint} aria-hidden="true"><strong>THE EVERYDAY</strong><span>KEEP YOUR CURIOSITY</span><div>{[0,1,2].map(i=><p key={i}>生活有很多种打开方式 出走或停留 都有喜欢的风景 走进山野 感受日常 在自己的节奏里 一边生活 一边成为自己</p>)}</div></div>
            <div className={s.redCircle} aria-hidden="true"/>
            <figure className={s.smallSnapshot}><img src={asset("/photos/cutouts/forest-original.jpeg")} alt="何丽江在林间穿着粉色雨靴" width="1440" height="1080" loading="eager"/><figcaption>去山野 吹吹风</figcaption><span className={s.tape} aria-hidden="true"/></figure>
            <div className={s.portraitCutout}>
              <img src={asset("/photos/cutouts/cafe-color.webp")} alt="何丽江白衬衫眨眼的彩色人物抠图" width="1381" height="1139" fetchPriority="high"/>
            </div>
            <span className={s.blueNote}>保持好奇<br/><b>STAY CURIOUS</b></span>
            <span className={s.handDrawn} aria-hidden="true">✴</span>
            <span className={s.photoTag}>认真生活 自在做自己</span>
          </div>
        </div>
        <div className={s.heroBottom}><span>一些真实的我 一些值得留下的瞬间</span><a href="#about">往下翻翻 <span aria-hidden="true">⌄</span></a></div>
      </section>

      <div className={s.tapeStrip} aria-label="我的生活关键词"><span>来自云南</span><i>✦</i><span>西安生活</span><i>✦</i><span>INFJ</span><i>✦</i><span>浪漫双鱼</span><i>✦</i><span>保持好奇</span><i>✦</i><span>自在做自己</span></div>

      <section id="about" className={`${s.section} ${s.about}`} aria-labelledby="about-title">
        <div className={s.sectionHead}><span>A LITTLE MORE ABOUT ME</span><span>关于我</span></div>
        <div className={s.aboutGrid}>
          <div><span className={s.eyebrow}>NICE TO MEET YOU</span><h2 id="about-title">不急着定义<br/><em>先认识一下。</em></h2><p className={s.aboutIntro}>我是何丽江，也可以叫我水水。<br/>来自云南，现在在西安生活。</p><p className={s.bodyCopy}>毕业于西南科技大学，主修信息管理。爱旅行、爱户外，也喜欢看展、拼豆和游戏。慢热，却会认真对待每一次相遇。</p><a className={s.outlineLink} href={asset("/about/")}>翻阅完整个人说明书</a></div>
          <div className={s.skills}>
            <article className={s.skill} onPointerMove={reactToPointer} onPointerLeave={resetPointer}><div className={s.skillIcon}><Radio size={25}/></div><span className={s.eyebrow}>PERSONAL IP</span><h3>IP 操盘手</h3><p>认真表达，把想说的话变成内容。<br/>通过抖音与小红书，认识我的另一面。</p><a href="#social">看看我的内容</a></article>
            <article className={`${s.skill} ${s.cyanSkill}`} onPointerMove={reactToPointer} onPointerLeave={resetPointer}><div className={s.skillIcon}><HeartHandshake size={25}/></div><span className={s.eyebrow}>EMOTIONAL COMPANIONSHIP</span><h3>情感陪伴师</h3><p>认真倾听，陪你梳理情绪。<br/>温和有边界，尊重彼此的选择。</p><a href="#contact">找我聊聊</a></article>
          </div>
        </div>
      </section>

      <section id="moments" className={`${s.section} ${s.moments}`} aria-labelledby="moments-title">
        <div className={s.sectionHead}><span>COLLECT MOMENTS, NOT THINGS</span><span>日常放映</span></div>
        <div className={s.galleryHeading}><div><span className={s.eyebrow}>LIFE ON REPEAT</span><h2 id="moments-title">生活的小小切片<em>。</em></h2></div><p>出走或停留 都有喜欢的风景<br/>按下快门 把快乐留下来</p></div>
        <div className={s.photoGrid}>{photos.map((photo,index)=><button className={s.photoCard} key={photo.image} onClick={event=>{setActive(index);openPhoto(event.currentTarget);}} aria-label={`放大照片：${photo.title}`}><div className={s.photoImage}>{photo.cutout === "mountain-svg" ? <MountainCutout clipId="rika-gallery-mountain"/> : <img src={asset(`/photos/${photo.cutout}`)} alt={photo.caption} width="1000" height="1200" loading="lazy"/>}<span>查看原照片</span></div><div className={s.photoCaption}><span>{photo.label}</span><h3>{photo.title}</h3></div></button>)}</div>
        <a className={s.outlineLink} href={asset("/about/#journal")}>翻开全部生活相册</a>
      </section>

      <section className={`${s.section} ${s.social}`} id="social" aria-labelledby="social-title"><div><span className={s.eyebrow}>TUNE INTO MY WORLD</span><h2 id="social-title">还有一些话<br/><em>想慢慢说。</em></h2><p>一些表达 一些情绪<br/>还有生活里没说完的话</p></div><div className={s.socialLinks}><a href="https://v.douyin.com/0zft5Ls1Bcs/" target="_blank" rel="noreferrer"><Disc3 size={29}/><span><small>DOUYIN</small><b>抖音</b></span><span className={s.visit}>打开频道</span></a><a href="https://xhslink.cn/o/8XtYPcQDwvC" target="_blank" rel="noreferrer"><Camera size={29}/><span><small>XIAOHONGSHU</small><b>小红书</b></span><span className={s.visit}>打开频道</span></a></div></section>

      <section className={`${s.section} ${s.contact}`} id="contact" aria-labelledby="contact-title"><span className={s.eyebrow}>THE NEXT CHAPTER STARTS WITH A HELLO</span><h2 id="contact-title">很高兴<br/><em>在这里遇见你。</em></h2><p>聊旅行 聊游戏 也听听你的心事<br/>很高兴认识你 我是水水</p><div className={s.contactActions}><a href="tel:19526880781" className={s.phone}>195 2688 0781</a><button onClick={copyPhone}>{copy==="已复制"?<Check size={16}/>:<Copy size={16}/>}<span aria-live="polite">{copy}</span></button></div><div className={s.contactLinks}><a href="https://my.feishu.cn/wiki/PwFMwXy47i7csPkxGR7cD1k86Pf" target="_blank" rel="noreferrer">飞书个人说明书</a><a href={asset("/rika-director/")}>Rika 导演</a><a href={asset("/video/")}>像素短片</a><a href={asset("/market-radar/")}>投资雷达</a></div></section>
    </main>

    <footer className={s.footer}><a href="#home" className={s.footerBrand}>RIKA<span>.</span></a><span>© {new Date().getFullYear()} 何丽江 · 一边生活 一边成为自己</span><a href="#home">回到顶部</a></footer>

    <dialog ref={dialog} className={s.lightbox} aria-label="生活照片放大查看" onClose={()=>photoTrigger.current?.focus()} onClick={event=>{if(event.target===event.currentTarget)dialog.current?.close();}} onKeyDown={event=>{if(event.key==="ArrowRight"){event.preventDefault();move(1);}if(event.key==="ArrowLeft"){event.preventDefault();move(-1);}}}><div className={s.lightboxInner}><button className={s.close} onClick={()=>dialog.current?.close()} aria-label="关闭照片"><X/></button><img src={asset(`/photos/${photos[active].image}`)} alt={photos[active].caption} loading="lazy"/><div className={s.lightboxCaption}><h3>{photos[active].title}</h3><p>{photos[active].caption}</p></div><div className={s.lightboxControls}><button onClick={()=>move(-1)} aria-label="上一张放大照片"><ChevronLeft/> 上一张</button><span>{active+1} / {photos.length}</span><button onClick={()=>move(1)} aria-label="下一张放大照片">下一张 <ChevronRight/></button></div></div></dialog>
  </div>;
}
