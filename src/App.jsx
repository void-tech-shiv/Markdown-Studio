import { useEffect, useMemo, useRef, useState } from 'react';
import { wrapSelection, stats, safeDraft } from './editorLogic';
import { renderMarkdown } from './renderMarkdown';
import 'prismjs/themes/prism-tomorrow.css';

const sample = "# Welcome to Markdown Studio\n\nWrite Markdown on the left and see the live preview on the right.\n\n## Formatting\n\n**Bold**, *italic*, ~~strikethrough~~ and `inline code`.\n\n> A little clarity goes a long way.\n\n- Live preview\n- Local draft saving\n- Markdown export\n\n[Learn Markdown](https://www.markdownguide.org/)\n\n| Feature | Status |\n| --- | --- |\n| Editor | Ready |\n| Preview | Ready |\n\n```javascript\nconst message = 'Hello, Markdown!';\nconsole.log(message);\n```\n\n![Markdown Studio logo](./markdown-studio.svg)\n";
const key = 'markdown-studio-draft-v1';
function initialDraft() {
  try { return safeDraft(localStorage.getItem(key), sample); } catch { return sample; }
}
export default function App() {
  const [markdown, setMarkdown] = useState(initialDraft);
  const [mode, setMode] = useState('split');
  const [notice, setNotice] = useState('');
  const [storage, setStorage] = useState('Local draft');
  const editor = useRef(null);
  const counts = stats(markdown);
  const preview = useMemo(() => {
    try { return { html: renderMarkdown(markdown), error: false }; }
    catch { return { html: '', error: true }; }
  }, [markdown]);
  useEffect(() => {
    const timer = setTimeout(() => {
      try { localStorage.setItem(key, markdown); setStorage('Draft saved locally'); }
      catch { setStorage('Draft storage unavailable'); }
    }, 250);
    return () => clearTimeout(timer);
  }, [markdown]);
  function format(before, after, placeholder) {
    const el = editor.current;
    if (!el) return;
    const result = wrapSelection(markdown, el.selectionStart, el.selectionEnd, before, after, placeholder);
    if (result.text.length > 100000) { setNotice('Document limit reached.'); return; }
    setMarkdown(result.text);
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(result.start, result.end); });
  }
  function download() {
    const url = URL.createObjectURL(new Blob([markdown], { type: 'text/markdown;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = 'document.md'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice('Markdown export requested.');
  }
  async function copy() {
    try { await navigator.clipboard.writeText(markdown); setNotice('Markdown copied.'); }
    catch { setNotice('Clipboard unavailable. Select and copy the editor text manually.'); }
  }
  function reset() {
    if (window.confirm('Replace your current draft with the example?')) { setMarkdown(sample); setNotice('Example restored.'); }
  }
  return (
    <main className="shell">
      <header className="top"><span className="brand">MARKDOWN<span> / STUDIO</span></span><span className="eyebrow">LOCAL WRITING WORKSPACE</span></header>
      <section className="intro"><p className="eyebrow">WRITE / PREVIEW / EXPORT</p><h1>From plain text to <span>clear ideas.</span></h1><p>A live Markdown workspace with local drafts and sanitized previews.</p></section>
      <div className="toolbar workspace" aria-label="Workspace controls">
        <div className="actions">{['split','editor','preview'].map(view => <button key={view} type="button" aria-pressed={mode === view} onClick={() => setMode(view)}>{view === 'split' ? 'Split view' : view === 'editor' ? 'Editor only' : 'Preview only'}</button>)}</div>
        <div className="actions"><button type="button" onClick={copy}>Copy Markdown</button><button className="primary" type="button" onClick={download}>Export .md</button><button type="button" onClick={reset}>Restore example</button></div>
      </div>
      <div className={'layout ' + mode}>
        <section className="panel" hidden={mode === 'preview'}>
          <div className="panel-title"><h2><label htmlFor="editor">Editor</label></h2><span>{storage}</span></div>
          <div className="toolbar actions" aria-label="Markdown formatting">
            <button type="button" onClick={() => format('**','**','bold')}>Bold</button>
            <button type="button" onClick={() => format('*','*','italic')}>Italic</button>
            <button type="button" onClick={() => format('`','`','code')}>Code</button>
            <button type="button" onClick={() => format('\n## ','\n','Heading')}>Heading</button>
            <button type="button" onClick={() => format('[','](https://example.com)','link')}>Link</button>
          </div>
          <textarea id="editor" ref={editor} value={markdown} maxLength={100000} onChange={e => setMarkdown(e.target.value)} spellCheck={false} />
          <div className="counts">{counts.words} words · {counts.characters} characters · {counts.lines} lines</div>
        </section>
        <section className="panel" hidden={mode === 'editor'}>
          <div className="panel-title"><h2>Live preview</h2><span>Sanitized HTML</span></div>
          {preview.error ? <p role="alert">Unable to render this document.</p> : <div id="preview" dangerouslySetInnerHTML={{ __html: preview.html }} />}
        </section>
      </div>
      <p className="status" role="status">{notice}</p>
      <footer><p>Markdown Studio · Local drafts · External preview images blocked</p><a href="https://github.com/void-tech-shiv/Simple-React-Markdown-Previewer">View source</a></footer>
    </main>
  );
}
