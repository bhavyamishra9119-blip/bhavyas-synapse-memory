/**
 * ══════════════════════════════════════════════════════════════════
 * APPLICATION: Bhavya's Synapse Memory (app.js)
 * ARCHITECTURE: Bhavya's Multi-Agent Ecosystem Standard
 *
 * 📋 MASTER TABLE OF CONTENTS:
 * 📍 [SECTION 1] - DOM ELEMENT BINDINGS & MEMORY METRICS STATE
 *    👉 Dashboard statistics, search filters, entity rosters, and memory state
 *
 * 📍 [SECTION 2] - STORAGE & CROSS-APP MEMORY SYNC
 *    👉 LocalStorage memory bank, tag indexing, and JSON export/import
 *
 * 📍 [SECTION 3] - GLOBAL ECOSYSTEM KEY BRIDGE & EXTRACTION API
 *    👉 Universal key bridge for autonomous entity extraction via LLMs
 *
 * 📍 [SECTION 4] - 3D NEURAL GALAXY (THREE.JS) & 2D FORCE KNOWLEDGE GRAPH
 *    👉 WebGL particle galaxy and physics-based entity relationship network
 *
 * 📍 [SECTION 5] - AUTONOMOUS MEMORY EXTRACTION & HEALTH AUDITOR
 *    👉 LLM-driven memory clustering, redundancy pruning, and health diagnostics
 *
 * 📍 [SECTION 6] - UI EVENT LISTENERS, SHORTCUTS & SEARCH CONTROLS
 *    👉 Memory modal management, search filtering, Ctrl+Enter trigger, and hotkeys
 *
 * ══════════════════════════════════════════════════════════════════
 */


// ══════════════════════════════════════════════════════════════════
// UNIVERSAL ECOSYSTEM KEY BRIDGE (Pillar 1: Single Source of Truth)
// Resolves API keys across all 24 apps seamlessly from localStorage
// ══════════════════════════════════════════════════════════════════
function getGlobalApiKey(provider) {
  if (!provider) return '';
  const p = provider.toLowerCase().trim();
  const direct = localStorage.getItem('bhavya_global_' + p + '_key');
  if (direct) return direct;
  if (p === 'gemini' || p === 'google') {
    return localStorage.getItem('bhavya_ai_gemini_key') || localStorage.getItem('bhavya_gemini_key') || localStorage.getItem('tutor_gemini_key') || '';
  }
  if (p === 'groq') {
    return localStorage.getItem('bhavya_ai_groq_key') || localStorage.getItem('bhavya_groq_key') || localStorage.getItem('tutor_groq_key') || '';
  }
  if (p === 'openrouter') {
    return localStorage.getItem('bhavya_ai_openrouter_key') || localStorage.getItem('bhavya_openrouter_key') || localStorage.getItem('tutor_openrouter_key') || '';
  }
  if (p === 'openai') {
    return localStorage.getItem('bhavya_ai_openai_key') || localStorage.getItem('bhavya_openai_key') || localStorage.getItem('tutor_openai_key') || '';
  }
  if (p === 'anthropic') {
    return localStorage.getItem('bhavya_ai_anthropic_key') || localStorage.getItem('tutor_anthropic_key') || '';
  }
  return localStorage.getItem('tutor_' + p + '_key') || '';
}


// ══════════════════════════════════════════════════════════════════
// UNIVERSAL PRODUCTIVITY SHORTCUTS & SESSION PRESERVATION
// Features: Ctrl+Enter (Execute), Esc (Stop/Dismiss), Draft Auto-Save
// ══════════════════════════════════════════════════════════════════
(function initEcosystemProductivity() {
  if (typeof window === 'undefined') return;
  window.addEventListener('DOMContentLoaded', () => {
    // 1. Auto-Draft Restore & Persistence
    const draftKey = 'bhavya_draft_synapse_memory';
    const inputEl = document.getElementById('memoryTextInput') || document.querySelector('textarea, input[type="text"]');
    if (inputEl) {
      const savedDraft = localStorage.getItem(draftKey);
      if (savedDraft && !inputEl.value) {
        inputEl.value = savedDraft;
      }
      inputEl.addEventListener('input', () => {
        localStorage.setItem(draftKey, inputEl.value);
      });
    }

    // 2. Universal Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
      // Ctrl+Enter or Cmd+Enter to execute primary action
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        const btn = document.getElementById('saveMemoryBtn') || document.querySelector('.btn-primary, button[type="submit"]');
        if (btn && !btn.disabled) {
          e.preventDefault();
          btn.click();
        }
      }
      // Escape to close active modals
      if (e.key === 'Escape') {
        const closeBtn = document.querySelector('.modal.active .close, .modal-close, [data-dismiss="modal"]');
        if (closeBtn) closeBtn.click();
      }
    });
  });
})();


// 2D Neural Graph Tab State
let graphCanvas = null;
let graphCtx = null;
let graphNodes = [];
let graphAnimFrame = null;

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Background 3D WebGL Galaxy
  initSynapse3DNeuralGalaxy();

  // 2. Initialize Synapse SDK
  const synapse = new BhavyaSynapse({ appName: "Bhavya's Synapse Dashboard" });

  // Initial Seed Memories if empty
  if (synapse.getAllMemories().length === 0) {
    const defaultMemories = [
      {
        text: "User is Bhavya Mishra, a visionary AI Engineer specializing in C++, Python, JavaScript, Full-Stack and Multi-Agent ecosystems.",
        category: "Personal Fact",
        source: "AI Assistant",
        importance: 5,
        tags: ["Profile", "Creator", "Full-Stack"]
      },
      {
        text: "Preferred styling across all suite products is futuristic dark-mode, neon cyberpunk accents (Cyan #00f2fe, Purple #a855f7), and glassmorphism.",
        category: "Preference",
        source: "AI Agent",
        importance: 5,
        tags: ["UI/UX", "Design", "Theme"]
      },
      {
        text: "Building an integrated suite of 17 AI platforms including Assistant, Agent, Coding Tutor, Media Studio, DocuMind, Flow Studio, and Command OS.",
        category: "Project Goal",
        source: "Command OS",
        importance: 5,
        tags: ["Ecosystem", "Master Suite", "Vercel"]
      },
      {
        text: "Prefers concise, production-ready code with complete error handling and zero missing imports or truncated code blocks.",
        category: "Code Pattern",
        source: "Coding Tutor",
        importance: 4,
        tags: ["Coding", "Architecture", "Best Practices"]
      },
      {
        text: "Active AI providers configured: Mistral AI, Groq LPU Cloud, Cohere Enterprise, SambaNova RDU, OpenRouter, and Google Gemini.",
        category: "Tech Stack",
        source: "DocuMind",
        importance: 4,
        tags: ["LLM", "Inference", "API"]
      }
    ];

    defaultMemories.forEach(m => synapse.remember(m));
  }

  // DOM Elements
  const navBtns = document.querySelectorAll('.nav-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  const searchInput = document.getElementById('memorySearchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const filterPills = document.querySelectorAll('.filter-pill');
  const memoriesGrid = document.getElementById('memoriesGrid');
  const memoriesCountBadge = document.getElementById('memoriesCountBadge');
  const statTotalMemories = document.getElementById('statTotalMemories');
  const statTotalEntities = document.getElementById('statTotalEntities');
  const entitiesGrid = document.getElementById('entitiesGrid');

  // Modal Elements
  const addModal = document.getElementById('addMemoryModal');
  const openAddModalBtn = document.getElementById('openAddMemoryModalBtn');
  const closeAddModalBtn = document.getElementById('closeAddMemoryModalBtn');
  const cancelAddBtn = document.getElementById('cancelAddMemoryBtn');
  const saveMemoryBtn = document.getElementById('saveMemoryBtn');
  const newMemoryText = document.getElementById('newMemoryText');
  const newMemorySource = document.getElementById('newMemorySource');
  const newMemoryCategory = document.getElementById('newMemoryCategory');

  // State
  let currentFilter = 'all';
  let searchQuery = '';

  // Tab Navigation
  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.tab;
      navBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(t => t.classList.remove('active'));

      btn.classList.add('active');
      const targetTab = document.getElementById(`tab-${tabId}`);
      if (targetTab) targetTab.classList.add('active');

      if (tabId === 'graph') {
        setTimeout(initNeuralGraph, 50);
      }
    });
  });

  // Render Memories
  function renderMemories() {
    if (!memoriesGrid) return;
    
    // Get base list based on search query
    let list = (searchQuery && searchQuery.trim()) 
      ? synapse.search(searchQuery.trim(), 150)
      : synapse.getAllMemories();

    // Filter by Source Pill if not "all"
    if (currentFilter && currentFilter !== 'all') {
      list = list.filter(m => (m.source || '').toLowerCase().includes(currentFilter.toLowerCase()));
    }

    memoriesGrid.innerHTML = '';
    if (list.length === 0) {
      memoriesGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 48px; color: var(--text-muted);">
          <div style="font-size: 36px; margin-bottom: 8px;">🔍</div>
          <p>No memories found matching "${escapeHTML(searchQuery || (currentFilter !== 'all' ? currentFilter : 'all'))}".</p>
        </div>
      `;
    } else {
      list.forEach(m => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.innerHTML = `
          <div class="memory-card-header">
            <span class="memory-app-badge">${escapeHTML(m.source || 'App')}</span>
            <span class="memory-tag">#${escapeHTML(m.category || 'General')}</span>
          </div>
          <div class="memory-card-body">
            <p>${escapeHTML(m.text)}</p>
          </div>
          <div class="memory-card-footer">
            <span>Synced ${new Date(m.createdAt || Date.now()).toLocaleDateString()}</span>
            <button class="btn-delete-mem" data-id="${m.id}" title="Delete Memory">🗑️</button>
          </div>
        `;
        memoriesGrid.appendChild(card);
      });

      // Bind delete buttons
      document.querySelectorAll('.btn-delete-mem').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const id = btn.dataset.id;
          synapse.deleteMemory(id);
          renderDashboard();
        });
      });
    }

    const all = synapse.getAllMemories();
    if (statTotalMemories) statTotalMemories.textContent = all.length;
    if (memoriesCountBadge) memoriesCountBadge.textContent = `Showing ${list.length} of ${all.length} memories`;
  }

  // Render Entities
  function renderEntities() {
    if (!entitiesGrid) return;
    const allMemories = synapse.getAllMemories();
    const entitiesMap = {};

    allMemories.forEach(m => {
      const words = (m.text || '').match(/\\b[A-Z][a-zA-Z0-9+#.-]+\\b/g) || [];
      words.forEach(w => {
        if (['User', 'Bhavya', 'Mishra', 'The', 'And', 'For', 'With', 'Across', 'Building', 'Active'].includes(w)) return;
        if (!entitiesMap[w]) {
          entitiesMap[w] = { count: 0, sources: new Set(), category: m.category || 'Entity' };
        }
        entitiesMap[w].count++;
        entitiesMap[w].sources.add(m.source || 'App');
      });
    });

    const entityKeys = Object.keys(entitiesMap).sort((a, b) => entitiesMap[b].count - entitiesMap[a].count);
    if (statTotalEntities) statTotalEntities.textContent = entityKeys.length;

    entitiesGrid.innerHTML = '';
    if (entityKeys.length === 0) {
      entitiesGrid.innerHTML = `<div style="grid-column: 1/-1; color: var(--text-muted); padding: 24px;">No named entities indexed yet. Add memories to extract knowledge nodes.</div>`;
    } else {
      entityKeys.forEach(k => {
        const ent = entitiesMap[k];
        const card = document.createElement('div');
        card.className = 'entity-card';
        card.innerHTML = `
          <div class="entity-name">${escapeHTML(k)}</div>
          <div class="entity-type">Category: ${escapeHTML(ent.category)}</div>
          <div class="entity-desc">Referenced in ${ent.count} memory nodes across ${Array.from(ent.sources).join(', ')}.</div>
        `;
        entitiesGrid.appendChild(card);
      });
    }
  }

  function renderDashboard() {
    renderMemories();
    renderEntities();
  }

  // Filter Pills (AI Assistant, AI Agent, Coding Tutor, etc.)
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentFilter = pill.dataset.filter || 'all';
      renderMemories();
    });
  });

  // Search Input & Clear
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderMemories();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      searchQuery = '';
      renderMemories();
    });
  }

  // Add Memory Modal Event Listeners
  if (openAddModalBtn && addModal) {
    openAddModalBtn.addEventListener('click', () => {
      addModal.style.display = 'flex';
      if (newMemoryText) newMemoryText.focus();
    });
  }

  if (closeAddModalBtn && addModal) {
    closeAddModalBtn.addEventListener('click', () => {
      addModal.style.display = 'none';
    });
  }

  if (cancelAddBtn && addModal) {
    cancelAddBtn.addEventListener('click', () => {
      addModal.style.display = 'none';
    });
  }

  if (saveMemoryBtn && addModal) {
    saveMemoryBtn.addEventListener('click', () => {
      const text = newMemoryText ? newMemoryText.value.trim() : '';
      if (!text) {
        alert('Please enter a memory description!');
        return;
      }

      synapse.remember({
        text,
        source: newMemorySource ? newMemorySource.value : 'AI Assistant',
        category: newMemoryCategory ? newMemoryCategory.value : 'Preference',
        importance: 5
      });

      if (newMemoryText) newMemoryText.value = '';
      addModal.style.display = 'none';
      renderDashboard();
    });
  }

  // AI Auto-Extractor Logic
  const extractInputText = document.getElementById('extractInputText');
  const btnRunAIExtraction = document.getElementById('btnRunAIExtraction');
  const btnLoadSampleText = document.getElementById('btnLoadSampleText');
  const extractResultsContainer = document.getElementById('extractResultsContainer');
  const extractedItemsList = document.getElementById('extractedItemsList');
  const btnCommitExtractedMemories = document.getElementById('btnCommitExtractedMemories');

  let pendingExtracted = [];

  if (btnLoadSampleText && extractInputText) {
    btnLoadSampleText.addEventListener('click', () => {
      extractInputText.value = `Meeting Notes & User Goals:\n- Bhavya is creating an enterprise-grade AI ecosystem in 2026.\n- Needs automatic prompt injection firewall and real-time voice integration with WebAudio.\n- Preferred LLM backends: Mistral Small, Groq LPU Qwen 3.6, and Gemini 2.5 Flash.\n- Target audience: Developers, power users, and AI enthusiasts worldwide.`;
    });
  }

  if (btnRunAIExtraction && extractInputText) {
    btnRunAIExtraction.addEventListener('click', () => {
      const val = extractInputText.value.trim();
      if (!val) {
        alert('Please paste some text or click "Load Sample Transcript" first!');
        return;
      }

      const sentences = val.split(/[\\n.]+/).map(s => s.trim().replace(/^[-*•]\\s*/, '')).filter(s => s.length > 15);
      pendingExtracted = sentences.map(s => ({
        text: s,
        category: s.toLowerCase().includes('need') || s.toLowerCase().includes('goal') ? 'Project Goal' : 'Preference',
        source: 'AI Auto-Extractor',
        importance: 4
      }));

      if (extractedItemsList) {
        extractedItemsList.innerHTML = '';
        pendingExtracted.forEach(item => {
          const div = document.createElement('div');
          div.className = 'extracted-item';
          div.innerHTML = `<strong>[${escapeHTML(item.category)}]</strong> ${escapeHTML(item.text)}`;
          extractedItemsList.appendChild(div);
        });
      }

      if (extractResultsContainer) extractResultsContainer.style.display = 'block';
    });
  }

  if (btnCommitExtractedMemories) {
    btnCommitExtractedMemories.addEventListener('click', () => {
      pendingExtracted.forEach(item => synapse.remember(item));
      alert(`✅ Successfully synced ${pendingExtracted.length} memories across all 17 apps!`);
      if (extractResultsContainer) extractResultsContainer.style.display = 'none';
      if (extractInputText) extractInputText.value = '';
      renderDashboard();
    });
  }

  // Export JSON
  const btnExportJSON = document.getElementById('btnExportJSON');
  if (btnExportJSON) {
    btnExportJSON.addEventListener('click', () => {
      const memories = synapse.getAllMemories();
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(memories, null, 2));
      const a = document.createElement('a');
      a.href = dataStr;
      a.download = `bhavya_synapse_backup_${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    });
  }

  // Export Markdown
  const btnExportMarkdown = document.getElementById('btnExportMarkdown');
  if (btnExportMarkdown) {
    btnExportMarkdown.addEventListener('click', () => {
      const memories = synapse.getAllMemories();
      let md = `# Bhavya's Synapse Memory Export\\n*Exported on ${new Date().toLocaleString()} across 17 AI Ecosystem Apps*\\n\\n`;
      memories.forEach((m, idx) => {
        md += `### ${idx + 1}. [${m.category || 'Fact'}] (${m.source || 'App'})\\n> ${m.text}\\n- **Synced**: ${m.createdAt}\\n\\n`;
      });
      const dataStr = "data:text/markdown;charset=utf-8," + encodeURIComponent(md);
      const a = document.createElement('a');
      a.href = dataStr;
      a.download = `bhavya_synapse_memories_${Date.now()}.md`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    });
  }

  // Import JSON Backup
  const importFileInput = document.getElementById('importFileInput');
  if (importFileInput) {
    importFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target.result);
          if (Array.isArray(parsed)) {
            parsed.forEach(m => {
              if (m.text) synapse.remember(m);
            });
            alert(`✅ Successfully restored ${parsed.length} memories from backup!`);
            renderDashboard();
          } else {
            alert('Invalid backup JSON format: Expected an array of memory objects.');
          }
        } catch(err) {
          alert('Failed to parse JSON file: ' + err.message);
        }
      };
      reader.readAsText(file);
    });
  }

  // Purge All Stored Memory
  const btnWipeAllMemories = document.getElementById('btnWipeAllMemories');
  if (btnWipeAllMemories) {
    btnWipeAllMemories.addEventListener('click', () => {
      if (confirm('⚠️ Are you sure you want to permanently purge all universal memory vectors across all 17 apps?')) {
        localStorage.removeItem('bhavya_synapse_memories_v2');
        renderDashboard();
        alert('All stored memories have been purged.');
      }
    });
  }

  // Copy SDK code
  const btnCopySdkSnippet = document.getElementById('btnCopySdkSnippet');
  if (btnCopySdkSnippet) {
    btnCopySdkSnippet.addEventListener('click', () => {
      const code = `<script src="https://bhavyas-synapse.vercel.app/synapse-sdk.js"></script>`;
      navigator.clipboard.writeText(code).then(() => alert('SDK script snippet copied to clipboard!'));
    });
  }

  // Listen for live memories added in other tabs
  synapse.onMemoryAdded(() => {
    renderDashboard();
  });

  // Initial Dashboard Render
  renderDashboard();

  // ══════════════════════════════════════════════════════════
  // 2D NEURAL CANVAS GRAPH VISUALIZATION (TAB 2)
  // ══════════════════════════════════════════════════════════
  function initNeuralGraph() {
    graphCanvas = document.getElementById('neuralCanvas');
    if (!graphCanvas) return;
    graphCtx = graphCanvas.getContext('2d');

    const rect = graphCanvas.parentElement.getBoundingClientRect();
    graphCanvas.width = rect.width;
    graphCanvas.height = rect.height;

    const memories = synapse.getAllMemories();
    graphNodes = memories.map((m, idx) => ({
      x: Math.random() * (graphCanvas.width - 100) + 50,
      y: Math.random() * (graphCanvas.height - 100) + 50,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      radius: 6 + (m.importance || 3) * 1.5,
      color: (m.source || '').includes('Assistant') ? '#00f2fe' : ((m.source || '').includes('Agent') ? '#a855f7' : '#10b981'),
      memory: m
    }));

    if (graphAnimFrame) cancelAnimationFrame(graphAnimFrame);
    drawGraph();
  }

  function drawGraph() {
    if (!graphCtx || !graphCanvas) return;
    graphCtx.clearRect(0, 0, graphCanvas.width, graphCanvas.height);

    // Draw connecting synapses
    for (let i = 0; i < graphNodes.length; i++) {
      for (let j = i + 1; j < graphNodes.length; j++) {
        const dx = graphNodes[i].x - graphNodes[j].x;
        const dy = graphNodes[i].y - graphNodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 180) {
          graphCtx.beginPath();
          graphCtx.moveTo(graphNodes[i].x, graphNodes[i].y);
          graphCtx.lineTo(graphNodes[j].x, graphNodes[j].y);
          graphCtx.strokeStyle = `rgba(0, 242, 254, ${1 - dist / 180 * 0.8})`;
          graphCtx.lineWidth = 1;
          graphCtx.stroke();
        }
      }
    }

    // Update and draw nodes
    graphNodes.forEach(n => {
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 20 || n.x > graphCanvas.width - 20) n.vx *= -1;
      if (n.y < 20 || n.y > graphCanvas.height - 20) n.vy *= -1;

      // Glow
      graphCtx.beginPath();
      graphCtx.arc(n.x, n.y, n.radius * 2, 0, Math.PI * 2);
      graphCtx.fillStyle = n.color === '#00f2fe' ? 'rgba(0, 242, 254, 0.2)' : 'rgba(168, 85, 247, 0.2)';
      graphCtx.fill();

      // Node
      graphCtx.beginPath();
      graphCtx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
      graphCtx.fillStyle = n.color;
      graphCtx.fill();

      // Label
      graphCtx.fillStyle = '#f8fafc';
      graphCtx.font = '10px JetBrains Mono';
      graphCtx.fillText(n.memory.category || 'Memory', n.x + n.radius + 4, n.y + 3);
    });

    graphAnimFrame = requestAnimationFrame(drawGraph);
  }

  document.getElementById('btnResetGraphView')?.addEventListener('click', initNeuralGraph);
  document.getElementById('btnSimulateSynapse')?.addEventListener('click', () => {
    graphNodes.forEach(n => {
      n.vx = (Math.random() - 0.5) * 4;
      n.vy = (Math.random() - 0.5) * 4;
    });
  });

  function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
});

// ══════════════════════════════════════════════════════════
// THREE.JS CUTTING-EDGE 3D NEURAL GALAXY ENGINE
// ══════════════════════════════════════════════════════════
function initSynapse3DNeuralGalaxy() {
  const canvas = document.getElementById('webgl-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050811, 0.0012);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 3000);
  camera.position.set(0, 50, 750);

  const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // 1. Glowing Neural Mesh Core
  const group = new THREE.Group();
  scene.add(group);

  const nodeCount = 65;
  const nodes = [];
  const geometry = new THREE.SphereGeometry(3.5, 16, 16);
  const colors = [0x00f2fe, 0x4facfe, 0xa855f7, 0x10b981, 0xf59e0b];

  for (let i = 0; i < nodeCount; i++) {
    const col = colors[i % colors.length];
    const mat = new THREE.MeshBasicMaterial({ color: col });
    const sphere = new THREE.Mesh(geometry, mat);

    const radius = 280 + Math.random() * 200;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos((Math.random() * 2) - 1);

    sphere.position.set(
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.sin(phi) * Math.sin(theta),
      radius * Math.cos(phi)
    );

    group.add(sphere);
    nodes.push(sphere);
  }

  // 2. Synaptic Laser Connection Lines
  const lineMat = new THREE.LineBasicMaterial({ color: 0x00f2fe, transparent: true, opacity: 0.22 });
  const maxConnections = 140;
  const lineGeo = new THREE.BufferGeometry();
  const linePositions = new Float32Array(maxConnections * 6);
  lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
  const lineMesh = new THREE.LineSegments(lineGeo, lineMat);
  group.add(lineMesh);

  // 3. Floating Cosmic Memory Starfield
  const starCount = 950;
  const starGeo = new THREE.BufferGeometry();
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount * 3; i++) {
    starPos[i] = (Math.random() - 0.5) * 2200;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({ size: 2.8, color: 0x00f2fe, transparent: true, opacity: 0.7 });
  const starfield = new THREE.Points(starGeo, starMat);
  scene.add(starfield);

  // 4. Outer Holographic Orbit Rings
  const ringGeo1 = new THREE.TorusGeometry(450, 1.2, 8, 80);
  const ringMat1 = new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.25 });
  const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
  ring1.rotation.x = Math.PI / 2.5;
  scene.add(ring1);

  const ringGeo2 = new THREE.TorusGeometry(380, 1.2, 8, 80);
  const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x00f2fe, transparent: true, opacity: 0.2 });
  const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
  ring2.rotation.y = Math.PI / 3;
  scene.add(ring2);

  let mouseX = 0, mouseY = 0;
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX - window.innerWidth / 2) * 0.35;
    mouseY = (e.clientY - window.innerHeight / 2) * 0.35;
  });

  function render3DLoop() {
    requestAnimationFrame(render3DLoop);

    camera.position.x += (mouseX - camera.position.x) * 0.03;
    camera.position.y += (-mouseY + 50 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);

    group.rotation.y += 0.0018;
    group.rotation.x += 0.0008;
    starfield.rotation.y -= 0.0004;
    ring1.rotation.z += 0.0015;
    ring2.rotation.z -= 0.0012;

    // Dynamic synaptic line calculations
    let lineIdx = 0;
    const posAttr = lineGeo.attributes.position;
    const positions = posAttr.array;

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (lineIdx >= maxConnections) break;
        const d = nodes[i].position.distanceTo(nodes[j].position);
        if (d < 170) {
          positions[lineIdx * 6] = nodes[i].position.x;
          positions[lineIdx * 6 + 1] = nodes[i].position.y;
          positions[lineIdx * 6 + 2] = nodes[i].position.z;
          positions[lineIdx * 6 + 3] = nodes[j].position.x;
          positions[lineIdx * 6 + 4] = nodes[j].position.y;
          positions[lineIdx * 6 + 5] = nodes[j].position.z;
          lineIdx++;
        }
      }
    }
    posAttr.needsUpdate = true;

    renderer.render(scene, camera);
  }
  render3DLoop();
}


// ==========================================
// SYNAPSE BROADCAST PULSE & VAULT PORTER
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
  const btnPulse = document.getElementById('btnBroadcastPulse');
  const btnExport = document.getElementById('btnExportVault');
  const btnImport = document.getElementById('btnImportVault');
  const fileInput = document.getElementById('importVaultFileInput');

  const channel = new BroadcastChannel('bhavya_ai_synapse');

  if (btnPulse) {
    btnPulse.onclick = () => {
      const memories = JSON.parse(localStorage.getItem('bhavya_synapse_memories') || '[]');
      channel.postMessage({
        type: 'SYNAPSE_FORCE_SYNC',
        sender: "Bhavya's Synapse Memory Core",
        timestamp: Date.now(),
        memoriesCount: memories.length,
        memories: memories
      });
      if (typeof logHUD === 'function') {
        logHUD(`Broadcasted ${memories.length} memory nodes across ecosystem tabs!`, 'success');
      } else {
        alert(`⚡ Broadcasted ${memories.length} memory nodes across all ecosystem tabs!`);
      }
    };
  }

  if (btnExport) {
    btnExport.onclick = () => {
      const memories = localStorage.getItem('bhavya_synapse_memories') || '[]';
      const blob = new Blob([memories], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `bhavya_synapse_vault_${Date.now()}.json`;
      a.click();
      if (typeof logHUD === 'function') logHUD('Synapse Memory Vault exported as JSON!', 'success');
    };
  }

  if (btnImport && fileInput) {
    btnImport.onclick = () => fileInput.click();
    fileInput.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target.result);
          if (Array.isArray(parsed)) {
            const existing = JSON.parse(localStorage.getItem('bhavya_synapse_memories') || '[]');
            const merged = [...existing, ...parsed];
            localStorage.setItem('bhavya_synapse_memories', JSON.stringify(merged));
            channel.postMessage({ type: 'SYNAPSE_FORCE_SYNC', memories: merged });
            alert(`Successfully imported ${parsed.length} memories into Synapse Vault!`);
            window.location.reload();
          } else {
            alert('Invalid Synapse JSON file.');
          }
        } catch(err) {
          alert('Failed to parse JSON file: ' + err.message);
        }
      };
      reader.readAsText(file);
    };
  }
});

/* ══════════════════════════════════════════════════════════════════
   NEW FEATURE: MEMORY HEALTH DASHBOARD
   Scans all stored memories and surfaces staleness, coverage, quality
   ══════════════════════════════════════════════════════════════════ */

function runMemoryHealthScan() {
  const btn = document.getElementById('btn-health-scan');
  if (btn) { btn.textContent = '⏳ Scanning…'; btn.disabled = true; }

  // Load memories from localStorage
  let memories = [];
  try {
    const raw = localStorage.getItem('bhavya_synapse_memories') || localStorage.getItem('synapse_memories') || '[]';
    memories = JSON.parse(raw);
  } catch {}

  const now = Date.now();
  const DAY = 86400000;

  let fresh = 0, aging = 0, stale = 0, highImp = 0;
  let oldestDate = null;
  const catCounts = {};
  const srcCounts = {};

  memories.forEach(m => {
    const ts = m.timestamp ? new Date(m.timestamp).getTime() : (m.createdAt ? new Date(m.createdAt).getTime() : now);
    const age = (now - ts) / DAY;

    if (age <= 7) fresh++;
    else if (age <= 30) aging++;
    else stale++;

    if ((m.importance || 0) >= 4) highImp++;

    if (!oldestDate || ts < oldestDate) oldestDate = ts;

    const cat = m.category || 'Uncategorized';
    catCounts[cat] = (catCounts[cat] || 0) + 1;

    const src = m.source || m.sourceApp || 'Unknown';
    srcCounts[src] = (srcCounts[src] || 0) + 1;
  });

  const total = memories.length;

  // Update stat cards
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set('health-total', total);
  set('health-fresh', fresh);
  set('health-aging', aging);
  set('health-stale', stale);
  set('health-highimp', highImp);
  set('health-oldest', oldestDate ? new Date(oldestDate).toLocaleDateString() : '—');

  // Category bar chart
  renderHealthBars('health-category-bars', catCounts, total, '#00f0ff');
  // Source bar chart
  renderHealthBars('health-source-bars', srcCounts, total, '#a78bfa');

  if (btn) { btn.textContent = '✅ Scan Complete'; setTimeout(() => { btn.textContent = '🔍 Run Health Scan'; btn.disabled = false; }, 2000); }
}

function renderHealthBars(containerId, counts, total, color) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  if (!sorted.length) { container.innerHTML = '<p style="color:#8899b5;font-size:12px;">No data yet. Add memories first.</p>'; return; }
  container.innerHTML = sorted.map(([label, count]) => {
    const pct = total ? Math.round((count / total) * 100) : 0;
    return `<div style="margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;font-size:11.5px;color:#f0f4fc;margin-bottom:4px;font-family:'JetBrains Mono',monospace;">
        <span>${label}</span><span>${count} (${pct}%)</span>
      </div>
      <div style="height:6px;background:rgba(255,255,255,0.06);border-radius:3px;overflow:hidden;">
        <div style="height:100%;width:${pct}%;background:${color};border-radius:3px;transition:width 0.6s ease;"></div>
      </div>
    </div>`;
  }).join('');
}

function cleanStaleMemories() {
  if (!confirm('Remove memories older than 30 days? This cannot be undone.')) return;
  try {
    const all = (typeof synapse !== 'undefined' && synapse.getAllMemories) ? synapse.getAllMemories() : [];
    const now = Date.now();
    const DAY = 86400000;
    let cleaned = 0;
    all.forEach(m => {
      const ts = m.timestamp ? new Date(m.timestamp).getTime() : (m.createdAt ? new Date(m.createdAt).getTime() : now);
      if ((now - ts) / DAY > 30 && (m.importance || 0) < 5) {
        synapse.deleteMemory(m.id);
        cleaned++;
      }
    });
    alert(`✅ Cleaned ${cleaned} stale memories.`);
    runMemoryHealthScan();
  } catch (err) { alert('Failed to clean: ' + err.message); }
}

/* ══════════════════════════════════════════════════════════════════
   NEW FEATURE: MEMORY DEDUPLICATION ENGINE
   Detects semantic and verbatim duplicates, provides intelligent merge
   ══════════════════════════════════════════════════════════════════ */

function calculateMemorySimilarity(textA, textB) {
  if (!textA || !textB) return 0;
  const cleanA = textA.toLowerCase().replace(/[^\w\s]/g, '').trim();
  const cleanB = textB.toLowerCase().replace(/[^\w\s]/g, '').trim();
  if (cleanA === cleanB) return 1.0;
  if (!cleanA.length || !cleanB.length) return 0;

  if (cleanA.includes(cleanB) || cleanB.includes(cleanA)) {
    const minLen = Math.min(cleanA.length, cleanB.length);
    const maxLen = Math.max(cleanA.length, cleanB.length);
    if (minLen / maxLen > 0.65) return (minLen / maxLen) * 0.95;
  }

  const tokensA = new Set(cleanA.split(/\s+/).filter(w => w.length > 2));
  const tokensB = new Set(cleanB.split(/\s+/).filter(w => w.length > 2));
  if (tokensA.size === 0 || tokensB.size === 0) return 0;

  let intersection = 0;
  tokensA.forEach(t => { if (tokensB.has(t)) intersection++; });
  const union = new Set([...tokensA, ...tokensB]).size;
  return union > 0 ? (intersection / union) : 0;
}

function findDuplicateClusters() {
  const allMemories = (typeof synapse !== 'undefined' && synapse.getAllMemories) 
    ? synapse.getAllMemories() 
    : [];
  
  const clusters = [];
  const visited = new Set();

  for (let i = 0; i < allMemories.length; i++) {
    if (visited.has(allMemories[i].id)) continue;
    const current = allMemories[i];
    const group = [current];

    for (let j = i + 1; j < allMemories.length; j++) {
      if (visited.has(allMemories[j].id)) continue;
      const candidate = allMemories[j];
      const sim = calculateMemorySimilarity(current.text, candidate.text);
      if (sim >= 0.68) {
        group.push(candidate);
        visited.add(candidate.id);
      }
    }

    if (group.length > 1) {
      visited.add(current.id);
      clusters.push({
        primary: group[0],
        duplicates: group.slice(1),
        all: group,
        similarity: Math.round(calculateMemorySimilarity(group[0].text, group[1].text) * 100)
      });
    }
  }

  return clusters;
}

function openDeduplicationModal() {
  const existing = document.getElementById('synapse-dedupe-modal');
  if (existing) existing.remove();

  const clusters = findDuplicateClusters();

  const modal = document.createElement('div');
  modal.id = 'synapse-dedupe-modal';
  modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.85);z-index:99999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(8px);padding:20px;';
  
  let contentHtml = '';
  if (clusters.length === 0) {
    contentHtml = `
      <div style="text-align:center;padding:48px 24px;color:#8899b5;">
        <div style="font-size:48px;margin-bottom:12px;">✨</div>
        <h4 style="font-size:16px;color:#f0f4fc;margin:0 0 6px;">Zero Duplicates Detected</h4>
        <p style="font-size:12px;margin:0;">All memories in your Synapse vault are distinct and high-signal.</p>
      </div>
    `;
  } else {
    contentHtml = `
      <div style="margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:12px;color:#38bdf8;">Found ${clusters.length} duplicate cluster${clusters.length>1?'s':''} (${clusters.reduce((acc,c)=>acc+c.all.length,0)} memories total)</span>
        <button onclick="mergeAllDuplicateClusters()" style="background:linear-gradient(135deg,#00f0ff,#7000ff);border:none;color:#fff;padding:6px 14px;border-radius:8px;font-size:11px;font-weight:600;cursor:pointer;">⚡ Merge All Clusters</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:12px;">
        ${clusters.map((c, idx) => `
          <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(0,240,255,0.2);border-radius:10px;padding:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <span style="font-size:11px;font-weight:600;color:#00f0ff;font-family:'JetBrains Mono',monospace;">CLUSTER #${idx+1} · ${c.similarity}% SIMILARITY</span>
              <button onclick="mergeSingleCluster('${c.primary.id}', '${c.duplicates.map(d=>d.id).join(',')}')" style="font-size:10.5px;background:rgba(56,189,248,0.15);border:1px solid rgba(56,189,248,0.3);color:#38bdf8;padding:3px 10px;border-radius:6px;cursor:pointer;">Merge This</button>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <div style="background:rgba(0,0,0,0.3);border-left:3px solid #10b981;border-radius:6px;padding:10px;">
                <div style="font-size:10px;color:#10b981;margin-bottom:4px;font-weight:600;">PRIMARY (Keeper)</div>
                <div style="font-size:11px;color:#f0f4fc;margin-bottom:6px;max-height:80px;overflow-y:auto;">${escapeHTML(c.primary.text)}</div>
                <div style="font-size:9.5px;color:#8899b5;">${c.primary.source || 'App'} · Imp: ${c.primary.importance || 3}⭐</div>
              </div>
              ${c.duplicates.map(d => `
                <div style="background:rgba(0,0,0,0.3);border-left:3px solid #ef4444;border-radius:6px;padding:10px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                    <span style="font-size:10px;color:#ef4444;font-weight:600;">DUPLICATE</span>
                    <button onclick="deleteSingleDedupeMemory('${d.id}')" style="background:none;border:none;color:#ef4444;font-size:11px;cursor:pointer;padding:0;">🗑️ Delete</button>
                  </div>
                  <div style="font-size:11px;color:#cbd5e1;margin-bottom:6px;max-height:80px;overflow-y:auto;">${escapeHTML(d.text)}</div>
                  <div style="font-size:9.5px;color:#8899b5;">${d.source || 'App'} · Imp: ${d.importance || 3}⭐</div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  modal.innerHTML = `
    <div style="background:#0a0f1e;border:1px solid rgba(0,240,255,0.3);border-radius:16px;width:90vw;max-width:820px;max-height:85vh;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 0 50px rgba(0,240,255,0.15);">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:16px 20px;border-bottom:1px solid rgba(255,255,255,0.08);">
        <div>
          <h3 style="margin:0;font-size:15px;color:#f0f4fc;">⚡ Synapse Memory Deduplication Engine</h3>
          <p style="margin:2px 0 0;font-size:11px;color:#8899b5;">Finds duplicate memories and merges unique context/tags seamlessly.</p>
        </div>
        <button onclick="document.getElementById('synapse-dedupe-modal').remove()" style="background:none;border:none;color:#8899b5;font-size:18px;cursor:pointer;">✕</button>
      </div>
      <div style="overflow-y:auto;padding:16px;flex:1;">
        ${contentHtml}
      </div>
    </div>
  `;

  document.body.appendChild(modal);
}

function mergeSingleCluster(primaryId, duplicateIdsStr) {
  const duplicateIds = duplicateIdsStr.split(',').filter(Boolean);
  const allMemories = (typeof synapse !== 'undefined' && synapse.getAllMemories) ? synapse.getAllMemories() : [];
  const primary = allMemories.find(m => m.id === primaryId);
  if (!primary) return;

  const dupes = allMemories.filter(m => duplicateIds.includes(m.id));
  
  // Merge tags and boost importance if duplicates had higher
  const mergedTags = new Set(primary.tags || []);
  dupes.forEach(d => {
    (d.tags || []).forEach(t => mergedTags.add(t));
    if ((d.importance || 0) > (primary.importance || 0)) {
      primary.importance = d.importance;
    }
  });
  primary.tags = Array.from(mergedTags);

  // Delete duplicate memories
  duplicateIds.forEach(id => synapse.deleteMemory(id));

  // Refresh UI
  openDeduplicationModal();
  runMemoryHealthScan();
}

function mergeAllDuplicateClusters() {
  const clusters = findDuplicateClusters();
  if (!clusters.length) return;
  if (!confirm(`Merge all ${clusters.length} duplicate clusters? Best memories will be kept, tags combined, and duplicates removed.`)) return;

  clusters.forEach(c => {
    const dupIds = c.duplicates.map(d => d.id).join(',');
    mergeSingleCluster(c.primary.id, dupIds);
  });

  alert(`✅ Successfully merged ${clusters.length} duplicate clusters!`);
  const modal = document.getElementById('synapse-dedupe-modal');
  if (modal) modal.remove();
  runMemoryHealthScan();
}

function deleteSingleDedupeMemory(id) {
  if (typeof synapse !== 'undefined' && synapse.deleteMemory) {
    synapse.deleteMemory(id);
    openDeduplicationModal();
    runMemoryHealthScan();
  }
}

// Auto-run health scan when health tab is opened
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-btn[data-tab="health"]').forEach(btn => {
    btn.addEventListener('click', () => setTimeout(runMemoryHealthScan, 100));
  });
});

