'use client';
import { useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

export const CV = '/Rivujit_Das_CV.pdf';
const PAGES = [1, 2, 3].map((n) => `/cv/page-${n}.webp`);

// Opens the CV in a window over the page; nothing is downloaded. The pages are shown as
// images, which look the same in every browser and on phones; the PDF is one tap away.
export default function Cv({ className, label = 'CV', children }) {
  const box = useRef(null), [shown, setShown] = useState(false);
  function open(e) {
    const d = box.current;
    if (!d?.showModal) return;
    e.preventDefault(); setShown(true); d.showModal(); document.documentElement.classList.add('cvopen');
  }
  return (
    <>
      <a className={className} href={CV} target="_blank" rel="noreferrer" aria-label={label} onClick={open}>{children}</a>
      <dialog ref={box} className="cvwin" aria-label="Rivujit Das, CV" onClose={() => document.documentElement.classList.remove('cvopen')} onClick={(e) => { if (e.target === e.currentTarget) box.current.close(); }}>
        <div className="cvbar">
          <strong>Curriculum Vitae</strong>
          <a className="textlink" href={CV} target="_blank" rel="noreferrer">Open PDF <ArrowUpRight size={15} /></a>
          <button type="button" className="cvclose" onClick={() => box.current.close()} aria-label="Close CV"><X size={20} /></button>
        </div>
        <div className="cvpages" tabIndex={0}>
          {shown && PAGES.map((src, i) => <img key={src} src={src} width="1530" height="1980" alt={`CV page ${i + 1} of ${PAGES.length}`} decoding="async" />)}
        </div>
      </dialog>
    </>
  );
}
