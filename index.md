---
# This is the portfolio's content file. Keep the --- lines and YAML indentation.
# Edit the text below, then commit to main. GitHub Pages publishes the update.
layout: portfolio
full_name: Purna Chandra Saren
short_name: Purna
role: Software Engineer
location: Kolkata, India
headline: "Good software starts"
headline_accent: "below the surface."
intro: "I'm Purna. I build the APIs, data flows and interfaces that turn an idea into working software."
current_company: Finarb
current_role: Software Engineer · SDE-1
email: impurna19@gmail.com
github: https://github.com/purna-dev
linkedin: https://www.linkedin.com/in/purna-chandra-saren-0376b0392/
exploration:
  title: "A small trail through my work"
  completion: "Trail complete. Thanks for exploring."
lab:
  title: "Follow the request."
  description: "Choose a path and see what happens between input and output."
  note: "Illustrative demo · runs locally"
  run_label: "Send it through"
  replay_label: "Run again"
  scenarios:
    - id: api
      label: API request
      filename: response.json
      initial: '{"request": "GET /ideas", "status": "ready"}'
      result: '{"status": 200, "idea": "something useful", "next": "build it"}'
      completion: "The client sent a request, the API validated it, and data was returned."
      nodes:
        - label: Client
          note: Send a request
          icon: window
          state: Request received
          payload: '{"method": "GET", "path": "/ideas"}'
        - label: API
          note: Apply the rules
          icon: server
          state: Validating input
          payload: '{"validation": "passed", "next": "read data"}'
        - label: Data
          note: Read & return
          icon: database
          state: Returning data
          payload: '{"found": "one useful idea", "next": "respond"}'
    - id: ai
      label: AI workflow
      filename: workflow.json
      initial: '{"input": "an idea to explore", "status": "ready"}'
      result: '{"context": "prepared", "route": "completed", "output": "ready to review"}'
      completion: "Input was prepared, the graph routed the task, and an output was returned for review."
      nodes:
        - label: Input
          note: Give context
          icon: window
          state: Preparing context
          payload: '{"input": "an idea to explore", "context": "prepared"}'
        - label: Graph
          note: Route the task
          icon: workflow
          state: Following the graph
          payload: '{"step": "process", "next": "review"}'
        - label: Output
          note: Review the result
          icon: code
          state: Returning output
          payload: '{"output": "a draft result", "review": "required"}'
project_intro: "A few things I've built, with the implementation open to explore."
projects:
  - title: Job Listings API
    type: Backend project
    number: "01"
    visual: api
    description: "A Node.js API for publishing job openings and finding them by title and skills."
    detail: "The interesting bit: combining title search with MongoDB filters so a listing can match any of the selected skills."
    stack: [Node.js, Express, MongoDB]
    url: https://github.com/purna-dev/Job-listing
    code_url: https://github.com/purna-dev/Job-listing/blob/main/controller/jobs.js
    code_label: Explore the search logic
  - title: Fairbook
    type: Browser prototype
    number: "02"
    visual: market
    description: "A market terminal for following prices, keeping a watchlist and practising trades with virtual money."
    detail: "The interesting bit: a USD-based paper-trading ledger with INR display conversion, built with client-side state and local storage."
    stack: [React, TypeScript, Zustand]
    url: https://github.com/purna-dev/fairbook---one-stop-paper-trading-platform.
    code_url: https://github.com/purna-dev/fairbook---one-stop-paper-trading-platform./blob/main/src/hooks/useMoney.ts
    code_label: Explore the currency logic
stack_intro: "Tools I've used in professional work and personal projects."
stack:
  - name: Backend
    icon: server
    tools: [Python, FastAPI, Node.js, Express]
    note: APIs, business logic and service integrations
  - name: Frontend
    icon: window
    tools: [React, TypeScript, JavaScript]
    note: Interfaces connected to real application logic
  - name: AI workflows
    icon: workflow
    tools: [LangChain, LangGraph]
    note: LLM integrations and workflow orchestration
  - name: Data & tools
    icon: database
    tools: [PostgreSQL, MongoDB, SQL, Git, GitHub]
    note: Data modelling, queries and version control
focus_title: "Thinking beyond the endpoint."
focus_description: "I'm deepening my work in system design and microservices: where a service boundary belongs, how APIs communicate, and what happens when something fails."
experience:
  - company: Finarb Analytics Consulting
    role: Software Engineer · SDE-1
    period: Feb 2026 — Present
    description: "Building Python APIs, integrating databases and services, connecting React interfaces, and developing AI workflows with LangChain and LangGraph."
  - company: Shader Bytes
    role: Front-End Developer
    period: Mar 2024 — Jun 2024
    description: "Built responsive React interfaces, integrated REST APIs and implemented frontend validation."
  - company: Delgon Technologies
    role: Web Designer Intern
    period: Mar 2022 — Jun 2022
    description: "Worked on responsive web interfaces in an Agile team using GitLab."
  - company: CDIT Infotech
    role: Web Developer · .NET
    period: Jul 2018 — Aug 2019
    description: "Worked with C#, .NET Framework and SQL Server on inventory and e-commerce applications."
education:
  - degree: M.Tech · Computer Science & Engineering
    institution: Jadavpur University
    period: 2024 — 2026
    detail: Distributed & Mobile Computing · CGPA 8.3
  - degree: B.Tech · Information Technology
    institution: Government College of Engineering & Ceramic Technology
    period: 2019 — 2023
    detail: CGPA 8.3 / 10
contact_title: "Have something worth building?"
contact_text: "Let's talk about backend engineering, thoughtful products, or an interesting problem."
---

I'm a software engineer at **Finarb**, working across backend development, full-stack applications and AI workflows. I enjoy following a problem from the business rule to the API, through the database and into the interface.

My day-to-day work centres on **Python, FastAPI, PostgreSQL and React**, with **LangChain and LangGraph** for AI workflow orchestration. I care about readable code, clear API contracts and understanding why a design fits the problem.

