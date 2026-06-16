// Main Application Logic for Pathfinder AI Roadmap Generator

// Global State
let appState = {
  currentStep: 1,
  selectedSkills: [],
  roadmapData: null,
  completedTopics: {},
  studyLogs: [],
  theme: 'dark'
};

// DOM Elements
const elements = {
  themeToggle: document.getElementById('theme-toggle'),
  moonIcon: document.getElementById('moon-icon'),
  sunIcon: document.getElementById('sun-icon'),
  onboardingScreen: document.getElementById('onboarding-screen'),
  dashboardScreen: document.getElementById('dashboard-screen'),
  intakeForm: document.getElementById('roadmap-intake-form'),
  targetRole: document.getElementById('target-role'),
  customRoleGroup: document.getElementById('custom-role-group'),
  customRoleInput: document.getElementById('custom-role-input'),
  experienceLevel: document.getElementById('experience-level'),
  skillsInputContainer: document.getElementById('skills-input-container'),
  skillsTextInput: document.getElementById('skills-text-input'),
  autocompleteSuggestions: document.getElementById('autocomplete-suggestions'),
  studyHours: document.getElementById('study-hours'),
  studyHoursVal: document.getElementById('study-hours-val'),
  learningStyle: document.getElementById('learning-style'),
  prevBtn: document.getElementById('prev-step-btn'),
  nextBtn: document.getElementById('next-step-btn'),
  dbCareerTitle: document.getElementById('db-career-title'),
  dbCareerBadge: document.getElementById('db-career-badge'),
  exportPdfBtn: document.getElementById('export-pdf-btn'),
  restartBtn: document.getElementById('restart-btn'),
  metricProgressPct: document.getElementById('metric-progress-pct'),
  metricHoursLeft: document.getElementById('metric-hours-left'),
  metricTargetDate: document.getElementById('metric-target-date'),
  metricSkillsAcquired: document.getElementById('metric-skills-acquired'),
  tabBtns: document.querySelectorAll('.tab-btn'),
  tabContents: document.querySelectorAll('.tab-content'),
  roadmapTimelineView: document.getElementById('roadmap-timeline-view'),
  gapGaugeCircle: document.getElementById('gap-gauge-circle'),
  gapGaugeValue: document.getElementById('gap-gauge-value'),
  gapVerdict: document.getElementById('gap-verdict'),
  acquiredSkillsGrid: document.getElementById('acquired-skills-grid'),
  missingSkillsGrid: document.getElementById('missing-skills-grid'),
  projectsViewGrid: document.getElementById('projects-view-grid'),
  studyLogForm: document.getElementById('study-log-form'),
  logTopic: document.getElementById('log-topic'),
  logHours: document.getElementById('log-hours'),
  logNotes: document.getElementById('log-notes'),
  trackerHistory: document.getElementById('tracker-history'),
  stepDots: document.querySelectorAll('.step-dot')
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  loadSavedState();
  setupEventListeners();
  updateTagsUI();
});

// Theme Management
function setupEventListeners() {
  // Theme Toggle
  elements.themeToggle.addEventListener('click', toggleTheme);

  // Custom Role Dropdown Handler
  elements.targetRole.addEventListener('change', () => {
    if (elements.targetRole.value === 'custom') {
      elements.customRoleGroup.style.display = 'block';
      elements.customRoleInput.setAttribute('required', 'true');
    } else {
      elements.customRoleGroup.style.display = 'none';
      elements.customRoleInput.removeAttribute('required');
    }
  });

  // Multi-step Form Navigation
  elements.nextBtn.addEventListener('click', handleNextStep);
  elements.prevBtn.addEventListener('click', handlePrevStep);

  // Autocomplete suggestions and tag input
  elements.skillsTextInput.addEventListener('input', handleSkillsInput);
  elements.skillsTextInput.addEventListener('keydown', handleSkillsKeydown);
  
  // Close autocomplete on click outside
  document.addEventListener('click', (e) => {
    if (!elements.skillsInputContainer.contains(e.target) && e.target !== elements.autocompleteSuggestions) {
      elements.autocompleteSuggestions.style.display = 'none';
    }
  });

  // Hours slider update
  elements.studyHours.addEventListener('input', (e) => {
    elements.studyHoursVal.textContent = `${e.target.value} hours/week`;
  });

  // Tab switching
  elements.tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      switchTab(targetTab);
    });
  });

  // Log study session form
  elements.studyLogForm.addEventListener('submit', handleStudyLogSubmit);

  // Print/Export
  elements.exportPdfBtn.addEventListener('click', () => {
    window.print();
  });

  // Reset/Restart
  elements.restartBtn.addEventListener('click', resetApp);
}

function toggleTheme() {
  if (document.body.classList.contains('light-mode')) {
    document.body.classList.remove('light-mode');
    elements.moonIcon.style.display = 'block';
    elements.sunIcon.style.display = 'none';
    appState.theme = 'dark';
  } else {
    document.body.classList.add('light-mode');
    elements.moonIcon.style.display = 'none';
    elements.sunIcon.style.display = 'block';
    appState.theme = 'light';
  }
  localStorage.setItem('theme', appState.theme);
}

function loadTheme() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  appState.theme = savedTheme;
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    elements.moonIcon.style.display = 'none';
    elements.sunIcon.style.display = 'block';
  } else {
    document.body.classList.remove('light-mode');
    elements.moonIcon.style.display = 'block';
    elements.sunIcon.style.display = 'none';
  }
}

// Multi-step Onboarding logic
function handleNextStep() {
  if (appState.currentStep === 1) {
    if (!elements.targetRole.value) {
      alert('Please select a target role path.');
      return;
    }
    if (elements.targetRole.value === 'custom' && !elements.customRoleInput.value.trim()) {
      alert('Please enter a custom career title.');
      return;
    }
    goToStep(2);
  } else if (appState.currentStep === 2) {
    goToStep(3);
  } else if (appState.currentStep === 3) {
    generateRoadmap();
  }
}

function handlePrevStep() {
  if (appState.currentStep > 1) {
    goToStep(appState.currentStep - 1);
  }
}

function goToStep(stepNumber) {
  // Hide current step
  document.querySelector(`.form-step[data-step="${appState.currentStep}"]`).classList.remove('active');
  elements.stepDots[appState.currentStep - 1].classList.remove('active');
  
  // Update state
  appState.currentStep = stepNumber;
  
  // Show new step
  document.querySelector(`.form-step[data-step="${appState.currentStep}"]`).classList.add('active');
  elements.stepDots[appState.currentStep - 1].classList.add('active');

  // Handle buttons visibility
  if (appState.currentStep === 1) {
    elements.prevBtn.style.visibility = 'hidden';
  } else {
    elements.prevBtn.style.visibility = 'visible';
  }

  if (appState.currentStep === 3) {
    elements.nextBtn.innerHTML = `Generate Roadmap 🚀`;
  } else {
    elements.nextBtn.innerHTML = `Next Step <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;
  }
}

// Skills tagging autocomplete inputs
function handleSkillsInput() {
  const query = elements.skillsTextInput.value.trim().toLowerCase();
  if (!query) {
    elements.autocompleteSuggestions.style.display = 'none';
    return;
  }

  // Filter skills not already selected
  const suggestions = ALL_SKILLS.filter(skill => 
    skill.toLowerCase().includes(query) && 
    !appState.selectedSkills.includes(skill)
  ).slice(0, 5);

  if (suggestions.length === 0) {
    elements.autocompleteSuggestions.style.display = 'none';
    return;
  }

  elements.autocompleteSuggestions.innerHTML = '';
  suggestions.forEach(skill => {
    const div = document.createElement('div');
    div.className = 'autocomplete-item';
    div.textContent = skill;
    div.addEventListener('click', () => {
      addSkillTag(skill);
      elements.skillsTextInput.value = '';
      elements.autocompleteSuggestions.style.display = 'none';
    });
    elements.autocompleteSuggestions.appendChild(div);
  });
  elements.autocompleteSuggestions.style.display = 'block';
}

function handleSkillsKeydown(e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    const value = elements.skillsTextInput.value.trim();
    if (value) {
      addSkillTag(value);
      elements.skillsTextInput.value = '';
      elements.autocompleteSuggestions.style.display = 'none';
    }
  }
}

function addSkillTag(skill) {
  // Normalize skill name if matched in database list
  const matched = ALL_SKILLS.find(s => s.toLowerCase() === skill.toLowerCase());
  const finalSkillName = matched || skill;

  if (!appState.selectedSkills.includes(finalSkillName)) {
    appState.selectedSkills.push(finalSkillName);
    updateTagsUI();
  }
}

function removeSkillTag(skill) {
  appState.selectedSkills = appState.selectedSkills.filter(s => s !== skill);
  updateTagsUI();
}

function updateTagsUI() {
  // Clear tags but keep input
  const input = elements.skillsTextInput;
  elements.skillsInputContainer.innerHTML = '';
  
  appState.selectedSkills.forEach(skill => {
    const badge = document.createElement('div');
    badge.className = 'tag-badge';
    badge.innerHTML = `${skill} <button type="button" aria-label="Remove skill">&times;</button>`;
    badge.querySelector('button').addEventListener('click', () => removeSkillTag(skill));
    elements.skillsInputContainer.appendChild(badge);
  });
  
  elements.skillsInputContainer.appendChild(input);
  input.focus();
}

// Switch navigation tabs
function switchTab(tabId) {
  elements.tabBtns.forEach(btn => {
    if (btn.getAttribute('data-tab') === tabId) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  elements.tabContents.forEach(pane => {
    if (pane.id === `tab-${tabId}`) {
      pane.classList.add('active');
    } else {
      pane.classList.remove('active');
    }
  });
}

// Generate Roadmap curriculum
function generateRoadmap() {
  const roleKey = elements.targetRole.value;
  const studyHoursVal = parseInt(elements.studyHours.value);
  const experience = elements.experienceLevel.value;
  const learnPref = elements.learningStyle.value;

  let roleTitle = "";
  let roleDesc = "";
  let phases = [];
  let projects = [];
  let requiredSkills = [];

  if (roleKey === 'custom') {
    const customTitleName = elements.customRoleInput.value.trim();
    roleTitle = customTitleName;
    roleDesc = `Custom learning path drafted to acquire expertise in "${customTitleName}".`;
    
    // Parse words from title to create dynamic custom skills
    const customKeywords = customTitleName.split(/[\s-/]+/).filter(w => w.length > 2);
    requiredSkills = [...customKeywords, "Git", "Testing", "System Design", "Cloud Deployments", "API Design", "Architecture"];
    
    // Capitalize custom keywords
    requiredSkills = requiredSkills.map(s => s.charAt(0).toUpperCase() + s.slice(1));
    // Remove duplicates
    requiredSkills = [...new Set(requiredSkills)];

    phases = [
      {
        name: `Phase 1: Foundations of ${roleTitle}`,
        description: `Get started with the foundational concepts, tooling, and primary syntax required.`,
        topics: [
          {
            id: "custom_foundations",
            name: `${roleTitle} Basics & Syntax`,
            hours: 30,
            skills: [requiredSkills[0] || "Foundations"],
            description: `Core structural setups, syntax patterns, variables, compilation methods, and basic CLI interactions.`,
            resources: [{ name: "Google Search & Docs", url: "https://www.google.com", type: "Web Search" }]
          },
          {
            id: "custom_git",
            name: "Version Control with Git & GitHub",
            hours: 15,
            skills: ["Git"],
            description: `Initialize repositories, commit tracks, collaborate on branches, and resolve merges conflicts.`,
            resources: [{ name: "Git Documentation", url: "https://git-scm.com/doc", type: "Docs" }]
          }
        ]
      },
      {
        name: `Phase 2: Core Engineering & Systems`,
        description: `Deepen your comprehension of data patterns, database layers, and API architectures.`,
        topics: [
          {
            id: "custom_core",
            name: `Advanced ${roleTitle} Frameworks`,
            hours: 45,
            skills: [requiredSkills[1] || "Core Concepts"],
            description: `Interfacing protocols, async pipelines, object modeling, and routing data structures.`,
            resources: [{ name: "Developer Documentation", url: "https://www.wikipedia.org", type: "Reference" }]
          },
          {
            id: "custom_system",
            name: "System Design & Databases",
            hours: 30,
            skills: ["System Design"],
            description: `Architecting relational schema tables, caching patterns, security authentication, and API endpoints design.`,
            resources: [{ name: "System Design Guide", url: "https://github.com/donnemartin/system-design-primer", type: "GitHub Repo" }]
          }
        ]
      },
      {
        name: `Phase 3: Testing & Cloud Production`,
        description: `Stabilize code scripts, run automation assertions, and deploy systems to cloud spaces.`,
        topics: [
          {
            id: "custom_testing",
            name: "Testing & Quality Assurance",
            hours: 20,
            skills: ["Testing"],
            description: `Write automated unit tests, mock external systems dependencies, and run E2E scenarios.`,
            resources: [{ name: "Testing guidelines", url: "https://owasp.org", type: "Security" }]
          },
          {
            id: "custom_cloud",
            name: "Cloud Deployment & MLOps/DevOps",
            hours: 30,
            skills: ["Cloud Deployments"],
            description: `Configure container configs, build continuous pipelines integration, and deploy variables online.`,
            resources: [{ name: "Cloud providers guides", url: "https://aws.amazon.com", type: "Tutorial" }]
          }
        ]
      }
    ];

    projects = [
      {
        name: `${roleTitle} Simple Sandbox`,
        description: `Build a clean, baseline application applying syntax foundations and local storage methods.`,
        difficulty: "Beginner",
        skills: [requiredSkills[0] || "Foundations", "Git"],
        hours: 15,
        steps: [
          "Setup the folder layout and configure package dependencies.",
          "Write core scripts running syntax inputs commands.",
          "Commit repository files to GitHub and compile run execution tests."
        ]
      },
      {
        name: `${roleTitle} Dynamic Dashboard API`,
        description: `Develop a structural dashboard showing status values, reading backend files, and writing logs.`,
        difficulty: "Intermediate",
        skills: ["System Design", requiredSkills[1] || "Core Concepts"],
        hours: 30,
        steps: [
          "Implement connection logic reading databases logs.",
          "Create robust query routes filtering items metrics.",
          "Integrate secure token login authentication gates."
        ]
      },
      {
        name: `${roleTitle} Production Cloud Deploy`,
        description: `Deploy your system inside container structures with load balancer metrics and pipeline automations.`,
        difficulty: "Advanced",
        skills: ["Cloud Deployments", "Testing"],
        hours: 45,
        steps: [
          "Dockerize application binaries creating lightweight images files.",
          "Configure GitHub Actions run testing assertions scripts on commits.",
          "Setup secure cloud instances routing public traffic tracks."
        ]
      }
    ];

  } else {
    // Load standard role from database
    const dbRoleObj = CAREER_DATABASE[roleKey];
    roleTitle = dbRoleObj.title;
    roleDesc = dbRoleObj.description;
    phases = JSON.parse(JSON.stringify(dbRoleObj.phases)); // deep copy
    projects = JSON.parse(JSON.stringify(dbRoleObj.projects));
    requiredSkills = dbRoleObj.skills;
  }

  // Personalize roadmap based on user's current skills
  // If user already possesses skills of a topic, mark it completed!
  let completedTopics = {};
  phases.forEach(phase => {
    phase.topics.forEach(topic => {
      // Check if user has all skills listed under this topic
      const matchesAllSkills = topic.skills.every(skill => 
        appState.selectedSkills.some(s => s.toLowerCase() === skill.toLowerCase())
      );
      if (matchesAllSkills) {
        completedTopics[topic.id] = true;
      }
    });
  });

  // Save parsed data to global appState
  appState.roadmapData = {
    roleKey,
    title: roleTitle,
    description: roleDesc,
    phases,
    projects,
    requiredSkills,
    studyHoursVal,
    experience,
    learnPref
  };
  appState.completedTopics = completedTopics;
  appState.studyLogs = [];

  saveAppStateToLocalStorage();
  renderDashboard();
  
  // Transition screens
  elements.onboardingScreen.style.display = 'none';
  elements.dashboardScreen.style.display = 'block';
  switchTab('roadmap');
}

// Render Dashboard View elements
function renderDashboard() {
  const data = appState.roadmapData;
  if (!data) return;

  // Set Titles & Badges
  elements.dbCareerTitle.textContent = data.title;
  
  // Capitalize experience level for badge display
  const expText = data.experience.charAt(0).toUpperCase() + data.experience.slice(1);
  elements.dbCareerBadge.textContent = `${expText} Level • ${data.studyHoursVal} hrs/wk`;

  // Compute Metrics & Render tabs
  calculateDashboardMetrics();
  renderRoadmapTimeline();
  renderSkillGapAnalysis();
  renderProjects();
  populateLogTopicsDropdown();
  renderStudyLogsHistory();
}

function calculateDashboardMetrics() {
  const data = appState.roadmapData;
  if (!data) return;

  let totalHours = 0;
  let remainingHours = 0;
  let totalTopicsCount = 0;
  let completedTopicsCount = 0;

  data.phases.forEach(phase => {
    phase.topics.forEach(topic => {
      totalHours += topic.hours;
      totalTopicsCount++;
      if (appState.completedTopics[topic.id]) {
        completedTopicsCount++;
      } else {
        remainingHours += topic.hours;
      }
    });
  });

  // 1. Progress Pct
  const progressPct = totalTopicsCount > 0 ? Math.round((completedTopicsCount / totalTopicsCount) * 100) : 0;
  elements.metricProgressPct.textContent = `${progressPct}%`;
  
  // Update progress logging in sub-metrics
  const pb = document.createElement('div');
  pb.style.width = '100%';
  pb.style.height = '6px';
  pb.style.background = 'var(--border-color)';
  pb.style.borderRadius = '3px';
  pb.style.marginTop = '0.5rem';
  
  const pbf = document.createElement('div');
  pbf.style.width = `${progressPct}%`;
  pbf.style.height = '100%';
  pbf.style.borderRadius = '3px';
  pbf.style.background = 'linear-gradient(to right, var(--accent-purple), var(--accent-cyan))';
  pbf.style.transition = 'width 0.5s ease-in-out';
  pb.appendChild(pbf);
  
  elements.metricProgressPct.appendChild(pb);

  // 2. Est Hours Left
  elements.metricHoursLeft.textContent = `${remainingHours} hrs`;

  // 3. Target Completion Date
  if (remainingHours === 0) {
    elements.metricTargetDate.textContent = "Fully Completed! 🎉";
  } else {
    const weeksNeeded = remainingHours / data.studyHoursVal;
    const daysNeeded = Math.ceil(weeksNeeded * 7);
    const targetDateObj = new Date();
    targetDateObj.setDate(targetDateObj.getDate() + daysNeeded);
    
    // Format Date
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    elements.metricTargetDate.textContent = targetDateObj.toLocaleDateString('en-US', options);
  }

  // 4. Skills Acquired vs Total Required
  const totalReqSkills = data.requiredSkills.length;
  // Compute how many required skills the user has (either selected at onboarding or checked via roadmap completion)
  const currentSkillsSet = new Set(appState.selectedSkills.map(s => s.toLowerCase()));
  
  // Also collect skills of completed topics
  data.phases.forEach(phase => {
    phase.topics.forEach(topic => {
      if (appState.completedTopics[topic.id]) {
        topic.skills.forEach(s => currentSkillsSet.add(s.toLowerCase()));
      }
    });
  });

  let acquiredCount = 0;
  data.requiredSkills.forEach(reqSkill => {
    if (currentSkillsSet.has(reqSkill.toLowerCase())) {
      acquiredCount++;
    }
  });

  elements.metricSkillsAcquired.textContent = `${acquiredCount} / ${totalReqSkills}`;
}

// Render Timeline tab content
function renderRoadmapTimeline() {
  const data = appState.roadmapData;
  if (!data) return;

  elements.roadmapTimelineView.innerHTML = '';

  data.phases.forEach((phase, phaseIdx) => {
    const phaseBlock = document.createElement('div');
    phaseBlock.className = 'phase-block glass-panel';

    // Phase Header
    const pHeader = document.createElement('div');
    pHeader.className = 'phase-header';
    pHeader.innerHTML = `
      <h3>Phase ${phaseIdx + 1}: ${phase.name}</h3>
      <p>${phase.description}</p>
    `;
    phaseBlock.appendChild(pHeader);

    // Phase Body containing node items
    const pBody = document.createElement('div');
    pBody.className = 'phase-body';

    phase.topics.forEach(topic => {
      const isCompleted = appState.completedTopics[topic.id] || false;
      const node = document.createElement('div');
      node.className = `timeline-node ${isCompleted ? 'completed' : ''}`;
      node.setAttribute('data-topic-id', topic.id);

      // Checkbox
      const checkBtn = document.createElement('div');
      checkBtn.className = 'node-status-check';
      checkBtn.innerHTML = `✓`;
      checkBtn.addEventListener('click', () => toggleTopicCompletion(topic.id));
      node.appendChild(checkBtn);

      // Card Content
      const card = document.createElement('div');
      card.className = 'node-card';

      // Header row
      const titleRow = document.createElement('div');
      titleRow.className = 'node-title-row';
      titleRow.innerHTML = `
        <h4>${topic.name}</h4>
        <span class="node-duration-badge">${topic.hours} hrs study</span>
      `;
      card.appendChild(titleRow);

      // Desc
      const desc = document.createElement('p');
      desc.className = 'node-desc';
      desc.textContent = topic.description;
      card.appendChild(desc);

      // Skills learned
      const skillsDiv = document.createElement('div');
      skillsDiv.className = 'node-skills-list';
      topic.skills.forEach(sk => {
        const item = document.createElement('span');
        item.className = 'node-skill-item';
        item.textContent = sk;
        skillsDiv.appendChild(item);
      });
      card.appendChild(skillsDiv);

      // Study resources mapped to user preference
      let filteredResources = topic.resources || [];
      if (data.learnPref !== 'balanced' && topic.resources) {
        // Filter types
        if (data.learnPref === 'visual') {
          filteredResources = topic.resources.filter(r => r.type.toLowerCase().includes('video') || r.type.toLowerCase().includes('course') || r.type.toLowerCase().includes('youtube'));
        } else if (data.learnPref === 'text') {
          filteredResources = topic.resources.filter(r => r.type.toLowerCase().includes('doc') || r.type.toLowerCase().includes('book') || r.type.toLowerCase().includes('tutorial') || r.type.toLowerCase().includes('reference'));
        } else if (data.learnPref === 'hands-on') {
          filteredResources = topic.resources.filter(r => r.type.toLowerCase().includes('interactive') || r.type.toLowerCase().includes('lab') || r.type.toLowerCase().includes('sandbox'));
        }
      }
      
      // Fallback to all if preferences yielded nothing
      if (filteredResources.length === 0) {
        filteredResources = topic.resources || [];
      }

      if (filteredResources.length > 0) {
        const resDiv = document.createElement('div');
        resDiv.className = 'node-resources';
        resDiv.innerHTML = `<h5>📚 Recommended Study Resources:</h5>`;
        
        const resList = document.createElement('div');
        resList.className = 'resources-list';
        
        filteredResources.forEach(res => {
          const a = document.createElement('a');
          a.className = 'resource-link';
          a.href = res.url;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.innerHTML = `${res.name} <span class="resource-type">${res.type}</span>`;
          resList.appendChild(a);
        });
        
        resDiv.appendChild(resList);
        card.appendChild(resDiv);
      }

      node.appendChild(card);
      pBody.appendChild(node);
    });

    phaseBlock.appendChild(pBody);
    elements.roadmapTimelineView.appendChild(phaseBlock);
  });
}

function toggleTopicCompletion(topicId) {
  if (appState.completedTopics[topicId]) {
    delete appState.completedTopics[topicId];
  } else {
    appState.completedTopics[topicId] = true;
  }
  
  saveAppStateToLocalStorage();
  
  // Re-calculate and re-render dashboard elements
  calculateDashboardMetrics();
  
  // Update node rendering dynamically instead of full wipe to keep transition state
  const node = document.querySelector(`.timeline-node[data-topic-id="${topicId}"]`);
  if (node) {
    if (appState.completedTopics[topicId]) {
      node.classList.add('completed');
    } else {
      node.classList.remove('completed');
    }
  }

  // Update other panels
  renderSkillGapAnalysis();
  populateLogTopicsDropdown();
  renderProjects();
}

// Render Skill Gap view
function renderSkillGapAnalysis() {
  const data = appState.roadmapData;
  if (!data) return;

  // Calculate current skills list
  const currentSkillsSet = new Set(appState.selectedSkills.map(s => s.toLowerCase()));
  data.phases.forEach(phase => {
    phase.topics.forEach(topic => {
      if (appState.completedTopics[topic.id]) {
        topic.skills.forEach(s => currentSkillsSet.add(s.toLowerCase()));
      }
    });
  });

  const acquiredSkills = [];
  const missingSkills = [];

  data.requiredSkills.forEach(skill => {
    if (currentSkillsSet.has(skill.toLowerCase())) {
      acquiredSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  });

  // Fit score calculation
  const total = data.requiredSkills.length;
  const score = total > 0 ? Math.round((acquiredSkills.length / total) * 100) : 0;

  // Render SVG circular gauge
  const radius = 90;
  const circumference = 2 * Math.PI * radius; // 565.48
  const offset = circumference - (score / 100) * circumference;
  
  elements.gapGaugeCircle.style.strokeDasharray = circumference;
  elements.gapGaugeCircle.style.strokeDashoffset = offset;
  elements.gapGaugeValue.textContent = `${score}%`;

  // Verdict text
  let verdict = '';
  if (score === 100) {
    verdict = "100% Fit! You possess all required key skills for this path. 🏆";
    elements.gapVerdict.style.color = "var(--accent-emerald)";
  } else if (score >= 70) {
    verdict = "Excellent Match. Minor skill gaps remain before career readiness. 🌟";
    elements.gapVerdict.style.color = "var(--accent-cyan)";
  } else if (score >= 40) {
    verdict = "Moderate Fit. Progress along the roadmap phases to close key gaps. ⚡";
    elements.gapVerdict.style.color = "var(--accent-amber)";
  } else {
    verdict = "Early Stage. Focus on foundational training to build primary competencies. 🌱";
    elements.gapVerdict.style.color = "var(--text-secondary)";
  }
  elements.gapVerdict.textContent = verdict;

  // Render lists
  elements.acquiredSkillsGrid.innerHTML = '';
  if (acquiredSkills.length === 0) {
    elements.acquiredSkillsGrid.innerHTML = `<span style="font-size:0.85rem; color:var(--text-secondary);">No skills acquired yet. Complete lessons to acquire them!</span>`;
  } else {
    acquiredSkills.forEach(sk => {
      const span = document.createElement('span');
      span.className = 'skill-gap-badge acquired';
      span.innerHTML = `✓ ${sk}`;
      elements.acquiredSkillsGrid.appendChild(span);
    });
  }

  elements.missingSkillsGrid.innerHTML = '';
  if (missingSkills.length === 0) {
    elements.missingSkillsGrid.innerHTML = `<span style="font-size:0.85rem; color:var(--text-secondary);">Congratulations! You closed all skill gaps.</span>`;
  } else {
    missingSkills.forEach(sk => {
      const span = document.createElement('span');
      span.className = 'skill-gap-badge missing';
      span.innerHTML = `✦ ${sk}`;
      elements.missingSkillsGrid.appendChild(span);
    });
  }
}

// Render Projects list
function renderProjects() {
  const data = appState.roadmapData;
  if (!data) return;

  elements.projectsViewGrid.innerHTML = '';

  data.projects.forEach(project => {
    // Check if user has skills required for this project
    const currentSkillsSet = new Set(appState.selectedSkills.map(s => s.toLowerCase()));
    data.phases.forEach(phase => {
      phase.topics.forEach(topic => {
        if (appState.completedTopics[topic.id]) {
          topic.skills.forEach(s => currentSkillsSet.add(s.toLowerCase()));
        }
      });
    });

    const matchingSkills = project.skills.filter(sk => currentSkillsSet.has(sk.toLowerCase()));
    const matchingPct = Math.round((matchingSkills.length / project.skills.length) * 100);

    const card = document.createElement('div');
    card.className = 'project-card glass-panel';

    // Difficulty tag
    const diff = project.difficulty.toLowerCase();
    
    // Skill alignment statement
    const alignmentText = matchingPct === 100 ? 
      "Ready to Build!" : 
      `Skill Alignment: ${matchingPct}% (${matchingSkills.length}/${project.skills.length})`;

    card.innerHTML = `
      <div class="project-top-row">
        <span class="project-diff-badge ${diff}">${project.difficulty}</span>
        <span style="font-size:0.75rem; font-weight:700; color: ${matchingPct === 100 ? 'var(--accent-emerald)' : 'var(--text-secondary)'}">${alignmentText}</span>
      </div>
      <h3>${project.name}</h3>
      <p class="project-desc">${project.description}</p>
      
      <div class="form-group" style="margin-bottom:0.75rem;">
        <div class="node-skills-list">
          ${project.skills.map(s => {
            const hasIt = currentSkillsSet.has(s.toLowerCase());
            return `<span class="node-skill-item" style="border-color: ${hasIt ? 'var(--accent-emerald)' : 'rgba(255,255,255,0.05)'}; color: ${hasIt ? 'var(--accent-emerald)' : 'var(--text-secondary)'}">${s}</span>`;
          }).join('')}
        </div>
      </div>
      
      <div class="project-steps-header">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
        Implementation Steps
      </div>
      <div class="project-steps">
        ${project.steps.map((step, idx) => `
          <div class="project-step-item">
            <span class="project-step-dot">${idx + 1}</span>
            <span>${step}</span>
          </div>
        `).join('')}
      </div>
    `;

    elements.projectsViewGrid.appendChild(card);
  });
}

// Progress log / study session operations
function populateLogTopicsDropdown() {
  const data = appState.roadmapData;
  if (!data) return;

  elements.logTopic.innerHTML = '<option value="" disabled selected>Select a topic...</option>';

  data.phases.forEach(phase => {
    const optGroup = document.createElement('optgroup');
    optGroup.label = phase.name;

    phase.topics.forEach(topic => {
      // Filter out completed ones if we only want active studies
      const opt = document.createElement('option');
      opt.value = topic.id;
      opt.textContent = `${topic.name} (${topic.hours} hrs total)`;
      optGroup.appendChild(opt);
    });

    elements.logTopic.appendChild(optGroup);
  });
}

function handleStudyLogSubmit(e) {
  e.preventDefault();
  const topicId = elements.logTopic.value;
  const hours = parseFloat(elements.logHours.value);
  const notes = elements.logNotes.value.trim();

  if (!topicId || isNaN(hours) || hours <= 0) {
    alert('Please fill out all session details.');
    return;
  }

  // Find topic name
  let topicName = "";
  appState.roadmapData.phases.forEach(p => {
    p.topics.forEach(t => {
      if (t.id === topicId) topicName = t.name;
    });
  });

  const newLog = {
    id: Date.now().toString(),
    topicId,
    topicName,
    hours,
    notes,
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  };

  appState.studyLogs.unshift(newLog); // newest first
  saveAppStateToLocalStorage();
  
  // Reset form
  elements.studyLogForm.reset();
  
  // Re-render log history and refresh stats
  renderStudyLogsHistory();
  
  // Optional Auto-complete: if user logged hours, should we mark topic completed?
  // We can let them do that manually on the timeline, or prompt them.
  // Let's just log and update the remaining hours display in metrics!
  calculateDashboardMetrics();
}

function renderStudyLogsHistory() {
  elements.trackerHistory.innerHTML = '';

  if (appState.studyLogs.length === 0) {
    elements.trackerHistory.innerHTML = `
      <p style="color: var(--text-secondary); text-align: center; margin-top: 2rem;">
        No sessions recorded yet. Log hours to track your journey metrics.
      </p>
    `;
    return;
  }

  appState.studyLogs.forEach(log => {
    const item = document.createElement('div');
    item.className = 'tracker-history-item';
    
    // Notes block formatting
    const notesBlock = log.notes ? `<p style="font-style:italic; font-size:0.8rem; margin-top:0.25rem; color: var(--text-primary);">"${log.notes}"</p>` : '';

    item.innerHTML = `
      <div class="history-details">
        <h4>${log.topicName}</h4>
        <p>${log.date}</p>
        ${notesBlock}
      </div>
      <div class="history-hours">+${log.hours} hrs</div>
    `;

    // Add remove button
    const removeBtn = document.createElement('button');
    removeBtn.className = 'btn-danger';
    removeBtn.style.padding = '0.2rem 0.4rem';
    removeBtn.style.borderRadius = '4px';
    removeBtn.style.fontSize = '0.75rem';
    removeBtn.style.marginLeft = '1rem';
    removeBtn.style.border = 'none';
    removeBtn.style.cursor = 'pointer';
    removeBtn.textContent = 'Delete';
    removeBtn.addEventListener('click', () => deleteStudyLog(log.id));
    item.appendChild(removeBtn);

    elements.trackerHistory.appendChild(item);
  });
}

function deleteStudyLog(logId) {
  appState.studyLogs = appState.studyLogs.filter(log => log.id !== logId);
  saveAppStateToLocalStorage();
  renderStudyLogsHistory();
  calculateDashboardMetrics();
}

// Local Storage Management
function saveAppStateToLocalStorage() {
  localStorage.setItem('pathfinder_app_state', JSON.stringify({
    selectedSkills: appState.selectedSkills,
    roadmapData: appState.roadmapData,
    completedTopics: appState.completedTopics,
    studyLogs: appState.studyLogs
  }));
}

function loadSavedState() {
  const raw = localStorage.getItem('pathfinder_app_state');
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      appState.selectedSkills = parsed.selectedSkills || [];
      appState.roadmapData = parsed.roadmapData || null;
      appState.completedTopics = parsed.completedTopics || {};
      appState.studyLogs = parsed.studyLogs || [];

      if (appState.roadmapData) {
        renderDashboard();
        elements.onboardingScreen.style.display = 'none';
        elements.dashboardScreen.style.display = 'block';
      }
    } catch (e) {
      console.error("Error parsing saved state:", e);
      resetApp();
    }
  }
}

function resetApp() {
  if (confirm("Are you sure you want to delete this roadmap and start over?")) {
    localStorage.removeItem('pathfinder_app_state');
    appState.selectedSkills = [];
    appState.roadmapData = null;
    appState.completedTopics = {};
    appState.studyLogs = [];
    appState.currentStep = 1;

    // Reset Form Fields
    elements.intakeForm.reset();
    elements.customRoleGroup.style.display = 'none';
    elements.customRoleInput.removeAttribute('required');
    elements.studyHoursVal.textContent = '15 hours/week';

    updateTagsUI();
    goToStep(1);

    elements.onboardingScreen.style.display = 'block';
    elements.dashboardScreen.style.display = 'none';
  }
}
