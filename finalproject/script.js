"use strict";

// Helper: safe query
function $(selector, scope = document) {
    return scope.querySelector(selector);
}

// Helper: safe queryAll
function $all(selector, scope = document) {
    return Array.from(scope.querySelectorAll(selector));
}


function initRecommendationToggles() {
    const toggleButtons = $all(".rec-toggle");
    if (toggleButtons.length === 0) return; // not on solutions page

    toggleButtons.forEach((btn) => {
        const targetSelector = btn.getAttribute("data-target");
        const card = targetSelector ? $(targetSelector) : null;
        if (!card) return;

        card.classList.add("is-collapsed");
        btn.setAttribute("aria-expanded", "false");
        btn.textContent = "Show details";

        btn.addEventListener("click", function () {
        const isCollapsed = card.classList.toggle("is-collapsed");

        // Update button label + accessibility state
        btn.setAttribute("aria-expanded", String(!isCollapsed));
        btn.textContent = isCollapsed ? "Show details" : "Hide details";
        });
    });
}


function initFeedbackForm() {
    const form = $(".feedback-form");
    if (!form) return;
  
    const role = $("#role", form);
    const priority = $("#priority", form);
    const message = $("#message", form);
  
    form.addEventListener("submit", function (e) {
        const action = form.getAttribute("action");
        const isExternalPost = action && action.includes("formspree.io");
        
        if (!isExternalPost) {
            e.preventDefault();
        }
        const roleVal = role ? role.value : "visitor";
        const priorityVal = priority ? priority.value.trim() : "";
        const messageVal = message ? message.value.trim() : "";
  
        let status = $(".form-status", form);
        if (!status) {
            status = document.createElement("p");
            status.className = "form-status";
            status.setAttribute("role", "status");
            status.setAttribute("aria-live", "polite");
            form.appendChild(status);
        }
  
        const combined = `${priorityVal} ${messageVal}`.toLowerCase();
        const flags = [];
        if (combined.includes("equity") || combined.includes("fair")) flags.push("equity");
        if (combined.includes("context") || combined.includes("background")) flags.push("context");
        if (combined.includes("access") || combined.includes("support")) flags.push("access");
  
        const priorityText = priorityVal ? ` You emphasized: “${priorityVal}”.` : "";
        const flagsText = flags.length ? ` Noted themes: ${flags.join(", ")}.` : "";
  
        status.textContent =
            `Thanks for sharing! (${roleVal}) Your response was recorded.` + priorityText + flagsText;
  
        form.classList.add("just-submitted");
        window.setTimeout(() => form.classList.remove("just-submitted"), 600);
  
    });
}



function initNavCurrentFallback() {
    const navLinks = $all(".nav-list a");
    if (navLinks.length === 0) return;

    const here = window.location.pathname.split("/").pop() || "index.html";

    navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        if (href === here && !link.hasAttribute("aria-current")) {
        link.setAttribute("aria-current", "page");
        }
    });
}

function initDailyEquityFact() {
    const dailyFactBox = document.querySelector("#dailyFactBox");
    if (!dailyFactBox) return;  
    const factsByDay = [
      "Sunday Fact: School funding inequities often shape access to advanced coursework and counseling support.",
      "Monday Fact: First-generation students may face information barriers even when policies are designed to expand access.",
      "Tuesday Fact: When tests are optional, other factors (activities, essays, recommendations) can carry more weight—and reflect opportunity gaps.",
      "Wednesday Fact: Transparent evaluation criteria can reduce uncertainty for applicants without private advising.",
      "Thursday Fact: Group-based Q&A sessions can scale support without becoming individualized coaching.",
      "Friday Fact: Contextual review matters most when schools clearly explain what “context” includes and how it is considered.",
      "Saturday Fact: Equity-focused policy design often succeeds when it targets information access—not only requirements."
    ];
  
    const d = new Date();
    const day = d.getDay(); // 0 = Sunday
    dailyFactBox.textContent = factsByDay[day];
}

/* ---------------------------------------------------------
   Boot
--------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
    initRecommendationToggles();
    initFeedbackForm();
    initNavCurrentFallback();
    initDailyEquityFact();
});