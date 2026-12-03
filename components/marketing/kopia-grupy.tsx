"use client";

import { useEffect, useRef } from "react";

/**
 * Druga, dekoracyjna kopia rzędu karuzeli (potrzebna tylko do płynnej pętli
 * animacji). 24.11.2026: zamiast renderować ją na serwerze — co dublowało
 * w HTML-u każdą opinię i na ~1000 stronach miast dawało setki jednakowych
 * słów — kopiujemy DOM pierwszej grupy po załadowaniu strony. Klient widzi
 * dokładnie tę samą karuzelę co wcześniej; w kodzie strony każda opinia jest
 * raz. Element jest aria-hidden, tak jak poprzednio.
 *
 * 3.12.2026 (prośba Michała): pasek da się PRZESUWAĆ PALCEM w obie strony.
 * Wcześniej dotknięcie tylko zatrzymywało animację. Teraz przy dotyku (albo
 * przewijaniu w bok gładzikiem) animacja CSS ustępuje zwykłemu przewijaniu
 * w tym samym miejscu paska (`data-reka`), a 2,5 s po ostatnim ruchu rusza
 * dalej od miejsca, w którym pasek został. Pętla działa też przy ręcznym
 * przewijaniu (przeskok o szerokość jednej grupy na końcach).
 */
export function KopiaGrupy({ className }: { className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const wzor = el?.previousElementSibling as HTMLElement | null | undefined;
    const tor = el?.parentElement;
    const rama = tor?.parentElement;
    if (!el || !wzor || !tor || !rama) return;
    el.innerHTML = wzor.innerHTML;
    // Dopiero teraz wolno ruszyć animacją — patrz MARQUEE_CSS.
    tor.setAttribute("data-gotowe", "1");

    const wstecz = rama.getAttribute("data-dir") === "rev";
    let reka = false;
    let dotyk = false;
    let trwanie = 60;
    let stoper: ReturnType<typeof setTimeout> | undefined;
    /** Długość jednej pętli: szerokość grupy + odstęp między grupami. */
    const okres = () => el.offsetLeft - wzor.offsetLeft;
    const odlicz = () => {
      clearTimeout(stoper);
      stoper = setTimeout(wznow, 2500);
    };

    function naReke() {
      odlicz();
      if (reka) return;
      const P = okres();
      if (P <= 0) return;
      const cs = getComputedStyle(tor!);
      const d = parseFloat(cs.animationDuration);
      if (d > 0) trwanie = d;
      let x = -new DOMMatrixReadOnly(cs.transform).m41 + rama!.scrollLeft;
      x = ((x % P) + P) % P;
      reka = true;
      tor!.setAttribute("data-reka", "1");
      // Zostaw miejsce na ruch w obie strony (na samym początku nie da się cofnąć).
      const max = rama!.scrollWidth - rama!.clientWidth;
      if (x < 60 && x + P <= max) x += P;
      rama!.scrollLeft = x;
    }

    function wznow() {
      if (!reka) return;
      if (dotyk) return odlicz();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const P = okres();
      if (P <= 0) return;
      const x = ((rama!.scrollLeft % P) + P) % P;
      const t = (wstecz ? 1 - x / P : x / P) * trwanie;
      tor!.style.animationDelay = `-${t.toFixed(3)}s`;
      reka = false;
      tor!.removeAttribute("data-reka");
      rama!.scrollLeft = 0;
    }

    function poPrzewinieciu() {
      if (!reka) {
        if (rama!.scrollLeft !== 0) naReke();
        return;
      }
      odlicz();
      const P = okres();
      const max = rama!.scrollWidth - rama!.clientWidth;
      const x = rama!.scrollLeft;
      if (x <= 0 && P <= max) rama!.scrollLeft = x + P;
      else if (x >= max - 1 && x - P >= 0) rama!.scrollLeft = x - P;
    }

    const start = () => {
      dotyk = true;
      naReke();
    };
    const koniec = () => {
      dotyk = false;
      odlicz();
    };
    rama.addEventListener("touchstart", start, { passive: true });
    rama.addEventListener("touchend", koniec, { passive: true });
    rama.addEventListener("touchcancel", koniec, { passive: true });
    rama.addEventListener("scroll", poPrzewinieciu, { passive: true });
    return () => {
      clearTimeout(stoper);
      rama.removeEventListener("touchstart", start);
      rama.removeEventListener("touchend", koniec);
      rama.removeEventListener("touchcancel", koniec);
      rama.removeEventListener("scroll", poPrzewinieciu);
    };
  }, []);
  return <div ref={ref} className={className} aria-hidden="true" />;
}
