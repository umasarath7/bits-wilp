// DMML — Lecture 7: Data Collection & Ingestion
// Source: CourseFiles/DMML/L7-Data  Collection and Ingestion.pptx (91 slides)
// Teaching style: "Lesson N: Why …?" — the why first, a running example, real-world cases, glossary at the end.

export default {
  title: "Data Collection & Ingestion",
  source: "Consolidated exam PDF (Final Curated Watermark DMML.pdf) pp. 443–535 · all page numbers on this page are PDF pages",
  overview:
    "Every ML system starts by **getting data in**. This lecture asks: **why** must you understand your data sources before building anything? **How** can sources be classified, and **what** kinds of source systems exist (databases of many flavours, APIs, webhooks, queues, event streams)? **What** is ingestion, and **why** is it the part of data engineering that breaks most often? **How** do we keep it trustworthy (data contracts, lineage, governance)? And **what** are the specific headaches of batch and streaming ingestion? This lecture **wasn't examined last time**, so it's a strong candidate this time. Running example: Netflix's recommendation system, which the slides use as an exercise.",

  summary: [
    {
      id: "netflix",
      heading: "Lesson 1: Why must you understand your data sources first?",
      slides: "446–449",
      blocks: [
        {
          type: "p",
          text: "Think about what Netflix needs to recommend your next show: what you've rated, what you watched and for how long, what's popular, details about every title, what you searched for, maybe what your friends like. Each of these comes from a **different source**, arrives in a **different way**, and needs **different handling**. The slides turn this into an exercise: classify each source along **four dimensions**:",
        },
        {
          type: "list",
          items: [
            "**Consumption:** is it used in **batch** (periodically) or **real-time** (as it happens)?",
            "**Type:** **structured**, **semi-structured** or **unstructured**?",
            "**Raw or derived:** collected directly, or **computed** from other data?",
            "**Internal or external:** produced by Netflix, or obtained from outside?",
          ],
        },
        {
          type: "table",
          caption: "The Netflix exercise (PDF pp. 446–448)",
          head: ["Data", "Consumption", "Type", "Raw/Derived", "Source"],
          rows: [
            ["Billions of member ratings (+1 million a day)", "Batch", "Structured", "Raw", "Internal"],
            ["Popularity metrics (hourly/daily/weekly, by cluster)", "Batch", "Structured", "**Derived**", "Internal"],
            ["Stream data (duration, time, device, day)", "**Real-time**", "Semi-structured", "Raw", "Internal"],
            ["Titles added to queues daily", "Batch", "Structured", "Raw", "Internal"],
            ["Title metadata (director, actors, genre, reviews)", "Batch", "Structured + semi", "Raw", "Internal + external"],
            ["Social data of users and friends", "Batch", "Semi-structured", "Raw", "External"],
            ["Search text", "Batch", "**Unstructured**", "Raw", "Internal"],
            ["Box office, critic reviews", "Batch", "Structured + semi", "Raw", "External"],
            ["Demographics, culture, language, time", "Batch", "Structured", "Derived", "Internal + external"],
          ],
        },
        {
          type: "p",
          text: "**Why bother? (PDF p. 449).** Sources differ in their characteristics and **access patterns**, serve different purposes, and need **different processing**. Real-time viewing data needs a streaming path; external critic reviews need an API and legal checks; derived popularity metrics need a scheduled job. Knowing the sources is what lets you **access and process the data efficiently**.",
        },
      ],
    },
    {
      id: "sources",
      heading: "Lesson 2: How can data sources be categorised?",
      slides: "450–460",
      blocks: [
        {
          type: "p",
          text: "Beyond the Netflix dimensions, the slides give four more ways to classify a source. Each one tells you something practical about how to handle it.",
        },
        {
          type: "p",
          text: "**1. By how it was created (PDF pp. 451–452).** **Analog** data (speech, video, handwriting) is transient: it disappears unless captured. **Analog + digital:** a voice assistant converts your speech into text. **Direct digital creation:** a transaction born digital, like a UPI payment.",
        },
        {
          type: "p",
          text: "**2. By whose customers it describes (PDF pp. 453–455):**",
        },
        {
          type: "list",
          items: [
            "**First-party data:** about **your own customers** (their purchase history, feedback). *Netflix: your viewing history.*",
            "**Second-party data:** another company's customer data, **shared with you** under an agreement. *MakeMyTrip sharing booking patterns with a hotel chain.*",
            "**Third-party data:** about **the general public**, not your customers (traffic patterns, festival behaviour, census data).",
          ],
        },
        {
          type: "p",
          text: "**3. By who creates it (PDF pp. 456–459)**, which is very practical because it predicts how dirty the data will be:",
        },
        {
          type: "table",
          head: ["Created by", "Examples", "What to expect", "How to handle it"],
          rows: [
            ["**Users (user-entered)**", "Names, reviews, images, uploads", "**Often malformed**: absurdly long or short names (‘Llanfairpwll…gogogoch’, ‘Lb’), text in number fields, wrong file formats", "Heavy validation; process quickly (users expect instant feedback)"],
            ["**Systems (system-generated)**", "Logs of memory, instances, job results", "Rarely malformed, but **volume grows fast** and the useful signal gets lost in noise", "Process periodically; keep only while useful; use cheap storage"],
            ["**Systems recording users' behaviour**", "Clicks, scrolls, zooms, ignored pop-ups, location", "Extremely valuable for ML, and **subject to privacy regulation**", "Consent, anonymisation, retention limits (Lecture 2)"],
          ],
        },
        {
          type: "p",
          text: "**4. By format (PDF p. 460):** structured, semi-structured or unstructured (Lecture 1).",
        },
      ],
    },
    {
      id: "systems",
      heading: "Lesson 3: What kinds of database do we ingest from?",
      slides: "461–473",
      blocks: [
        {
          type: "p",
          text: "ML systems usually sit **downstream** of other systems (PDF p. 461): their inputs are the outputs of apps, databases and services built for other purposes. So you must understand the systems you're pulling from, because each has its own strengths and quirks.",
        },
        {
          type: "table",
          head: ["System", "What it's like", "What it means for ingestion", "Examples"],
          rows: [
            ["**Relational (RDBMS / SQL)**", "Tables linked by primary/foreign keys; **ACID** guarantees; normalised; rows stored together", "Ideal for rapidly changing application state. The challenge is capturing **history**: a row shows only the current value", "PostgreSQL, MySQL, Oracle"],
            ["**Key-value**", "Like a hash map, but scalable: in-memory caches (sessions) or durable, replicated stores", "Great for current state (a user's cart); not for analytics queries", "Redis, DynamoDB"],
            ["**Document**", "Nested JSON documents in collections, retrieved by key", "**Flexible schema: a blessing and a curse** (inconsistent, bloated records). **No joins** (data duplicated), often **eventually consistent**, analytics needs full scans", "MongoDB"],
            ["**Wide-column**", "Huge write rates, petabyte scale, millions of requests per second, under 10 ms latency; only **one index (the row key)**", "No complex queries; extract with scans or CDC for analytics", "Cassandra, Bigtable, DynamoDB (e-commerce, fintech, ad tech, IoT)"],
            ["**Search**", "Fast retrieval by meaning and structure: **text search** (exact, fuzzy, semantic) and **log analysis** (anomalies, monitoring, security)", "A source of logs and search behaviour", "Elasticsearch, Solr/Lucene, Algolia"],
            ["**Time-series**", "Values ordered by time: **measurement** (regular sensor readings) or **event-based** (irregular); fast writes buffered in memory; a timestamp and a few fields", "Good for operational analytics, not BI; few joins", "InfluxDB, Druid; stock ticks, IoT, weather"],
          ],
        },
      ],
    },
    {
      id: "apis",
      heading: "Lesson 4: Beyond databases: APIs, webhooks, sharing, queues and streams",
      slides: "474–485",
      blocks: [
        {
          type: "table",
          head: ["Source", "How it works", "Example"],
          rows: [
            ["**REST APIs**", "Stateless HTTP calls; the abstraction ranges from a thin wrapper to a full analytics API", "IRCTC's PNR-status API used by many travel sites"],
            ["**Client libraries / connectors**", "Ready-made code that removes boilerplate; off-the-shelf SaaS connectors; frameworks for building custom ones", "Fivetran/Airbyte connectors"],
            ["**GraphQL**", "Created at Facebook: fetch **several data models in one request**, with a JSON-shaped response exactly as asked", "One call for a user, their orders and their reviews"],
            ["**Webhooks** (reverse APIs)", "Instead of you asking repeatedly, **the provider calls your HTTP endpoint** when an event happens", "A payment gateway notifying you that a payment succeeded"],
            ["**RPC / gRPC**", "Google, 2015: Protocol Buffers over HTTP/2; efficient two-way exchange (saves CPU, battery, bandwidth); stricter than REST", "Internal microservices"],
            ["**Data sharing platforms**", "Multi-tenant cloud platforms with fine-grained sharing (row, column, sensitive-field filters); **data marketplaces**. Enables decentralised patterns such as **data mesh**", "Snowflake/BigQuery sharing"],
            ["**Third-party data**", "data.gov.in, US Bureau of Labor Statistics, NASA, Facebook for advertisers; accessed via APIs, cloud sharing or downloads. Data is **sticky**: once integrated, it creates a flywheel of adoption", "Enriching customers with public data"],
            ["**Message queues**", "Small messages sent asynchronously via **publish/subscribe**; the subscriber **acknowledges** and the message is **removed**. Decouples microservices, buffers load spikes, durable through replication", "RabbitMQ, SQS"],
            ["**Event-streaming platforms**", "An **ordered log** of records **kept for a while** (retention) that can be **replayed**", "Kafka, Kinesis, Pub/Sub"],
          ],
        },
        {
          type: "p",
          text: "**Topics and partitions (PDF pp. 483–485).** In an event-streaming platform, a **topic** is a named stream of related events (e.g. “video-plays”), with zero or more producers and consumers. A topic is split into **partitions**, like the **lanes of a freeway**: more lanes means more events processed in parallel. Each event has a **partition key** (e.g. user-id), and events with the same key always go to the same partition, so one user's events stay in order.",
        },
        { type: "diagram", name: "d7-partitions" },
        {
          type: "callout",
          kind: "idea",
          title: "Queue vs stream in one line",
          text: "A **queue** delivers a message and **forgets it** once acknowledged. A **stream** **keeps an ordered log** you can replay: it's a history, not just a mailbox.",
        },
        { type: "diagram", name: "d7-queuestream" },
      ],
    },
    {
      id: "ingest",
      heading: "Lesson 5: What is ingestion, and why does it break so often?",
      slides: "486–493",
      blocks: [
        {
          type: "callout",
          kind: "formula",
          title: "Definition",
          text: "**Data ingestion** moves data from a **source** into a **landing area** (often object storage) where it can be queried and analysed: *consume from the origin → clean it a little → write it to the destination.*",
        },
        {
          type: "p",
          text: "**Why it matters (PDF pp. 487–488):** ingestion **helps teams go fast**. It has a narrow scope, supports agility, and gives analysts and scientists **self-service** access. Examples: Salesforce → data warehouse → Tableau dashboards; a Twitter feed → real-time sentiment analysis; collecting data for ML training.",
        },
        {
          type: "table",
          caption: "Why ingestion is hard (PDF pp. 489–490)",
          head: ["Challenge", "What happens"],
          rows: [
            ["**Complexity takes time**", "Building a pipeline from scratch for every new source or request slows the team down"],
            ["**Change takes time**", "Each change to a target costs 10–20 hours; about **90% of engineering time goes on maintenance and break-fix**, mostly caused by **data drift** (sources changing without warning)"],
            ["**Maintenance and rework**", "Constant troubleshooting leaves no time for new work"],
          ],
        },
        {
          type: "table",
          caption: "Four ways to build ingestion (PDF pp. 491–492)",
          head: ["Approach", "Trade-off"],
          rows: [
            ["**Hand coding**", "Maximum control, but lots of work and rework"],
            ["**Single-purpose tools**", "Drag-and-drop with prebuilt connectors, quick to start; cumbersome to manage many, hard to share"],
            ["**Data integration platforms**", "Features for every step; need specialist developers; slow to adapt"],
            ["**DataOps approach**", "Agile + automation; abstracts the *how* so engineers focus on the *what* and on business needs"],
          ],
        },
        {
          type: "p",
          text: "**Typical sources (PDF p. 493):** Kafka, JDBC databases, Oracle CDC, HTTP clients, HDFS. **Typical destinations:** Kafka, JDBC databases, Snowflake, Amazon S3, Databricks. Ingestion is also central to **cloud migration**: moving on-prem silos into cloud lakes and warehouses. The more of the “what-ifs” are automated, the better.",
        },
        {
          type: "callout",
          kind: "exam",
          title: "Sure-shot topic 1: Data from different sources. How do you implement an ingestion pipeline to move it from the source?",
          text: `**1. What the question is really asking.** Several *different* sources (databases, APIs, files, event streams) must land in one place **reliably**. The examiner wants: the **pipeline stages** (a diagram), the **right ingestion method for each source** (batch, stream or CDC), and **how you keep it reliable** (contracts, validation, replay, dead-letter queue). In this QP's style, also expect a **numerical** on volume, throughput or freshness.`,
        },
        {
          type: "table",
          caption: "2. Core concepts from the PDF (open these pages)",
          head: ["Concept", "What the PDF says", "PDF p."],
          rows: [
            ["Data ingestion", "Moving data from a source into a landing area or object store; a simple pipeline *consumes* from the origin, *cleans it up a bit*, *writes to a destination*", "488–489"],
            ["Source systems", "SQL databases; NoSQL (key-value, document, wide-column, search, time-series); APIs; data sharing; 3rd-party data; message queues & event streaming", "461–485"],
            ["Components", "Sources (Kafka, JDBC, Oracle CDC, HTTP clients, HDFS) → destinations (Kafka, JDBC, Snowflake, S3, Databricks)", "493"],
            ["Pipeline architecture", "Components, ETL vs ELT, batch, stream, CDC", "198–205"],
            ["Engineering considerations", "Use case, reusability, lineage, freshness, volume, format, quality, risks, velocity", "499–500"],
            ["Batch patterns", "Time- vs size-based batches; full snapshot vs differential; avoid many small inserts", "502–505"],
            ["Stream patterns", "Schema evolution, late data (cut-off), out-of-order / at-least-once, replay, message size, TTL, dead-letter queue, push vs pull", "508–517"],
            ["Ways to ingest", "Direct DB (ODBC/JDBC), CDC (batch, continuous, log-based), APIs, queues/streams, object storage, file export, SFTP/SCP, webhooks", "518–533"],
            ["Trust at ingestion", "Data contract, data lineage, data governance", "494–497"],
          ],
        },
        {
          type: "p",
          text: "**3. Step-by-step architecture (draw this).**\n```flow\nSources: core DB, SaaS API, partner files, app events -> Connectors: CDC, API pull, SFTP, Kafka -> Landing zone: raw object storage -> Validate against data contract -> Standardise and deduplicate -> Load: warehouse or lakehouse and feature store -> Monitor freshness, volume, lineage\nValidate against data contract -> Dead-letter queue and alert\n```\n1. **Catalogue the sources** by creation, location and creator (PDF pp. 452–459) and agree a **data contract** with each owner: what, full or incremental, how often, who to call (PDF p. 495).\n2. **Pick the method per source:** log-based **CDC** for a transactional DB (PDF p. 523), **API** pull for SaaS, **SFTP/file** for partners (PDF p. 530), **event streaming** for app/IoT events (PDF p. 526).\n3. **Land raw data first** in object storage, so you can always re-process it (ELT, PDF pp. 200–201, 527).\n4. **Validate before loading:** schema, nulls, ranges, freshness (pre-ingestion validation, PDF pp. 650–651). Send bad records to a **dead-letter queue** (PDF p. 516).\n5. **Handle stream issues:** a late-data cut-off (PDF p. 510), dedup for at-least-once delivery (PDF p. 511), and retention so you can **replay** (PDF pp. 512, 514).\n6. **Load in bulk, not row by row** (PDF p. 505), and record **lineage** for every hop (PDF p. 496).",
        },
        {
          type: "callout",
          kind: "example",
          title: "4. Applied to a scenario: a bank's credit-risk platform",
          text: "| Source | Method | Batch or stream | Why (PDF) |\n|---|---|---|---|\n| Core banking DB (accounts, payments) | Log-based CDC → Kafka | Stream (near real time) | Captures every change without loading the DB (pp. 522–524) |\n| Credit-bureau partner | Daily file over SFTP | Batch, time-based | Partners exchange files via SFTP (p. 530) |\n| CRM (SaaS) | API connector | Batch, differential | Only changed records since the last read (p. 504) |\n| Mobile-app events | Event streaming | Stream | High velocity; replay needed (pp. 484–485, 512) |\n\nAll four land raw in object storage, pass contract checks, then a conformed customer table is built (see QP Q1 below for the matching step).",
        },
        {
          type: "table",
          caption: "5. Impact, benefits and trade-offs",
          head: ["Aspect", "Effect of a well-built ingestion pipeline", "Trade-off / risk"],
          rows: [
            ["Reliability", "Raw landing + replay + dead-letter queue → no silent data loss (PDF pp. 512, 516)", "Retention costs storage; DLQ needs an owner"],
            ["Freshness", "Streaming/CDC gives seconds-to-minutes latency (PDF p. 1146)", "Streaming costs more to build and run; batch wins on affordability (PDF p. 1147)"],
            ["Scalability", "Partitioned streams and object storage grow with volume (PDF pp. 485, 527)", "More partitions → more consumers to manage"],
            ["Quality and trust", "Contracts + validation stop bad data propagating (PDF p. 497)", "Contracts must be versioned and maintained"],
            ["Agility", "Narrow, reusable pipelines let teams move fast (PDF p. 489)", "Many small pipelines need orchestration (L10)"],
          ],
        },
        {
          type: "callout",
          kind: "exam",
          title: "6. Model answer outline (QP pattern: 3 + 2 marks)",
          text: "**(a) 3 marks:** the diagram above (1) + a table of each source → method → batch/stream with one reason each (1) + the numerical asked, e.g. volume, MB/s, partitions or freshness, with units (1).\n**(b) 2 marks:** two reliability problems with their fixes, e.g. late/duplicate events → cut-off + dedup; schema change → contract + schema registry; bad records → dead-letter queue. Or the batch-vs-stream decision justified by latency and cost (PDF pp. 1146–1147).",
        },
        {
          type: "callout",
          kind: "remember",
          title: "7. Quick reference: open during the exam",
          text: "**Ingestion definition** p. 489 · **components** p. 493 · **considerations** pp. 499–500 · **batch** pp. 502–507 · **stream** pp. 508–517 · **ways to ingest** pp. 518–533 · **CDC** pp. 522–524 · **contract/lineage/governance** pp. 495–497 · **pipeline architecture, ETL/ELT** (L4) pp. 198–205 · **batch vs stream** (L13) pp. 1143–1148.\n🧮 **Numericals for this topic:** ✍️ Solved Questions → *T1-N1* (multi-source volume & partitions), *T1-N2* (snapshot vs CDC), *T1-N3* (replay & retention), *QP Q1* (matching sources to one customer). QP Q2 is solved on the L13 page and QP Q4 on the L3 page.",
        },
      ],
    },
    {
      id: "contract",
      heading: "Lesson 6: How do we keep ingestion trustworthy? Contracts, lineage, governance",
      slides: "494–501",
      blocks: [
        {
          type: "p",
          text: "Remember the Lecture 4 story: the payments team renamed a column and every dashboard broke silently. The fix isn't more heroics; it's **agreements and visibility**.",
        },
        {
          type: "p",
          text: "**Data contract (PDF pp. 494–495).** A written agreement between the **owner of the source system** and the **team ingesting from it**, stating: **what** data will be provided; **how** (full extract or incremental); **how often**; and **who** the contacts are on both sides. Keep it in a well-known place (a GitHub repository, internal docs), ideally in a standard, machine-readable format so it can be checked automatically. *Netflix example:* the playback team promises the “video-plays” events will always contain user-id, title-id, start time and duration, with 7 days' notice before any change.",
        },
        {
          type: "p",
          text: "**Data lineage (PDF p. 496).** Documentation and visualisation of **data's journey**: where it originated, how it was transformed through pipelines, and where it's served (dashboards, reports, models). Building it means identifying data assets, tracking them from their sources, documenting the sources, mapping the paths, and pinpointing where the data is consumed. When a number looks wrong, lineage tells you where to look.",
        },
        {
          type: "p",
          text: "**Data governance at ingestion (PDF p. 497).** Governance is the discipline of ensuring data **quality, security and availability**, through policies, standards and procedures covering collection, ownership, storage, processing and use. At the ingestion stage it **stops bad data from spreading** downstream, ensures **compliance** with regulations (GDPR, HIPAA, PCI-DSS, India's DPDPA, rules for PII), and builds **traceability and trust** in the source.",
        },
        {
          type: "table",
          caption: "Questions to ask before ingesting anything (PDF pp. 498–501)",
          head: ["Consideration", "Question"],
          rows: [
            ["Use case", "What is this data for?"],
            ["Reusability", "Can we reuse existing data and avoid ingesting several versions of the same dataset?"],
            ["Lineage", "Where is the data going?"],
            ["Freshness", "How often must it be refreshed from the source?"],
            ["Volume", "How much data do we expect?"],
            ["Format", "What format, and can downstream storage and transformation handle it?"],
            ["Quality", "Is it good enough to use immediately downstream?"],
            ["Risks", "What post-processing is needed? What quality risks exist?"],
            ["Velocity", "Does streaming data need processing in flight?"],
          ],
        },
        {
          type: "callout",
          kind: "exam",
          title: "Sure-shot topic 2: Explainable AI for a financial institution: integrate data lineage and data contracts. Impact on transparency and accountability",
          text: `**1. What the question is really asking.** A bank's model (credit scoring, fraud) must be able to answer **"why did the model decide this?"** for a customer, an auditor or a regulator. That answer depends on knowing **exactly which data** the model saw and **who is responsible** for it. Show how **data contracts** (agreements about incoming data) and **data lineage** (the record of data's journey) supply that, and explain the effect on **transparency** (can everyone see how a decision was made?) and **accountability** (is someone answerable for each part?).`,
        },
        {
          type: "callout",
          kind: "warn",
          title: "PDF coverage note",
          text: "The PDF has **no dedicated XAI lecture**. Explainability appears as requirements and mentions: model explainability as an algorithm-selection factor (p. 358), monitoring uses explainability (p. 375), **SHAP** measures each feature's contribution (p. 899), the offline feature store makes **feature governance possible for explainability and transparency** (p. 907), registry staging checks that a model **outputs explainable results and complies with regulation** (p. 1042), and in regulated industries **failure includes non-compliance with audit or explainability requirements** (p. 1364). Build the answer from **lineage, contracts, governance and validation**, which the PDF covers well.",
        },
        {
          type: "table",
          caption: "2. Core concepts from the PDF",
          head: ["Concept", "What the PDF says", "PDF p."],
          rows: [
            ["Data contract", "Written agreement between a source owner and the ingesting team: **what** data, **method** (full/incremental), **how often**, **who** (contacts); stored in a known place (GitHub); standardised so it can be checked programmatically", "495"],
            ["Data lineage", "Documentation and visualisation of data's journey: origin → transformations → where it surfaces in dashboards and reports", "496, 739"],
            ["How lineage works", "Collect metadata at each step into a **metadata repository**; update it for every process", "740"],
            ["Lineage for training data", "*“If you can't explain the data that trained the model, you can't trust the model.”* Track data origin & transformations, code & parameters, model artifacts", "746"],
            ["Lineage / traceability (quality dimension)", "Traceability = verifying accuracy and reliability **through an audit trail**; many regulations require documented lineage", "551"],
            ["Data governance", "Quality, security, availability; policies for collection, ownership, storage, use; regulatory compliance; **traceability and trust**", "497"],
            ["Model validation pillars (finance)", "Conceptual soundness, data quality (*log how missing values were treated*), process verification (*reproducibility tests*), outcomes (*fair-lending disparity checks*), monitoring, **governance: “who's accountable end-to-end?”, keep every decision traceable and auditable**", "960–964"],
            ["Tool that does both", "DataHub: catalog that can **track data lineage** and **establish data contracts**", "711"],
            ["Privacy pillars", "**Transparency** (people know how data is collected, used, shared) and **accountability** (organisations must demonstrate compliance)", "1252, 1255"],
          ],
        },
        {
          type: "p",
          text: "**3. Architecture: where contracts and lineage sit.**\n```flow\nSources: core banking, credit bureau, KYC -> Data contract check: schema, ranges, freshness, owner -> Raw and curated tables -> Feature store: versioned features with owners -> Training run: data and code versions logged -> Model registry: explainability and compliance check -> Decision plus reason codes -> Audit log\nData contract check: schema, ranges, freshness, owner -> Quarantine and notify contract owner\n```\n1. **Contracts at the door:** each source has a versioned contract with schema, allowed ranges, freshness and named owners. Data that breaks it is quarantined, never silently used (PDF pp. 495, 497).\n2. **Lineage at every hop:** each job writes metadata (inputs, outputs, code version, time) to the metadata repository (PDF pp. 740, 999–1000).\n3. **Versioned features:** the feature store keeps definitions, owners and versions (PDF pp. 907, 924–925, 931).\n4. **Training lineage:** the dataset version, feature versions, code and hyperparameters are logged per run (PDF pp. 744–746).\n5. **Registry gate:** before promotion, reviewers check fairness, explainable outputs and regulatory compliance (PDF p. 1042).\n6. **Per-decision explanation:** store the model version, feature values and top feature contributions (SHAP, PDF p. 899) with each decision.",
        },
        {
          type: "callout",
          kind: "example",
          title: "4. Applied: a loan application is declined, and the regulator asks why",
          text: "Follow the chain backwards:\n```flow\nDecision 0.32 above 0.30 threshold -> Model credit_risk v7 -> Top contributions: debt_to_income, missed_payments -> Feature debt_to_income v2: owner Risk team -> Source: bureau file, contract v1.4 -> Loaded 06:05, passed checks\n```\nEvery link is answerable from metadata: **transparency**. Every link has a named owner (contract contacts, feature owner, model approver): **accountability**. Without lineage, the bank could say *what* was decided but not *on which data*.",
        },
        {
          type: "table",
          caption: "5. Impact on transparency and accountability",
          head: ["", "Data contracts give…", "Data lineage gives…"],
          rows: [
            ["**Transparency**", "A clear, published definition of each input (meaning, units, refresh) so explanations use agreed terms", "End-to-end visibility from decision → features → source, so any number can be traced (PDF pp. 496, 999)"],
            ["**Accountability**", "Named source owners and an agreed SLA; a breach is attributable (PDF p. 495)", "An audit trail of who changed what and when (PDF pp. 551, 999), so faults can be pinned to a step"],
            ["**Regulatory compliance**", "Agreed data handling (PII fields, retention) written down (PDF p. 497)", "Documented lineage that regulators require (PDF p. 551); reproducible training sets (PDF p. 746)"],
            ["**Trust in explanations**", "Inputs are stable, so explanations are consistent over time", "Explanations can be **reproduced** later for the same model version"],
            ["**Costs / trade-offs**", "Contracts must be negotiated, versioned and maintained", "Metadata capture adds overhead and storage; lineage across many systems is complex (PDF p. 551)"],
          ],
        },
        {
          type: "callout",
          kind: "exam",
          title: "6. Model answer outline (3 + 2 marks)",
          text: "**(a) 3 marks:** the architecture diagram (1); what a **contract** contains and where it is enforced (1); what **lineage** records and how it supports explaining one decision (1).\n**(b) 2 marks:** impact on **transparency** (1) and **accountability** (1), each with one concrete example (e.g. regulator query answered from lineage; contract owner notified on breach). Add one cost/limitation if space allows.",
        },
        {
          type: "callout",
          kind: "remember",
          title: "7. Quick reference: open during the exam",
          text: "**Contract** p. 495 · **lineage** pp. 496, 739–740 · **governance** p. 497 · **lineage for training datasets** p. 746 · **traceability** p. 551 · **validation pillars (finance)** pp. 960–964 · **metadata & lineage** pp. 999–1001 · **DataHub** p. 711 · **SHAP** p. 899 · **feature governance** pp. 920–933 · **registry checks** p. 1042 · **transparency/accountability pillars** pp. 1252, 1255.\n🧮 **Numericals:** ✍️ Solved Questions → *T2-N1* (contract breach rate), *T2-N2* (lineage impact analysis), *T2-N3* (explaining one decision).",
        },
      ],
    },
    {
      id: "batch",
      heading: "Lesson 7: How does batch ingestion work?",
      slides: "502–507",
      blocks: [
        {
          type: "p",
          text: "**Batch ingestion** moves data in chunks. Four decisions shape it:",
        },
        {
          type: "list",
          items: [
            "**When to cut a batch.** **Time-interval:** e.g. every night, for daily warehouse reports. **Size-based:** cut a stream into objects once they reach a certain number of bytes or events, useful for writing to a lake.",
            "**How much to take.** **Full snapshot:** grab the entire current state every time; simple and very common. **Differential (incremental):** take only what changed since the last run; less network and storage, but you must track what changed.",
            "**Inserts and updates.** Columnar and batch-oriented stores perform **badly with many small operations**: single-row inserts and frequent small in-place updates are anti-patterns (each update may rewrite whole column files). Know your store: Druid and Pinot handle high insert rates; SingleStore handles hybrid OLTP + OLAP; BigQuery is poor at single-row SQL inserts but excellent through its **streaming buffer**.",
            "**Data migration.** Moving hundreds of terabytes or whole databases: there are **always schema differences**, so test on a sample first; move data in **bulk**, not row by row; use object storage as an intermediate stage; use migration tools. For petabytes to exabytes, the **AWS Snow family** physically ships storage devices.",
          ],
        },
      ],
    },
    {
      id: "stream",
      heading: "Lesson 8: What makes streaming ingestion tricky?",
      slides: "508–517",
      blocks: [
        {
          type: "p",
          text: "Streaming means ingesting events **as they happen**, continuously. That brings problems batch never has. Imagine Netflix's “video-plays” stream from millions of phones and TVs:",
        },
        {
          type: "table",
          head: ["Concern", "What goes wrong", "How to handle it"],
          rows: [
            ["**Schema evolution**", "Producers add or remove fields or change types, and consumers break", "A **schema registry** to version schemas; talk to upstream teams proactively"],
            ["**Late-arriving data**", "Events that happened at the same time arrive at different times (a phone on a train reconnects an hour later; the slides' example is a driver-monitoring camera whose frames lag)", "Set a **cut-off time (watermark)** after which late events for a window are no longer processed"],
            ["**Ordering and duplicates**", "Distributed platforms can deliver events **out of order** and **more than once** (**at-least-once** delivery); exactly-once is very hard. Think of getting the same bank SMS twice", "**Idempotent** consumers (processing twice has the same effect as once), de-duplication keys, ordering by event time"],
            ["**Replay**", "You need to reprocess a period of history, e.g. after fixing a bug", "Kafka, Kinesis and Pub/Sub keep data and allow replay; RabbitMQ deletes messages once consumed"],
            ["**Message size**", "Kinesis allows at most 1 MB; Kafka defaults to 1 MB (configurable to 20 MB+)", "Send a small pointer/notification and fetch the big payload via an API (adds delay)"],
            ["**TTL (time-to-live) / retention**", "How long unacknowledged events are kept: too short and they vanish before processing; too long and a backlog builds", "Pub/Sub up to 7 days; Kinesis up to 365 days; Kafka indefinitely (limited by disk)"],
            ["**Error handling**", "An event for a topic that doesn't exist, an oversized message, an expired TTL", "Route failures to a **dead-letter queue (DLQ)** so they don't block good events; diagnose and reprocess later"],
            ["**Push vs pull**", "**Pull:** consumers read and acknowledge (Kafka and Kinesis are pull-only; the usual default). **Push:** the service writes to a listener (Pub/Sub and RabbitMQ also support push)", "Add a small layer to emulate push on pull-only systems"],
          ],
        },
        { type: "diagram", name: "d7-late" },
      ],
    },
    {
      id: "ways",
      heading: "Lesson 9: All the practical ways to ingest data",
      slides: "518–533",
      blocks: [
        {
          type: "p",
          text: "Finally, the toolbox. You'll use several of these in any real project; pick by source type, volume, freshness needed and security.",
        },
        {
          type: "p",
          text: "**From databases.** A **direct connection (ODBC/JDBC)** uses a driver that translates a standard API into the database's own commands; pull with many small queries or one big one (JDBC is Java-based and very portable). **Change Data Capture (CDC)** captures changes instead of copying everything:",
        },
        {
          type: "table",
          head: ["CDC style", "How it works", "Watch out for"],
          rows: [
            ["**Batch CDC**", "Query rows whose `updated_at` is later than the last run", "**Misses intermediate changes**: if a row changed three times, you see only the last. Mitigate with an insert-only schema"],
            ["**Continuous / log-based CDC**", "Treat every write as an event: read the database's **binary log** and send each change to Kafka with **Debezium**", "Near real-time replication and analytics"],
            ["**Managed CDC**", "The cloud database triggers a serverless function or event stream for each change", "Vendor-specific"],
          ],
        },
        {
          type: "p",
          text: "CDC is not free: it uses the database's memory, disk, CPU and network. Run batch CDC off-hours or against a **read replica** so the production database isn't slowed.",
        },
        {
          type: "table",
          caption: "Other ways to ingest (PDF pp. 522–533)",
          head: ["Way", "Key points"],
          rows: [
            ["**APIs**", "There's no standard for data exchange: read the docs, talk to the owners, maintain the code. Trends: vendor client libraries, **connector platforms** (SaaS/open source), **data-sharing** platforms (BigQuery, Snowflake, Redshift, S3)"],
            ["**Message queues / event streams**", "Real-time ingestion from web, mobile and IoT; can be non-linear (publish → consume → republish)"],
            ["**Object storage**", "The best and most secure way to exchange files: multi-tenant, massive, **signed URLs** for temporary access"],
            ["**File export**", "Exports scan and load the transactional database, so run them at safe times, split by key range/partition, or use a read replica. Cloud warehouses can export straight to object storage"],
            ["**Shell and SSH**", "Shell scripts glue steps together (read DB → reserialise → upload → trigger load). SSH tunnels through a **bastion host** give secure database access; SCP copies files over SSH"],
            ["**SFTP / SCP**", "Still common for exchanging files with partners; needs careful security setup"],
            ["**Webhooks**", "The provider calls *your* endpoint. A typical build: AWS Lambda receives → Kinesis buffers → stream processing"],
            ["**Web interface / scraping**", "Manually downloading reports; scraping web pages is ethically and legally murky"],
            ["**Data sharing**", "Read-only access to a provider's dataset; you don't own it and can lose access"],
            ["**Transfer appliances**", "For 100 TB or more, physically ship a box of drives (AWS Snow family). Only for one-time migrations"],
          ],
        },
        {
          type: "callout",
          kind: "remember",
          title: "The whole lecture in seven lines",
          text: "1. Know your sources: classify by consumption (batch/real-time), type, raw vs derived, internal vs external (Netflix exercise).\n2. Also by creation (analog → digital), whose customers (1st/2nd/3rd party), creator (user-entered = messy; system logs = noisy; user behaviour = privacy-regulated), format.\n3. Source databases: relational, key-value, document (flexible schema: blessing and curse), wide-column (one row-key index), search, time-series. Plus REST, GraphQL, webhooks, gRPC, data sharing, third-party data, queues and streams (topics, partitions).\n4. Ingestion = consume → light clean → land. Hard because ~90% of time goes on break-fix from data drift. Hand code vs tools vs platforms vs DataOps.\n5. Trust: **data contracts** (what, how, how often, who), **lineage**, **governance** (quality, security, compliance). Ask about use, reuse, freshness, volume, format, quality, risk, velocity.\n6. Batch: time vs size cut-offs; full snapshot vs incremental; avoid small inserts/updates in columnar stores; migrations in bulk.\n7. Streaming: schema evolution (registry), late data (watermarks), duplicates/order (idempotency), replay, size, TTL, dead-letter queues, push vs pull. CDC batch vs log-based (Debezium); use read replicas.",
        },
      ],
    },
  ],

  recap: [
    {
      "type": "callout",
      "kind": "idea",
      "title": "In one line",
      "text": "Know each source before ingesting it; then guard the front door with contracts and checks."
    },
    {
      "type": "list",
      "items": [
        "Classify sources: batch/real-time · structured/semi/unstructured · raw/derived · internal/external (**Netflix**).",
        "1st / 2nd / 3rd-party data · user-entered (messy) vs system logs (noisy) vs user behaviour (privacy).",
        "Sources: relational, key-value, document, wide-column, search, time-series; REST, GraphQL, **webhooks**, gRPC, sharing, queues, streams."
      ]
    },
    {
      "type": "diagram",
      "name": "d7-queuestream",
      "caption": "Queue forgets; stream keeps and replays."
    },
    {
      "type": "diagram",
      "name": "d7-partitions",
      "caption": "Same key → same partition → order kept."
    },
    {
      "type": "list",
      "items": [
        "Ingestion = consume → light clean → land. ~90% of time goes on break-fix from **data drift**.",
        "**Data contract** = what · how · how often · who. Plus **lineage** and **governance** (GDPR, DPDPA…).",
        "Batch: time vs size cut · full snapshot vs incremental · bulk migration."
      ]
    },
    {
      "type": "diagram",
      "name": "d7-late",
      "caption": "Events past the watermark are dropped."
    },
    {
      "type": "table",
      "head": [
        "Streaming concern",
        "Fix"
      ],
      "rows": [
        [
          "schema evolution",
          "schema registry"
        ],
        [
          "late data",
          "watermark cut-off"
        ],
        [
          "duplicates / order",
          "idempotent consumers"
        ],
        [
          "reprocess",
          "replay"
        ],
        [
          "bad events",
          "dead-letter queue"
        ],
        [
          "big messages",
          "send a pointer"
        ]
      ]
    },
    {
      "type": "callout",
      "kind": "exam",
      "title": "Exam hook",
      "text": "Not asked last time, so likely: streaming concerns + fixes, CDC (batch vs log-based, read replica), data contracts."
    }
  ],

  glossary: [
    ["Batch / real-time consumption", "—", "Data used periodically / as it happens"],
    ["Raw / derived data", "—", "Collected directly / computed from other data"],
    ["First / second / third-party data", "—", "Your customers / a partner's customers shared with you / the general public"],
    ["User-entered / system-generated data", "—", "Typed or uploaded by people / produced by machines (logs)"],
    ["Downstream", "—", "Consuming the outputs of other systems"],
    ["RDBMS", "Relational DataBase Management System", "Tables, keys, SQL, ACID"],
    ["ACID", "Atomicity, Consistency, Isolation, Durability", "Reliable transaction guarantees"],
    ["Wide-column database", "—", "Massive write throughput with a single row-key index (Cassandra)"],
    ["Eventual consistency", "—", "Copies catch up after a short delay"],
    ["Time-series database", "—", "Stores values ordered by time (InfluxDB)"],
    ["REST API", "Representational State Transfer Application Programming Interface", "Stateless HTTP interface"],
    ["GraphQL", "—", "API query language: several data models in one request"],
    ["Webhook", "Reverse API", "The provider calls your endpoint when an event happens"],
    ["gRPC", "Google Remote Procedure Call", "Fast binary RPC over HTTP/2"],
    ["Data marketplace", "—", "A platform for buying, selling or sharing datasets"],
    ["Publish/subscribe (pub/sub)", "—", "Producers publish to a topic; subscribers receive"],
    ["Acknowledgement", "—", "The consumer confirming it processed a message"],
    ["Event streaming", "—", "An ordered, retained, replayable log of events"],
    ["Topic / partition / partition key", "—", "Named stream / parallel lane / field deciding the lane"],
    ["Data ingestion", "—", "Moving data from sources into a landing area"],
    ["Landing area", "—", "Where ingested data first arrives (often object storage)"],
    ["Data drift (sources)", "—", "Unannounced changes in source data that break pipelines"],
    ["Data contract", "—", "Agreement on what, how, how often and who between source and ingestion teams"],
    ["Data lineage", "—", "The documented journey of data from origin to use"],
    ["HIPAA / PCI-DSS / DPDPA", "US health privacy law / Payment Card Industry Data Security Standard / India's Digital Personal Data Protection Act", "Regulations governing sensitive data"],
    ["Full snapshot / incremental", "—", "Copy everything each time / copy only changes"],
    ["Schema registry", "—", "A service storing versioned schemas for streams"],
    ["Late-arriving data", "—", "Events that arrive long after they happened"],
    ["Watermark", "—", "A cut-off after which late events are no longer accepted"],
    ["At-least-once / exactly-once", "—", "Delivered one or more times / delivered exactly once (hard)"],
    ["Idempotent", "—", "Doing it twice has the same effect as doing it once"],
    ["TTL", "Time To Live", "How long an unacknowledged event is kept"],
    ["DLQ", "Dead-Letter Queue", "Where failed events go for later diagnosis"],
    ["Push / pull", "—", "The service sends to consumers / consumers fetch from the service"],
    ["ODBC / JDBC", "Open / Java Database Connectivity", "Standard driver APIs for connecting to databases"],
    ["CDC", "Change Data Capture", "Capturing each insert, update and delete"],
    ["Debezium", "—", "Open-source tool for log-based CDC into Kafka"],
    ["Read replica", "—", "A copy of a database used for reads, to protect production"],
    ["Signed URL", "—", "A temporary link granting access to one object"],
    ["Bastion host", "—", "A secure “jump” server for SSH access"],
    ["SFTP / SCP", "SSH File Transfer Protocol / Secure Copy", "Secure file transfer methods"],
  ],

  examTips: [
    "Selection bias (PYQ Q6) sits in L8, but **data sources** are where it starts. Link *convenient sources* → selection bias in your answers.",
    "The Netflix table is a ready-made example for any “classify data sources” question. Reproduce 4–5 rows.",
    "Streaming questions: list **schema evolution, late data, ordering/duplicates, replay, size, TTL, DLQ, push/pull** with one line of mitigation each.",
    "CDC: distinguish **batch (updated_at) vs log-based continuous** and mention the load on the source (use a read replica).",
  ],

  problems: [
    {
      title: "🎯 T1-N1 · Multi-source ingestion: volume, throughput and partitions",
      marks: 5,
      question: `A bank ingests three sources: **(i)** core-banking DB via log-based CDC: 30 million row changes/day, 0.5 KB each; **(ii)** mobile-app clickstream: average 8,000 events/s (peak = 4 × average), 1.2 KB each; **(iii)** a credit-bureau file of 60 GB/day over SFTP.
(a) Compute the daily volume of each source and the total, and the clickstream's peak MB/s. If one stream partition sustains 4 MB/s, how many partitions are needed at peak with 25% headroom? (3)
(b) A fraud feature must be no more than 2 minutes stale. A colleague proposes 10-minute micro-batches (processing takes 2 minutes). Does that work? Which sources should be streaming and which batch? (2)`,
      solution: `### Approach
Volume = count × size; convert with 1 GB = 1,000 MB = 1,000,000 KB (state your convention). Throughput uses events/s × size. Partitions = (peak × 1.25) ÷ capacity, rounded **up**.
### (a)
- CDC: 30,000,000 × 0.5 KB = 15,000,000 KB = **15 GB/day**
- Clickstream average: 8,000 × 1.2 KB = 9,600 KB/s = **9.6 MB/s** → per day 9.6 × 86,400 = 829,440 MB = **829.44 GB/day**
- Bureau: **60 GB/day**
- **Total ≈ 904.44 GB/day**
- Peak: 4 × 9.6 = **38.4 MB/s**; with 25% headroom 38.4 × 1.25 = 48 MB/s → 48 ÷ 4 = **12 partitions**
### (b)
Worst-case staleness of a micro-batch = batch interval + processing = 10 + 2 = **12 min > 2 min** → **fails**. Use **streaming** for the fraud feature (CDC events and clickstream). The bureau file arrives daily → **batch**. The PDF's rule: if data's value decays within minutes, batch should not be the first choice; otherwise batch is cheaper (PDF pp. 1146–1147).
*(Numerical in the pattern of QP Q2. The PDF gives the concepts (stream size and partitions, pp. 485, 513) but no formulas: exam method.)*`,
    },
    {
      title: "🎯 T1-N2 · Full snapshot vs differential (CDC) ingestion",
      marks: 5,
      question: `A customer table has 40 million rows of 1 KB; 1.5% of rows change each day. The network link gives 50 MB/s.
(a) Compare daily and 30-day transfer volume, and daily transfer time, for **full snapshot** vs **differential** ingestion. (3)
(b) A size-based batch cuts the 9.6 MB/s clickstream into 128 MB objects. How often is an object written? What would an hourly time-based batch produce instead? (2)`,
      solution: `### Concepts (PDF pp. 503–504)
Full snapshot = grab the whole current state each time; differential = only changes since the last read (minimises network and storage).
### (a)
- Snapshot: 40,000,000 × 1 KB = **40 GB/day** → 30 days = **1,200 GB**; time = 40,000 MB ÷ 50 MB/s = 800 s ≈ **13.3 min**
- Differential: 1.5% × 40 GB = **0.6 GB/day** → 30 days = **18 GB**; time = 600 ÷ 50 = **12 s**
- Differential moves **≈ 67× less** data. It needs an updated-at field or log-based CDC to find the changes (PDF pp. 522–523).
### (b)
128 MB ÷ 9.6 MB/s ≈ **13.3 s** per object (size-based). Hourly time-based batch = 9.6 × 3,600 = **34,560 MB ≈ 34.6 GB** per object. Size-based keeps objects a predictable size; time-based keeps a predictable schedule (PDF p. 503).`,
    },
    {
      title: "🎯 T1-N3 · Stream replay, retention and duplicates",
      marks: 5,
      question: `5,000 IoT devices each send 2 messages/s to Kafka (retention 7 days). A bug corrupted 3 days of readings, found today. A replay job processes 100,000 messages/s. The platform is at-least-once, and 0.3% of messages arrive twice.
(a) How many messages are affected, how long does the replay take, and is replay possible? (3)
(b) How many duplicates arrive per day, and how should the pipeline handle duplicates and late events? (2)`,
      solution: `### (a)
Messages/day = 5,000 × 2 × 86,400 = 864,000,000. Affected = 3 × 864,000,000 = **2,592,000,000**.
Replay time = 2,592,000,000 ÷ 100,000 = 25,920 s = **7.2 hours**.
Retention 7 days ≥ 3 days → the messages are still in the log → **replay possible** (Kafka supports retention and replay, PDF pp. 263, 512).
### (b)
Duplicates/day = 0.3% × 864,000,000 = **2,592,000**. At-least-once delivery means duplicates and out-of-order messages are expected (PDF p. 511): dedupe on a message ID + device + event time; set a **late-data cut-off** (PDF p. 510); route unparseable or oversized events to a **dead-letter queue** (PDF p. 516).
*(Same pattern as QP Q4, solved on the L3 page: there 9 days > 7-day retention, so a full Kappa replay is **not** possible.)*`,
    },
    {
      title: "📌 QP Q1 · Matching three source systems into one customer table (crosswalk)",
      marks: 5,
      qp: 1,
      pyq: "EC-3 question paper (past week), Q1",
      question: `A lending company builds one customer table for a credit-risk model. Records arrive from CRM, Billing and Support:
| Source | ID | Name | Email | Phone |
|---|---|---|---|---|
| CRM | C101 | Asha Rao | asha.rao@Gmail.com | +91 98450 12345 |
| CRM | C102 | Rahul Mehta | rmehta@corp.in | 080-41234567 |
| CRM | C103 | Asha Rao | asha.r@yahoo.com | 9845012345 |
| Billing | B-77 | A. Rao | asha.rao@gmail.com | 9845012345 |
| Billing | B-78 | Rahul M | rmehta@corp.in | (null) |
| Support | S-9 | Asha | ASHA.RAO@GMAIL.COM | (null) |
| Support | S-10 | R Mehta | rahul.mehta@gmail.com | 08041234567 |

(a) Define standardisation rules for email and phone, apply them, propose a matching rule (deterministic vs probabilistic parts), show the crosswalk to a golden customer ID and count distinct customers. (3)
(b) 4% of Billing records match two different CRM customers (e.g. a shared family email). How should ingestion treat them, and what must be done at the train/test split? (2)`,
      solution: `> ⚠️ **PDF coverage limited.** The PDF has golden sources and master data management (pp. 100, 201), deduplication, and leakage from duplicates across a split (pp. 349, 593), but **no matching rules or crosswalk tables**. Steps below are the exam method.
### (a) Standardisation rules
- **Email:** trim spaces, **lower-case** → \`asha.rao@gmail.com\`, \`rmehta@corp.in\`, \`asha.r@yahoo.com\`, \`rahul.mehta@gmail.com\`
- **Phone:** keep digits only, drop the country code 91 and any leading 0, keep the **last 10 digits** → \`9845012345\`, \`8041234567\`

| ID | Email (std) | Phone (std) |
|---|---|---|
| C101 | asha.rao@gmail.com | 9845012345 |
| C102 | rmehta@corp.in | 8041234567 |
| C103 | asha.r@yahoo.com | 9845012345 |
| B-77 | asha.rao@gmail.com | 9845012345 |
| B-78 | rmehta@corp.in | – |
| S-9 | asha.rao@gmail.com | – |
| S-10 | rahul.mehta@gmail.com | 8041234567 |

**Matching rule**
- **Deterministic:** same standardised email → same person (B-77, S-9 ↔ C101; B-78 ↔ C102).
- **Probabilistic:** same standardised phone **and** similar name (Asha Rao ≈ Asha Rao; R Mehta ≈ Rahul Mehta) → match above a similarity threshold (C103 ↔ C101; S-10 ↔ C102). A phone alone is not enough (families share phones).

**Crosswalk**
| Native ID | Golden ID | Rule |
|---|---|---|
| C101 | G1 | anchor |
| C103 | G1 | phone + name (probabilistic) |
| B-77 | G1 | email (deterministic) |
| S-9 | G1 | email (deterministic) |
| C102 | G2 | anchor |
| B-78 | G2 | email (deterministic) |
| S-10 | G2 | phone + name (probabilistic) |

**2 distinct customers** from 7 records.
### (b)
- **Ingestion:** don't auto-merge ambiguous matches. **Quarantine** them with a flag (like a dead-letter queue, PDF p. 516), keep the native IDs, and send them for review or extra evidence (date of birth, address). Record the decision in **lineage** (PDF p. 496).
- **Split:** split by **golden customer ID**, so all records of one person fall on the same side. Otherwise the same customer appears in both train and test, which is **leakage** (remove duplicates before splitting, PDF p. 349; leakage, PDF p. 593). Unresolved records are either excluded or kept together as one group.`,
    },
    {
      title: "🎯 T2-N1 · Data-contract checks on a loan-applications feed",
      marks: 5,
      question: `A bank's contract for the daily loan-applications feed (v1.3) says: 24 columns; \`income\` not null; \`credit_score\` between 300 and 900; delivered by 06:00; at most 0.5% invalid rows, else the batch is quarantined. Today's file: 250,000 rows; 1,250 rows have null income; 400 rows have an out-of-range score (50 rows have both); it arrived at 06:40 with 25 columns (a new optional column).
(a) Compute the invalid-row count and rate and decide pass/fail. List every contract breach. (3)
(b) How do the contract and lineage make the resulting credit decisions explainable and who is accountable? What should the new contract version be? (2)`,
      solution: `### (a)
Invalid rows = 1,250 + 400 − 50 (counted twice) = **1,600**. Rate = 1,600 ÷ 250,000 = **0.64% > 0.5%** → **fail: quarantine the batch**.
Breaches: (1) quality 0.64% invalid; (2) **freshness:** 40 minutes late; (3) **schema:** 25 columns vs 24.
### (b)
The contract names **what, how often and who** (PDF p. 495), so the breach goes to the **source owner**: accountability. Lineage records that today's model scores were made **without** today's feed (or with the quarantined rows excluded), so any decision can be explained against the exact inputs used (PDF pp. 496, 746): transparency.
New version: a new optional column is a compatible addition → **minor** bump **1.3 → 1.4.0** (semantic versioning: middle number = new features in a compatible manner, PDF p. 721).
*(Thresholds and counts are an exam-style example; contract contents are from PDF p. 495.)*`,
    },
    {
      title: "🎯 T2-N2 · Lineage impact analysis after a source error",
      marks: 5,
      question: `Lineage shows: source field \`annual_income\` (bureau file) → features \`debt_to_income\` and \`income_band\` → model **M1** (credit risk, uses both, scores 6,000 applications/day) and model **M2** (credit limit, uses \`debt_to_income\`, 2,000/day). The bank runs 14 models. The bureau sent **monthly** income labelled as annual for 4 days.
(a) Which features and models are affected, and how many decisions must be reviewed? How much review work does lineage save? (3)
(b) Explain the impact on transparency and accountability. (2)`,
      solution: `### (a)
Affected features: **2** (\`debt_to_income\`, \`income_band\`). Affected models: **2** (M1, M2) of 14.
Decisions to review = (6,000 + 2,000) × 4 = **32,000**.
Without lineage you would have to check all 14 models: lineage narrows the investigation to **2 of 14 (≈ 14%)**. This is **data impact analysis** (PDF p. 1000).
### (b)
- **Transparency:** the bank can tell each affected customer exactly which input was wrong and re-score them.
- **Accountability:** the contract identifies the bureau team as the owner of the faulty field (PDF p. 495). Lineage shows when the error entered and which pipeline steps passed it on (audit trail, PDF p. 551).`,
    },
    {
      title: "🎯 T2-N3 · Explaining one credit decision with feature contributions",
      marks: 5,
      question: `A default-risk model has a base (average) prediction of 0.12. For one applicant the feature contributions are: debt_to_income +0.18, missed_payments +0.09, income −0.04, years_with_bank −0.03. The bank declines if risk > 0.30.
(a) Compute the applicant's risk and the decision; give the two main reasons for an adverse-action notice. (3)
(b) Why must the explanation be stored with the model version and feature versions? (2)`,
      solution: `> ⚠️ **Method not in the PDF.** The PDF only says SHAP measures each feature's contribution to the prediction (p. 899). The additive calculation below is the exam method.
### (a)
Risk = 0.12 + 0.18 + 0.09 − 0.04 − 0.03 = **0.32 > 0.30 → decline**.
Main reasons: **high debt-to-income (+0.18)** and **missed payments (+0.09)**.
### (b)
The same inputs through a different model or feature version give a different explanation. Storing model v-id, feature versions and source-data version (lineage) lets the bank **reproduce** the explanation later for an auditor (PDF pp. 746, 931) and shows who approved that model (registry, PDF p. 1042).`,
    },
  ],

  theory: [
    {
      title: "Classifying ML data sources (Netflix exercise)",
      marks: 5,
      question: "Taking Netflix's recommendation system as an example, explain how the data sources of an ML system can be categorised. Classify at least five sources by consumption, type, raw/derived and internal/external, and explain why knowing the source matters.",
      solution: `
### What the examiner wants
The four dimensions (consumption, type, raw vs derived, internal vs external) applied to at least 4–5 real sources in a table, plus **why** classification matters (access patterns and processing differ) (Lessons 1–2).

### Model answer
**Categorisation axes:** consumption (batch vs real-time), type (structured/semi/unstructured), raw vs derived, internal vs external. Also by **creation** (analog/digital), **location** (1st/2nd/3rd party) and **creator** (user-entered, system-generated, system-generated user data).

| Netflix data | Consumption | Type | Raw/Derived | Source |
|---|---|---|---|---|
| Billions of ratings (+1M/day) | Batch | Structured | Raw | Internal |
| Popularity metrics (hourly/daily, per cluster) | Batch | Structured | **Derived** | Internal |
| Streaming context (duration, device, time) | **Real-time** | Semi-structured | Raw | Internal |
| Search queries | Batch | **Unstructured** | Raw | Internal |
| Social data of users and friends | Batch | Semi-structured | Raw | **External** |
| Box office, critic reviews | Batch | Structured + semi | Raw | External |
| Demographics, language, temporal | Batch | Structured | Derived | Internal + external |

**Why the source matters:**
1. **Access:** batch sources can be pulled nightly via JDBC/files; real-time sources need a stream (Kafka).
2. **Processing:** unstructured search text needs NLP; derived metrics need upstream jobs and lineage.
3. **Quality and compliance:** user-entered and social data need validation and **privacy** handling; third-party data needs contracts and licences.
4. **Freshness:** real-time context must reach the model within seconds, while catalogue metadata can refresh daily.

### Takeaway
Classifying sources tells you how to ingest each one: streaming vs batch path, parser, legal checks, refresh schedule.`,
    },
    {
      title: "NoSQL source systems compared",
      marks: 5,
      question: "Compare the NoSQL source systems (key-value, document, wide-column, search, time-series) in terms of data model, strengths, limitations and typical use cases. How does a data engineer extract analytics data from them?",
      solution: `
### What the examiner wants
Each NoSQL type's structure, strengths and weaknesses **for ingestion** (joins, consistency, indexes), with examples, as a table (Lesson 3).

### Model answer
| Type | Model | Strengths | Limitations | Use cases / examples |
|---|---|---|---|---|
| **Key-value** | key → value (hash map) | Ultra-fast lookups, high concurrency; in-memory or durable | Lookup by key only | Sessions, carts, caching (Redis, DynamoDB) |
| **Document** | Nested JSON documents in collections | Flexible, evolving schema; related data in one document; indexes | **No joins**, duplicated data; often eventually consistent; analytics needs full scans | Catalogues, user profiles (MongoDB) |
| **Wide-column** | Rows with many columns, one row key | PB scale, millions of req/s, <10 ms latency, huge write rates | **Single index**; no complex queries | Ad tech, IoT, fintech, personalisation (Cassandra, Bigtable) |
| **Search** | Inverted indexes | Fast text search (exact/fuzzy/semantic), log analysis | Not a system of record | Site search, security/log analytics (Elasticsearch, Solr) |
| **Time-series** | Timestamp + few fields | Fast writes/reads, memory buffering, time-window statistics | Few joins; not great for BI | IoT sensors, stock ticks, monitoring (InfluxDB, Druid) |

**Extraction for analytics/ML:** these systems are tuned for operational access, not analytical scans. So:
- run **large scans/exports** off-hours or on replicas, or
- use **CDC / change streams** to capture updates as an event stream into Kafka → lake/warehouse, or
- use native connectors in ingestion tools.

Then model the data in the warehouse/lakehouse for training.

### Takeaway
Key-value = current state; document = flexible but inconsistent; wide-column = huge writes, one index; search = text and logs; time-series = ordered measurements.`,
    },
    {
      title: "Streaming ingestion challenges",
      marks: 5,
      question: "What challenges must be handled when ingesting streaming data? Explain schema evolution, late-arriving data, ordering and multiple delivery, replay, message size, TTL, error handling (dead-letter queue) and push vs pull.",
      solution: `
### What the examiner wants
Each concern named with **what goes wrong** and **a mitigation**: schema evolution, late data, ordering and duplicates, replay, message size, TTL, error handling, push vs pull (Lesson 8).

### Model answer
| Challenge | What happens | How to handle |
|---|---|---|
| **Schema evolution** | Producers add/remove fields or change types | **Schema registry** (versioned schemas); proactive communication with upstream teams |
| **Late-arriving data** | Events with similar event times arrive at different ingestion times (network latency, e.g. driver-monitoring camera frames) | Process by **event time** and set a **cut-off (watermark)** after which late events are dropped or handled separately |
| **Ordering & multiple delivery** | Distributed brokers can reorder messages and deliver **at-least-once**, so duplicates appear (a bank SMS twice) | **Idempotent** consumers, de-duplication by event id, partition keys for per-key ordering |
| **Replay** | Need to reprocess a time range | Platforms with retention + replay (Kafka, Kinesis, Pub/Sub); RabbitMQ deletes after consumption |
| **Message size** | Limits (Kinesis 1 MB; Kafka 1 MB default, up to 20 MB+) | Send a notification/pointer, then fetch the payload via API |
| **TTL** | Unacknowledged events expire | Tune retention: too short loses data, too long builds a backlog (Pub/Sub 7 days, Kinesis 365, Kafka unlimited) |
| **Error handling** | Bad topic, oversized or expired events block the flow | Route to a **dead-letter queue**, diagnose, fix, reprocess |
| **Push vs pull** | How consumers receive | **Pull** (Kafka, Kinesis) is the default for data engineering; **push** (Pub/Sub, RabbitMQ) for special cases |

\`\`\`flow
Producers -> Topic (partitions by key) -> Consumer (idempotent, event-time windows, watermark) -> Sink
Consumer -> failures -> Dead-letter queue -> Fix & replay
\`\`\`

### Takeaway
Streams are unordered, duplicated, late and ever-changing; registries, watermarks, idempotency, replay and dead-letter queues tame them.`,
    },
    {
      title: "Change data capture (CDC)",
      marks: 5,
      question: "What is Change Data Capture? Explain batch, continuous (log-based) and managed CDC with their trade-offs. What precautions must be taken when running CDC on a production database?",
      solution: `
### What the examiner wants
What CDC is and why it beats full copies, the three styles (batch, log-based, managed) with their trade-offs, the load it puts on the source, and a use case such as replication or failover (Lessons 7 and 9).

### Model answer
**CDC** captures changes (insert/update/delete) made to a source database, so they can be ingested periodically or continuously for analytics, replication or ML, without full reloads.

**1. Batch-oriented CDC**
- The table has an **updated_at** column. Query rows changed since the last run and differentially update the target.
- *Limitation:* you get only the **latest state**, not every intermediate change (a row updated 3 times between runs shows once).
- *Mitigation:* an **insert-only schema** (each change is a new row, e.g. each account transaction).

**2. Continuous CDC**
- Captures **all table history**; each write is an **event**; supports near real-time replication and streaming analytics.
- **Log-based:** read the DB's **binary / write-ahead log** (e.g. PostgreSQL) sequentially and publish events to **Kafka** via **Debezium**.

\`\`\`flow
App writes -> PostgreSQL (WAL / binlog) -> Debezium CDC -> Kafka topic -> Stream processing -> Lakehouse / feature store
\`\`\`

**3. Managed CDC:** cloud DBs trigger a **serverless function** or write to an **event stream** on every change (e.g. DynamoDB Streams → Lambda).

**Precautions:** CDC consumes the DB's memory, disk bandwidth, storage, CPU and network.
- Run **batch CDC** queries **off-hours**, or against a **read replica** (preferably read-only), to avoid slowing the primary.
- Monitor log retention so the CDC reader doesn't fall behind.
- Handle **schema changes** in the source.

*Use case:* keeping an e-commerce inventory replica and an analytics store current with minimal data loss.

### Takeaway
Batch CDC (updated_at) is simple but misses intermediate changes; log-based CDC (Debezium) captures every change in near real time. Use a read replica to protect production.`,
    },
    {
      title: "Data contracts, lineage and governance at ingestion",
      marks: 5,
      question: "Explain data contracts, data lineage and data governance. Why are they especially important at the data ingestion stage?",
      solution: `
### What the examiner wants
A definition and practical example for each of the three, and how together they stop bad data spreading and build trust. Mention compliance regimes (Lesson 6).

### Model answer
**Data contract:** a written agreement between the **owner of a source system** and the **team ingesting its data**, stating:
- **what** data is extracted
- **how** (full or incremental)
- **how often**
- **who** the contacts are on both sides

Store it in a well-known place (Git repo, docs site), ideally in a standard machine-readable format so it can be validated in CI or queried.
*Why:* unexpected **schema changes** are among the most common causes of data-quality issues. The contract makes changes explicit and agreed.

**Data lineage:** the documentation and visualisation of data's journey: origin → transformations in pipelines → where it is served (dashboards, reports, models). Producing it means identifying assets, tracking them from sources, documenting sources, mapping paths and pinpointing consumption.
*Why:* impact analysis ("which dashboards break if this column changes?"), debugging, audit and regulation (e.g. BCBS 239 in banking).

**Data governance:** the discipline covering **quality, security and availability** of data through policies, standards and procedures for collection, ownership, storage, processing and use.

**Why at ingestion (the entry point):**
- stops **bad data propagating** downstream (shift-left)
- ensures **regulatory compliance** from the start: GDPR, HIPAA, PII, PCI-DSS, DPDPA
- creates **traceability and trust** in each source

\`\`\`flow
Source owner + Ingestion team -> Data contract (what/how/when/who) -> Ingestion with validation -> Lineage recorded -> Governed, trusted data downstream
\`\`\`

### Takeaway
Contracts prevent surprises, lineage explains problems, governance enforces quality and compliance: three layers of trust at the front door.`,
    },
    {
      title: "Choosing ingestion methods for scenarios",
      marks: 5,
      question: "Recommend and justify an ingestion method for each: (a) nightly load of an on-prem Oracle orders table, (b) near-real-time replication of a PostgreSQL inventory DB to analytics, (c) a SaaS payment provider notifying you of each payment, (d) a partner that drops daily CSVs, (e) migrating 400 TB from an on-prem data centre to the cloud.",
      solution: `
### What the examiner wants
For each scenario, a method **and the reason** (volume, freshness, source type, security), with the tool named (Lessons 7–9).

### Model answer
| Scenario | Method | Why |
|---|---|---|
| (a) Nightly Oracle orders | **Batch via JDBC/ODBC** (differential using updated_at), or **file export** to object storage | Time-interval batch fits daily reporting. Run off-hours or on a **read replica** to protect the OLTP DB |
| (b) Near-real-time inventory | **Log-based CDC** (Debezium → Kafka) | Captures every change with low latency and little extra query load |
| (c) SaaS payment notifications | **Webhook** (Lambda endpoint → Kinesis/Kafka buffer → processing) | The provider pushes events; a buffer handles spikes; route failures to a **DLQ** |
| (d) Partner daily CSVs | **SFTP / object storage** with **signed URLs**, plus schema validation | Common partner pattern; object storage is secure and scalable; validate against a **data contract** |
| (e) 400 TB migration | **Transfer appliance** (AWS Snow family), then incremental sync | Over 100 TB, shipping drives is faster and cheaper than the network. One-time only; test schema compatibility on a sample first |

**General considerations** (PDF p. 500): use case, reusability, lineage, freshness, volume, format, quality, risks, velocity.

### Takeaway
Pick the ingestion method from four facts: what the source is, how much data, how fresh it must be, and how sensitive it is.`,
    },
    {
      title: "Message queues vs event-streaming platforms",
      marks: 5,
      question: "Differentiate message queues and event-streaming platforms. Explain topics and partitions with the freeway analogy, and state when you'd use each for ML data ingestion.",
      solution: `
### What the examiner wants
How each works (delete after acknowledgement vs retained, ordered log), replay, ordering and partitions, typical tools, and when to use each (Lesson 4).

### Model answer
| | Message queue | Event-streaming platform |
|---|---|---|
| Purpose | **Route** small messages between decoupled systems with delivery guarantees | **Ingest and process** data as an **ordered log** of records |
| After consumption | Subscriber **acknowledges** and the message is **removed** | Data is **retained** for a configured time |
| Replay | No | **Yes**: rewind to any past point |
| Model | Pub/sub queue | Topics with partitions |
| Examples | RabbitMQ, ActiveMQ, SQS | **Kafka**, Kinesis, Pulsar, Pub/Sub |

**Topics:** a producer writes events to a **topic**, a collection of related events (fraud alerts, orders, IoT temperatures). There can be zero, one or many producers and consumers.
**Partitions:** a topic is split into **partitions**, like the **lanes of a multi-lane freeway**. More lanes means parallelism and higher throughput. Messages are assigned by **partition key**, and the same key always lands in the same partition, which preserves per-key order (e.g. all events of one customer).

\`\`\`flow
Producers -> Topic "clicks" -> Partition 0 | Partition 1 | Partition 2 -> Consumer group (parallel)
\`\`\`

**For ML:**
- **Queue:** task distribution to microservices, e.g. "score this document" requests (model-on-demand serving).
- **Streaming platform:** collecting clickstream/IoT events for **real-time features** and **replaying history** to rebuild training sets or backfill features (Kappa-style).

### Takeaway
A queue is a mailbox that forgets delivered messages; a stream is a replayable history. ML pipelines usually want the history.`,
    },
    {
      title: "🎯 Topic 1 model answer: an ingestion pipeline for data from many sources",
      marks: 5,
      question: "An organisation's data comes from different sources: a transactional database, a SaaS application, partner files and mobile-app events. Explain how you would implement a data ingestion pipeline to move the data from these sources into a central platform for ML.",
      solution: `### What the examiner wants
A diagram, one ingestion method per source with a reason, batch vs stream, and reliability measures. Cite pages.
### Model answer
**Ingestion** moves data from a source into a landing area or object store; a simple pipeline consumes from the origin, cleans it a little and writes to a destination (PDF pp. 488–489).

\`\`\`flow
Transactional DB -> Log-based CDC -> Kafka topic
SaaS application -> API connector -> Landing zone
Partner files -> SFTP -> Landing zone
App events -> Event streaming -> Kafka topic
Kafka topic -> Landing zone -> Contract and quality checks -> Curated tables and feature store -> ML training and serving
\`\`\`

**1. Source-by-source method.**
- DB: **log-based CDC**, so changes are captured from the binary log without heavy queries (PDF pp. 522–524).
- SaaS: **API** connectors (PDF p. 525).
- Partners: **SFTP/SCP** files (PDF p. 530).
- Events: **event streaming** (PDF p. 526).

**2. Batch or stream.** Use streaming where the data's value decays in minutes (fraud, ETA). Use batch where it does not (reports, retraining), because batch is cheaper (PDF pp. 1146–1147).

**3. Engineering considerations.** Use case, reusability, lineage, freshness, volume, format, quality, velocity (PDF pp. 499–500).

**4. Reliability.**
- **Contracts** with each source owner (PDF p. 495).
- **Pre-ingestion validation** (PDF pp. 650–651).
- **Dead-letter queue** for bad events (PDF p. 516).
- **Late-data cut-off** and **dedup** for at-least-once delivery (PDF pp. 510–511).
- **Retention and replay** for reprocessing (PDF pp. 512, 514).
- **Bulk loads**, not many small inserts (PDF p. 505).

**5. Governance.** Record **lineage** for every hop and enforce governance policies (PDF pp. 496–497).

**Conclusion.** Land raw first, validate at the door, choose CDC/stream only where freshness needs it, and make every hop traceable.`,
    },
    {
      title: "🎯 Topic 2 model answer: explainable AI in a bank with data lineage and data contracts",
      marks: 5,
      question: "A financial institution is building an explainable AI system for credit decisions. Explain how integrating data lineage and data contracts supports explainability, and discuss the impact on transparency and accountability.",
      solution: `### What the examiner wants
Definitions with page references, where each mechanism sits in the architecture, a worked "why was I declined?" trace, then transparency and accountability.
### Model answer
**Why it matters:** in finance, validated models are indispensable for credit scoring and fraud (PDF p. 960). *“If you can't explain the data that trained the model, you can't trust the model”* (PDF p. 746).

**Data contract** (PDF p. 495): a written agreement between a source owner and the ingesting team stating **what** data, **method** (full/incremental), **how often** and **who** the contacts are. It is stored in Git and machine-checkable.

**Data lineage** (PDF pp. 496, 739–740): the documented journey of data, from origin through transformations to reports and models, captured as metadata in a repository at every step.

\`\`\`flow
Bureau and core banking -> Contract checks -> Curated data -> Versioned features -> Training run logged -> Registry: explainability and compliance check -> Decision with reasons -> Audit log
\`\`\`

**How they create explainability.**
1. Contracts give each input a stable, agreed meaning, so explanations use consistent terms.
2. Lineage links every decision to the model version, its features, their source data and its transformations (PDF pp. 744–746).
3. Feature contributions (SHAP, PDF p. 899) are stored with the decision.
4. The registry stage checks that a model outputs explainable results and complies with regulation (PDF p. 1042).

**Impact.**
- **Transparency:** customers and regulators can see how data was collected and used (transparency pillar, PDF p. 1252). Any number can be traced end to end; regulators get documented lineage (PDF p. 551).
- **Accountability:**
  - Contracts name source owners, and feature owners are recorded in the registry (PDF pp. 495, 925).
  - Validation governance asks *“who's accountable end-to-end?”* and keeps every decision traceable and auditable (PDF p. 964).
  - The organisation can demonstrate compliance (accountability pillar, PDF p. 1255).
- **Cost:** metadata capture and contract upkeep add effort, and lineage across systems is complex (PDF p. 551).

**Conclusion.** Contracts fix *what* the data means and *who owns it*; lineage proves *how* it reached the decision. Together they make explanations reproducible and auditable.`,
    },
  ],

  quiz: [
    { q: "MakeMyTrip sharing its customer data with partner hotels is:", options: ["First-party data", "Second-party data", "Third-party data", "Synthetic data"], answer: 1, why: "Another company's own-customer data shared with you." },
    { q: "Clicks, scrolls and location captured by an app are:", options: ["User-entered data", "System-generated data (logs)", "System-generated user data (privacy-regulated)", "Third-party data"], answer: 2, why: "System-generated but still about the user." },
    { q: "Which NoSQL type has only a single row-key index but massive write throughput?", options: ["Document", "Wide-column", "Search", "Graph"], answer: 1, why: "Cassandra, Bigtable, DynamoDB." },
    { q: "A provider calling YOUR HTTP endpoint when an event occurs is a:", options: ["REST poll", "Webhook", "gRPC stream", "JDBC connection"], answer: 1, why: "Also called a reverse API." },
    { q: "Messages with the same partition key in Kafka:", options: ["Go to random partitions", "Always go to the same partition", "Are dropped", "Go to the DLQ"], answer: 1, why: "This preserves per-key ordering." },
    { q: "Events that repeatedly fail ingestion should be routed to:", options: ["The source DB", "A dead-letter queue", "The TTL buffer", "The feature store"], answer: 1, why: "So they don't block good messages." },
    { q: "Most streaming platforms guarantee:", options: ["Exactly-once always", "At-least-once (possible duplicates)", "At-most-once only", "No delivery guarantee"], answer: 1, why: "Exactly-once is very hard in distributed systems." },
    { q: "Batch CDC using an updated_at column misses:", options: ["New rows", "Intermediate changes between runs", "Deleted tables", "Schema"], answer: 1, why: "It sees only the latest state." },
    { q: "For migrating 400 TB, the recommended method is:", options: ["SFTP", "Webhooks", "Transfer appliance (e.g. AWS Snowball)", "JDBC row by row"], answer: 2, why: "Over 100 TB, physical transfer beats the network." },
    { q: "A written agreement on what/how/how often/who between source owner and ingesting team is a:", options: ["Data lineage", "Data contract", "SLA dashboard", "Schema registry"], answer: 1, why: "A data contract." },
    { topic: "Topic 1", type: "num", q: "Clickstream: 8,000 events/s × 1.2 KB. Average throughput in MB/s (1 MB = 1,000 KB)?", answer: 9.6, tol: 0.01, why: "8,000 × 1.2 = 9,600 KB/s = 9.6 MB/s." },
    { topic: "Topic 1", type: "num", q: "Peak 38.4 MB/s, 25% headroom, 4 MB/s per partition. Partitions needed?", answer: 12, tol: 0.01, why: "38.4 × 1.25 = 48 → 48/4 = 12." },
    { topic: "Topic 1", q: "Which ingestion method captures every change of a transactional DB from its binary log?", options: ["File export", "Log-based CDC", "Web scraping", "Full snapshot"], answer: 1, why: "Log-based CDC reads the database log (PDF p. 523).", wrong: ["Heavy scans; not every change.", null, "Not for DBs.", "Grabs the whole table each time."] },
    { topic: "Topic 2", type: "num", q: "250,000 rows; 1,250 null income, 400 bad scores, 50 both. Invalid-row rate in %?", answer: 0.64, tol: 0.005, why: "(1,250 + 400 − 50)/250,000 = 0.64%." },
    { topic: "Topic 2", q: "A data contract states…", options: ["only the schema", "what data, extraction method, frequency and contacts", "the model's hyperparameters", "the lineage graph"], answer: 1, why: "PDF p. 495.", wrong: ["More than schema.", null, "No.", "That's lineage."] },
  ],
};
