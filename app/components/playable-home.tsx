export default function PlayableHome() {
  return <main style={{position: 'fixed', inset: 0, background: '#eadfce', zIndex: 100}}>
    <iframe title="Rika 的可玩作品集" src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/world/`} allow="autoplay; fullscreen; gamepad" style={{width: '100%', height: '100%', border: 0}} />
    <noscript><a href="world/">进入 Rika 的可玩世界</a></noscript>
  </main>;
}
