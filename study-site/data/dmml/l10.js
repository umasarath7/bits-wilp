// DMML — Lecture 10: Workflow Orchestration and Automation
// Source: CourseFiles/DMML/L10-Workflow Orchestration and Automation.pptx (77 slides)
// Teaching style: "Lesson N: Why …?" — the why first, a running example, real-world cases, glossary at the end.

export default {
  title: "Workflow Orchestration & Automation",
  source: "Consolidated exam PDF (Final Curated Watermark DMML.pdf) pp. 749–825 · all page numbers on this page are PDF pages",
  overview:
    "Five pipelines can be run by hand. Five hundred cannot. This lecture is about the **conductor** that runs them: an **orchestrator** decides **what runs, in which order, when, and what happens if something fails**. It starts with why manual pipelines break at scale (PDF pp. 752–760), separates **orchestration** from **choreography**, **automation**, **data pipelines** and **workflows** (PDF pp. 761–769), then teaches the core ideas: **DAGs, tasks, operators, sensors, dependencies, scheduler, executor, logging, SLAs, retries** (PDF pp. 770–779). It surveys the tools (**Airflow, Prefect, Dagster, Argo, Kubeflow**…, PDF pp. 780–790), designs an orchestrated ML workflow and an AWS case study (PDF pp. 791–798), shows how orchestration powers **DataOps** (CI/CD, automation, observability, PDF pp. 799–806), and ends with best practices, above all **idempotent and atomic tasks** (PDF pp. 808–823).",

  simpleIntro: "Picture an orchestra. Fifty musicians, each excellent, but without a **conductor** they'd start at different times and drown each other out. A company's data pipelines are the musicians: extract here, transform there, train a model, send a report. **Orchestration** is the conductor: it decides **what runs, in which order, at what time, and what to do when something goes wrong**. Airflow is the most famous conductor.",

  simple: [
    {
      "id": "s-big",
      "heading": "1. The big picture",
      "slides": "",
      "blocks": [
        {
          "type": "cards",
          "items": [
            {
              "title": "Why",
              "text": "By hand, 5 pipelines are fine; 500 are chaos: forgotten steps, wrong order, no record, messy fixes.",
              "tag": "The problem",
              "example": "Reports every day + ML every 30 minutes"
            },
            {
              "title": "What",
              "text": "A **DAG**: boxes (tasks) joined by one-way arrows (dependencies), with no loops.",
              "tag": "The plan",
              "example": "ingest → validate → transform → train → deploy"
            },
            {
              "title": "How",
              "text": "An orchestrator (Airflow, Prefect, Dagster…) schedules, runs, retries, logs and alerts.",
              "tag": "The conductor",
              "example": "Netflix runs thousands of tasks on Airflow"
            }
          ]
        }
      ]
    },
    {
      "id": "s-why",
      "heading": "2. Why manual pipelines break",
      "slides": "752–760",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Problem",
            "Everyday picture"
          ],
          "rows": [
            [
              "**Time**",
              "One person can't press 500 buttons every morning"
            ],
            [
              "**Dependencies**",
              "“Run C only after A and B finish”: someone always forgets"
            ],
            [
              "**Compliance gaps**",
              "No record of who ran what, when, with which settings"
            ],
            [
              "**Error recovery**",
              "Each person fixes failures their own way"
            ]
          ]
        },
        {
          "type": "callout",
          "kind": "remember",
          "title": "Remember",
          "text": "Manual pipelines fail on **T-D-C-E**: Time, Dependencies, Compliance, Error recovery."
        },
        {
          "type": "p",
          "text": "Orchestration fixes this and gives **Efficiency, Reliability, Scalability, Flexibility and Monitoring**."
        }
      ]
    },
    {
      "id": "s-words",
      "heading": "3. Similar words, different meanings",
      "slides": "761–769",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Pair",
            "Simple difference"
          ],
          "rows": [
            [
              "**Orchestration vs choreography**",
              "Orchestra with a **conductor** vs dancers **reacting to each other** (no central control, harder to debug)"
            ],
            [
              "**Automation vs orchestration**",
              "One machine doing **one task** (password reset) vs a manager **connecting many tasks** into a full process (access request: check → update → notify → confirm)"
            ],
            [
              "**Data pipeline vs workflow**",
              "Pipeline **moves and transforms data**; workflow is the **whole process**, including decisions and human approvals"
            ]
          ]
        },
        {
          "type": "check",
          "q": "Services A, B, C, D call each other directly, with no central controller. This is…",
          "options": [
            "Orchestration",
            "Choreography",
            "Automation",
            "A DAG"
          ],
          "answer": 1,
          "why": "No conductor, point-to-point calls: choreography."
        }
      ]
    },
    {
      "id": "s-dag",
      "heading": "4. The DAG: a recipe card for the conductor",
      "slides": "770–779",
      "blocks": [
        {
          "type": "p",
          "text": "**D**irected: arrows have one direction, so the order is clear. **A**cyclic: no going round in circles (else the pipeline never ends). **G**raph: boxes and arrows."
        },
        {
          "type": "p",
          "text": "```flow\nIngest orders -> Validate -> Transform -> Train model -> Deploy\nIngest customers -> Validate\n```"
        },
        {
          "type": "table",
          "head": [
            "Part",
            "Job",
            "Analogy"
          ],
          "rows": [
            [
              "**Task / operator**",
              "Does one piece of work",
              "A musician playing"
            ],
            [
              "**Sensor**",
              "**Waits** for a file, time or event",
              "A musician waiting for the cue"
            ],
            [
              "**Scheduler**",
              "Decides **when** each task may start",
              "The conductor's baton"
            ],
            [
              "**Executor**",
              "Actually **runs** the task",
              "The hands on the instrument"
            ],
            [
              "**Retries, SLA, logs**",
              "Try again, deadline, written record",
              "Second take, concert time, recording"
            ]
          ]
        },
        {
          "type": "callout",
          "kind": "remember",
          "title": "Remember",
          "text": "**Scheduler decides when, executor runs it, sensor waits, operator does.**"
        },
        {
          "type": "check",
          "q": "Task 1 → Task 2 → Task 4 → Task 1. What's wrong?",
          "options": [
            "Nothing",
            "It is cyclic, so it would loop forever",
            "It is undirected",
            "It has too few tasks"
          ],
          "answer": 1,
          "why": "A DAG must be acyclic."
        }
      ]
    },
    {
      "id": "s-tools",
      "heading": "5. Which conductor? The tools",
      "slides": "780–790",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Tool",
            "Remember it as…"
          ],
          "rows": [
            [
              "**Airflow**",
              "The classic: Python DAGs for ETL (Netflix)"
            ],
            [
              "**Prefect**",
              "Modern Python, cloud-friendly, live monitoring"
            ],
            [
              "**Dagster**",
              "The quality inspector: type-safe, lineage (healthcare)"
            ],
            [
              "**Argo**",
              "Every task is a **container** on Kubernetes"
            ],
            [
              "**Kubeflow**",
              "Built for the **ML** lifecycle on Kubernetes"
            ]
          ]
        },
        {
          "type": "p",
          "text": "**Kinds of tool:** operator-native (task templates) vs container-native (each task a container); open source (you run it) vs managed (Astronomer, Cloud Composer); data-specific vs general-purpose (AWS Step Functions)."
        }
      ]
    },
    {
      "id": "s-design",
      "heading": "6. Designing a workflow",
      "slides": "791–798",
      "blocks": [
        {
          "type": "p",
          "text": "```flow\nTrigger: new file or 1 AM -> Ingest -> Validate -> Transform -> Train -> Deploy only if better than current model\nValidate fails -> Alert -> Stop\n```"
        },
        {
          "type": "p",
          "text": "**Commonly forgotten pieces:** a logger, continuous monitoring, resource allocation and security."
        },
        {
          "type": "callout",
          "kind": "example",
          "title": "Lecturer's AWS case study",
          "text": "Managed Airflow (**MWAA**) runs three notebooks: clean **weather** data → clean **taxi** rides and join with weather → train a model predicting **taxi fares** from rain and distance."
        }
      ]
    },
    {
      "id": "s-dataops",
      "heading": "7. Orchestration in DataOps",
      "slides": "799–806",
      "blocks": [
        {
          "type": "p",
          "text": "```flow\nCI/CD: what should change -> Orchestration: when and in what order -> Automation: runs it -> Observability: what happened and why\n```"
        },
        {
          "type": "p",
          "text": "Good orchestration observability knows the difference between a **hiccup that was retried** and a **failure that stopped the run**, finds the **root cause** fast, and can **block bad data** from moving on."
        }
      ]
    },
    {
      "id": "s-golden",
      "heading": "8. The golden rule: idempotent and atomic",
      "slides": "808–823",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Word",
            "Simple meaning",
            "Example"
          ],
          "rows": [
            [
              "**Idempotent**",
              "Doing it twice = doing it once",
              "Light switch **ON** (not the “volume +1” button). Overwrite today's partition instead of appending"
            ],
            [
              "**Atomic**",
              "All or nothing, never half-done",
              "Copy the file **first**, delete the original **only after** the copy works"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Why? Pipelines fail and get **retried**. If tasks are idempotent and atomic, a retry never creates duplicates or loses data."
        },
        {
          "type": "table",
          "head": [
            "Other habits",
            ""
          ],
          "rows": [
            [
              "One DAG per business goal",
              "no “monster DAG”"
            ],
            [
              "Clear names",
              "`transfer_s3_to_redshift`, not `task_1`"
            ],
            [
              "No hard-coded values",
              "use variables and connections"
            ],
            [
              "Useful logs and alerts",
              "what failed, on which data, link to the log"
            ],
            [
              "DAGs in Git, tested",
              "pytest, CI before merge"
            ]
          ]
        },
        {
          "type": "check",
          "q": "A load task appends rows; after a retry, totals double. The task is not…",
          "options": [
            "atomic",
            "idempotent",
            "directed",
            "scheduled"
          ],
          "answer": 1,
          "why": "Running it twice changed the result."
        }
      ]
    },
    {
      "id": "s-remember",
      "heading": "9. What to remember for your exam",
      "slides": "",
      "blocks": [
        {
          "type": "callout",
          "kind": "remember",
          "title": "Remember",
          "text": "- **Why:** manual fails on T-D-C-E.\n- **Orchestration** = conductor; **choreography** = dancers; **automation** = one task.\n- **DAG** = directed + acyclic; nodes = tasks, edges = dependencies.\n- **Operator** does, **sensor** waits, **scheduler** when, **executor** runs; retries, SLAs, logs.\n- **Tools:** Airflow, Prefect, Dagster, Argo, Kubeflow.\n- **Golden rule:** idempotent (light switch) + atomic (copy, then delete)."
        }
      ]
    }
  ],

  summary: [
    {
      id: "need",
      heading: "Lesson 1: Why can't we keep running pipelines by hand?",
      slides: "752–760",
      blocks: [
        {
          type: "p",
          text: "**The story (PDF p. 753).** A data engineer at an e-commerce company does four things by hand every day: extract data from several sources, transform it, load it into the warehouse, and generate reports. Then the company grows: new channels (a **mobile app**, **experience stores**), many more customers, many new reports (“peak buying hours for happy-hour offers”), and some analyses must run **every 30 minutes** with an ML engine. Doing that by hand falls apart.",
        },
        {
          type: "table",
          caption: "Four problems with manual pipelines (PDF pp. 754–755)",
          head: ["Problem", "What goes wrong"],
          rows: [
            ["**Time-consuming**", "What works for 5 pipelines is unmanageable for 50 or 500"],
            ["**Dependencies**", "“Job C runs only after A and B succeed” is impossible to track by hand at scale"],
            ["**Compliance gaps**", "No reliable record of **when** a task ran, **by whom**, with **what parameters**; schedulers keep audit logs"],
            ["**Error recovery**", "Ad-hoc fixes that depend on one person's expertise: inconsistent, sometimes wrong"],
          ],
        },
        {
          type: "callout",
          kind: "formula",
          title: "Definitions (PDF p. 756)",
          text: "**Data pipeline orchestration** *automates the movement and transformation of data between systems, so data is accurate, up to date and ready for analysis.* It is **context-aware**: it understands the events inside the pipeline.\n**Data orchestration** is the **wider** term: coordinating *any* data-related computing task: job sequencing, metadata sync, cataloguing results, triggering loads and quality checks, detecting when one task ends and starting the next, timing scripts.",
        },
        {
          type: "table",
          caption: "Why orchestrate? (PDF p. 757)",
          head: ["Benefit", "Meaning"],
          rows: [
            ["**Efficiency**", "Less manual effort, streamlined workflows"],
            ["**Reliability**", "Consistent delivery, less data loss or inconsistency"],
            ["**Scalability**", "Handles growing volumes as the company grows"],
            ["**Flexibility**", "Add sources or change steps quickly"],
            ["**Monitoring & visualisation**", "See status and performance, find bottlenecks, troubleshoot"],
          ],
        },
        {
          type: "p",
          text: "**Use cases (PDF pp. 758–760):** **real-time analytics** (finance, e-commerce, telecom: instant insights, anomaly detection); **integration across applications** (consistent, synchronised data); **ML/AI pipelines** (preprocessing → features → training → serving, end to end); **governance & compliance** (privacy, access control, masking, GDPR/HIPAA built into the workflow); **data-science experimentation** (rapid iteration).",
        },
        {
          type: "callout",
          kind: "remember",
          title: "Memory hook",
          text: "Manual pipelines fail on **T-D-C-E**: **T**ime, **D**ependencies, **C**ompliance, **E**rror recovery. Orchestration gives **E-R-S-F-M**: Efficiency, Reliability, Scalability, Flexibility, Monitoring.",
        },
      ],
    },
    {
      id: "vs",
      heading: "Lesson 2: Orchestration vs choreography, automation, pipelines and workflows",
      slides: "761–769",
      blocks: [
        {
          type: "callout",
          kind: "idea",
          title: "The picture on PDF p. 763",
          text: "**Orchestration = an orchestra with a conductor**: one central controller tells every musician when to play. **Choreography = a dance troupe**: no conductor; each dancer reacts to the others.",
        },
        {
          type: "table",
          caption: "Choreography vs orchestration (PDF p. 764)",
          head: ["", "Choreography", "Orchestration"],
          rows: [
            ["**Control**", "Services call each other point-to-point (A ↔ B ↔ C ↔ D)", "A central **orchestrator** invokes each service and collects replies"],
            ["**Coupling**", "Tight, complicated dependencies", "Services **loosely coupled**"],
            ["**Debugging & testing**", "Harder; fault tolerance is complex", "Domain boundaries are clear; tests confined to domains"],
          ],
        },
        {
          type: "table",
          caption: "Automation vs orchestration (PDF p. 765)",
          head: ["Category", "Automation", "Orchestration"],
          rows: [
            ["**Scope**", "Executes a **single, repetitive** task", "Coordinates many systems, services and teams into one synchronised flow"],
            ["**Complexity**", "Straightforward, rule-based tasks", "Interdependent processes across systems"],
            ["**Flexibility**", "Rigid", "Adaptable, dynamic"],
            ["**Integration**", "Within one application", "Across applications and the organisation"],
          ],
        },
        {
          type: "p",
          text: "**Example (PDF p. 802): IT service requests.** *Automation* resets a password or categorises a ticket. *Orchestration* links automations into a complete flow: a request for application access is routed, permissions verified, directories updated, approvers notified, completion confirmed, all in the correct order.",
        },
        {
          type: "table",
          caption: "Data pipeline vs data workflow (PDF pp. 767–768)",
          head: ["", "Data pipeline", "Data workflow"],
          rows: [
            ["**What**", "Automated steps that **move** data: extract → transform → load", "The **whole process** of working with data, including decisions and actions"],
            ["**Contains**", "Sources, extraction, transformation logic, loading, destination", "Sequential/parallel tasks, **decision points**, **human approvals**, tool integrations, reporting"],
            ["**Use when**", "Large regular volumes, real-time processing, structured multi-source data, minimal human touch", "Complex decisions, coordination across teams, compliance and governance, insight generation"],
          ],
        },
        {
          type: "table",
          caption: "Data pipeline vs workflow orchestration (PDF p. 769)",
          head: ["Category", "Data pipeline", "Workflow orchestration"],
          rows: [
            ["**Scope**", "Movement and transformation of data", "Coordinates and manages execution of tasks **within** pipelines"],
            ["**Functionality**", "Data flow and transformations", "Correct **order and timing** of processes"],
            ["**Tools**", "Apache NiFi, AWS Data Pipeline", "Apache Airflow, Orchestra"],
            ["**Parallelism**", "Runs independent transformations in parallel", "Runs steps in the right order (sequential by default)"],
          ],
        },
        {
          type: "callout",
          kind: "tip",
          title: "Note on parallelism",
          text: "PDF p. 769 says orchestrators run tasks “sequentially by default”. Read this as *they enforce order where dependencies exist*: tools like Airflow still run **independent** branches of a DAG in parallel.",
        },
      ],
    },
    {
      id: "dag",
      heading: "Lesson 3: The core ideas: DAGs, tasks and who runs them",
      slides: "770–779",
      blocks: [
        {
          type: "p",
          text: "**Directed (PDF p. 772).** Every arrow has a direction, so each task is clearly **upstream**, **downstream** or **parallel** to another. A two-way arrow (undirected) leaves the order ambiguous ✗.",
        },
        {
          type: "p",
          text: "**Acyclic (PDF p. 773).** No loops: a task can't depend on itself, or on a task that ultimately depends on it. A cycle (1 → 2 → 4 → 1) would run forever and never finish ✗.",
        },
        {
          type: "callout",
          kind: "formula",
          title: "DAG = Directed Acyclic Graph (PDF p. 774)",
          text: "A graph of **nodes = tasks** and **edges = dependencies**, with arrows that have a direction and no cycles. DAGs are the central concept behind orchestration tools, and drawing a workflow as a DAG makes it easy to see and reason about.",
        },
        {
          type: "p",
          text: "```flow\nextract_orders -> transform_orders -> load_warehouse -> build_report\nextract_customers -> transform_customers -> load_warehouse\n```",
        },
        {
          type: "table",
          caption: "Building blocks (PDF pp. 775–779, Airflow terms)",
          head: ["Concept", "Meaning"],
          rows: [
            ["**Task**", "The basic unit of execution; tasks are arranged into DAGs"],
            ["**Operator**", "A predefined task template (run SQL, call Python, copy to S3) you string together"],
            ["**Sensor**", "A special operator that only **waits** for something: a time, a file, an external event, then succeeds so downstream tasks run"],
            ["**Upstream / downstream**", "The task **directly** before / after (formerly parent/child). Declare tasks first, dependencies second"],
            ["**Scheduler**", "Monitors all DAGs and triggers task instances when their dependencies are complete (checks about **once a minute** by default)"],
            ["**Executor**", "The mechanism that actually **runs** task instances"],
            ["**Logging**", "Records execution details, outputs and errors for monitoring, debugging and audit"],
            ["**SLA**", "A time limit within which a task or DAG run should succeed; alerts if missed"],
            ["**Retries**", "Automatically re-run a failed task to handle **transient** errors"],
          ],
        },
        {
          type: "callout",
          kind: "remember",
          title: "Memory hook",
          text: "**Scheduler decides *when*, executor decides *how*, sensor *waits*, operator *does*.**",
        },
        {
          type: "callout",
          kind: "exam",
          title: "Sure-shot topic 6: DAG: Task A ingest data, Task B process the ingested data, Task C … Construct the DAG and explain the benefits of DAGs for managing and automating such workflows",
          text: `**1. What the question is really asking.** Draw the tasks as **nodes** and the dependencies as **arrows**, show the **trigger**, the **failure path** and **retries**, then explain *why* a DAG-based orchestrator is better than running scripts by hand. In this QP's style (Q6), also expect **execution order, total time, the critical path, a rejected cycle and which tasks re-run after a failure**.
**Assumption for Task C** (the question text is incomplete): the PDF's own workflow is *Ingestion → Validate → Transformation → **Model Training** → Deployment* (PDF pp. 792–793). So the main answer uses **Task C = Train the model on the processed data**; the alternative uses **Task C = Load the processed data into the warehouse / feature store**. State your assumption in the exam.`,
        },
        {
          type: "table",
          caption: "2. Core concepts from the PDF",
          head: ["Concept", "What the PDF says", "PDF p."],
          rows: [
            ["DAG", "**Directed** (clear flow; upstream, downstream, parallel) and **acyclic** (no circular dependency, otherwise the pipeline could run endlessly); nodes = tasks, edges = dependencies", "772–774"],
            ["Task", "Basic unit of execution, with upstream/downstream dependencies that set the run order", "775"],
            ["Operators / sensors", "Operators = predefined task templates; **sensors** wait for an external event (time, file) and then succeed", "776"],
            ["Dependencies", "Declare tasks first, then dependencies; upstream = directly preceding task", "777"],
            ["Executor / scheduler", "Executors run task instances; the **scheduler** monitors DAGs and triggers tasks once dependencies complete (checks about once per minute by default)", "778"],
            ["Logging, SLAs, retries", "Logs for monitoring/debugging/audit; SLA = time limit with alerts; **retries** re-run a failed task automatically for transient errors", "779"],
            ["Tool responsibilities", "Scheduling, starting tasks, **saving state**, monitoring, generating alerts", "781"],
            ["Workflow design", "Trigger (event or schedule) → ingestion → validation (fail → alert & stop) → transformation → training → deployment only if better", "792–794"],
            ["Idempotency & atomicity", "Re-running gives the same effect; each task does one operation and succeeds or fails completely", "811–812, 817–818"],
            ["Trigger rules", "Default **all_success**; use **all_done** only for e.g. final notifications", "821"],
          ],
        },
        {
          type: "p",
          text: "**3. The DAG (main answer: Task C = Train).**\n```flow\nTrigger: schedule 01:00 or sensor on new file -> Task A: Ingest data from sources -> Task B: Process data: validate, clean, transform -> Task C: Train model on processed data -> Evaluate: better than production? -> Register and deploy\nTask B: Process data: validate, clean, transform -> Validation fails: alert and stop\n```\n**Alternative (Task C = Load):**\n```flow\nTask A: Ingest raw data -> Task B: Process and transform -> Task C: Load into warehouse or feature store -> Downstream: reports and model training\n```\n**Rules:** A → B → C are **directed**; there is no path from C back to A (**acyclic**). B starts only when A **succeeds** (all_success, PDF p. 821). Each task is **atomic** and **idempotent** (e.g. A writes to the partition for its run date, overwriting on re-run; PDF pp. 811–812). Retries handle transient failures (PDF p. 779).",
        },
        {
          type: "callout",
          kind: "example",
          title: "4. Applied: nightly retail-demand pipeline",
          text: "- **A** ingests yesterday's sales from 3 stores' databases (three parallel tasks A1, A2, A3: independent, so they run together).\n- **B** waits for all three, validates and builds features.\n- **C** retrains the demand model.\n- A sensor starts the run when the last file lands (PDF p. 776).\n- If B finds bad data, the run stops and on-call gets an alert with the DAG ID, task ID and log link (PDF p. 823).\n- If A2 times out, it is retried twice before failing (PDF p. 779).\n\nTimes: see *T6-N1*.",
        },
        {
          type: "table",
          caption: "5. Benefits of DAGs for managing and automating workflows",
          head: ["Benefit", "Why the DAG gives it", "PDF p."],
          rows: [
            ["Correct order", "Dependencies encode what must finish first; the scheduler enforces it", "777–778"],
            ["Parallelism", "Independent branches (A1, A2, A3) run together → shorter end-to-end time", "772"],
            ["Guaranteed termination", "Acyclic → the run always finishes; cycles are rejected", "773–774"],
            ["Automation", "Schedules/sensors start runs with no human; orchestration links automations into workflows", "776, 801"],
            ["Failure handling", "Retries, alerts, stop-on-validation-failure; re-run only failed tasks", "779, 793, 823"],
            ["Observability and audit", "Logs, SLAs, saved state, lineage of each run; distinguishes a retried transient error from a halting one", "779, 781, 805–806"],
            ["Reproducibility and CI/CD", "DAG definitions in version control, tested in CI", "815"],
            ["Trade-off", "Needs an orchestrator to run and maintain; bad design (monster DAGs, all_done) causes problems", "819, 821"],
          ],
        },
        {
          type: "callout",
          kind: "exam",
          title: "6. Model answer outline (3 + 2 marks)",
          text: "**(a) 3 marks:** state the Task C assumption; draw the DAG with trigger, A → B → C and the failure branch (1.5); compute order/time/critical path if durations are given (1.5).\n**(b) 2 marks:** 4 benefits (order, parallelism, retries/alerts, observability/reproducibility), ½ mark each, or the retry/idempotency argument if the question has a failure part.",
        },
        {
          type: "callout",
          kind: "remember",
          title: "7. Quick reference: open during the exam",
          text: "**Directed / acyclic** pp. 772–774 · **tasks, operators, sensors** pp. 775–777 · **executor, scheduler** p. 778 · **logging, SLAs, retries** p. 779 · **orchestrator duties** p. 781 · **workflow design** pp. 792–794 · **orchestration & DataOps** p. 800 · **idempotency / atomicity** pp. 811–812, 817–818 · **trigger rules** p. 821 · **alerts** pp. 822–823.\n🧮 **Numericals:** ✍️ Solved Questions → *T6-N1* (A/B/C timings, parallel ingestion, retry), *QP Q6* (critical path, cycle, retry), *T6-N3* (limited workers and SLA), *QP Q5* (non-idempotent reload). ⚠️ *Critical path* is **not named in the PDF**: it is the exam method (longest dependency chain).",
        },
      ],
    },
    {
      id: "tools",
      heading: "Lesson 4: Which tool? The orchestration landscape",
      slides: "780–790",
      blocks: [
        {
          type: "p",
          text: "An orchestration tool **stitches tasks into a DAG** where each task consumes an input and produces an output, and it is responsible for **scheduling, starting tasks, saving state, monitoring workflows and generating alerts** (PDF p. 781).",
        },
        {
          type: "table",
          caption: "Ways to classify tools (PDF pp. 782–784)",
          head: ["Dimension", "Options"],
          rows: [
            ["**How tasks are defined**", "**Operator-native** (predefined templates: Airflow, Luigi, Prefect, Dagster, Metaflow) vs **container-native** (each task is a container orchestrated by Kubernetes: Flyte, Union)"],
            ["**How you get it**", "**Open source** (you install and run it; community matters) vs **managed** (a company hosts it: Astronomer, Google Cloud Composer, Prefect Cloud)"],
            ["**Purpose**", "**Data-specific** vs **general-purpose** (any task: Kubeflow, Argo, Tekton, AWS Step Functions)"],
          ],
        },
        {
          type: "table",
          caption: "Five tools to know (PDF pp. 785–789)",
          head: ["Tool", "Identity", "Ideal use", "Real-world example"],
          rows: [
            ["**Apache Airflow**", "Open-source, Python DAGs; dynamic pipeline generation, scalable, scheduling, monitoring & logging", "ETL and large-scale data workflows", "**Netflix** schedules thousands of tasks"],
            ["**Prefect**", "Python-native modern API, cloud-native, live monitoring; integrates with dbt, Snowflake, Looker", "ML pipelines, cloud workflows, transformations", "Major tech companies' dynamic workflows"],
            ["**Dagster**", "**Type-safe** pipelines, metadata/lineage tracking, error handling, data-quality focus, observability", "When **data quality and lineage** come first", "**Healthcare** data processed with high integrity"],
            ["**Argo Workflows**", "**Container-native** engine on **Kubernetes**; DAG and step workflows, reusable templates, parallel jobs", "Containerised, parallel processing", "Any Kubernetes cluster"],
            ["**Kubeflow Pipelines**", "ML workflows on Kubernetes: data prep → training → evaluation → deployment, plus experiments and model management", "**ML** lifecycle (not mainly data orchestration)", "AI development lifecycle"],
          ],
        },
        {
          type: "p",
          text: "**Comparison (PDF p. 790):** **Airflow** (Airbnb, Python, scheduling + backfilling), **Argo** (Applatix, YAML, Kubernetes), **Azkaban** (LinkedIn, YAML), **Conductor** (Netflix, JSON), **Luigi** (Spotify, Python), **Metaflow** (Netflix, Python), **NiFi** (NSA, UI-based), **Oozie** (XML, Hadoop). **Backfilling** = re-running a DAG for past dates.",
        },
      ],
    },
    {
      id: "design",
      heading: "Lesson 5: Designing an orchestrated ML workflow",
      slides: "791–798",
      blocks: [
        {
          type: "p",
          text: "```flow\nTrigger: new file or daily 1 AM -> Ingest -> Validate -> Transform -> Train model -> Deploy if better\nValidate fails -> Alert -> Stop execution\n```",
        },
        {
          type: "list",
          items: [
            "**Start:** triggered by an **event** (new data file detected) or a **schedule** (daily at 1 AM) (PDF p. 792).",
            "**Sequential rules (PDF p. 793):** validation runs only after ingestion succeeds; if validation **fails**, the workflow **stops and alerts**; transformation runs only after validation passes; training only after transformation; deployment only if the new model **beats the one in production**.",
          ],
        },
        {
          type: "table",
          caption: "What does this design have, hide, and miss? (PDF p. 794)",
          head: ["Has", "Hidden", "Missing"],
          rows: [
            ["Tasks, dependencies, executors", "Validator, scheduler", "**Logger, continuous monitoring, resource allocation, security**"],
          ],
        },
        {
          type: "callout",
          kind: "example",
          title: "Case study (PDF pp. 795–798): taxi fares on AWS",
          text: "**Amazon MWAA** (Managed Workflows for Apache Airflow) inside **SageMaker Unified Studio** orchestrates three notebook tasks: **(1)** ingest and preprocess hourly **weather** data (time, temperature, rain, precipitation, wind); **(2)** ingest NYC **taxi** rides (pickup/drop-off, distance, passengers, fare), transform and **join** with weather, write to S3; **(3)** train a **regression** model of how rain and distance affect fares, and predict fares for new trips. One governed workflow gives visibility and reproducibility across ETL and ML.",
        },
      ],
    },
    {
      id: "dataops",
      heading: "Lesson 6: How orchestration powers DataOps",
      slides: "799–806",
      blocks: [
        {
          type: "callout",
          kind: "formula",
          title: "Orchestration is the bridge (PDF p. 800)",
          text: "**CI/CD** (Git, tests, deploy) defines **what should change** → **Orchestration** (DAGs, scheduling & triggers, dependencies, retries & SLAs, state & metadata) → **Automation** **runs it reliably** → **Observability** tells you **what happened and why**.",
        },
        {
          type: "p",
          text: "**Enables automation (PDF pp. 801–802).** Automation is efficient at the task level; orchestration chains automations through shared triggers, data and workflow logic so the whole process runs end to end across departments.",
        },
        {
          type: "p",
          text: "**Enables CI/CD for data (PDF pp. 803–804).** Real organisations have tens or hundreds of pipelines spread across edge, on-premises and several clouds, with many failure points (network, servers) and forked dependencies. The orchestrator's scheduling and workflow engine **triggers jobs, enforces dependencies, tracks what has happened and what still must happen, and logs traces for audit**.",
        },
        {
          type: "p",
          text: "**Enables observability (PDF pp. 805–806).** Ordinary monitoring says “each component is up”. Orchestration observability follows the **whole run** (e.g. a nightly ETL that takes hours) and can tell a **transient error that was retried** from one that **halted** the workflow. It gives **end-to-end visibility**, **root-cause analysis** (lineage + logs pinpoint the failed task), **proactive alerting** (predict SLA breaches) and **built-in quality gates** (stop bad data from moving downstream).",
        },
      ],
    },
    {
      id: "best",
      heading: "Lesson 7: Best practices: the golden rule and friends",
      slides: "808–823",
      blocks: [
        {
          type: "callout",
          kind: "formula",
          title: "The golden rule: idempotent and atomic tasks (PDF pp. 811–812, 817–818)",
          text: "**Idempotent:** running it **many times = running it once**. Light switch “ON” is idempotent; “volume +1” is not. Pipelines fail and get **retried**; a non-idempotent task would create duplicate rows or wrong totals.\n**Atomic:** a task **either completes fully or fails completely**, with no half-done state. Moving a file: *copy to processed, and only if that succeeds, delete from staging*, never delete first.\nSplit Extract, Transform and Load into **separate tasks** so each can be re-run independently.",
        },
        {
          type: "table",
          caption: "More best practices (PDF pp. 809–823)",
          head: ["Area", "Practice"],
          rows: [
            ["**DAG design**", "**Modular** DAGs and reusable components/templates; **one DAG per business outcome** (`ingest_customer_events_dag`, not a “monster DAG”)"],
            ["**Naming**", "Descriptive task IDs: `transfer_s3_to_redshift`, not `task_1`"],
            ["**Organisation**", "**TaskGroups** (extract_tasks / transform_tasks / load_tasks) instead of a flat list of 20 tasks"],
            ["**Parameterisation**", "No hard-coded values: use Variables, Connections and templates; import reusable modules"],
            ["**Trigger rules**", "Default `all_success`; avoid casual `all_done` (a cleanup could delete data after a failure). Use it only for things like a final notification"],
            ["**Logging**", "Right levels (info / warning / error) and context: what was it doing, on which data?"],
            ["**Alerting**", "`on_failure_callback` to Slack/PagerDuty/Teams with DAG ID, task ID, log URL and what went wrong; watch durations, SLA misses, failure rates (Grafana, Datadog)"],
            ["**Versioning & testing**", "DAGs in Git; unit tests with pytest (mock external systems); end-to-end with pytest-airflow; CI validates syntax and runs linters before merge"],
          ],
        },
        {
          type: "callout",
          kind: "remember",
          title: "Memory hook",
          text: "**Light switch, not volume button.** Copy, *then* delete.",
        },
      ],
    },
  ],

  recap: [
    {
      type: "callout",
      kind: "idea",
      title: "In one line",
      text: "An orchestrator runs a DAG of idempotent, atomic tasks in the right order and time, retries and alerts on failure, and makes the whole run observable.",
    },
    {
      type: "list",
      items: [
        "**Manual pipelines fail on** time, dependencies, compliance gaps, error recovery.",
        "**Orchestration** (conductor) vs **choreography** (dancers react to each other); **automation** = one task, **orchestration** = coordinates many.",
        "**Pipeline** moves data; **workflow** = the whole process incl. decisions and approvals.",
        "**DAG:** directed (clear order) + acyclic (no loops); nodes = tasks, edges = dependencies.",
        "**Operator** does, **sensor** waits, **scheduler** decides when, **executor** runs; logging, SLAs, retries.",
        "**Tools:** Airflow (ETL, Netflix), Prefect (Python, cloud), Dagster (quality, lineage), Argo (containers on Kubernetes), Kubeflow (ML).",
        "**Orchestration → DataOps:** bridges CI/CD, automation and observability.",
        "**Golden rule:** idempotent + atomic tasks; single-purpose DAGs; no hard-coding; useful logs and actionable alerts.",
      ],
    },
    {
      type: "callout",
      kind: "exam",
      title: "Exam hook",
      text: "Likely 5-markers: design an orchestrated ML workflow (draw the DAG, failure path) · orchestration vs choreography/automation · why idempotency matters · choose a tool for a scenario.",
    },
  ],

  glossary: [
    ["Orchestration", "—", "Central coordination of many tasks/services in the right order and timing"],
    ["Data pipeline orchestration", "—", "Automating movement and transformation of data between systems, context-aware"],
    ["Data orchestration", "—", "Coordinating any data-related computing tasks (wider term)"],
    ["Choreography", "—", "Services coordinating among themselves point-to-point, without a controller"],
    ["Automation", "—", "Running a single repetitive task without human effort"],
    ["Data workflow", "—", "Whole data process including decisions, approvals and reporting"],
    ["DAG", "Directed Acyclic Graph", "Tasks (nodes) and dependencies (edges) with direction and no cycles"],
    ["Task", "—", "Basic unit of execution in a DAG"],
    ["Operator", "—", "Predefined task template (Airflow)"],
    ["Sensor", "—", "Operator that waits for a time, file or event"],
    ["Upstream / downstream", "—", "Task directly before / after another"],
    ["Scheduler", "—", "Triggers task instances when dependencies complete"],
    ["Executor", "—", "Mechanism that runs task instances"],
    ["SLA", "Service Level Agreement", "Time limit for a task/DAG to succeed"],
    ["Retry", "—", "Automatic re-run after a transient failure"],
    ["Backfilling", "—", "Running a workflow for past time periods"],
    ["Operator-native / container-native", "—", "Tasks from templates vs each task a container on Kubernetes"],
    ["Kubernetes", "K8s", "Container orchestration platform"],
    ["MWAA", "Amazon Managed Workflows for Apache Airflow", "AWS-hosted Airflow"],
    ["CI/CD", "Continuous Integration / Continuous Delivery", "Automated test and deploy of changes"],
    ["Observability", "—", "Understanding what happened and why from logs, metrics and lineage"],
    ["RCA", "Root Cause Analysis", "Finding the exact cause of a failure"],
    ["Idempotent", "—", "Running many times has the same effect as running once"],
    ["Atomic", "—", "Completes fully or fails completely, no partial state"],
    ["TaskGroup", "—", "Airflow visual grouping of related tasks"],
    ["Trigger rule", "all_success / all_done", "When a task runs based on upstream outcomes"],
  ],

  examTips: [
    "Draw the workflow as a **DAG with arrows** and a **failure branch** (validate fails → alert → stop). It earns easy marks.",
    "When comparing, use a table: orchestration vs choreography (control, coupling, debugging) or vs automation (scope, complexity, flexibility, integration).",
    "Always mention **idempotency and atomicity** with the light-switch and copy-then-delete examples when asked about reliable pipelines.",
    "For tool choice, justify with the scenario: data quality → Dagster; Kubernetes containers → Argo; ML lifecycle → Kubeflow; general ETL → Airflow.",
  ],

  problems: [
    {
      title: "🎯 T6-N1 · DAG A → B → C: timing, parallel ingestion and a retry",
      marks: 5,
      question: `Task A ingests data (30 min), Task B processes it (20 min), Task C trains the model (40 min).
(a) Draw the DAG and give the end-to-end time. Ingestion is then split into three independent tasks: A1 CRM (30 min), A2 clickstream (25 min), A3 bureau file (45 min); B needs all three. Draw the new DAG, find the longest path and the time with unlimited workers vs running everything one after another. (3)
(b) In one run, B fails after 12 minutes on a transient error; the retry starts 5 minutes later and succeeds. When does the run finish? It must finish within 2 hours of its 01:00 start. What must be true of B for the retry to be safe? (2)`,
      solution: `### (a)
\`\`\`flow
Task A: Ingest 30 -> Task B: Process 20 -> Task C: Train 40
\`\`\`
Sequential chain → 30 + 20 + 40 = **90 min**.
\`\`\`flow
A1 CRM 30 -> Task B: Process 20
A2 Clickstream 25 -> Task B: Process 20
A3 Bureau 45 -> Task B: Process 20 -> Task C: Train 40
\`\`\`
- B starts when the **slowest** ingestion ends: max(30, 25, 45) = 45.
- Longest path (critical path) = A3 → B → C = 45 + 20 + 40 = **105 min**.
- One after another: 30 + 25 + 45 + 20 + 40 = **160 min**. Parallel ingestion saves 55 min (1.52× faster).
### (b)
Finish = 45 + 12 (failed attempt) + 5 (retry delay) + 20 (successful B) + 40 (C) = **122 min → 03:02**. That **misses the 2-hour SLA by 2 minutes**, so an SLA alert fires (PDF p. 779).
Only **B** is retried; A1–A3 are already successful and are not re-run.
B must be **idempotent and atomic**: its partial output from the failed attempt must be overwritten, not appended (PDF pp. 811–812, 817–818).
*(Critical path = longest chain: exam method, not named in the PDF.)*`,
    },
    {
      title: "📌 QP Q6 · Hospital readmission DAG: critical path, cycle, retry",
      marks: 5,
      qp: 6,
      pyq: "EC-3 question paper (past week), Q6",
      question: `Tasks (minutes) and dependencies: A ingest EHR (20, –); B ingest labs (15, –); C ingest vitals (25, –); D de-identify EHR (10, A); E normalise lab units (10, B); F aggregate vitals hourly (15, C); G join & build features (20, D, E, F); H validate features (5, G); I train (40, H); J evaluate & register (10, I).
(a) Draw the DAG; compute the critical path and minimum end-to-end time with unlimited workers. A colleague adds "D depends on H". Show why the scheduler rejects it. (3)
(b) D fails at its first attempt and succeeds on retry. Which tasks are re-run? What must be true of D for the retry to be safe, given it handles patient identifiers? (2)`,
      solution: `### (a) DAG
\`\`\`flow
A Ingest EHR 20 -> D De-identify 10 -> G Join features 20
B Ingest labs 15 -> E Normalise units 10 -> G Join features 20
C Ingest vitals 25 -> F Aggregate hourly 15 -> G Join features 20 -> H Validate 5 -> I Train 40 -> J Evaluate and register 10
\`\`\`
**Earliest finish times** (a task starts when its slowest parent finishes):
| Task | Start | Finish |
|---|---|---|
| A, B, C | 0 | 20, 15, 25 |
| D (after A) | 20 | 30 |
| E (after B) | 15 | 25 |
| F (after C) | 25 | 40 |
| G (after D, E, F) | max(30, 25, 40) = 40 | 60 |
| H | 60 | 65 |
| I | 65 | 105 |
| J | 105 | **115** |

**Critical path: C → F → G → H → I → J = 25 + 15 + 20 + 5 + 40 + 10 = 115 min** (minimum time with unlimited workers). Slack: A 10, D 10, B 15, E 15 min; the critical tasks have 0. Running all tasks one by one would take 170 min.

**"D depends on H":** H already depends on G, and G depends on D. Adding D ← H creates the loop **D → G → H → D**: a **cycle**. A DAG must be **acyclic**: no task may depend on a task that ultimately depends on it, or the pipeline could run endlessly (PDF pp. 773–774). The scheduler cannot find a start task, so it **rejects** the DAG. To use validated data, validate **before** D (e.g. a validation task on raw EHR between A and D).
### (b)
Only **D** is re-run. Its downstream tasks (G, H, I, J) had not started, because they wait for D's success (all_success, PDF p. 821), and they run once after the retry. A, B, C, E, F are not re-run.
D must be:
- **Idempotent:** re-running with the same input gives the same output, e.g. the same pseudonym for the same patient, overwriting rather than appending (PDF pp. 811, 817).
- **Atomic:** it either completes fully or leaves nothing (PDF p. 818). A half-finished run must **never leave identifiable patient data** in the output or temporary storage: write to a staging location and publish only on success, like copy-then-delete (PDF p. 818).

> Critical path and slack are the exam method; the PDF covers DAGs, dependencies, retries, idempotency and atomicity.`,
    },
    {
      title: "🎯 T6-N3 · Same DAG with limited workers and an SLA window",
      marks: 5,
      question: `Using the QP Q6 DAG (A 20, B 15, C 25, D 10, E 10, F 15, G 20, H 5, I 40, J 10), the run starts at 04:30 and must finish by 06:30.
(a) Find the end-to-end time with 1 worker, with 2 workers (schedule the longest-remaining-path task first) and with unlimited workers. Which meet the SLA? (3)
(b) Which tasks would you speed up to finish sooner, and why not the others? (2)`,
      solution: `### (a)
- **1 worker:** the sum of all durations = **170 min → 07:20 ✗**.
- **2 workers** (priority = longest remaining path):

| Time | Worker 1 | Worker 2 |
|---|---|---|
| 0–25 | C | A (0–20), then B (20–35) |
| 25–40 | F | B |
| 35–45 | | D |
| 40–50 | E | |
| 50–70 | G | |
| 70–75 | H | |
| 75–115 | I | |
| 115–125 | J | |

  G must wait for D, E and F. The 95 minutes of work before G can't finish before minute 50 on 2 workers, so the total is **125 min → 06:35 ✗** (5 min late).
- **Unlimited (or 3) workers:** the critical path = **115 min → 06:25 ✓**.
### (b)
Speed up **critical-path tasks**: C, F, G, H, I (40 min, the biggest) or J. Shortening I by 10 min gives 105 min.
Speeding up A, B, D or E doesn't help, because they have **slack** (10–15 min): they are not on the longest chain.
*(Exam method; the PDF covers task dependencies and parallel runs, pp. 772, 777.)*`,
    },
    {
      title: "📌 QP Q5 · Retried append doubles rows: revenue inflation and an idempotent fix",
      marks: 5,
      qp: 5,
      pyq: "EC-3 question paper (past week), Q5",
      question: `A nightly pipeline appends daily purchase files from four marketplaces into a warehouse table. One night a 2,000,000-row file failed after loading 1,200,000 rows; the orchestrator retried and appended all 2,000,000 rows again. Revenue features (spend_30d) are built from this table.
(a) Compute the rows now present for that day and the inflation of that day's revenue. Assuming spend is uniform across days, estimate the inflation of an average customer's spend_30d, and explain why customers who bought that day are hit much harder. (3)
(b) Redesign the load step so it is idempotent and can scale to 10× volume during a sale, and explain how to deduplicate when marketplaces resend corrected orders. (2)`,
      solution: `### (a)
Rows for that day = 1,200,000 (partial) + 2,000,000 (retry) = **3,200,000** instead of 2,000,000.
Day's revenue inflation = (3.2 M − 2 M) ÷ 2 M = **+60%** (uniform rows).
spend_30d covers 30 days, and one day is inflated by 60% → average inflation ≈ 0.6 ÷ 30 = **+2%**.
Why buyers of that day suffer much more: the extra 1.2 M rows are **exact duplicates of specific orders**. A customer whose order was among the first 1.2 M rows has that purchase counted **twice (+100% of it)**. If it was their only purchase in 30 days, their spend_30d **doubles**. The 2% is an average over everybody, mostly people who weren't affected at all.
### (b) Idempotent, scalable load
- **Idempotent:** load each (marketplace, date) **partition** into a staging table, then **atomically replace** that partition, i.e. delete-and-insert or overwrite in one transaction. A retry overwrites instead of appending, so running once equals running many times (PDF pp. 811, 817). Each task does one thing and succeeds or fails completely (atomic, PDF pp. 812, 818).
- **Scale ×10:** partition by date and marketplace so the 4 marketplaces load **in parallel**; use **bulk loads**, not many small inserts (PDF p. 505); add workers/partitions for the sale.
- **Resent corrected orders:** **merge (upsert)** on the natural key (marketplace, order_id), keeping the latest version by update time. Delta-style tables support merge/update/delete (PDF p. 737). Keep history with valid_from / valid_to if needed (PDF p. 725).
- Add a **row-count check** against the file (validation before publishing, PDF pp. 650–651).`,
    },
  ],

  theory: [
    {
      title: "Design an orchestrated ML workflow",
      marks: 5,
      question: "An e-commerce company wants its demand-forecast model retrained every night when new sales files arrive. Design an orchestrated workflow, explain the DAG and the core orchestration components, and describe what happens when data validation fails.",
      solution: `
### What the examiner wants
A DAG with clear dependencies and a trigger, the roles of scheduler/executor/sensor/operators, failure handling (alert, stop, retries), and the missing pieces (logging, monitoring, resources, security).

### Model answer
**Why orchestrate:** doing ingest → transform → train → deploy by hand fails on **time, dependencies, compliance (no audit trail) and error recovery** (PDF p. 755).

\`\`\`flow
Sensor: new sales file in S3 or 1 AM schedule -> Ingest sales -> Validate data -> Transform features -> Train model -> Evaluate vs production -> Deploy if better
Validate data fails -> Alert on-call via Slack -> Stop execution
\`\`\`

**The DAG (PDF pp. 772–774):** nodes are tasks, edges are dependencies; **directed** (clear upstream/downstream) and **acyclic** (no loops, so the run finishes).

**Components (PDF pp. 775–779):**
- **Trigger:** a **sensor** waits for the new file, or the **scheduler** starts the run at 1 AM.
- **Operators** implement each task (Python, SQL, S3 copy).
- **Scheduler** triggers each task once its upstream tasks succeed; **executor** actually runs them.
- **Retries** handle transient errors (e.g. a network timeout during ingestion); **SLA**: “model must be deployed by 6 AM”, alert if missed.
- **Logging** records each run (when, parameters, outcome) for debugging and audit.

**When validation fails (PDF p. 793):** downstream tasks don't run (default trigger rule \`all_success\`); an **on_failure_callback** sends an actionable alert (DAG ID, task ID, log URL, cause); the bad data never reaches training.

**Make it reliable (PDF pp. 811–818):** tasks are **idempotent** (re-running the 2025-03-01 load overwrites that day's partition instead of appending duplicates) and **atomic** (write the model to the registry, then switch the pointer). Add the **missing components** (PDF p. 794): logger, continuous monitoring, resource allocation, security.

**Tool:** Apache Airflow (or Amazon MWAA as managed Airflow), as in the AWS taxi-fare case study (PDF pp. 795–798).`,
    },
    {
      title: "Orchestration vs choreography vs automation",
      marks: 5,
      question: "Differentiate orchestration from choreography and from automation, with examples. Why is orchestration preferred for data pipelines?",
      solution: `
### Model answer
**Analogy (PDF p. 763):** orchestration is an **orchestra with a conductor**; choreography is a **dance troupe** where each dancer reacts to the others.

| | Choreography | Orchestration |
|---|---|---|
| Control | Services call each other point-to-point | Central orchestrator invokes each service |
| Coupling | Tight; dependencies complicated | Loose; clear domain boundaries |
| Debugging/testing | Hard; fault tolerance complex | Easier; tests confined to domains |

| | Automation | Orchestration |
|---|---|---|
| Scope | One repetitive task | Many tasks across systems and teams |
| Complexity | Simple rules | Interdependent processes |
| Flexibility | Rigid | Adaptable |
| Integration | One application | Organisation-wide |

**Example (PDF p. 802):** automation resets a password; orchestration runs the whole access request: verify permissions → update directory → notify approver → confirm.

\`\`\`flow
Orchestrator -> Extract job -> Transform job -> Load job -> Quality check -> Report
\`\`\`

**Why orchestration for data pipelines:** pipelines have many **dependencies**, need **retries, SLAs and audit logs**, must stop bad data (quality gates), and must be observable end to end. A central controller gives one place to see state, re-run failed steps and enforce order, giving **efficiency, reliability, scalability, flexibility and monitoring** (PDF p. 757).`,
    },
    {
      title: "Idempotency and atomicity in pipelines",
      marks: 5,
      question: "Explain idempotency and atomicity with examples. Why are they called the ‘golden rule’ for orchestrated pipelines, and list other best practices for DAG design.",
      solution: `
### Model answer
**Idempotent** (PDF pp. 811, 817): running a task many times has the **same effect as running it once**. A light switch set to ON is idempotent; “increase volume by 1” is not.
*Pipeline example:* a daily load that **overwrites** the partition for 2025-03-01 is idempotent; one that **appends** rows creates duplicates every time it is retried.

**Atomic** (PDF pp. 812, 818): a task **either completes fully or fails completely**.
*Example:* moving a file from staging to processed: **copy first, delete only after the copy succeeds**. Deleting first risks losing the file forever.

**Why the golden rule:** pipelines fail (network timeouts), and orchestrators **retry** automatically. Idempotent + atomic tasks make retries and re-runs **safe**: no duplicates, no corrupted state, faster recovery, no data loss.

\`\`\`flow
Task fails midway -> Orchestrator retries -> Atomic: no partial output left -> Idempotent: same final result -> Downstream continues safely
\`\`\`

**Other best practices (PDF pp. 809–823):** separate Extract/Transform/Load tasks; **modular, single-purpose DAGs**; descriptive task names; **TaskGroups**; no hard-coded values (variables, connections, templates); avoid casual \`all_done\` trigger rules; informative logs; actionable alerts (\`on_failure_callback\` with DAG/task ID and log URL); DAGs in Git with pytest unit tests and CI checks.`,
    },
    {
      title: "Orchestration as the backbone of DataOps",
      marks: 5,
      question: "How does workflow orchestration enable DataOps practices such as CI/CD, automation and observability? Illustrate with a nightly ETL example.",
      solution: `
### Model answer
**Orchestration is the bridge (PDF p. 800):** **CI/CD** defines *what should change* (code in Git, tests, deployment); **orchestration** (DAGs, schedules, triggers, dependencies, retries, SLAs, state and metadata) turns it into runs; **automation** *runs things reliably*; **observability** tells *what happened and why*.

\`\`\`flow
Git commit to DAG -> CI: lint, tests -> Deploy DAG -> Scheduler triggers nightly ETL -> Extract -> Transform -> Quality gate -> Load warehouse -> Logs, lineage, metrics -> Dashboards and alerts
\`\`\`

- **CI/CD for data (PDF pp. 803–804):** organisations run hundreds of pipelines across edge, on-premises and multiple clouds; the orchestrator triggers jobs, enforces dependencies, tracks what has run and what remains, and keeps audit traces.
- **Automation (PDF pp. 801–802):** chains automated tasks through shared triggers and data so the process runs end to end.
- **Observability (PDF pp. 805–806):** for a multi-hour nightly ETL, traditional monitoring only says each service is up; orchestration observability follows the whole run, distinguishes a **retried transient error** from a **halting error**, enables **root-cause analysis**, **proactive alerts** before SLA breaches, and **quality gates** that stop bad data moving downstream.

**Result:** faster, safer changes; fewer data incidents; auditable runs.`,
    },
    {
      title: "🎯 Topic 6 model answer: DAG for ingest → process → train, and benefits of DAGs",
      marks: 5,
      question: "Task A: ingest data. Task B: process the ingested data. Task C: train a model on the processed data. Construct the DAG and explain the benefits of DAGs to manage and automate such workflows.",
      solution: `### What the examiner wants
State the assumption for Task C, draw the DAG with a trigger and failure path, define DAG, name the components, then the benefits.
### Model answer
**Assumption:** Task C = model training (as in the PDF's workflow, pp. 792–793). If C is instead *load to warehouse/feature store*, the DAG is the same shape.

\`\`\`flow
Schedule or sensor -> A: Ingest data -> B: Process: validate, clean, transform -> C: Train model -> Evaluate and deploy if better
B: Process: validate, clean, transform -> On validation failure: alert and stop
\`\`\`

**DAG** (PDF pp. 772–774): **directed**, so tasks are upstream/downstream with a clear flow; **acyclic**, so there are no circular dependencies and the run always ends. Nodes are tasks; edges are dependencies (A → B → C).

**Components** (PDF pp. 775–779):
- tasks/operators;
- a **sensor** waits for the new file;
- the **scheduler** triggers a task when its dependencies are complete;
- the **executor** runs it;
- **logging**, **SLAs** and **retries**.

**Design rules** (PDF pp. 811–812, 821):
- each task is **atomic** and **idempotent**, so a retried task gives the same result;
- B runs only on A's success (all_success).

**Benefits.**
1. **Correct order and automation:** no human runs the scripts; triggers and dependencies handle it (PDF p. 801).
2. **Parallelism:** independent ingestions run together, so the run is shorter (e.g. 105 vs 160 min).
3. **Failure handling:** retries for transient errors, stop and alert on bad data, re-run only the failed task (PDF pp. 779, 793).
4. **Observability:** logs, SLAs, saved state, end-to-end visibility and root-cause analysis (PDF pp. 781, 805–806).
5. **Reproducibility and CI/CD:** DAGs in version control and tested (PDF p. 815).

**Trade-off.** An orchestrator must be run and maintained, and DAGs should stay focused and single-purpose (PDF p. 819).`,
    },
  ],

  quiz: [
    { q: "Which is NOT one of the four problems of manual pipelines listed in the lecture?", options: ["Dependencies", "Compliance gaps", "Error recovery", "Too many dashboards"], answer: 3, why: "Time, dependencies, compliance, error recovery (PDF p. 755)." },
    { q: "A central controller invoking each service and collecting replies is:", options: ["Choreography", "Orchestration", "Automation", "Replication"], answer: 1, why: "PDF p. 764." },
    { q: "Resetting a user's password automatically is an example of:", options: ["Orchestration", "Automation", "Choreography", "Lineage"], answer: 1, why: "A single repetitive task (PDF p. 802)." },
    { q: "Why must a pipeline graph be acyclic?", options: ["To run faster", "Otherwise it could loop forever and never finish", "To use less memory", "Because tasks can't run in parallel"], answer: 1, why: "PDF p. 774." },
    { q: "In Airflow, a task that only waits for a file to arrive is a:", options: ["Executor", "Sensor", "Scheduler", "TaskGroup"], answer: 1, why: "PDF p. 776." },
    { q: "Which component triggers task instances once their dependencies are complete?", options: ["Executor", "Scheduler", "Operator", "Logger"], answer: 1, why: "PDF p. 778." },
    { q: "Which tool emphasises type-safe pipelines, data quality and lineage?", options: ["Dagster", "Argo", "Luigi", "Oozie"], answer: 0, why: "PDF p. 787." },
    { q: "A container-native workflow engine running on Kubernetes is:", options: ["Airflow", "Argo Workflows", "Prefect", "Dagster"], answer: 1, why: "PDF p. 788." },
    { q: "Which is the ‘golden rule’ for reliable Airflow tasks?", options: ["Use all_done everywhere", "Make tasks idempotent and atomic", "Put everything in one DAG", "Hard-code paths"], answer: 1, why: "PDF pp. 817–818." },
    { q: "Moving a file atomically means:", options: ["Delete from staging, then copy", "Copy to processed, then delete from staging only if the copy succeeded", "Copy twice", "Rename randomly"], answer: 1, why: "PDF p. 818." },
    { q: "Why is a casual `all_done` trigger rule dangerous?", options: ["It never runs", "A cleanup task may run and delete data even after a failure", "It slows the scheduler", "It disables retries"], answer: 1, why: "PDF p. 821." },
    { q: "In the lecture's workflow, what happens if validation fails?", options: ["Training continues", "An alert is sent and execution stops", "Data is deleted", "The model is deployed anyway"], answer: 1, why: "PDF pp. 792–793." },
    { topic: "Topic 6", type: "num", q: "A1 30, A2 25, A3 45 min run in parallel, then B 20, then C 40. Minimum end-to-end time (min)?", answer: 105, tol: 0.01, why: "max(30, 25, 45) + 20 + 40 = 105." },
    { topic: "Topic 6", type: "num", q: "QP Q6 DAG: minimum end-to-end time with unlimited workers (min)?", answer: 115, tol: 0.01, why: "Critical path C → F → G → H → I → J = 115." },
    { topic: "Topic 6", q: "Adding 'D depends on H' when H depends (via G) on D creates…", options: ["a faster DAG", "a cycle, so the DAG is rejected", "a sensor", "an idempotent task"], answer: 1, why: "DAGs must be acyclic (PDF p. 773).", wrong: ["No.", null, "No.", "No."] },
    { topic: "Topic 6", type: "num", q: "QP Q5: rows present for the failed day after the retried append?", answer: 3200000, tol: 1, why: "1,200,000 + 2,000,000." },
  ],
};
