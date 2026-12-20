---
layout: portfolio
full_name: Purna Chandra Saren
short_name: Purna
role: Software Engineer
location: Kolkata, India
headline: Backend engineering, full-stack applications & AI workflows.
intro: I'm a software engineer at Finarb. I work on Python APIs, database integrations and the React interfaces that use them. More recently, I've been building workflows with LangChain and LangGraph.
current_company: Finarb
current_role: Software Engineer · SDE-1
email: impurna19@gmail.com
github: https://github.com/purna-dev
linkedin: https://www.linkedin.com/in/purna-chandra-saren-0376b0392/
project_intro: Personal projects, with a few implementation details worth opening.
projects:
- title: Job Listings API
  type: Backend project
  description: A Node.js API for publishing job openings and finding them by title and skills.
  detail: Title search uses a case-insensitive query. Skill filters use MongoDB's $in operator, so a listing can match any selected skill.
  stack:
  - Node.js
  - Express
  - MongoDB
  url: https://github.com/purna-dev/Job-listing
  code_url: https://github.com/purna-dev/Job-listing/blob/main/controller/jobs.js
  code_label: Explore the search logic
- title: Fairbook
  type: Browser prototype
  description: A market terminal for following prices, keeping a watchlist and practising trades with virtual money.
  detail: Balances stay in USD; conversion to INR happens for display. Trading state lives in the browser with Zustand and local storage.
  stack:
  - React
  - TypeScript
  - Zustand
  url: https://github.com/purna-dev/fairbook---one-stop-paper-trading-platform.
  code_url: https://github.com/purna-dev/fairbook---one-stop-paper-trading-platform./blob/main/src/hooks/useMoney.ts
  code_label: Explore the currency logic
stack_intro: Tools I've used in professional work and personal projects.
stack:
- name: Backend
  icon: server
  tools:
  - Python
  - FastAPI
  - Node.js
  - Express
  note: APIs, business logic and service integrations
- name: Frontend
  icon: window
  tools:
  - React
  - TypeScript
  - JavaScript
  note: Interfaces connected to real application logic
- name: AI workflows
  icon: workflow
  tools:
  - LangChain
  - LangGraph
  note: LLM integrations and workflow orchestration
- name: Data & tools
  icon: database
  tools:
  - PostgreSQL
  - MongoDB
  - SQL
  - Git
  - GitHub
  note: Data modelling, queries and version control
focus_title: What I'm studying next
focus_description: System design and microservices, especially service boundaries, database consistency and failure handling. I'm working through these alongside the APIs I build.
experience:
- company: Finarb Analytics Consulting
  role: Software Engineer · SDE-1
  period: Feb 2026 — Present
  description: Building Python APIs, integrating databases and services, connecting React interfaces, and developing AI workflows with LangChain and LangGraph.
- company: Shader Bytes
  role: Front-End Developer
  period: Mar 2024 — Jun 2024
  description: Built responsive React interfaces, integrated REST APIs and implemented frontend validation.
- company: Delgon Technologies
  role: Web Designer Intern
  period: Mar 2022 — Jun 2022
  description: Worked on responsive web interfaces in an Agile team using GitLab.
- company: CDIT Infotech
  role: Web Developer · .NET
  period: Jul 2018 — Aug 2019
  description: Worked with C#, .NET Framework and SQL Server on inventory and e-commerce applications.
education:
- degree: M.Tech · Computer Science & Engineering
  institution: Jadavpur University
  period: 2024 — 2026
  detail: Distributed & Mobile Computing · CGPA 8.3
- degree: B.Tech · Information Technology
  institution: Government College of Engineering & Ceramic Technology
  period: 2019 — 2023
  detail: CGPA 8.3 / 10
contact_title: Let's talk.
contact_text: For software engineering opportunities, a project, or a conversation about the work here, email is the easiest way to reach me.
updated: December 2026
current_note: Python APIs, service integrations, React applications and LLM workflows.
current_period: Feb 2026 — Present
contribution:
  title: Pagination for a FastAPI inventory service
  project: Cloud Control Plane
  description: Proposed database-level pagination with input validation, integration tests and API documentation.
  detail: 24 new test cases · 47 tests passing locally
  status: 'PR #11 · submitted 21 Dec 2026'
  url: https://github.com/arvenugopal/cloud-control-plane/pull/11
filter_demo:
  title: A small detail in the search logic
  question: If I select Python and React, does a job need both?
  description: 'No. This project''s skill filter uses MongoDB''s $in operator: matching one selected skill is enough. Try the same rule on these sample listings.'
  skills:
  - Python
  - React
  - SQL
  samples:
  - title: API engineer
    skills:
    - Python
    - SQL
  - title: Frontend engineer
    skills:
    - React
    - TypeScript
  - title: Full-stack engineer
    skills:
    - React
    - Node.js
  - title: Data engineer
    skills:
    - Python
    - SQL
  note: Illustrative listings, evaluated in your browser. No API request is sent.
  source: https://github.com/purna-dev/Job-listing/blob/main/controller/jobs.js
---

I'm most interested in the decisions behind an application: what an API promises, how data is stored, and where one service should end and another should begin.

At **Finarb**, I work across backend development, service integrations and full-stack features. My main tools are **Python, FastAPI, PostgreSQL and React**. For AI workflows, I use **LangChain and LangGraph** to connect application logic with LLMs.

I also hold an **M.Tech from Jadavpur University**, with a focus on Distributed & Mobile Computing. This site is a small record of my work and the things I'm learning along the way.
