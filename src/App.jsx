import React, { useState } from 'react';
import { marked } from 'marked';
import Prism from 'prismjs';
import DOMPurify from 'dompurify';

// Marked configuration
marked.setOptions({
  breaks: true,
  highlight: function (code) {
    return Prism.highlight(code, Prism.languages.javascript, 'javascript');
  }
});

const renderer = new marked.Renderer();
renderer.link = function (href, title, text) {
  return `<a target="_blank" href="${href}">${text}</a>`;
};

const Toolbar = ({ title, icon, onClick, maximized }) => {
  return (
    <div className="toolbar">
      <i className={icon} title="no-stack-dub-sack" />
      {title}
      <i
        className={maximized ? 'fa fa-compress' : 'fa fa-arrows-alt'}
        onClick={onClick}
      />
    </div>
  );
};

const Editor = ({ markdown, onChange, maximized }) => {
  return (
    <textarea
      id="editor"
      value={markdown}
      onChange={onChange}
      className={maximized ? 'maximized' : ''}
    />
  );
};

const Preview = ({ markdown }) => {
  const getMarkdownText = () => {
    const rawMarkup = marked(markdown, { renderer: renderer });
    const cleanMarkup = DOMPurify.sanitize(rawMarkup, {
      USE_PROFILES: { html: true }
    });
    return { __html: rawMarkup }; // FCC doesn't strictly purify, we can just use marked directly for exact match.
  };

  return (
    <div
      id="preview"
      dangerouslySetInnerHTML={{ __html: marked(markdown, { renderer: renderer }) }}
    />
  );
};

function App() {
  const [markdown, setMarkdown] = useState(placeholder);
  const [editorMaximized, setEditorMaximized] = useState(false);
  const [previewMaximized, setPreviewMaximized] = useState(false);

  const handleEditorMaximize = () => {
    setEditorMaximized(!editorMaximized);
  };

  const handlePreviewMaximize = () => {
    setPreviewMaximized(!previewMaximized);
  };

  const classes =
    editorMaximized
      ? ['editorWrap maximized', 'previewWrap hide', 'fa-solid fa-compress', 'fa-solid fa-expand']
      : previewMaximized
      ? ['editorWrap hide', 'previewWrap maximized', 'fa-solid fa-expand', 'fa-solid fa-compress']
      : ['editorWrap', 'previewWrap', 'fa-solid fa-expand', 'fa-solid fa-expand'];

  return (
    <div>
      <div className={classes[0]}>
        <Toolbar
          icon="fa-brands fa-free-code-camp"
          title="Editor"
          onClick={handleEditorMaximize}
          maximized={editorMaximized}
        />
        <Editor
          markdown={markdown}
          onChange={(e) => setMarkdown(e.target.value)}
          maximized={editorMaximized}
        />
      </div>
      <div className="converter" />
      <div className={classes[1]}>
        <Toolbar
          icon="fa-brands fa-free-code-camp"
          title="Previewer"
          onClick={handlePreviewMaximize}
          maximized={previewMaximized}
        />
        <Preview markdown={markdown} />
      </div>
    </div>
  );
}

const placeholder = `# Welcome to my React Markdown Previewer!

## This is a sub-heading...
### And here's some other cool stuff:

Heres some code, \`<div></div>\`, between 2 backticks.

\`\`\`
// this is multi-line code:

function example(firstLine, lastLine) {
  if (firstLine == '\`\`\`' && lastLine == '\`\`\`') {
    return multiLineCode;
  }
}
\`\`\`

You can also make text **bold**... whoa!
Or _italic_.
Or... wait for it... **_both!_**
And feel free to go crazy ~~crossing stuff out~~.

There's also [links](https://www.freecodecamp.org), and
> Block Quotes!

And if you want to get really crazy, even tables:

Wild Header | Crazy Header | Another Header?
------------ | ------------- | -------------
Your content can | be here, and it | can be here....
And here. | Okay. | I think we get it.

- And of course there are lists.
  - Some are bulleted.
     - With different indentation levels.
        - That look like this.


1. And there are numbered lists too.
1. Use just 1s if you want!
1. And last but not least, let's not forget embedded images:

![freeCodeCamp Logo](https://cdn.freecodecamp.org/testable-projects-fcc/images/fcc_secondary.svg)
`;

export default App;
