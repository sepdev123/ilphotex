import { loader } from '@monaco-editor/react';
import Editor from '@monaco-editor/react';
import * as monaco from '/node_modules/monaco-editor/esm/vs/editor/editor.api.js';
import EditorWorker from '/node_modules/monaco-editor/esm/vs/editor/editor.worker.js?worker';
import CssWorker from '/node_modules/monaco-editor/esm/vs/language/css/css.worker.js?worker';
import HtmlWorker from '/node_modules/monaco-editor/esm/vs/language/html/html.worker.js?worker';
import JsonWorker from '/node_modules/monaco-editor/esm/vs/language/json/json.worker.js?worker';
import TypeScriptWorker from '/node_modules/monaco-editor/esm/vs/language/typescript/ts.worker.js?worker';
import '/node_modules/monaco-editor/esm/vs/basic-languages/monaco.contribution.js';
import '/node_modules/monaco-editor/min/vs/editor/editor.main.css';

globalThis.MonacoEnvironment = {
  getWorker(_workerId, label) {
    if (label === 'json') return new JsonWorker();
    if (label === 'css' || label === 'scss' || label === 'less') return new CssWorker();
    if (label === 'html' || label === 'handlebars' || label === 'razor') return new HtmlWorker();
    if (label === 'typescript' || label === 'javascript') return new TypeScriptWorker();
    return new EditorWorker();
  },
};

loader.config({ monaco });

const defaultOptions = {
  automaticLayout: true,
  bracketPairColorization: { enabled: true },
  cursorBlinking: 'smooth',
  fontFamily: "'Cascadia Code', 'Consolas', 'Courier New', monospace",
  fontLigatures: true,
  formatOnPaste: true,
  formatOnType: true,
  glyphMargin: true,
  lineNumbers: 'on',
  padding: { top: 12, bottom: 12 },
  scrollBeyondLastLine: false,
  smoothScrolling: true,
  tabSize: 2,
  wordWrap: 'on',
};

export default function AcademyCodeEditor({ height, path, language, value, onChange, ariaLabel, minimap = true, fontSize = 14 }) {
  return (
    <Editor
      height={height}
      path={path}
      language={language}
      value={value}
      onChange={onChange}
      theme="vs-dark"
      loading={<div className="grid place-items-center bg-[#1E1E1E] text-sm text-slate-400" style={{ height }}>Loading code editor…</div>}
      options={{
        ...defaultOptions,
        ariaLabel,
        fontSize,
        minimap: { enabled: minimap, scale: 0.75 },
      }}
    />
  );
}
