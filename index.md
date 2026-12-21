---
layout: portfolio
full_name: Purna Chandra Saren
role: Software Engineer
location: Kolkata, India
current_company: Finarb
intro: I build APIs with Python and PostgreSQL and work on the React interfaces that use them. Lately, I’ve been using LangGraph to build workflows around language models.
github: https://github.com/purna-dev
linkedin: https://www.linkedin.com/in/purna-chandra-saren-0376b0392/
email: impurna19@gmail.com

contributions:
  - title: Finding non-compliant resources
    short: MCP tool
    project: Cloud Control Plane
    description: A compliance score tells you how many resources failed a check. Which ones need fixing? I wrote an MCP tool that fetches their IDs in one query and groups them by owner and cloud provider.
    detail: 25 tests passed locally
    status: 'PR #12'
    url: https://github.com/arvenugopal/cloud-control-plane/pull/12
    file: services/inventory/mcp.py
    line: 154
    source: https://github.com/purna-dev/cloud-control-plane/blob/4496066fb6a93e7c0c2c110c90d62474753f7fc6/services/inventory/mcp.py#L154-L158
    code: |-
      by_owner_and_cloud: dict[str, dict[str, list[str]]] = {}
      for resource_owner, provider, resource_id in db.execute(stmt):
          clouds = by_owner_and_cloud.setdefault(resource_owner, {})
          clouds.setdefault(provider, []).append(resource_id)
      return {"by_owner": by_owner_and_cloud}
  - title: Pagination for the inventory API
    project: Cloud Control Plane
    description: How do you paginate an API without breaking existing clients? I made the page size optional. Results are ordered by resource ID, and clients that omit both parameters still get every match.
    detail: 24 new test cases, 47 passing locally
    status: 'PR #11'
    url: https://github.com/arvenugopal/cloud-control-plane/pull/11
    short: Pagination
    file: services/inventory/app.py
    line: 106
    source: https://github.com/purna-dev/cloud-control-plane/blob/f37efada6a2d99ff3e78efeb2a3d005799145f61/services/inventory/app.py#L106-L111
    code: |-
      limit: int | None = Query(
          default=None,
          ge=1,
          le=1000,
          description="Maximum resources to return (1–1000). Omit to return all matches.",
      ),

projects:
  - title: Job Listings API
    description: A REST API for posting jobs and searching by title or skill.
    detail: I used MongoDB’s $in operator so a listing can match any of the skills a candidate selects.
    stack:
      - Node.js
      - Express
      - MongoDB
    url: https://github.com/purna-dev/Job-listing
    code_url: https://github.com/purna-dev/Job-listing/blob/main/controller/jobs.js
    code_label: Search controller
  - title: Fairbook
    description: A browser-based trading simulator with a watchlist and virtual balances.
    detail: I keep balances in USD and convert them only for display. Switching to rupees leaves the underlying trades unchanged.
    stack:
      - React
      - TypeScript
      - Zustand
    url: https://github.com/purna-dev/fairbook---one-stop-paper-trading-platform.
    code_url: https://github.com/purna-dev/fairbook---one-stop-paper-trading-platform./blob/main/src/hooks/useMoney.ts
    code_label: Currency helper

filter_demo:
  title: Try the skill filter
  description: A job appears when it matches at least one selected skill. Try changing the selection to see the query and results.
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
  note: These sample listings run locally in your browser.
  source: https://github.com/purna-dev/Job-listing/blob/main/controller/jobs.js

experience:
  - company: Finarb Analytics Consulting
    role: Software Engineer · SDE-1
    period: Feb 2026 — Present
    description: I write FastAPI endpoints, integrate databases and services, and build React features. I also use LangChain and LangGraph for workflows that call language models.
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

stack:
  - name: Backend
    icon: server
    tools:
      - Python
      - FastAPI
      - Node.js
      - Express
  - name: Frontend
    icon: window
    tools:
      - React
      - TypeScript
      - JavaScript
  - name: AI workflows
    icon: workflow
    tools:
      - LangChain
      - LangGraph
  - name: Data & tools
    icon: database
    tools:
      - PostgreSQL
      - MongoDB
      - SQL
      - Git
      - GitHub

education:
  - degree: M.Tech · Computer Science & Engineering
    institution: Jadavpur University
    period: 2024 — 2026
    detail: Distributed & Mobile Computing · CGPA 8.3
  - degree: B.Tech · Information Technology
    institution: Government College of Engineering & Ceramic Technology
    period: 2019 — 2023
    detail: CGPA 8.3 / 10

focus_title: What I’m studying
focus_description: I’m studying service boundaries and failure handling. If a database write succeeds but the next service call times out, how do you retry without doing the work twice?
contact_text: For questions about my code, open-source work or engineering roles, email me.
updated: December 2026
---

I started out building inventory and e-commerce software with **C# and SQL Server**. Working on both sides of an API has made me curious about what a client can safely assume. Pagination is a good example of how a small server change can surprise a caller.

I live in **Kolkata**, where I studied Distributed & Mobile Computing as part of my M.Tech at **Jadavpur University**.
