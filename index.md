---
layout: portfolio
full_name: Purna Chandra Saren
role: Software Engineer
location: Kolkata, India
current_company: Finarb
intro: I build Python services and the React apps that use them. My favourite part of full-stack work is deciding what the API should promise and what the interface should handle.
github: https://github.com/purna-dev
linkedin: https://www.linkedin.com/in/purna-chandra-saren-0376b0392/
email: impurna19@gmail.com

contributions:
  - title: Finding non-compliant resources
    short: MCP tool
    project: Cloud Control Plane
    description: The report gave teams a compliance score. To see which resources needed attention, they had to sift through the inventory. A new MCP tool fetches the affected IDs in one query and groups them by owner and cloud provider.
    tests: https://github.com/arvenugopal/cloud-control-plane/blob/6155c7ce3a383fb0b1398efb8e41be1e9ef7b8b8/tests/integration/test_m4_apis_and_mcp.py#L242-L283
    detail: 25 tests passed locally
    status: 'Merged #12'
    url: https://github.com/arvenugopal/cloud-control-plane/pull/12
    file: services/inventory/mcp.py
    line: 154
    source: https://github.com/arvenugopal/cloud-control-plane/blob/6155c7ce3a383fb0b1398efb8e41be1e9ef7b8b8/services/inventory/mcp.py#L154-L158
    code: |-
      by_owner_and_cloud: dict[str, dict[str, list[str]]] = {}
      for resource_owner, provider, resource_id in db.execute(stmt):
          clouds = by_owner_and_cloud.setdefault(resource_owner, {})
          clouds.setdefault(provider, []).append(resource_id)
      return {"by_owner": by_owner_and_cloud}
  - title: Pagination for the inventory API
    project: Cloud Control Plane
    description: Adding a default page size would have silently cut off results for existing clients. The API now filters the results, sorts them by resource ID and then applies the requested limit and offset. Leave out both and you still get every match.
    tests: https://github.com/arvenugopal/cloud-control-plane/blob/335a44ecd6b51f42a3e4cf928c93f948b4cebdbb/tests/integration/test_inventory_pagination.py#L40-L154
    detail: 47 tests passed locally
    status: 'Merged #11'
    url: https://github.com/arvenugopal/cloud-control-plane/pull/11
    short: Pagination
    file: services/inventory/app.py
    line: 106
    source: https://github.com/arvenugopal/cloud-control-plane/blob/335a44ecd6b51f42a3e4cf928c93f948b4cebdbb/services/inventory/app.py#L106-L111
    code: |-
      limit: int | None = Query(
          default=None,
          ge=1,
          le=1000,
          description="Maximum resources to return (1–1000). Omit to return all matches.",
      ),
  - title: Catching missing podcast numbers
    short: RSS
    project: Hono Feed
    description: An empty season tag from a CMS could put “undefined” in the RSS feed. The validator now points to the missing number before export. Both season and episode tags are optional, and zero is still a valid number.
    tests: https://github.com/betterlib/hono-feed/blob/c0a7efa6f33757ddbb545f31c93e44140ecce3dd/src/validate.test.ts#L412-L422
    detail: 754 tests passed locally
    status: 'Merged #264'
    url: https://github.com/betterlib/hono-feed/pull/264
    file: src/validate.ts
    line: 92
    source: https://github.com/betterlib/hono-feed/blob/c0a7efa6f33757ddbb545f31c93e44140ecce3dd/src/validate.ts#L92-L97
    code: |-
      for (const field of ['podcastSeason', 'podcastEpisode'] as const) {
        const tag = item.podcast[field]
        if (tag && tag.number === undefined) {
          throw new TypeError(`hono-feed: item[${i}].podcast.${field}.number is required`)
        }
      }

projects:
  - title: Job Listings API
    demo: skills
    description: I built a REST API for posting and searching jobs.
    detail: If you select Python and React, a job requiring either one is a match. MongoDB’s $in operator handles that in a single query.
    stack:
      - Node.js
      - Express
      - MongoDB
    url: https://github.com/purna-dev/Job-listing
    code_url: https://github.com/purna-dev/Job-listing/blob/main/controller/jobs.js#L147-L169
    code_label: Read the search query
  - title: Fairbook
    demo: currency
    description: Fairbook lets you practise trading with a virtual balance.
    detail: Prices stay in US dollars. The React interface converts them to rupees for display, so switching currencies never rewrites a trade.
    stack:
      - React
      - TypeScript
      - Zustand
    url: https://github.com/purna-dev/fairbook---one-stop-paper-trading-platform.
    code_url: https://github.com/purna-dev/fairbook---one-stop-paper-trading-platform./blob/main/src/hooks/useMoney.ts#L6-L30
    code_label: Read the React hook

filter_demo:
  title: Filter sample jobs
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
        - PostgreSQL

currency_demo:
  title: Sample position
  prices_usd: [232, 234, 233, 241, 237, 239, 235, 238, 245, 243, 248, 246, 251, 250]
  shares: 5
  inr_per_usd: 83.50

experience:
  - company: Finarb Analytics Consulting
    role: Software Engineer · SDE-1
    period: Feb 2026 — Present
    description: I work on features from the PostgreSQL query through the FastAPI endpoint to the React interface. I also use LangChain and LangGraph to automate data processing with language models.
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

focus_title: What I’m exploring
focus_description: I’m studying how services recover from partial failures, especially how to retry a request safely when the database write succeeded but the response never arrived.
contact_text: If you’d like to talk about a project or an engineering role, email me. For feedback on a pull request, I’m happy to discuss it on GitHub.
updated: December 2026
---

I started out building inventory and e-commerce software with **C# and SQL Server**. A few years later, I was working on React apps, on the other side of the API.

Now when I change a service, I try to picture the screen at the other end. What will someone see if the data arrives late, twice, or only in part?

I’m based in **Kolkata**, where I studied Distributed & Mobile Computing at **Jadavpur University**.
