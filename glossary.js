import { softwareDevelopmentDictionary } from "./software-development-dictionary.js";
import { postalUkDictionary } from "./postal-uk-dictionary.js";
import { postalUsDictionary } from "./postal-us-dictionary.js";
import { logisticsDictionary } from "./logistics-dictionary.js";
import { healthcareNhsDictionary } from "./healthcare-nhs-dictionary.js";
import { radiologyNhsDictionary } from "./radiology-nhs-dictionary.js";
import { mentalHealthNhsDictionary } from "./mental-health-nhs-dictionary.js";
import { healthcareUsGeneralDictionary } from "./healthcare-us-general-dictionary.js";
import { academiaPhysicsDictionary } from "./academia-physics-dictionary.js";
import { academiaChemistryNarcoticsForensicsDictionary } from "./academia-chemistry-narcotics-forensics-dictionary.js";
import { academiaPoliticalScienceDictionary } from "./academia-political-science-dictionary.js";
import { academiaPoliticalScienceEuropeDictionary } from "./academia-political-science-europe-dictionary.js";
import { oncologyHospiceUsDictionary } from "./oncology-hospice-us-dictionary.js";
import { oncologyHospiceNhsDictionary } from "./oncology-hospice-nhs-dictionary.js";
import { legalDictionary } from "./legal-dictionary.js";

const seedDictionary = {
  version: "1.0",
  name: "plain-english-jargon-dictionary",
  description: "Seed dictionary for detecting and explaining jargon in coding, web, cloud, software, and workplace language.",
  terms: [
    { term: "API", aliases: ["application programming interface"], category: "software", tiny: "a way for software to talk to other software", short: "A defined way for one app or service to request data or actions from another.", replaceWith: "software connection", ambiguous: false },
    { term: "SDK", aliases: ["software development kit"], category: "software", tiny: "tools for building with a platform", short: "A bundle of code, tools, and guides that helps developers build apps for a specific platform or service.", replaceWith: "developer toolkit", ambiguous: false },
    { term: "CLI", aliases: ["command line interface", "terminal"], category: "developer-tools", tiny: "text-based way to control software", short: "A way to run commands by typing them instead of clicking buttons.", replaceWith: "command line", ambiguous: false },
    { term: "GUI", aliases: ["graphical user interface"], category: "developer-tools", tiny: "visual interface with buttons and menus", short: "A software interface you use by clicking, tapping, and seeing windows, icons, and menus.", replaceWith: "visual interface", ambiguous: false },
    { term: "IDE", aliases: ["integrated development environment"], category: "developer-tools", tiny: "app for writing and testing code", short: "A coding app that bundles an editor, debugging tools, and other developer features together.", replaceWith: "coding app", ambiguous: false },
    { term: "repo", aliases: ["repository"], category: "git", tiny: "project folder with version history", short: "A project's code and its saved change history, usually managed with Git.", replaceWith: "project codebase", ambiguous: false },
    { term: "Git", aliases: ["git"], category: "git", tiny: "tool for tracking file changes", short: "A version control system that records changes to files so people can work safely and collaboratively.", replaceWith: "version tracking system", ambiguous: false },
    { term: "commit", aliases: ["git commit"], category: "git", tiny: "saved snapshot of changes", short: "A recorded set of changes saved into the project history.", replaceWith: "saved change", ambiguous: false },
    { term: "branch", aliases: ["git branch"], category: "git", tiny: "separate line of work", short: "A separate version of the project where you can work without disturbing the main one.", replaceWith: "separate work stream", ambiguous: true },
    { term: "merge", aliases: ["git merge"], category: "git", tiny: "combine changes together", short: "To bring changes from one branch into another.", replaceWith: "combine changes", ambiguous: false },
    { term: "pull request", aliases: ["PR", "merge request", "MR"], category: "git", tiny: "request to review and add changes", short: "A formal request for teammates to review your code changes before they are added to the main project.", replaceWith: "review request", ambiguous: false },
    { term: "fork", aliases: ["forked repo"], category: "git", tiny: "your own copy of a project", short: "A personal copy of someone else's repository so you can change it independently.", replaceWith: "separate copy", ambiguous: true },
    { term: "clone", aliases: ["git clone"], category: "git", tiny: "download a full copy of the project", short: "To copy a repository from a remote service to your own machine.", replaceWith: "copy project locally", ambiguous: true },
    { term: "frontend", aliases: ["front end", "client side", "UI layer"], category: "web", tiny: "the part users see and interact with", short: "The visible part of a website or app that runs in the user's browser or device.", replaceWith: "user-facing part", ambiguous: false },
    { term: "backend", aliases: ["back end", "server side"], category: "web", tiny: "the hidden part doing the work behind the scenes", short: "The server-side part of an app that handles logic, data, and background processing.", replaceWith: "behind-the-scenes system", ambiguous: false },
    { term: "full stack", aliases: ["full-stack"], category: "web", tiny: "both frontend and backend", short: "Work that covers both the user-facing and behind-the-scenes parts of an app.", replaceWith: "frontend and backend", ambiguous: false },
    { term: "framework", aliases: [], category: "software", tiny: "prebuilt structure for building software", short: "A set of rules and tools that gives developers a ready-made structure for building an app.", replaceWith: "software scaffolding", ambiguous: false },
    { term: "library", aliases: ["package", "module"], category: "software", tiny: "reusable code someone already wrote", short: "A collection of code you can use in your own project instead of writing everything yourself.", replaceWith: "reusable code", ambiguous: true },
    { term: "runtime", aliases: [], category: "software", tiny: "the environment where code runs", short: "The software layer that actually executes your code.", replaceWith: "code-running environment", ambiguous: false },
    { term: "build", aliases: ["build step", "compile"], category: "software", tiny: "prepare the app to run or ship", short: "The process of turning source code into something ready to run, test, or deploy.", replaceWith: "prepare the app", ambiguous: true },
    { term: "dependency", aliases: ["package dependency"], category: "software", tiny: "other code your project relies on", short: "A library or tool your app needs in order to work.", replaceWith: "required external code", ambiguous: false },
    { term: "environment", aliases: ["env"], category: "deployment", tiny: "a particular setup where the app runs", short: "A named setup such as local, test, staging, or production, each with its own settings and purpose.", replaceWith: "setup", ambiguous: false },
    { term: "local", aliases: ["localhost", "dev machine"], category: "deployment", tiny: "running on your own computer", short: "The app or service is running on your machine instead of on a shared server.", replaceWith: "on your computer", ambiguous: false },
    { term: "staging", aliases: ["stage", "staging environment"], category: "deployment", tiny: "test version that mimics the live system", short: "A pre-live environment used to test the app in conditions similar to production.", replaceWith: "pre-live test setup", ambiguous: false },
    { term: "production", aliases: ["prod", "live"], category: "deployment", tiny: "the real version used by actual people", short: "The live environment where real users use the app.", replaceWith: "live system", ambiguous: false },
    { term: "deploy", aliases: ["deployment", "ship"], category: "deployment", tiny: "publish the app to a running environment", short: "To release code so it runs in a chosen environment, often for testing or real users.", replaceWith: "publish", ambiguous: false },
    { term: "CI/CD", aliases: ["continuous integration", "continuous delivery", "continuous deployment"], category: "deployment", tiny: "automatic testing and release pipeline", short: "A set of automated steps that check code changes and move them toward release.", replaceWith: "automated test-and-release pipeline", ambiguous: false },
    { term: "pipeline", aliases: ["build pipeline", "release pipeline"], category: "deployment", tiny: "ordered chain of automated steps", short: "A sequence of tasks, often automated, that code goes through such as testing, building, and deploying.", replaceWith: "automated workflow", ambiguous: true },
    { term: "Docker", aliases: ["docker"], category: "containers", tiny: "tool for packing apps into portable units", short: "A platform for packaging software and its dependencies into containers so it runs more consistently across systems.", replaceWith: "container platform", ambiguous: false },
    { term: "container", aliases: ["containerized app"], category: "containers", tiny: "a packaged app with what it needs to run", short: "A lightweight package that bundles an app with the things it needs so it behaves more consistently across environments.", replaceWith: "packaged app unit", ambiguous: false },
    { term: "image", aliases: ["container image", "docker image"], category: "containers", tiny: "blueprint used to create a container", short: "A saved package definition that containers are created from.", replaceWith: "container blueprint", ambiguous: true },
    { term: "Dockerfile", aliases: [], category: "containers", tiny: "recipe for building a container image", short: "A text file of instructions used to build a container image.", replaceWith: "container recipe file", ambiguous: false },
    { term: "Kubernetes", aliases: ["K8s", "k8s"], category: "containers", tiny: "system for managing lots of containers", short: "An open-source platform for running, scaling, and managing containerized applications across machines.", replaceWith: "container management system", ambiguous: false },
    { term: "orchestration", aliases: ["container orchestration"], category: "containers", tiny: "automatic coordination of lots of app pieces", short: "Automated management of many running services or containers together.", replaceWith: "automated coordination", ambiguous: false },
    { term: "server", aliases: [], category: "infrastructure", tiny: "computer or service that provides data or functions", short: "A machine or software service that responds to requests from users or other software.", replaceWith: "serving system", ambiguous: true },
    { term: "cloud", aliases: ["cloud platform", "cloud service"], category: "infrastructure", tiny: "computing rented over the internet", short: "Computing resources such as servers, storage, and services provided remotely over the internet.", replaceWith: "remote computing service", ambiguous: false },
    { term: "instance", aliases: [], category: "infrastructure", tiny: "a running copy of something", short: "A specific running version of a service, app, or virtual machine.", replaceWith: "running copy", ambiguous: true },
    { term: "scaling", aliases: ["scale up", "scale out"], category: "infrastructure", tiny: "adjusting capacity to handle more or less demand", short: "Changing resources so a system can cope with different amounts of traffic or work.", replaceWith: "adjust capacity", ambiguous: false },
    { term: "endpoint", aliases: ["API endpoint"], category: "software", tiny: "specific address for a software request", short: "A specific URL or route where an API accepts requests.", replaceWith: "request address", ambiguous: false },
    { term: "webhook", aliases: [], category: "software", tiny: "automatic message sent when something happens", short: "A way for one service to notify another service in real time when an event happens.", replaceWith: "event callback", ambiguous: false },
    { term: "auth", aliases: ["authentication"], category: "security", tiny: "checking who someone is", short: "The process of verifying identity, usually during sign-in.", replaceWith: "identity check", ambiguous: false },
    { term: "authorization", aliases: ["authorisation", "access control", "authz"], category: "security", tiny: "checking what someone is allowed to do", short: "The process of deciding what actions or data a person or system can access after identity is known.", replaceWith: "permission check", ambiguous: false },
    { term: "OAuth", aliases: ["oauth 2.0", "oauth2"], category: "security", tiny: "standard way to let apps sign users in securely", short: "A standard that lets one app get limited access to another service on a user's behalf without sharing the user's password directly.", replaceWith: "delegated sign-in standard", ambiguous: false },
    { term: "token", aliases: ["access token", "auth token", "bearer token"], category: "security", tiny: "digital pass proving access", short: "A piece of data used to prove identity or permission when software talks to software.", replaceWith: "access pass", ambiguous: true },
    { term: "JWT", aliases: ["JSON Web Token"], category: "security", tiny: "signed token carrying identity data", short: "A compact token format often used to carry identity or permission information between systems.", replaceWith: "signed access token", ambiguous: false },
    { term: "encryption", aliases: ["encrypted"], category: "security", tiny: "scrambling data so others cannot read it", short: "Turning readable data into protected form so only someone with the right key can unlock it.", replaceWith: "protected coding of data", ambiguous: false },
    { term: "hash", aliases: ["hashing"], category: "security", tiny: "one-way fingerprint of data", short: "A fixed-size output created from data, often used to check integrity or store passwords more safely.", replaceWith: "data fingerprint", ambiguous: true },
    { term: "database", aliases: ["DB"], category: "data", tiny: "organised store of data", short: "A system for saving, retrieving, and managing structured information.", replaceWith: "data store", ambiguous: false },
    { term: "schema", aliases: [], category: "data", tiny: "the structure of stored data", short: "The defined shape, fields, and relationships of data in a database or system.", replaceWith: "data structure plan", ambiguous: true },
    { term: "query", aliases: ["database query"], category: "data", tiny: "request for data", short: "An instruction asking a database for specific information.", replaceWith: "data request", ambiguous: true },
    { term: "cache", aliases: ["cached"], category: "performance", tiny: "saved copy used to make things faster", short: "Temporary stored data kept handy so the system does not have to fetch or calculate it again.", replaceWith: "speed-up copy", ambiguous: false },
    { term: "latency", aliases: [], category: "performance", tiny: "delay before something responds", short: "The amount of time it takes for a request or action to start getting a response.", replaceWith: "response delay", ambiguous: false },
    { term: "refactor", aliases: ["refactoring"], category: "coding", tiny: "improve code structure without changing what it does", short: "Cleaning up code so it is easier to understand or maintain while keeping the same behaviour.", replaceWith: "clean up the code", ambiguous: false },
    { term: "boilerplate", aliases: [], category: "coding", tiny: "repeated standard code", short: "Code that is necessary or common but repetitive and not very specific to the project's unique logic.", replaceWith: "standard setup code", ambiguous: false },
    { term: "abstraction", aliases: [], category: "coding", tiny: "hiding messy detail behind a simpler idea", short: "A way of simplifying complex systems by exposing only the important parts and hiding internal detail.", replaceWith: "simplified layer", ambiguous: false },
    { term: "lint", aliases: ["linting", "linter"], category: "coding", tiny: "check code for style and common mistakes", short: "Automated checking that points out code issues such as formatting problems or suspicious patterns.", replaceWith: "code quality check", ambiguous: false },
    { term: "debug", aliases: ["debugging"], category: "coding", tiny: "find and fix why something is going wrong", short: "The process of investigating and fixing bugs or unexpected behaviour in software.", replaceWith: "troubleshoot code", ambiguous: false },
    { term: "bug", aliases: [], category: "coding", tiny: "mistake causing wrong behaviour", short: "An error or flaw in software that makes it behave incorrectly.", replaceWith: "software fault", ambiguous: true },
    { term: "async", aliases: ["asynchronous"], category: "coding", tiny: "does not wait for one task to finish before starting another", short: "A way of handling work so the program can keep moving while waiting for slower tasks such as network requests.", replaceWith: "non-blocking", ambiguous: false },
    { term: "cron", aliases: ["cron job", "scheduled job"], category: "automation", tiny: "task that runs on a schedule", short: "An automated task triggered at set times or intervals.", replaceWith: "scheduled task", ambiguous: false },
    { term: "unit test", aliases: ["unit testing"], category: "testing", tiny: "small test for one part of the code", short: "A test that checks whether a single function or component behaves as expected.", replaceWith: "small code test", ambiguous: false },
    { term: "integration test", aliases: [], category: "testing", tiny: "test that checks parts working together", short: "A test that checks whether multiple parts of a system work properly together.", replaceWith: "combined system test", ambiguous: false },
    { term: "QA", aliases: ["quality assurance"], category: "testing", tiny: "testing and quality checking", short: "Work focused on finding problems and improving software quality before release.", replaceWith: "quality testing", ambiguous: false },
    { term: "MVP", aliases: ["minimum viable product"], category: "product", tiny: "smallest version worth launching", short: "The simplest version of a product that is useful enough to test with real users.", replaceWith: "first usable version", ambiguous: false },
    { term: "scope creep", aliases: [], category: "product", tiny: "when a project keeps quietly growing", short: "The slow expansion of a project beyond its original plan, often causing delays or confusion.", replaceWith: "project overgrowth", ambiguous: false },
    { term: "stakeholder", aliases: [], category: "workplace", tiny: "person affected by or influencing the project", short: "Someone who has interest, power, responsibility, or risk connected to the work.", replaceWith: "interested decision-maker", ambiguous: false },
    { term: "bandwidth", aliases: [], category: "workplace", tiny: "time or capacity to take on work", short: "In workplace speech, it usually means how much time, energy, or attention someone has available.", replaceWith: "capacity", ambiguous: true },
    { term: "SLA", aliases: ["service level agreement"], category: "workplace", tiny: "promised service standard", short: "A formal agreement about expected service quality, uptime, or response times.", replaceWith: "service promise", ambiguous: false },
    { term: "KPI", aliases: ["key performance indicator"], category: "workplace", tiny: "number used to judge performance", short: "A metric chosen to measure progress or success.", replaceWith: "success metric", ambiguous: false },
    { term: "OKR", aliases: ["objectives and key results"], category: "workplace", tiny: "goal system with targets and measures", short: "A framework for setting goals and defining how progress will be measured.", replaceWith: "goal-and-measure system", ambiguous: false },
    { term: "alignment", aliases: ["aligned"], category: "workplace", tiny: "people agreeing on direction", short: "A polite way of saying people need to agree on priorities, meaning, or next steps.", replaceWith: "agreement", ambiguous: true },
    { term: "touch base", aliases: ["circle back"], category: "workplace", tiny: "talk again later", short: "A workplace phrase meaning to reconnect or discuss something again later.", replaceWith: "speak again", ambiguous: false },
    { term: "low-hanging fruit", aliases: [], category: "workplace", tiny: "easy wins", short: "Tasks or improvements that are relatively easy to do and likely to pay off quickly.", replaceWith: "easy win", ambiguous: false },
    { term: "actionable", aliases: [], category: "workplace", tiny: "specific enough to act on", short: "Clear enough that someone can directly do something with it.", replaceWith: "usable", ambiguous: false }
  ]
};

const compoundTerms = [
  {
    term: "deploy to prod",
    aliases: ["deploy to prod", "deployed to prod"],
    category: "deployment",
    tiny: "publish the live version for real users",
    short: "This phrase means pushing software changes into the live environment that real users rely on.",
    replaceWith: "publish the live version",
    ambiguous: false
  },
  {
    term: "API gateway",
    aliases: ["api gateway"],
    category: "infrastructure",
    tiny: "the traffic manager for app requests",
    short: "A system that receives requests, routes them to the right services, and often applies security or rate limits.",
    replaceWith: "request traffic manager",
    ambiguous: false
  },
  {
    term: "QA signs off",
    aliases: ["qa signs off", "qa sign off", "qa signed off"],
    category: "testing",
    tiny: "testing gives formal approval",
    short: "This phrase means the testing step has approved the release or change to move forward.",
    replaceWith: "testing approves it",
    ambiguous: false
  },
  {
    term: "sign off",
    aliases: ["sign off", "signs off", "signed off"],
    category: "workplace",
    tiny: "formally approve it",
    short: "Signing off means giving approval for the work to move forward.",
    replaceWith: "approve it",
    ambiguous: true
  }
];

function uniqueAliases(term, aliases) {
  return Array.from(
    new Set(
      [term, ...(aliases || [])]
        .map((entry) => String(entry || "").trim())
        .filter(Boolean)
    )
  );
}

function normalizeEntry(entry) {
  return {
    term: entry.term,
    aliases: uniqueAliases(entry.term, entry.aliases),
    category: entry.category || "general",
    domain: entry.domain || entry.category || "general",
    shortExplanation: entry.tiny || entry.short || "",
    longExplanation: entry.short || entry.tiny || "",
    replacementSuggestion: entry.replaceWith || entry.tiny || entry.short || entry.term,
    ambiguous: Boolean(entry.ambiguous),
    priority: entry.priority || 0,
    tags: entry.tags || [],
    contexts: entry.contexts || []
  };
}

function mergeGlossaries(entries) {
  const merged = new Map();

  for (const entry of entries.map(normalizeEntry)) {
    const key = entry.term.toLowerCase();
    const existing = merged.get(key);

    if (!existing) {
      merged.set(key, entry);
      continue;
    }

    const winner = entry.priority >= existing.priority ? entry : existing;
    const loser = winner === entry ? existing : entry;

    merged.set(key, {
      ...winner,
      aliases: uniqueAliases(winner.term, [...winner.aliases, ...loser.aliases]),
      tags: Array.from(new Set([...(winner.tags || []), ...(loser.tags || [])])),
      contexts: Array.from(new Set([...(winner.contexts || []), ...(loser.contexts || [])]))
    });
  }

  return Array.from(merged.values());
}

const glossary = mergeGlossaries([
  ...seedDictionary.terms,
  ...softwareDevelopmentDictionary.terms.map((entry) => ({
    ...entry,
    category: entry.category || softwareDevelopmentDictionary.category,
    domain: softwareDevelopmentDictionary.category
  })),
  ...postalUkDictionary.terms.map((entry) => ({
    ...entry,
    category: entry.category || postalUkDictionary.category,
    domain: postalUkDictionary.category
  })),
  ...postalUsDictionary.terms.map((entry) => ({
    ...entry,
    category: entry.category || postalUsDictionary.category,
    domain: postalUsDictionary.category
  })),
  ...logisticsDictionary.terms.map((entry) => ({
    ...entry,
    category: entry.category || logisticsDictionary.category,
    domain: logisticsDictionary.category
  })),
  ...healthcareNhsDictionary.terms.map((entry) => ({
    ...entry,
    category: entry.category || healthcareNhsDictionary.category,
    domain: healthcareNhsDictionary.category
  })),
  ...radiologyNhsDictionary.terms.map((entry) => ({
    ...entry,
    category: entry.category || radiologyNhsDictionary.category,
    domain: radiologyNhsDictionary.category
  })),
  ...mentalHealthNhsDictionary.terms.map((entry) => ({
    ...entry,
    category: entry.category || mentalHealthNhsDictionary.category,
    domain: mentalHealthNhsDictionary.category
  })),
  ...healthcareUsGeneralDictionary.terms.map((entry) => ({
    ...entry,
    category: entry.category || healthcareUsGeneralDictionary.category,
    domain: healthcareUsGeneralDictionary.category
  })),
  ...academiaPhysicsDictionary.terms.map((entry) => ({
    ...entry,
    category: entry.category || academiaPhysicsDictionary.category,
    domain: academiaPhysicsDictionary.category
  })),
  ...academiaChemistryNarcoticsForensicsDictionary.terms.map((entry) => ({
    ...entry,
    category: entry.category || academiaChemistryNarcoticsForensicsDictionary.category,
    domain: academiaChemistryNarcoticsForensicsDictionary.category
  })),
  ...academiaPoliticalScienceDictionary.terms.map((entry) => ({
    ...entry,
    category: entry.category || academiaPoliticalScienceDictionary.category,
    domain: academiaPoliticalScienceDictionary.category
  })),
  ...academiaPoliticalScienceEuropeDictionary.terms.map((entry) => ({
    ...entry,
    category: entry.category || academiaPoliticalScienceEuropeDictionary.category,
    domain: academiaPoliticalScienceEuropeDictionary.category
  })),
  ...oncologyHospiceUsDictionary.terms.map((entry) => ({
    ...entry,
    category: entry.category || oncologyHospiceUsDictionary.category,
    domain: oncologyHospiceUsDictionary.category
  })),
  ...oncologyHospiceNhsDictionary.terms.map((entry) => ({
    ...entry,
    category: entry.category || oncologyHospiceNhsDictionary.category,
    domain: oncologyHospiceNhsDictionary.category
  })),
  ...legalDictionary.terms.map((entry) => ({
    ...entry,
    category: entry.category || legalDictionary.category,
    domain: legalDictionary.category
  })),
  ...compoundTerms
]);

export function getGlossary() {
  return glossary;
}

export function getSeedDictionary() {
  return {
    dictionaries: [seedDictionary, softwareDevelopmentDictionary, postalUkDictionary, postalUsDictionary, logisticsDictionary, healthcareNhsDictionary, radiologyNhsDictionary, mentalHealthNhsDictionary, healthcareUsGeneralDictionary, academiaPhysicsDictionary, academiaChemistryNarcoticsForensicsDictionary, academiaPoliticalScienceDictionary, academiaPoliticalScienceEuropeDictionary, oncologyHospiceUsDictionary, oncologyHospiceNhsDictionary, legalDictionary],
    compounds: compoundTerms
  };
}
