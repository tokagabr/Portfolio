const bars = [10, 18, 26, 14, 30, 20, 12];

export default function ContactVisual() {
  return (
    <div className="relative mx-auto h-[400px] w-full max-w-[460px] select-none md:h-[500px]" aria-hidden="true">
      {/* ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(45%_45%_at_50%_38%,rgba(52,245,181,0.15),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(35%_35%_at_68%_55%,rgba(167,139,250,0.14),transparent_70%)]" />

      {/* pulse rings */}
      <span className="ct-pulse-ring" />
      <span className="ct-pulse-ring [animation-delay:1.6s]" />

      {/* outer orbit */}
      <div className="absolute left-1/2 top-[38%] h-[270px] w-[270px] -translate-x-1/2 -translate-y-1/2 md:h-[330px] md:w-[330px]">
        <div className="ct-spin h-full w-full rounded-full border border-dashed border-line">
          <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint shadow-[0_0_14px_rgba(52,245,181,0.9)]" />
          <span className="absolute bottom-[7%] right-[12%] h-2 w-2 rounded-full bg-mauve shadow-[0_0_12px_rgba(167,139,250,0.9)]" />
        </div>
      </div>

      {/* inner orbit, reverse */}
      <div className="absolute left-1/2 top-[38%] h-[170px] w-[170px] -translate-x-1/2 -translate-y-1/2 md:h-[210px] md:w-[210px]">
        <div className="ct-spin-rev h-full w-full rounded-full border border-line/70">
          <span className="absolute left-[9%] top-[16%] h-2 w-2 rounded-full bg-mint shadow-[0_0_12px_rgba(52,245,181,0.9)]" />
        </div>
      </div>

      {/* core orb */}
      <div className="absolute left-1/2 top-[38%] h-20 w-20 -translate-x-1/2 -translate-y-1/2 md:h-24 md:w-24">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-mint to-mauve opacity-70 blur-xl" />
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_28%,rgba(255,255,255,0.55),transparent_42%),linear-gradient(135deg,#34f5b5,#a78bfa)]" />
      </div>

      {/* floating badge: open to projects */}
      <div className="absolute left-0 top-8">
        <div className="ct-float flex items-center gap-2 rounded-lg border border-line bg-card/90 px-3 py-1.5 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_8px_rgba(52,245,181,0.9)]" />
          <span className="mono-label !text-ink">open to projects</span>
        </div>
      </div>

      {/* floating EQ card */}
      <div className="absolute right-0 top-16">
        <div className="ct-float rounded-xl border border-line bg-card/90 px-3.5 py-3 backdrop-blur [animation-delay:1.2s]">
          <div className="flex h-8 items-end gap-1">
            {bars.map((h, i) => (
              <span key={i} className="ct-bar" style={{ height: `${h}px`, animationDelay: `${i * 0.18}s` }} />
            ))}
          </div>
          <p className="mono-label mt-2 !text-[9px]">sql · power bi · python</p>
        </div>
      </div>

      {/* terminal card */}
      <div className="absolute bottom-0 left-1/2 w-[94%] max-w-[350px] -translate-x-1/2">
        <div className="ct-float overflow-hidden rounded-xl border border-line bg-[#0a0c10]/95 shadow-2xl backdrop-blur [animation-delay:0.6s]">
          <div className="flex items-center gap-1.5 border-b border-line px-4 py-2">
            <i className="dot" /><i className="dot" /><i className="dot" />
            <span className="mono-label ml-3 normal-case !tracking-normal">lets-talk-data.sh</span>
          </div>
          <div className="ct-term space-y-1.5 px-4 py-3.5 text-[11px] leading-relaxed">
            <p className="ct-line" style={{ animationDelay: '0.3s' }}><span className="text-mint">$</span> <span className="text-ink">whoami</span></p>
            <p className="ct-line text-ink-dim" style={{ animationDelay: '0.9s' }}>toka.gabr · data &amp; business analyst</p>
            <p className="ct-line" style={{ animationDelay: '1.5s' }}><span className="text-mint">$</span> <span className="text-ink">status --now</span></p>
            <p className="ct-line" style={{ animationDelay: '2.1s' }}><span className="text-mauve">open_to_projects:</span> <span className="text-mint">true</span></p>
            <p className="ct-line" style={{ animationDelay: '2.7s' }}>
              <span className="text-mint">$</span> <span className="text-ink">./send-message</span><span className="ct-cursor" />
            </p>
          </div>
        </div>
      </div>

      {/* bottom-right badge */}
      <div className="absolute left-0 top-[54%] hidden md:block">
        <div className="ct-float rounded-lg border border-line bg-card/90 px-3 py-1.5 backdrop-blur [animation-delay:2s]">
          <span className="mono-label !text-mint">cairo · remote friendly</span>
        </div>
      </div>
    </div>
  );
}
