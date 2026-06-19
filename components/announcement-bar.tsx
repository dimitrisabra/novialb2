export function AnnouncementBar() {
  const phrase = "TEXT AS UNIQUE AS YOU"
  return (
    <div className="bg-plum text-plum-foreground">
      <div className="flex overflow-hidden whitespace-nowrap py-2">
        <div className="flex shrink-0 animate-marquee items-center">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="mx-6 text-[0.65rem] tracking-luxe text-accent/90">
              {phrase}
              <span className="mx-6 text-accent/40">✦</span>
            </span>
          ))}
        </div>
        <div className="flex shrink-0 animate-marquee items-center" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="mx-6 text-[0.65rem] tracking-luxe text-accent/90">
              {phrase}
              <span className="mx-6 text-accent/40">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
