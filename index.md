---
layout: portfolio
full_name: Purna Chandra Saren
role: Software Engineer
location: Kolkata, India
current_company: Finarb
intro: I build Python APIs and React apps. My latest projects follow an order from the last item on the shelf to checkout and delivery. I’m especially interested in what happens when two requests arrive at once.
github: https://github.com/purna-dev
linkedin: https://www.linkedin.com/in/purna-chandra-saren-0376b0392/
email: impurna19@gmail.com

projects_note: OrderFlow and PredictOps grew out of LastUnit and now run independently.
projects:
  - id: lastunit
    title: LastUnit
    stack: [FastAPI, PostgreSQL, React]
    description: Twenty buyers want the last three items. Which requests get a reservation?
    detail: I use a PostgreSQL row lock in FlashReserve so competing API workers agree on the stock count. A retry from the same buyer returns the original receipt.
    url: https://github.com/purna-dev/lastunit
    code_url: https://github.com/purna-dev/lastunit/blob/66ee828e7d9b7516ddf0b9d139b59e9ed41d3691/flashreserve/api.py#L67-L104
    code_label: Reservation logic
    tests: https://github.com/purna-dev/lastunit/blob/66ee828e7d9b7516ddf0b9d139b59e9ed41d3691/tests/test_system.py#L37-L63
    example: Reservation test
    scenarios:
      - label: 20 buyers
        steps:
          - label: Start
            value: 3 units available
          - label: Requests
            value: 20 buyers each request one unit at once
          - label: Result
            value: 3 holds, 17 sold-out responses (HTTP 409)
      - label: One buyer
        steps:
          - label: Start
            value: 1 unit available
          - label: Requests
            value: One buyer submits 8 requests at once
          - label: Result
            value: 8 responses share one receipt and one hold
  - id: orderflow
    title: OrderFlow
    stack: [FastAPI, PostgreSQL, RabbitMQ]
    description: The payment went through, but the reply never arrived. Can checkout safely retry?
    detail: In this checkout simulator, a unique ledger entry lets the worker recognise an existing charge. If shipping fails, the worker records a refund before releasing stock.
    url: https://github.com/purna-dev/orderflow
    code_url: https://github.com/purna-dev/orderflow/blob/47872b2d353b5d4a180e307452bce1f01b1ae0db/orderflow/saga.py#L110-L144
    code_label: Payment handler
    tests: https://github.com/purna-dev/orderflow/blob/47872b2d353b5d4a180e307452bce1f01b1ae0db/tests/test_orderflow.py#L54-L96
    example: Checkout test
    scenarios:
      - label: Lost reply
        steps:
          - label: Attempt 1
            value: The ledger records a charge. The reply is lost.
          - label: Attempt 2
            value: The worker finds the charge for this order.
          - label: Result
            value: 2 attempts, 1 charge, 1 unit sold
      - label: Failed shipment
        steps:
          - label: Payment
            value: The ledger records the charge.
          - label: Shipping
            value: The shipment fails and triggers a refund.
          - label: Result
            value: Order cancelled, 1 unit back in stock
  - id: predictops
    title: PredictOps
    stack: [Python, scikit-learn, PostgreSQL]
    description: Does a new spreadsheet need a new delivery-delay model?
    detail: PredictOps compares orders by ID and fingerprints the normalised data and training pipeline. It reuses a matching model and checks that the reviewed version is still current before training.
    url: https://github.com/purna-dev/predictops
    code_url: https://github.com/purna-dev/predictops/blob/e1c9c3e6183878f7ec85e4948dea4b2d6d2b2ec0/predictops/model.py#L172-L246
    code_label: Model registry
    tests: https://github.com/purna-dev/predictops/blob/e1c9c3e6183878f7ec85e4948dea4b2d6d2b2ec0/tests/test_predictops.py#L81-L130
    example: Model registry test
    scenarios:
      - label: Reorder rows
        steps:
          - label: Input
            value: Reverse the rows in a 720-order sample.
          - label: Preview
            value: All 720 orders match the original data.
          - label: Result
            value: Reuse the existing model without retraining
      - label: Stale preview
        steps:
          - label: Preview
            value: One tab reviews a training dataset.
          - label: Rollback
            value: Another tab activates an earlier model.
          - label: Result
            value: The stale request is rejected (HTTP 409)

contributions:
  - title: When a SQL shortcut changes the result
    short: SQL joins
    project: SQL Rewrite Scorecard
    description: A LEFT JOIN can produce NULL even when a column is declared NOT NULL. I fixed a check that could treat “x = x” as always true inside a nested query. The regression test shows how that shortcut returns an extra row.
    status: 'Merged #22'
    detail: SQLite regression tests
    url: https://github.com/zuhalsicim/sql-rewrite-scorecard/pull/22
    file: src/sql_rewrite_scorecard/nullability.py
    line: 192
    source: https://github.com/zuhalsicim/sql-rewrite-scorecard/blob/f087176deb5d138b133ee674a6788ffb72d8e53e/src/sql_rewrite_scorecard/nullability.py#L192-L198
    tests: https://github.com/zuhalsicim/sql-rewrite-scorecard/blob/f087176deb5d138b133ee674a6788ffb72d8e53e/tests/test_rewrite_rules.py#L101-L132
    code: |-
      if qual is not None and node.enclosing is not None:
          scope: JoinNode | None = node
          while scope is not None:
              if any(alias == qual.lower() for _, alias in scope.sources):
                  node = scope
                  break
              scope = scope.enclosing
  - title: Reading a log while it’s being written
    short: Log reader
    project: amux
    description: A partial line could push a complete event out of the last two results. I changed the reader to wait for the newline before counting a record, even when the unfinished line already parses as JSON.
    status: 'Merged #4'
    detail: File reader tests
    url: https://github.com/study8677/amux/pull/4
    file: src/core/jsonl.ts
    line: 78
    source: https://github.com/study8677/amux/blob/9edce8a141a2f51f0ed3b960443ae4aa0c74223c/src/core/jsonl.ts#L78-L81
    tests: https://github.com/study8677/amux/blob/9edce8a141a2f51f0ed3b960443ae4aa0c74223c/test/jsonl.test.ts#L7-L31
    code: |-
      const lines = acc.toString("utf8").split("\n");
      lines.pop(); // the suffix after the last newline is empty or still being written
      if (pos > 0) lines.shift(); // first line may be partial
      return lines.filter((l) => l.trim()).slice(-maxLines);
  - title: Finding non-compliant resources
    short: MCP tool
    project: Cloud Control Plane
    description: A compliance score tells a team how many resources failed a check. I added an MCP tool that fetches the affected IDs in one query and groups them by owner and cloud provider.
    tests: https://github.com/arvenugopal/cloud-control-plane/blob/6155c7ce3a383fb0b1398efb8e41be1e9ef7b8b8/tests/integration/test_m4_apis_and_mcp.py#L242-L283
    detail: Grouping tests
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
focus_description: I’m exploring where database guarantees end. A unique ledger entry handles duplicate jobs in a simulator. What happens when the payment provider has its own state and the network drops the reply?
contact_text: If you’d like to talk about a project or an engineering role, email me. For feedback on a pull request, I’m happy to discuss it on GitHub.
updated: December 2026
---

I started out building inventory and e-commerce software with **C# and SQL Server**. A few years later, I was working on React apps, on the other side of the API.

Now when I change a service, I try to picture the screen at the other end. What will someone see if the data arrives late, twice, or only in part?

I’m based in **Kolkata**, where I studied Distributed & Mobile Computing at **Jadavpur University**.
