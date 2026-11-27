import { marked } from 'marked';
import DOMPurify from 'dompurify';
import Prism from 'prismjs';

export function renderMarkdown(markdown) {
  const raw = marked.parse(markdown, { breaks: true, gfm: true, async: false });
  const fragment = DOMPurify.sanitize(raw, {
    RETURN_DOM_FRAGMENT: true,
    USE_PROFILES: { html: true },
    FORBID_TAGS: ['style','form','input','button','iframe','object','embed','video','audio','source','link','meta'],
    FORBID_ATTR: ['style','srcset','ping','target','id','name'],
  });
  for (const link of fragment.querySelectorAll('a[href]')) {
    link.setAttribute('rel', 'noopener noreferrer');
  }
  for (const img of fragment.querySelectorAll('img')) {
    const src = img.getAttribute('src') || '';
    if (src !== './markdown-studio.svg') {
      const replacement = document.createElement('span');
      replacement.textContent = '[Image: ' + (img.getAttribute('alt') || 'external image blocked') + ']';
      img.replaceWith(replacement);
    }
  }
  for (const code of fragment.querySelectorAll('pre code')) {
    const language = Array.from(code.classList).find(c => c.startsWith('language-'))?.slice(9);
    if (language && ['javascript','js','markup','html','css','clike'].includes(language) && Prism.languages[language]) {
      code.innerHTML = Prism.highlight(code.textContent, Prism.languages[language], language);
    }
  }
  const container = document.createElement('div');
  container.append(fragment);
  return DOMPurify.sanitize(container.innerHTML, {
    USE_PROFILES: { html: true },
    FORBID_TAGS: ['style','form','input','button','iframe','object','embed','video','audio','source','link','meta'],
    FORBID_ATTR: ['style','srcset','ping','target','id','name'],
  });
}
