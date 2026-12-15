/** "Tanya Atlas": a small chat card on the home page that answers from the site's own material. */
import { useEffect, useRef, useState, type FormEvent } from 'react';
import Mascot from '../Mascot';
import { ask, GREETING, SUGGESTIONS, type Reply } from '../../lib/atlasGuide';
import { href } from '../../lib/router';

interface Line {
  from: 'atlas' | 'you';
  text: string;
  links?: Reply['links'];
}

export default function AskAtlas() {
  const [lines, setLines] = useState<Line[]>([{ from: 'atlas', text: GREETING }]);
  const [text, setText] = useState('');
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll only the chat box, never the page.
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: 'smooth' });
  }, [lines]);

  const send = (q: string) => {
    const question = q.trim();
    if (!question) return;
    const r = ask(question);
    setLines((l) => [...l, { from: 'you', text: question }, { from: 'atlas', text: r.text, links: r.links }]);
    setText('');
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    send(text);
  };

  return (
    <section className="bg-forest-900 py-16 sm:py-20" aria-labelledby="tanya-atlas">
      <div className="wrap grid items-center gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex min-w-0 items-end gap-4 lg:block">
          <Mascot pose="tunjuk" className="w-32 shrink-0 sm:w-52 lg:mx-auto lg:w-72" />
          <div className="lg:mt-4 lg:text-center">
            <p className="eyebrow text-terracotta-400">Asisten belajar</p>
            <h2 id="tanya-atlas" className="display mt-1 mb-0">Tanya Atlas</h2>
          </div>
        </div>

        <div className="min-w-0 rounded-2xl border border-ivory/15 bg-forest-950/60 p-4 sm:p-5">
          <div ref={log} role="log" aria-live="polite" aria-label="Percakapan dengan pemandu atlas" className="flex max-h-[22rem] min-h-56 flex-col gap-3 overflow-y-auto pr-1">
            {lines.map((l, i) => (
              <div key={i} className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-[0.95rem] leading-snug ${l.from === 'you' ? 'ml-auto bg-gold-500 text-forest-950' : 'border border-ivory/15 bg-forest-900'}`}>
                <p className="m-0">{l.text}</p>
                {l.links && l.links.length > 0 && (
                  <p className="mt-2 mb-0 flex flex-wrap gap-x-4 gap-y-1">
                    {l.links.map((k) => <a key={k.label} className="text-sm font-semibold text-gold-300 underline" href={href(k.to, k.params)}>{k.label} →</a>)}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-2" aria-label="Contoh pertanyaan">
            {SUGGESTIONS.map((s) => <button key={s} type="button" className="chip" onClick={() => send(s)}>{s}</button>)}
          </div>

          <form onSubmit={submit} className="mt-3 flex gap-2">
            <label className="sr-only" htmlFor="tanya-atlas-input">Pertanyaan untuk pemandu atlas</label>
            <input id="tanya-atlas-input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Contoh: apa itu tunggu tubang?" autoComplete="off" className="min-h-11 min-w-0 flex-1 rounded-full border border-ivory/25 bg-forest-950 px-4 text-ivory placeholder:text-ivory/50" />
            <button type="submit" className="btn btn-gold" disabled={!text.trim()}>Tanya</button>
          </form>
        </div>
      </div>
    </section>
  );
}
