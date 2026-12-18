import type {
  Achievement,
  EducationItem,
  ExperienceItem,
  RepoConfig,
  SkillGroup,
  SocialLink,
} from "../types";

/**
 * Everything editable about this page lives here.
 * Adding a social network: push an entry below and make sure `icon` exists in
 * `src/components/icons.tsx`. Adding a project: push a slug to `repos` —
 * ordering on the page follows this array. Prose fields are `{ en, pt }`,
 * repo descriptions included — GitHub's own description field is
 * English-only, so the localized text here wins over the API's.
 */
export const site = {
  name: "José Alberto Tizon",
  tagline: {
    en: "Computer Engineering student at ITA · automation and backend engineering.",
    pt: "Estudante de Engenharia da Computação no ITA · automação e engenharia backend.",
  },
  objective: {
    en: "Open to software engineering internship opportunities in 2027.",
    pt: "Buscando oportunidades de estágio em engenharia de software para 2027.",
  },
  githubUser: "jatizon",
  location: {
    en: "São José dos Campos, SP — Brazil",
    pt: "São José dos Campos, SP — Brasil",
  },
  /**
   * Drop a photo in `public/` and point this at it (e.g. "/photo.jpg").
   * While it is null the hero shows a monogram instead.
   */
  photo: "/photo.webp" as string | null,

  cv: {
    // One PDF per language — a real translation, not the same file relabeled.
    // Regenerate the preview images with `npm run cv:preview` after
    // replacing either file.
    files: {
      en: "/cv-en.pdf",
      pt: "/cv-pt.pdf",
    },
    /** First page rendered as images, per language. */
    previews: {
      en: "/cv-en-preview.png",
      pt: "/cv-pt-preview.png",
    },
    /** Higher-resolution renders, loaded only when the lightbox opens. */
    previewsFull: {
      en: "/cv-en-full.png",
      pt: "/cv-pt-full.png",
    },
    /** ISO date, formatted for display by CvPanel. */
    updated: "2026-09-14",
  },

  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jos%C3%A9-alberto-feij%C3%A3o-tizon-31383726b/",
      icon: "linkedin",
    },
    {
      label: "GitHub",
      href: "https://github.com/jatizon",
      icon: "github",
    },
    {
      // Visible address + mailto:, so visitors can copy it or use any mail
      // client instead of being forced into Gmail's web compose.
      label: "tizon.josealberto@gmail.com",
      href: "mailto:tizon.josealberto@gmail.com",
      icon: "email",
    },
  ] satisfies SocialLink[],

  experience: [
    {
      role: { en: "Junior Automation Engineer", pt: "Engenheiro de Automação Júnior" },
      organization: "NG.CASH",
      period: { en: "Apr — Aug 2026", pt: "abr — ago/2026" },
      summary: {
        en: "Software and automation for internal processes: Python integrations between systems and APIs, data processing and internal tooling, built with modularization, tests and versioning so the solutions stay reliable and maintainable.",
        pt: "Desenvolvimento de software e automação para processos internos: integrações em Python entre sistemas e APIs, processamento de dados e ferramentas internas, com modularização, testes e versionamento para manter as soluções confiáveis e de fácil manutenção.",
      },
    },
    {
      role: { en: "Intern", pt: "Estagiário" },
      organization: {
        en: "Kinea Investimentos (Itaú Unibanco Group)",
        pt: "Kinea Investimentos (Itaú Unibanco)",
      },
      period: { en: "Oct 2025 — Apr 2026", pt: "out/2025 — abr/2026" },
      summary: {
        en: "Built a Python pipeline that replaced the manual monthly correction of 200 fund reports — PDF extraction and validation through Azure Document Analyzer, Blob Storage uploads, remote job orchestration, and LLM-assisted consistency checks across Private Equity, Risk and prior-month data.",
        pt: "Desenvolvimento de um pipeline em Python que substituiu a correção manual mensal de 200 relatórios de fundos — extração e validação de dados via Azure Document Analyzer, upload em Blob Storage, orquestração remota de jobs e verificações de consistência assistidas por LLM entre bases de Private Equity, Risco e meses anteriores.",
      },
    },
    {
      role: { en: "Teaching Assistant — Algorithms and Data Structures", pt: "Monitor — Algoritmos e Estruturas de Dados" },
      organization: "ITA",
      period: { en: "Aug — Nov 2025", pt: "ago — nov/2025" },
      summary: {
        en: "Automation tooling for grading labs: Python scripts that analyse student submissions, handle recurring errors and verify results automatically, cutting grading time and making the process more reliable.",
        pt: "Ferramentas de automação para correção de laboratórios: scripts em Python que analisam os códigos submetidos pelos alunos, tratam erros recorrentes e verificam resultados automaticamente, reduzindo o tempo de correção e aumentando a confiabilidade do processo.",
      },
    },
    {
      role: { en: "Summer Intern", pt: "Estagiário de Verão" },
      organization: "EMS",
      period: { en: "Jan — Feb 2025", pt: "jan — fev/2025" },
      summary: {
        en: "Intelligence, Pricing and Performance team. Prototyped an algorithm that converts monthly per-drug sales targets into per-store KPI goals, processing the underlying data with R and SQL.",
        pt: "Equipe de Inteligência, Preço e Performance. Prototipagem de um algoritmo que converte metas mensais de vendas por medicamento em objetivos de KPI por ponto de venda, com processamento dos dados em R e SQL.",
      },
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      degree: {
        en: "BSc in Computer Engineering",
        pt: "Graduação em Engenharia da Computação",
      },
      school: "ITA — Instituto Tecnológico de Aeronáutica",
      period: { en: "2023 — 2027", pt: "2023 — 2027" },
      detail: {
        en: "8 of 10 semesters completed · graduating Dec 2027",
        pt: "8 de 10 semestres concluídos · formatura em dez/2027",
      },
      logo: "/ita-emblem.png",
    },
  ] satisfies EducationItem[],

  achievements: [
    {
      // "major-selection period" = "período de escolha de curso": the term
      // at ITA for when common-track students pick their engineering major.
      text: {
        en: "Ranked 7th out of 141 students at ITA based on performance during the major-selection period (9.301/10 average).",
        pt: "7º colocado entre 141 alunos do ITA com base no desempenho durante o período de escolha de curso (média de 9,301/10).",
      },
    },
    {
      text: {
        en: "Bronze medal at the International Physics Olympiad (IPhO) 2022.",
        pt: "Medalha de bronze na Olimpíada Internacional de Física (IPhO) 2022.",
      },
      href: "https://www.sbfisica.org.br/v1/olimpiada/2022/index.php/15-soif/307-conquistas-na-ipho-2022.html",
    },
  ] satisfies Achievement[],

  skills: [
    {
      label: { en: "Languages", pt: "Linguagens" },
      items: ["Python", "TypeScript", "C++", "SQL"],
    },
    {
      label: { en: "Backend", pt: "Backend" },
      items: ["Node.js", "Fastify", "Prisma", "Redis", "REST APIs"],
    },
    {
      label: { en: "Infrastructure", pt: "Infraestrutura" },
      items: ["Docker", "Nginx", "GitHub Actions", "Azure", "AWS"],
    },
  ] satisfies SkillGroup[],

  // Localized descriptions win over GitHub's English-only field; the
  // fallback is what renders before (or instead of) the API answering.
  repos: [
    {
      slug: "zipr",
      title: "Zipr",
      // GitHub has no description for this repo; text taken from its README.
      fallbackDescription: {
        en: "URL shortener backend built with Fastify, TypeScript, Prisma and SQLite. Short codes are derived from the database id via Base62 encoding.",
        pt: "Backend de encurtador de URLs com Fastify, TypeScript, Prisma e SQLite. Os códigos curtos são derivados do id no banco via codificação Base62.",
      },
    },
    {
      slug: "dsa-lab-grader",
      title: "DSA Lab Grader",
      fallbackDescription: {
        en: "Auto-corrector built while teaching assistant for an Algorithms and Data Structures course. Combines automation and AI API calls into a correction pipeline, with a generic interface that adapts to new labs.",
        pt: "Corretor automático criado durante a monitoria de Algoritmos e Estruturas de Dados. Combina automação e chamadas a APIs de IA num pipeline de correção, com interface genérica que se adapta a novos laboratórios.",
      },
    },
    {
      slug: "clash-of-clans-bot",
      title: "Clash of Clans Bot",
      fallbackDescription: {
        en: "Automation bot that uses image matching and a behavior tree to autonomously manage and upgrade a Clash of Clans account.",
        pt: "Bot de automação que usa correspondência de imagens e uma árvore de comportamento para gerenciar e evoluir uma conta de Clash of Clans de forma autônoma.",
      },
    },
    {
      slug: "uncertainty-propagation-calculator",
      title: "Uncertainty Propagation Calculator",
      // GitHub guesses CSS; the app logic (main.js/math.js) is JavaScript.
      language: "JavaScript",
      fallbackDescription: {
        en: "Web app that evaluates mathematical expressions over measured values and their uncertainties, returning the result with propagated error, a history of expressions and copyable output.",
        pt: "Aplicação web que avalia expressões matemáticas com valores medidos e suas incertezas, retornando o resultado com erro propagado, histórico de expressões e saída copiável.",
      },
    },
    {
      slug: "chess-game",
      title: "Chess Game",
      fallbackDescription: {
        en: "Chess game with a graphical interface built using SFML in C++ (2023).",
        pt: "Jogo de xadrez com interface gráfica feito em C++ com SFML (2023).",
      },
    },
    {
      // The slug must match the repo name exactly, or the API lookup misses
      // and the card renders empty.
      slug: "c-minus-compiler-from-scratch",
      title: "C-Minus Compiler",
      language: "C++",
      fallbackDescription: {
        en: "A C- compiler built from scratch in C++ — lexer, parser and code generation.",
        pt: "Um compilador de C- construído do zero em C++ — analisador léxico, sintático e geração de código.",
      },
    },
  ] satisfies RepoConfig[],
} as const;
