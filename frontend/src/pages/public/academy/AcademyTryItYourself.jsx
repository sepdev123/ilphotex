import { lazy, Suspense, useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  HiArrowLeft,
  HiArrowPath,
  HiCheck,
  HiCodeBracket,
  HiCommandLine,
  HiDocument,
  HiFolder,
  HiFolderPlus,
  HiGlobeAlt,
  HiPlay,
  HiPlus,
  HiStop,
  HiTrash,
} from 'react-icons/hi2';

const AcademyCodeEditor = lazy(() => import('./AcademyCodeEditor'));

const STORAGE_KEY = 'ilphotex_academy_ide_projects_v1';
const languageByExtension = {
  bash: 'shell', c: 'c', cjs: 'javascript', cc: 'cpp', cjsx: 'javascript', clj: 'clojure',
  coffee: 'coffeescript', cpp: 'cpp', cs: 'csharp', csh: 'shell', cxx: 'cpp', dart: 'dart',
  dockerfile: 'dockerfile', ex: 'elixir', exs: 'elixir', go: 'go', gql: 'graphql', graphql: 'graphql',
  h: 'cpp', handlebars: 'handlebars', hcl: 'hcl', hh: 'cpp', hpp: 'cpp', hxx: 'cpp',
  html: 'html', htm: 'html', ini: 'ini', java: 'java', jl: 'julia', js: 'javascript',
  json: 'json', jsonc: 'json', jsx: 'javascript', kt: 'kotlin', kts: 'kotlin', less: 'less',
  lua: 'lua', md: 'markdown', mdx: 'mdx', mjs: 'javascript', php: 'php', pl: 'perl',
  ps1: 'powershell', py: 'python', r: 'r', rb: 'ruby', rs: 'rust', scss: 'scss',
  sh: 'shell', sol: 'solidity', sql: 'sql', swift: 'swift', ts: 'typescript',
  tsx: 'typescript', txt: 'plaintext', vb: 'vb', xml: 'xml', yaml: 'yaml', yml: 'yaml',
};
const editorLanguages = [
  ['auto', 'Auto detect'],
  ['javascript', 'JavaScript'],
  ['typescript', 'TypeScript'],
  ['python', 'Python'],
  ['html', 'HTML'],
  ['css', 'CSS'],
  ['json', 'JSON'],
  ['php', 'PHP'],
  ['sql', 'SQL'],
  ['java', 'Java'],
  ['c', 'C'],
  ['cpp', 'C++'],
  ['csharp', 'C#'],
  ['go', 'Go'],
  ['rust', 'Rust'],
  ['ruby', 'Ruby'],
  ['solidity', 'Solidity'],
  ['shell', 'Shell'],
  ['powershell', 'PowerShell'],
  ['yaml', 'YAML'],
  ['markdown', 'Markdown'],
  ['xml', 'XML'],
  ['dockerfile', 'Dockerfile'],
  ['plaintext', 'Plain text'],
];

function detectLanguage(filePath = '') {
  const fileName = filePath.split('/').pop()?.toLowerCase() || '';
  if (fileName === 'dockerfile' || fileName.startsWith('dockerfile.')) return 'dockerfile';
  const extension = fileName.includes('.') ? fileName.split('.').pop() : '';
  return languageByExtension[extension] || 'plaintext';
}

const projectTemplates = {
  'HTML, CSS & JavaScript': [
    {
      path: 'index.html',
      content: '<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>My first page</title>\n</head>\n<body>\n  <main class="card">\n    <h1>Hello, Academy!</h1>\n    <p>Start editing this page to make it your own.</p>\n    <button id="welcome-button">Click me</button>\n  </main>\n</body>\n</html>',
    },
    {
      path: 'styles.css',
      content: 'body {\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n  margin: 0;\n  background: #f5f7fb;\n  font-family: system-ui, sans-serif;\n}\n\n.card {\n  max-width: 32rem;\n  padding: 2rem;\n  border-radius: 1rem;\n  background: white;\n  box-shadow: 0 12px 30px #12004a18;\n}\n\nbutton {\n  border: 0;\n  border-radius: .6rem;\n  padding: .7rem 1rem;\n  background: #173a9b;\n  color: white;\n  cursor: pointer;\n}',
    },
    {
      path: 'app.js',
      content: "document.querySelector('#welcome-button').addEventListener('click', () => {\n  document.querySelector('h1').textContent = 'Great work!';\n});",
    },
  ],
  'Node.js + Express': [
    {
      path: 'index.js',
      content: "const express = require('express');\nconst app = express();\n\napp.get('/', (req, res) => {\n  res.json({ message: 'Muraho from EdTech Academy!' });\n});\n\napp.listen(3000, () => console.log('Server running on port 3000'));",
    },
    { path: 'package.json', content: '{\n  "name": "academy-project",\n  "version": "1.0.0",\n  "scripts": {\n    "start": "node index.js"\n  },\n  "dependencies": {\n    "express": "^4.21.0"\n  }\n}' },
    { path: 'README.md', content: '# Academy project\n\nYour Node.js + Express project starts here.' },
  ],
  Python: [
    { path: 'main.py', content: 'def greet(name):\n    return f"Muraho, {name}!"\n\n\nif __name__ == "__main__":\n    print(greet("Academy"))' },
    { path: 'README.md', content: '# Python project\n\nEdit main.py to get started.' },
  ],
  'Solidity (Smart contracts)': [
    { path: 'contracts/HelloAcademy.sol', content: '// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\ncontract HelloAcademy {\n    string public message = "Muraho from Academy!";\n\n    function updateMessage(string memory newMessage) public {\n        message = newMessage;\n    }\n}' },
    { path: 'README.md', content: '# Solidity project\n\nA simple smart contract practice project.' },
  ],
};

const quickTasks = [
  {
    title: 'Build a welcome page',
    description: 'Add a heading that says “Welcome to Academy” and a paragraph introducing yourself.',
    starter: '<main>\n  <h1>Welcome to Academy</h1>\n  <p>Write a short introduction here.</p>\n</main>',
    check: (code) => /<h1[^>]*>[\s\S]*welcome to academy[\s\S]*<\/h1>/i.test(code) && /<p[^>]*>[\s\S]*<\/p>/i.test(code),
  },
  {
    title: 'Make a colorful card',
    description: 'Use CSS to give the .card a background color and rounded corners.',
    starter: '<article class="card">\n  <h1>My learning card</h1>\n  <p>Practice makes progress.</p>\n</article>\n\n<style>\n.card {\n  padding: 24px;\n  /* Add a background and rounded corners */\n}\n</style>',
    check: (code) => /\.card\s*\{[^}]*background(?:-color)?\s*:[^;}]+/i.test(code) && /\.card\s*\{[^}]*border-radius\s*:[^;}]+/i.test(code),
  },
  {
    title: 'Add an interactive button',
    description: 'Make the button increase the counter when it is clicked.',
    starter: '<p>Count: <span id="count">0</span></p>\n<button id="add">Add one</button>\n\n<script>\nlet count = 0;\ndocument.querySelector("#add").addEventListener("click", () => {\n  // Update the count and show it on the page\n});\n</script>',
    check: (code) => /count\s*\+\+/i.test(code) && /textContent\s*=/i.test(code),
  },
];

const starterProject = {
  id: 'welcome-project',
  name: 'my-first-project',
  technology: 'HTML, CSS & JavaScript',
  files: projectTemplates['HTML, CSS & JavaScript'],
  updatedAt: new Date().toISOString(),
};

function readProjects() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (Array.isArray(stored) && stored.every((project) => project && typeof project.id === 'string' && Array.isArray(project.files))) {
      return stored;
    }
  } catch {
    return [starterProject];
  }
  return [starterProject];
}

function getPreviewDocument(project) {
  const htmlFile = project.files.find((file) => file.path.toLowerCase() === 'index.html');
  if (!htmlFile) return '';

  const css = project.files
    .filter((file) => file.path.toLowerCase().endsWith('.css'))
    .map((file) => file.content)
    .join('\n');
  const js = project.files
    .filter((file) => file.path.toLowerCase().endsWith('.js'))
    .map((file) => file.content)
    .join('\n');
  const policy = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data: blob:; font-src data:; connect-src \'none\'; form-action \'none\'; frame-src \'none\'; object-src \'none\'; base-uri \'none\'">';
  let html = htmlFile.content;

  if (/<head[^>]*>/i.test(html)) {
    html = html.replace(/<head[^>]*>/i, (head) => `${head}${policy}<style>${css}</style>`);
  } else {
    html = `${policy}<style>${css}</style>${html}`;
  }
  if (js) {
    const script = `<script>${js.replace(/<\/script/gi, '<\\/script')}</script>`;
    html = /<\/body>/i.test(html) ? html.replace(/<\/body>/i, `${script}</body>`) : `${html}${script}`;
  }
  return html;
}

function formatEditedTime(value) {
  const time = new Date(value).getTime();
  if (!Number.isFinite(time)) return 'just now';
  const minutes = Math.max(0, Math.floor((Date.now() - time) / 60000));
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `edited ${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `edited ${hours}h ago`;
  return `edited ${Math.floor(hours / 24)}d ago`;
}

export default function AcademyTryItYourself() {
  const { application } = useOutletContext();
  const [projects, setProjects] = useState(readProjects);
  const [mode, setMode] = useState('projects');
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [activeFilePath, setActiveFilePath] = useState('');
  const [editorLanguageOverride, setEditorLanguageOverride] = useState('auto');
  const [modalOpen, setModalOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectTechnology, setNewProjectTechnology] = useState('Node.js + Express');
  const [projectError, setProjectError] = useState('');
  const [saveError, setSaveError] = useState('');
  const [runMessage, setRunMessage] = useState('');
  const [command, setCommand] = useState('');
  const [terminalLines, setTerminalLines] = useState(['Welcome to the Academy browser workspace.', 'Type help to see the available workspace commands.']);
  const [previewKey, setPreviewKey] = useState(0);
  const [newFileDialog, setNewFileDialog] = useState(null);
  const [newFilePath, setNewFilePath] = useState('');
  const [taskIndex, setTaskIndex] = useState(0);
  const [quickCode, setQuickCode] = useState(quickTasks[0].starter);
  const [quickFeedback, setQuickFeedback] = useState('');
  const [quickPreviewKey, setQuickPreviewKey] = useState(0);
  const [activePane, setActivePane] = useState('editor');

  const persistProjects = (nextProjects) => {
    setProjects(nextProjects);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProjects));
      setSaveError('');
    } catch {
      setSaveError('Unable to save projects in this browser. Check available storage space or browser privacy settings.');
    }
  };

  const activeProject = projects.find((project) => project.id === activeProjectId) || null;
  const activeFile = activeProject?.files.find((file) => file.path === activeFilePath) || activeProject?.files[0] || null;
  const editorLanguage = editorLanguageOverride === 'auto' ? detectLanguage(activeFile?.path) : editorLanguageOverride;
  const profileFields = application
    ? [application.first_name, application.last_name, application.email, application.phone, application.username, application.specialization, application.academic_level, application.campus, application.start_date, application.end_date]
    : [];
  const profileCompletion = profileFields.length
    ? Math.round((profileFields.filter(Boolean).length / profileFields.length) * 100)
    : 0;

  const updateProject = (updater) => {
    persistProjects(projects.map((project) => {
      if (project.id !== activeProjectId) return project;
      return { ...updater(project), updatedAt: new Date().toISOString() };
    }));
  };

  const updateActiveFile = (content) => {
    updateProject((project) => ({
      ...project,
      files: project.files.map((file) => file.path === activeFile?.path ? { ...file, content } : file),
    }));
  };

  const createProject = (event) => {
    event.preventDefault();
    const name = newProjectName.trim();
    if (!name) {
      setProjectError('Enter a project name.');
      return;
    }
    if (name.length > 50 || /[<>:"/\\|?*]/.test(name)) {
      setProjectError('Use a project name of 50 characters or fewer without special file-system characters.');
      return;
    }
    const files = projectTemplates[newProjectTechnology].map((file) => ({ ...file }));
    const project = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name,
      technology: newProjectTechnology,
      files,
      updatedAt: new Date().toISOString(),
    };
    persistProjects([project, ...projects]);
    setActiveProjectId(project.id);
    setActiveFilePath(files[0].path);
    setRunMessage('');
    setTerminalLines(['Project created.', 'This browser workspace saves files on this device.']);
    setModalOpen(false);
    setNewProjectName('');
    setProjectError('');
  };

  const deleteProject = (id) => {
    const project = projects.find((item) => item.id === id);
    if (!project || !window.confirm(`Delete "${project.name}" and its local files?`)) return;
    persistProjects(projects.filter((item) => item.id !== id));
    if (activeProjectId === id) {
      setActiveProjectId(null);
      setActiveFilePath('');
      setRunMessage('');
    }
  };

  const addWorkspaceItem = (event) => {
    event.preventDefault();
    if (!newFileDialog || !activeProject) return;
    const name = newFilePath.trim().replace(/\\/g, '/');
    if (!name || name.startsWith('/') || name.split('/').some((part) => !part || part === '.' || part === '..')) {
      setProjectError('Enter a valid relative file or folder name.');
      return;
    }
    const path = newFileDialog === 'folder' ? `${name.replace(/\/+$/, '')}/README.md` : name;
    if (activeProject.files.some((file) => file.path === path)) {
      setProjectError('A file with that name already exists.');
      return;
    }
    updateProject((project) => ({
      ...project,
      files: [...project.files, { path, content: newFileDialog === 'folder' ? `# ${name.split('/').pop()}\n` : '' }],
    }));
    setActiveFilePath(path);
    setNewFileDialog(null);
    setNewFilePath('');
    setProjectError('');
  };

  const runTerminalCommand = (event) => {
    event.preventDefault();
    const text = command.trim();
    if (!text) return;
    const [verb, ...args] = text.split(/\s+/);
    const output = [`$ ${text}`];
    if (verb === 'help') {
      output.push('Available commands: help, ls, pwd, cat <file>, clear');
      output.push('Package installation and server execution need the Academy code runner.');
    } else if (verb === 'clear') {
      setTerminalLines([]);
      setCommand('');
      return;
    } else if (verb === 'pwd') {
      output.push(`/workspace/${activeProject?.name || 'project'}`);
    } else if (verb === 'ls' || verb === 'dir') {
      output.push(...(activeProject?.files.map((file) => file.path) || []));
      if (!activeProject?.files.length) output.push('(no files)');
    } else if (verb === 'cat') {
      const file = activeProject?.files.find((item) => item.path === args.join(' '));
      output.push(file ? file.content : 'File not found. Use ls to list project files.');
    } else if (verb === 'npm' || verb === 'node' || verb === 'python' || verb === 'python3') {
      output.push('The Academy code runner is not connected. Files are saved locally; use Browser preview for HTML/CSS/JS projects.');
    } else {
      output.push(`Command "${verb}" is not available in the browser workspace. Type help for supported commands.`);
    }
    setTerminalLines((current) => [...current, ...output]);
    setCommand('');
  };

  const runProject = () => {
    if (!activeProject) return;
    if (!activeProject.files.some((file) => file.path.toLowerCase() === 'index.html')) {
      setRunMessage('The code runner is not connected yet. Your files are saved in this browser. Browser preview works for projects with an index.html file.');
      return;
    }
    setPreviewKey((current) => current + 1);
    setRunMessage('Preview refreshed in an isolated browser frame. Network access is disabled.');
    setActivePane('preview');
  };

  const selectTask = (index) => {
    setTaskIndex(index);
    setQuickCode(quickTasks[index].starter);
    setQuickFeedback('');
    setQuickPreviewKey((current) => current + 1);
  };

  const quickPreview = useMemo(() => ({
    id: quickPreviewKey,
    srcDoc: `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; form-action 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'"></head><body>${quickCode.replace(/<\/script/gi, '<\\/script')}</body></html>`,
  }), [quickCode, quickPreviewKey]);

  return (
    <div className="mx-auto max-w-[1500px] space-y-5">
      <section className="rounded-2xl border border-[#CBD5E1] bg-[#EDF0F5] p-4 shadow-sm sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-[#12004A]">Your profile is {profileCompletion}% complete</p>
            <p className="mt-1 text-sm text-[#64748B]">Your Academy profile information is used to personalize your learning space.</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white">
              <div className="h-full rounded-full bg-[#173A9B] transition-all" style={{ width: `${profileCompletion}%` }} />
            </div>
          </div>
          <span className="rounded-full bg-[#173A9B] px-4 py-2 text-sm font-bold text-white">{application.first_name} {application.last_name}</span>
        </div>
      </section>

      <header>
        <h2 className="text-3xl font-extrabold text-[#12004A]">Try it yourself</h2>
        <p className="mt-1 text-[#64748B]">Create projects with files and folders, explore code, and preview web pages in your browser.</p>
      </header>

      <div className="inline-flex rounded-xl bg-[#E9EDF2] p-1" role="tablist" aria-label="Practice mode">
        <button type="button" role="tab" aria-selected={mode === 'projects'} onClick={() => setMode('projects')} className={`rounded-lg px-4 py-2 text-sm font-semibold ${mode === 'projects' ? 'bg-white text-[#12004A] shadow-sm' : 'text-[#64748B] hover:text-[#12004A]'}`}>
          IDE projects
        </button>
        <button type="button" role="tab" aria-selected={mode === 'quick'} onClick={() => { setMode('quick'); setActiveProjectId(null); }} className={`rounded-lg px-4 py-2 text-sm font-semibold ${mode === 'quick' ? 'bg-white text-[#12004A] shadow-sm' : 'text-[#64748B] hover:text-[#12004A]'}`}>
          Quick practice
        </button>
      </div>

      {saveError && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{saveError}</p>}

      {mode === 'projects' && !activeProject && (
        <section>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#64748B]">Projects are saved in this browser on this device.</p>
            <button type="button" onClick={() => { setModalOpen(true); setProjectError(''); }} className="inline-flex items-center gap-2 rounded-full bg-[#12004A] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#173A9B]">
              <HiPlus size={18} /> New project
            </button>
          </div>

          {projects.length ? (
            <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => (
                <article key={project.id} className="group flex items-start justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm transition hover:border-[#94A3B8] hover:shadow-md">
                  <button type="button" onClick={() => { setActiveProjectId(project.id); setActiveFilePath(project.files[0]?.path || ''); setRunMessage(''); setTerminalLines(['Workspace ready.', 'Type help to see available commands.']); }} className="flex min-w-0 flex-1 items-start gap-3 text-left">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#EAF5FF] text-[#173A9B]"><HiFolder size={20} /></span>
                    <span className="min-w-0">
                      <span className="block truncate font-bold text-[#12004A]">{project.name}</span>
                      <span className="mt-0.5 block text-xs text-[#64748B]">{project.technology} · {formatEditedTime(project.updatedAt)}</span>
                      <span className="mt-1 block text-xs text-[#64748B]">{project.files.length} {project.files.length === 1 ? 'file' : 'files'}</span>
                    </span>
                  </button>
                  <button type="button" aria-label={`Delete ${project.name}`} onClick={() => deleteProject(project.id)} className="rounded-lg p-2 text-[#64748B] hover:bg-red-50 hover:text-red-700"><HiTrash size={18} /></button>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border border-dashed border-[#94A3B8] bg-white p-10 text-center">
              <HiFolder className="mx-auto text-[#64748B]" size={38} />
              <h3 className="mt-3 font-bold text-[#172033]">No projects yet</h3>
              <p className="mt-1 text-sm text-[#64748B]">Create a project to start practicing.</p>
            </div>
          )}
        </section>
      )}

      {mode === 'projects' && activeProject && (
        <section className="overflow-hidden rounded-2xl border border-[#D7DEE8] bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] px-4 py-3">
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => { setActiveProjectId(null); setActiveFilePath(''); }} className="inline-flex items-center gap-2 text-sm font-semibold text-[#173A9B] hover:underline">
                <HiArrowLeft /> Projects
              </button>
              <span className="font-bold text-[#12004A]">{activeProject.name}</span>
              <span className="rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-semibold text-[#475569]">{activeProject.technology}</span>
              <span className="rounded-full border border-[#E2E8F0] px-3 py-1 text-xs text-[#64748B]"><HiGlobeAlt className="mr-1 inline" />Browser mode</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" onClick={runProject} className="inline-flex items-center gap-2 rounded-full bg-[#173A9B] px-4 py-2 text-sm font-bold text-white hover:bg-[#12004A]"><HiPlay /> Run</button>
              <button type="button" onClick={() => setRunMessage('Preview stopped.')} className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] px-4 py-2 text-sm font-semibold text-[#475569] hover:bg-[#F8FAFC]"><HiStop /> Stop</button>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] px-3 py-2 text-xs font-semibold text-[#64748B]"><HiCheck className="text-emerald-600" /> Saved</span>
              <button type="button" onClick={() => setActivePane('preview')} disabled={!activeProject.files.some((file) => file.path.toLowerCase() === 'index.html')} className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] px-4 py-2 text-sm font-semibold text-[#173A9B] hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-50"><HiGlobeAlt /> Preview</button>
            </div>
          </div>

          <div className="grid min-h-[570px] lg:grid-cols-[230px_minmax(0,1fr)]">
            <aside className="border-b border-[#E2E8F0] bg-[#FBFCFE] lg:border-b-0 lg:border-r">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] px-3 py-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#475569]">Files</span>
                <div className="flex gap-1">
                  <button type="button" title="New file" aria-label="New file" onClick={() => { setNewFileDialog('file'); setNewFilePath(''); setProjectError(''); }} className="rounded p-1.5 text-[#64748B] hover:bg-[#EAF5FF] hover:text-[#173A9B]"><HiDocument size={17} /></button>
                  <button type="button" title="New folder" aria-label="New folder" onClick={() => { setNewFileDialog('folder'); setNewFilePath(''); setProjectError(''); }} className="rounded p-1.5 text-[#64748B] hover:bg-[#EAF5FF] hover:text-[#173A9B]"><HiFolderPlus size={18} /></button>
                  <button type="button" title="Refresh files" aria-label="Refresh files" onClick={() => setActiveFilePath(activeFile?.path || '')} className="rounded p-1.5 text-[#64748B] hover:bg-[#EAF5FF] hover:text-[#173A9B]"><HiArrowPath size={17} /></button>
                </div>
              </div>
              <div className="max-h-64 overflow-auto p-2 lg:max-h-[510px]">
                {activeProject.files.map((file) => (
                  <button key={file.path} type="button" onClick={() => { setActiveFilePath(file.path); setActivePane('editor'); }} className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm ${activeFile?.path === file.path ? 'bg-[#EAF5FF] font-semibold text-[#173A9B]' : 'text-[#475569] hover:bg-[#F1F5F9]'}`}>
                    {file.path.includes('/') ? <HiFolder className="shrink-0 text-[#64748B]" /> : <HiDocument className="shrink-0 text-[#64748B]" />}
                    <span className="truncate">{file.path}</span>
                  </button>
                ))}
              </div>
            </aside>

            <div className="flex min-w-0 flex-col">
              <div className="flex items-center gap-1 border-b border-[#E2E8F0] bg-[#F8FAFC] px-3 pt-2">
                {activeFile && <button type="button" onClick={() => setActivePane('editor')} className={`rounded-t-lg border border-b-0 px-3 py-2 text-sm ${activePane === 'editor' ? 'border-[#E2E8F0] bg-white font-semibold text-[#12004A]' : 'border-transparent text-[#64748B]'}`}><HiCodeBracket className="mr-1 inline" />{activeFile.path.split('/').pop()}</button>}
                <button type="button" onClick={() => setActivePane('terminal')} className={`rounded-t-lg border border-b-0 px-3 py-2 text-sm ${activePane === 'terminal' ? 'border-[#E2E8F0] bg-white font-semibold text-[#12004A]' : 'border-transparent text-[#64748B]'}`}><HiCommandLine className="mr-1 inline" />Terminal</button>
                <button type="button" onClick={() => setActivePane('preview')} disabled={!activeProject.files.some((file) => file.path.toLowerCase() === 'index.html')} className={`rounded-t-lg border border-b-0 px-3 py-2 text-sm disabled:opacity-40 ${activePane === 'preview' ? 'border-[#E2E8F0] bg-white font-semibold text-[#12004A]' : 'border-transparent text-[#64748B]'}`}><HiGlobeAlt className="mr-1 inline" />Preview</button>
              </div>

              {runMessage && <p role="status" className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm text-[#475569]">{runMessage}</p>}

              {activePane === 'editor' && activeFile && (
                <div className="min-h-[390px] flex-1 bg-white">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F1F5F9] px-4 py-2 text-xs text-[#64748B]">
                    <span>{activeFile.path}</span>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-2">
                        <span>Language</span>
                        <select
                          aria-label="Editor language"
                          value={editorLanguageOverride}
                          onChange={(event) => setEditorLanguageOverride(event.target.value)}
                          className="rounded border border-[#CBD5E1] bg-white px-2 py-1 text-xs text-[#172033]"
                        >
                          {editorLanguages.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                        </select>
                      </label>
                      <span className="hidden sm:inline">Autosaved in this browser</span>
                    </div>
                  </div>
                  <Suspense fallback={<div className="grid h-[460px] place-items-center bg-[#1E1E1E] text-sm text-slate-400">Loading code editor…</div>}>
                    <AcademyCodeEditor
                      height="460px"
                      path={`${activeProject.id}/${activeFile.path}`}
                      language={editorLanguage}
                      value={activeFile.content}
                      onChange={(value) => updateActiveFile(value ?? '')}
                      ariaLabel={`Code editor: ${activeFile.path}`}
                    />
                  </Suspense>
                </div>
              )}

              {activePane === 'terminal' && (
                <div className="flex min-h-[390px] flex-1 flex-col bg-[#101827] text-slate-100">
                  <div aria-live="polite" className="flex-1 space-y-1 overflow-auto p-4 font-mono text-xs leading-5">
                    {terminalLines.map((line, index) => <pre key={`${index}-${line}`} className="whitespace-pre-wrap break-words">{line}</pre>)}
                  </div>
                  <form onSubmit={runTerminalCommand} className="flex gap-2 border-t border-white/10 p-3">
                    <span className="pt-2 font-mono text-sm text-emerald-400">$</span>
                    <input value={command} onChange={(event) => setCommand(event.target.value)} aria-label="Workspace terminal command" placeholder="Type help for available commands" className="min-w-0 flex-1 bg-transparent font-mono text-sm text-white outline-none placeholder:text-slate-500" />
                    <button type="submit" className="rounded bg-[#173A9B] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#0879C9]">Run</button>
                  </form>
                  <p className="border-t border-white/10 px-4 py-2 text-xs text-slate-400">This is a local workspace terminal. Arbitrary shell commands, package installs and server execution are disabled.</p>
                </div>
              )}

              {activePane === 'preview' && (
                <div className="min-h-[390px] flex-1 bg-white">
                  {activeProject.files.some((file) => file.path.toLowerCase() === 'index.html') ? (
                    <iframe key={previewKey} title={`${activeProject.name} browser preview`} sandbox="allow-scripts" srcDoc={getPreviewDocument(activeProject)} className="h-[460px] w-full border-0 bg-white" />
                  ) : (
                    <div className="p-6 text-sm text-[#64748B]">Create an index.html file to use the isolated browser preview.</div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {mode === 'quick' && (
        <section className="overflow-hidden rounded-2xl border border-[#D7DEE8] bg-white shadow-sm">
          <div className="grid lg:grid-cols-[300px_minmax(0,1fr)]">
            <aside className="border-b border-[#E2E8F0] bg-[#FBFCFE] p-4 lg:border-b-0 lg:border-r">
              <h3 className="font-bold text-[#12004A]">Quick practice</h3>
              <p className="mt-1 text-sm text-[#64748B]">Choose a small task and try it in the editor.</p>
              <div className="mt-4 space-y-2">
                {quickTasks.map((task, index) => (
                  <button key={task.title} type="button" onClick={() => selectTask(index)} className={`w-full rounded-xl border p-3 text-left text-sm ${taskIndex === index ? 'border-[#173A9B] bg-[#EAF5FF] text-[#12004A]' : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#94A3B8]'}`}>
                    <span className="block font-bold">{task.title}</span>
                    <span className="mt-1 block text-xs leading-5 text-[#64748B]">{task.description}</span>
                  </button>
                ))}
              </div>
            </aside>
            <div className="min-w-0">
              <div className="border-b border-[#E2E8F0] p-4">
                <h3 className="font-bold text-[#172033]">{quickTasks[taskIndex].title}</h3>
                <p className="mt-1 text-sm text-[#64748B]">{quickTasks[taskIndex].description}</p>
              </div>
              <div className="grid min-h-[420px] xl:grid-cols-2">
                <div className="flex min-h-[350px] flex-col border-b border-[#E2E8F0] xl:border-b-0 xl:border-r">
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] px-4 py-2 text-xs text-[#64748B]">
                    <span>index.html</span>
                    <span>Browser-only practice</span>
                  </div>
                  <div className="min-h-[320px] flex-1">
                    <Suspense fallback={<div className="grid h-[340px] place-items-center bg-[#1E1E1E] text-sm text-slate-400">Loading code editor…</div>}>
                      <AcademyCodeEditor
                        height="340px"
                        language="html"
                        value={quickCode}
                        onChange={(value) => { setQuickCode(value ?? ''); setQuickFeedback(''); }}
                        ariaLabel="Quick practice code editor"
                        minimap={false}
                        fontSize={13}
                      />
                    </Suspense>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 border-t border-[#E2E8F0] p-3">
                    <button type="button" onClick={() => { setQuickPreviewKey((current) => current + 1); setQuickFeedback('Preview refreshed.'); }} className="inline-flex items-center gap-2 rounded-full bg-[#173A9B] px-4 py-2 text-sm font-bold text-white hover:bg-[#12004A]"><HiPlay /> Run preview</button>
                    <button type="button" onClick={() => { setQuickFeedback(quickTasks[taskIndex].check(quickCode) ? 'Nice work — the practice requirements are met.' : 'Not quite yet. Review the task and try again.'); }} className="rounded-full border border-[#CBD5E1] px-4 py-2 text-sm font-semibold text-[#173A9B] hover:bg-[#F8FAFC]">Check task</button>
                    <button type="button" aria-label="Reset practice code" onClick={() => { setQuickCode(quickTasks[taskIndex].starter); setQuickFeedback(''); }} className="rounded-full border border-[#CBD5E1] p-2 text-[#64748B] hover:bg-[#F8FAFC]"><HiArrowPath /></button>
                  </div>
                  {quickFeedback && <p role="status" className="border-t border-[#E2E8F0] px-4 py-3 text-sm text-[#475569]">{quickFeedback}</p>}
                </div>
                <div className="min-h-[350px] bg-[#F8FAFC]">
                  <div className="border-b border-[#E2E8F0] px-4 py-3 text-sm font-semibold text-[#475569]">Browser preview</div>
                  <iframe key={quickPreview.id} title="Quick practice preview" sandbox="allow-scripts" srcDoc={quickPreview.srcDoc} className="h-[390px] w-full border-0 bg-white" />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-black/60 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false); }}>
          <form onSubmit={createProject} role="dialog" aria-modal="true" aria-labelledby="new-project-title" className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-4">
              <h3 id="new-project-title" className="text-xl font-bold text-[#12004A]">New project</h3>
              <button type="button" onClick={() => setModalOpen(false)} aria-label="Close dialog" className="rounded-lg p-2 text-[#64748B] hover:bg-[#F1F5F9]">×</button>
            </div>
            <label className="mt-5 block text-sm font-semibold text-[#475569]">
              Project name
              <input autoFocus maxLength={50} value={newProjectName} onChange={(event) => { setNewProjectName(event.target.value); setProjectError(''); }} placeholder="e.g. Student API" className="mt-2 w-full rounded-xl border border-[#CBD5E1] px-4 py-3 font-normal text-[#172033] outline-none focus:border-[#173A9B] focus:ring-2 focus:ring-[#173A9B]/10" />
            </label>
            <label className="mt-4 block text-sm font-semibold text-[#475569]">
              Project type
              <select value={newProjectTechnology} onChange={(event) => setNewProjectTechnology(event.target.value)} className="mt-2 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 font-normal text-[#172033] outline-none focus:border-[#173A9B]">
                {Object.keys(projectTemplates).map((technology) => <option key={technology} value={technology}>{technology}</option>)}
              </select>
            </label>
            {projectError && <p role="alert" className="mt-3 text-sm text-red-700">{projectError}</p>}
            <div className="mt-6 flex justify-end">
              <button type="submit" className="rounded-full bg-[#173A9B] px-6 py-3 font-bold text-white hover:bg-[#12004A]">Create</button>
            </div>
          </form>
        </div>
      )}

      {newFileDialog && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-black/60 p-4">
          <form onSubmit={addWorkspaceItem} role="dialog" aria-modal="true" aria-labelledby="new-item-title" className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h3 id="new-item-title" className="text-xl font-bold text-[#12004A]">New {newFileDialog}</h3>
            <label className="mt-4 block text-sm font-semibold text-[#475569]">
              {newFileDialog === 'folder' ? 'Folder name' : 'File path'}
              <input autoFocus value={newFilePath} onChange={(event) => { setNewFilePath(event.target.value); setProjectError(''); }} placeholder={newFileDialog === 'folder' ? 'e.g. src' : 'e.g. src/app.js'} className="mt-2 w-full rounded-xl border border-[#CBD5E1] px-4 py-3 font-normal text-[#172033] outline-none focus:border-[#173A9B]" />
            </label>
            {projectError && <p role="alert" className="mt-3 text-sm text-red-700">{projectError}</p>}
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => { setNewFileDialog(null); setProjectError(''); }} className="rounded-full border border-[#CBD5E1] px-4 py-2.5 font-semibold text-[#475569]">Cancel</button>
              <button type="submit" className="rounded-full bg-[#173A9B] px-5 py-2.5 font-bold text-white hover:bg-[#12004A]">Create</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
