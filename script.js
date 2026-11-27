/* ==========================================================================
   Vibe Coding Handbook for Mary — Interactive Enhancements
   Zero dependencies · Safe for GitHub Pages and local file:// viewing
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "mary-vibe-coding-quest-v1";
  const TOTAL_STEPS = 5;

  // --------------------------------------------------------------------------
  // Toast helper
  // --------------------------------------------------------------------------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2400);
  }

  // --------------------------------------------------------------------------
  // Clipboard helper (works on HTTPS, localhost, and file://)
  // --------------------------------------------------------------------------
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Fall through to textarea fallback
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  // --------------------------------------------------------------------------
  // Reading progress bar & active nav link (scrollspy)
  // --------------------------------------------------------------------------
  const progressBar = document.getElementById("readingProgress");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      if (!id || !id.startsWith("#")) return null;
      const el = document.querySelector(id);
      return el ? { link, el } : null;
    })
    .filter(Boolean);

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (progressBar && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      progressBar.style.width = pct.toFixed(2) + "%";
    }

    let current = sections[0];
    const offset = 130;
    for (const item of sections) {
      if (item.el.getBoundingClientRect().top <= offset) {
        current = item;
      }
    }
    for (const item of sections) {
      item.link.classList.toggle("active", item === current);
    }
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // --------------------------------------------------------------------------
  // Scroll reveal animations
  // --------------------------------------------------------------------------
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  // --------------------------------------------------------------------------
  // Interactive 5-Step First-Edit Checklist
  // --------------------------------------------------------------------------
  const progressFill = document.getElementById("questProgressFill");
  const questCount = document.getElementById("questCount");
  const celebration = document.getElementById("questCelebration");
  const resetQuestBtn = document.getElementById("resetQuestBtn");
  const stepButtons = Array.from(document.querySelectorAll("[data-step-toggle]"));

  function loadCompletedSteps() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch (_) {
      return new Set();
    }
  }

  function saveCompletedSteps(set) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
    } catch (_) {
      // Ignore storage quota / private-mode errors
    }
  }

  let completedSteps = loadCompletedSteps();

  function renderQuest(announceCelebration) {
    stepButtons.forEach((btn) => {
      const stepNum = Number(btn.getAttribute("data-step-toggle"));
      const card = btn.closest(".step-card");
      const box = btn.querySelector(".step-check-box");
      const label = btn.querySelector(".step-check-label");
      const isDone = completedSteps.has(stepNum);

      btn.setAttribute("aria-pressed", String(isDone));
      if (card) card.classList.toggle("is-done", isDone);
      if (box) box.textContent = isDone ? "✓" : "";
      if (label) label.textContent = isDone ? "Done!" : "Mark done";
    });

    const count = completedSteps.size;
    if (progressFill) {
      progressFill.style.width = `${(count / TOTAL_STEPS) * 100}%`;
    }
    if (questCount) {
      questCount.textContent = `${count} / ${TOTAL_STEPS} steps done`;
    }
    if (celebration) {
      const allDone = count === TOTAL_STEPS;
      celebration.classList.toggle("visible", allDone);
      if (allDone && announceCelebration) {
        showToast("Yay! You officially shipped code to prod! 🥂✨");
      }
    }
  }

  stepButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const stepNum = Number(btn.getAttribute("data-step-toggle"));
      const wasAllDone = completedSteps.size === TOTAL_STEPS;
      if (completedSteps.has(stepNum)) {
        completedSteps.delete(stepNum);
      } else {
        completedSteps.add(stepNum);
      }
      saveCompletedSteps(completedSteps);
      renderQuest(!wasAllDone && completedSteps.size === TOTAL_STEPS);
    });
  });

  if (resetQuestBtn) {
    resetQuestBtn.addEventListener("click", () => {
      completedSteps = new Set();
      saveCompletedSteps(completedSteps);
      renderQuest(false);
      showToast("Checklist reset — ready for your next tweak!");
    });
  }

  renderQuest(false);

  // --------------------------------------------------------------------------
  // Copy & Download Codex Skill
  // --------------------------------------------------------------------------
  const skillCodeEl = document.getElementById("skillCode");
  const copySkillBtn = document.getElementById("copySkillBtn");
  const downloadSkillBtn = document.getElementById("downloadSkillBtn");

  if (copySkillBtn && skillCodeEl) {
    copySkillBtn.addEventListener("click", async () => {
      const ok = await copyText(skillCodeEl.textContent || "");
      if (ok) {
        const prev = copySkillBtn.innerHTML;
        copySkillBtn.innerHTML = "<span>Copied Skill! ✓</span>";
        showToast("Skill copied! Paste it into Codex ✨");
        setTimeout(() => {
          copySkillBtn.innerHTML = prev;
        }, 1800);
      } else {
        showToast("Couldn't auto-copy — highlight & Cmd/Ctrl+C the box!");
      }
    });
  }

  if (downloadSkillBtn && skillCodeEl) {
    downloadSkillBtn.addEventListener("click", () => {
      const content = skillCodeEl.textContent || "";
      const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "SKILL.md";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast("Downloaded SKILL.md! 📄");
    });
  }

  // --------------------------------------------------------------------------
  // Prompt Recipe Tabs & Copy Buttons
  // --------------------------------------------------------------------------
  const promptTabs = Array.from(document.querySelectorAll("[data-prompt-tab]"));
  const promptCards = Array.from(document.querySelectorAll("[data-prompt-cat]"));

  promptTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selected = tab.getAttribute("data-prompt-tab");
      promptTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      promptCards.forEach((card) => {
        card.hidden = card.getAttribute("data-prompt-cat") !== selected;
      });
    });
  });

  document.querySelectorAll(".copy-prompt-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const card = btn.closest(".prompt-card");
      const quote = card ? card.querySelector(".prompt-quote") : null;
      if (!quote) return;
      const text = quote.textContent.replace(/\s+/g, " ").trim();
      const ok = await copyText(text);
      if (ok) {
        const orig = btn.textContent;
        btn.textContent = "Copied! ✓";
        showToast("Prompt copied — paste into Codex & tweak the brackets!");
        setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      }
    });
  });

  // SOS Copy Buttons
  document.querySelectorAll(".copy-sos-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const item = btn.closest(".sos-item");
      const say = item ? item.querySelector(".sos-say") : null;
      if (!say) return;
      const text = say.textContent
        .replace(/\s+/g, " ")
        .trim()
        .replace(/^"|"$/g, "");
      const ok = await copyText(text);
      if (ok) {
        const orig = btn.textContent;
        btn.textContent = "Copied! ✓";
        showToast("SOS prompt copied — Codex has your back! 💬");
        setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      }
    });
  });

  // --------------------------------------------------------------------------
  // Cute Glossary Live Search & Category Filter
  // --------------------------------------------------------------------------
  const glossarySearch = document.getElementById("glossarySearch");
  const glossaryFilterBtns = Array.from(
    document.querySelectorAll("[data-glossary-filter]")
  );
  const glossaryCards = Array.from(document.querySelectorAll(".glossary-card"));
  const glossaryEmpty = document.getElementById("glossaryEmpty");

  let activeGlossaryCat = "all";

  function filterGlossary() {
    const query = (glossarySearch ? glossarySearch.value : "").trim().toLowerCase();
    let visibleCount = 0;

    glossaryCards.forEach((card) => {
      const cat = card.getAttribute("data-cat");
      const text = (card.textContent || "").toLowerCase();
      const matchesCat = activeGlossaryCat === "all" || cat === activeGlossaryCat;
      const matchesQuery = !query || text.includes(query);
      const show = matchesCat && matchesQuery;
      card.hidden = !show;
      if (show) visibleCount += 1;
    });

    if (glossaryEmpty) {
      glossaryEmpty.classList.toggle("visible", visibleCount === 0);
    }
  }

  glossaryFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeGlossaryCat = btn.getAttribute("data-glossary-filter") || "all";
      glossaryFilterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      filterGlossary();
    });
  });

  if (glossarySearch) {
    glossarySearch.addEventListener("input", filterGlossary);
  }
})();
