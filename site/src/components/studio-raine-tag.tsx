export function StudioRaineTag() {
  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html:
            ".sr-tag{display:inline-flex;align-items:center;gap:.75em;text-transform:none;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-weight:700;font-synthesis:none;font-size:13px;letter-spacing:-.01em;line-height:1;white-space:nowrap;text-decoration:none;color:inherit}.sr-tag svg{flex:none}.sr-tag svg rect{transform-box:fill-box;transform-origin:50% 50%}.sr-tag:hover svg rect{animation:sr-eq .9s cubic-bezier(.45,0,.55,1) infinite}.sr-tag:hover svg rect:nth-child(2){animation-delay:-.68s}.sr-tag:hover svg rect:nth-child(3){animation-delay:-.24s}.sr-tag:hover svg rect:nth-child(4){animation-delay:-.51s}.sr-tag:hover svg rect:nth-child(5){animation-delay:-.37s}@keyframes sr-eq{0%,100%{transform:scaleY(1)}25%{transform:scaleY(.55)}55%{transform:scaleY(1.22)}80%{transform:scaleY(.75)}}@media (prefers-reduced-motion:reduce){.sr-tag:hover svg rect{animation:none}}",
        }}
      />
      <a className="sr-tag" href="https://studio-raine.com" target="_blank" rel="sponsored noopener">
        <svg width="26" height="26" viewBox="0 0 34 34" fill="none" aria-hidden="true">
          <rect x="2.77" y="6.14" width="2.4" height="12.28" fill="currentColor" />
          <rect x="9.89" y="10.86" width="1.2" height="15.11" fill="currentColor" opacity=".7" />
          <rect x="15.8" y="8.03" width="2.4" height="18.88" fill="oklch(0.68 0.24 353)" />
          <rect x="22.92" y="14.64" width="1.2" height="13.22" fill="currentColor" opacity=".7" />
          <rect x="28.83" y="11.81" width="2.4" height="10.39" fill="currentColor" opacity=".45" />
        </svg>
        <span>created by studio raine</span>
      </a>
    </>
  );
}
