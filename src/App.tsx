import React, { useEffect, useMemo, useRef, useState } from 'react';
import { tags, type CommandEntry } from './data/entries';
import type { FilterTag } from '@/domain/models';
import { createKernel } from '@/di/container';
import { t, type Locale } from '@/i18n';

export default function App(){
  const [query, setQuery] = useState('');
  const [active, setActive] = useState<FilterTag | 'all'>('all');
  const [selected, setSelected] = useState(0);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [showExperimental, setShowExperimental] = useState(false);
  const [showDebug, setShowDebug] = useState(false);
  const [locale, setLocale] = useState<Locale>('en');

  const kernel = useMemo(createKernel, []);
  const [results, setResults] = useState<CommandEntry[]>([]);

  useEffect(() => {
    kernel.searchEntries.execute({ query, tag: active }).then(list => {
      const filtered = showExperimental ? list : list.filter(e => !e.experimental);
      setResults(filtered);
      setSelected(0);
    });
  }, [query, active, kernel, showExperimental]);

  // Global shortcuts: '/' focuses search, Esc clears
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '/' && (document.activeElement !== searchRef.current)){
        e.preventDefault();
        searchRef.current?.focus();
      } else if (e.key === 'Escape'){
        if (query) setQuery('');
      } else if (e.key === 'ArrowDown'){
        e.preventDefault();
        setSelected(s => Math.min(s + 1, Math.max(0, results.length - 1)));
      } else if (e.key === 'ArrowUp'){
        e.preventDefault();
        setSelected(s => Math.max(0, s - 1));
      } else if (e.key === 'Enter'){
        const el = cardRefs.current[selected];
        el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [query, results.length, selected]);

  return (
    <div className="shell">
      <header className="title">
        <div className="logo" aria-hidden />
        <div>
          <h1>{t(locale).title}</h1>
          <div className="subtitle">{t(locale).subtitle}</div>
        </div>
        <div style={{marginLeft:'auto', display:'flex', gap:8}}>
          <button className="chip" onClick={()=>setLocale(prev=> prev==='en'?'ru':'en')} aria-label="Toggle language">{locale==='en'?t(locale).ru:t(locale).en}</button>
          <button className="chip" onClick={()=>setShowExperimental(v=>!v)} aria-pressed={showExperimental}>{t(locale).showExperimental}</button>
          <button className="chip" onClick={()=>setShowDebug(v=>!v)} aria-pressed={showDebug}>{t(locale).debug}</button>
        </div>
      </header>

      <div className="search" data-testid="search">
        <input
          autoFocus
          placeholder={t(locale).searchPlaceholder}
          value={query}
          onChange={(e)=>setQuery(e.target.value)}
          aria-label="Search"
          data-testid="search-input"
          ref={searchRef}
        />
        {query && (
          <button className="clear-btn" aria-label="Clear search" onClick={()=>setQuery('')}>✕</button>
        )}
      </div>

      <div className="filters">
        <Chip label="All" active={active==='all'} onClick={()=>setActive('all')} />
        {tags.map(t => (
          <Chip key={t.id} label={t.label} active={active===t.id} onClick={()=>setActive(t.id)} />
        ))}
      </div>

      <div className="muted" aria-live="polite" style={{marginBottom: 12}}>
        {t(locale).results(results.length, active!=='all' ? tags.find(tg=>tg.id===active)?.label : undefined)}
      </div>

      {showDebug && (
        <div className="cmd" style={{marginBottom:12}}>
          <div><strong>query</strong>: {kernel.engine.diagnostics().lastQuery || '—'}</div>
          <div><strong>usedFallback</strong>: {String(kernel.engine.diagnostics().usedFallback)}</div>
          <div><strong>indexSize</strong>: {kernel.engine.diagnostics().indexSize}</div>
        </div>
      )}

      {results.length === 0 ? (
        <div className="empty">No results. Try broader terms or clear filters.</div>
      ) : (
        <div className="grid" data-testid="results-grid">
          {results.map((e, i) => (
            <Card
              key={e.id}
              entry={e}
              selected={i===selected}
              setRef={(el)=>{ cardRefs.current[i]=el; }}
              onHover={() => setSelected(i)}
            />
          ))}
        </div>
      )}

      <footer className="footer">
        Sources: Official OpenAI docs and repo.
        <span> · </span>
        <a className="link" href="https://developers.openai.com/codex/cli" target="_blank" rel="noreferrer">Codex CLI docs</a>
        <span> · </span>
        <a className="link" href="https://github.com/openai/codex" target="_blank" rel="noreferrer">openai/codex</a>
        <span> · </span>
        <a className="link" href="https://help.openai.com" target="_blank" rel="noreferrer">Help Center</a>
        <span> · </span>
        Developed by <a className="link" href="https://github.com/pavelsukhachev" target="_blank" rel="noreferrer">Pavel Sukhachev</a>
      </footer>
    </div>
  );
}

function Chip({label, active, onClick}:{label:string; active?:boolean; onClick?:()=>void}){
  return <button className={`chip filter ${active?'active':''}`} onClick={onClick}>{label}</button>;
}

function Card({entry, selected, setRef, onHover}:{entry: CommandEntry; selected?: boolean; setRef?:(el:HTMLElement|null)=>void; onHover?:()=>void}){
  return (
    <article ref={setRef as any} className={`card ${selected?'selected':''}`} aria-labelledby={`t-${entry.id}`} tabIndex={0} onMouseEnter={onHover}>
      <div className="row"><span className="chip">{entry.category}</span></div>
      <h3 id={`t-${entry.id}`} style={{margin:0}}>{entry.title}</h3>
      <div className="muted">{entry.summary}</div>
      {entry.command && (
        <div>
          <pre className="cmd" aria-label="Command"><code>{entry.command}</code></pre>
          <div className="row"><CopyButton text={entry.command} /></div>
        </div>
      )}
      {entry.examples.length>0 && (
        <div>
          <div className="muted" style={{marginBottom:6}}>Examples</div>
          {entry.examples.map((ex,i)=> (
            <div key={i} style={{marginTop:6}}>
              <div className="cmd" style={{whiteSpace:'pre-wrap'}}>{ex.text}</div>
              <div className="row"><CopyButton text={ex.text} /></div>
            </div>
          ))}
        </div>
      )}
      {entry.tips && entry.tips.length>0 && (
        <div className="muted" style={{marginTop:6}}>
          <div style={{marginBottom:6}}>Safety tips</div>
          <ul style={{marginTop:0, paddingLeft:18}}>
            {entry.tips.map((tip, i)=> (<li key={i}>{tip}</li>))}
          </ul>
        </div>
      )}
      {entry.notes && <div className="muted" style={{marginTop:6}}>{entry.notes}</div>}
    </article>
  );
}

function CopyButton({text}:{text:string}){
  const [copied, setCopied] = React.useState(false);
  return (
    <button className="chip" onClick={async ()=>{ await navigator.clipboard.writeText(text); setCopied(true); setTimeout(()=>setCopied(false), 1200); }} aria-live="polite">
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}
