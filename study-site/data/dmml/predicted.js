// DMML — Predicted paper for the eight lecturer-flagged ("sure-shot") topics.
// Built by studying how the past-week EC-3 paper (CourseFiles/DMML/DMML QP.pdf) turned last time's topic list into
// scenario questions. 24 questions = 8 topics × 3 variants, arranged as three full mock papers (A, B, C) of 8 × 5 marks.
// Every number was computed in Python; page numbers refer to the consolidated PDF (Final Curated Watermark DMML.pdf).

export default {
  title: "Predicted Paper: Sure-shot Topics (3 Mock Papers)",
  source: "8 lecturer topics × 3 question variants = 24 questions · framed like the EC-3 paper (8 × 5 marks, (a) 3 + (b) 2)",
  overview:
    "Last time the lecturer gave a list of topics, and the paper turned **each topic line into a rich scenario with numbers**: part **(a), 3 marks**, made you *calculate and design*; part **(b), 2 marks**, added a **twist** the topic line never mentioned (leakage, idempotency, retention limits, a cycle, deletion vs audit, skew, label bias). This page applies the same method to your **eight sure-shot topics**: **three questions per topic**, arranged as **three complete mock papers (A, B, C)**. Each paper has one question per topic, just like the real exam. Open **✍️ Solved Questions**, filter by **Paper A / B / C**, attempt the question, then press **Show solution**. Every solution has the working, a **3 + 2 marking scheme** and the **PDF pages** to open. Methods the PDF doesn't cover are marked *“Not in PDF: exam method”*.",

  summary: [
    {
      id: "method",
      heading: "1. How this professor turns a topic line into a question",
      slides: "",
      blocks: [
        {
          type: "table",
          caption: "Evidence: last time's topic list → what the EC-3 paper actually asked",
          head: ["Topic line given", "Scenario in the paper", "Numerical hook in (a)", "Twist in (b)"],
          rows: [
            ["Ingestion challenges; reconcile customer IDs", "Lending: CRM / Billing / Support records", "Standardise email & phone, crosswalk, count customers (2)", "4% ambiguous matches → quarantine, split by golden ID"],
            ["Streaming vs batch trade-off", "Food delivery, 20,000 events/s", "1.73 TB/day, 100 MB/s, 25 partitions, 15-min micro-batch vs 1-min freshness", "Which workload is stream/batch; training-serving skew"],
            ["Lake vs warehouse vs lakehouse", "Hospital, R1–R5", "0/1/2 scoring matrix", "DPDP deletion vs “which data did v7 see?”"],
            ["Lambda vs Kappa (smart city)", "12,000 sensors, mph bug", "9.33 B messages, 12.96 h replay", "7-day retention < 9 days → recommend + one cost"],
            ["Pipeline on customer purchase history", "Retried append", "3.2 M rows, +60% day, +2% spend_30d", "Idempotent load at 10×; dedup resent orders"],
            ["DAG for patient data", "Tasks A–J with durations", "Critical path 115 min; cycle rejected", "Which tasks re-run; safe retry of de-identification"],
            ["1,600 samples, LOOCV", "200 patients × 8", "Fits, sizes, time for 4 schemes", "0.94 vs 0.78 → leakage, report group score"],
            ["Fine-tune an LLM for a domain", "Telecom, 400,000 logs", "16,000 rated, 900 preference pairs", "Pre-training vs fine-tuning vs RAG"],
          ],
        },
        {
          type: "callout",
          kind: "exam",
          title: "The professor's five rules (use them to predict and to answer)",
          text: "1. **A real industry, often Indian** (bank, hospital, telecom, e-commerce, smart city; DPDP, ₹, +91).\n2. **Given numbers** that force a calculation: volumes, rates, counts, durations, sample sizes.\n3. **(a) 3 marks = calculate + design**: show the formula, substitute with units, give the result, draw the diagram/table.\n4. **(b) 2 marks = a twist one level deeper** than the topic line, usually a failure, a conflict or a hidden assumption (leakage, duplicates, retention, cycles, deletion, skew, bias).\n5. **Command words:** *compute, show whether, state, explain why, recommend, state one cost*. Answer each word visibly.",
        },
      ],
    },
    {
      id: "papers",
      heading: "2. The three mock papers",
      slides: "",
      blocks: [
        {
          type: "table",
          caption: "Each paper = 8 questions × 5 marks = 40 marks (one per sure-shot topic)",
          head: ["Topic", "Paper A", "Paper B", "Paper C"],
          rows: [
            ["1 Ingestion from different sources", "Retail chain: 4 sources, volumes, partitions, API rate limit; late & duplicate events", "Insurer: full snapshot misses the window → CDC; a silent column rename", "Telecom: 3 systems → golden customers by inclusion–exclusion; ambiguous matches"],
            ["2 XAI + lineage + data contracts", "Card-fraud bank: contract compliance over 30 days; decisions to re-review", "Loan declined by v3, approved by v4: a feature-definition change explained", "Write a contract, validate 8 records, use lineage to explain"],
            ["3 Missing values & outliers", "Basket values: impute, IQR vs z, effect on mean/variance", "Row deletion biases mean spend (MAR) by −9.5%", "Spend with a ₹25,000 VIP: z, min-max, log transform; keep or drop?"],
            ["4 Lineage & reproducibility", "Reproduce a 14-month-old model: storage of 3 versioning strategies", "Lineage graph impact analysis after a corrupted source", "Re-run gives AUC 0.83 vs 0.86: which lineage components were missing?"],
            ["5 Feature store & scalability", "Ride-hailing online/offline sizing with replicas", "12,000 req/s × 300 features: latency budget & nodes", "From 5 to 40 models: reuse savings and governance"],
            ["6 DAG A → B → C", "Bank pipeline: critical path, SLA, retries break the SLA", "Task C = load: fan-out DAG; a proposed cycle", "Permanent failure, all_done trigger rules, hourly scheduling"],
            ["7 1,500 samples, k = 5", "Fold sizes, fits, time vs hold-out/10-fold/LOOCV; bias–variance", "Tuning 12 configs; fold-score spread; k = 5 vs 10", "Daily time-ordered data: why shuffled k-fold leaks; forward-chaining folds"],
            ["8 Multilingual LLM preprocessing", "22-language helpdesk: tokens per language, context window", "Vocabulary 32k–256k: embedding parameters vs tokens", "Cleaning funnel + balanced language sampling"],
          ],
        },
        {
          type: "callout",
          kind: "tip",
          title: "How to use",
          text: "- Sit **one paper at a time**, timed like the real exam, on paper. Allow about **4 minutes per mark-group** (12 for (a), 8 for (b)).\n- Then open the solutions and **mark yourself** with the marking scheme.\n- Redo the questions you lost marks on using the **topic page** linked in the solution (L7, L9, L10, L11, L12, L14 have the full 7-part notes and more numericals).\n- The questions avoid the numbers used in the past-week paper and in the T1-N1 … T8-N4 practice items, so they test the **method**, not memory.",
        },
      ],
    },
  ],

  problems: [
    // ======================================================================= PAPER A
    {
      title: "A-Q1 · Topic 1 · Retail chain: ingesting four different sources",
      level: "Paper A",
      marks: 5,
      question: `**KiranaMart** (400 stores + an e-commerce app) is building one data platform for demand forecasting. Sources:
- **S1** store POS databases (PostgreSQL): 25,000 transactions per store per day, 0.8 KB each;
- **S2** app clickstream: average 3,000 events/s, peak 6× average, 0.5 KB each;
- **S3** supplier inventory: 12 files/day of 2 GB each, delivered by SFTP;
- **S4** loyalty program (SaaS): 2.4 million changed member records/day (1 KB each); its API allows 100 requests/minute, 500 records per request.

(a) Propose an ingestion method and batch/stream mode for each source. Compute the daily volume per source and in total, the clickstream peak in MB/s and the number of stream partitions needed at peak with 20% headroom if one partition sustains 2 MB/s, and check whether the API limit allows S4 to be pulled daily. **[3]**
(b) Stores in rural areas lose connectivity, so up to 6 hours of POS events arrive late, and the event platform delivers at-least-once. Explain how the pipeline should handle late and duplicate events so that daily sales features stay correct. **[2]**`,
      solution: `### (a) Methods
| Source | Method | Mode | PDF |
|---|---|---|---|
| S1 POS DBs | Log-based **CDC** → stream | Near real time | pp. 522–524 |
| S2 clickstream | **Event streaming** | Stream | pp. 484–485, 526 |
| S3 supplier files | **SFTP** file landing | Batch (time-based) | pp. 503, 530 |
| S4 loyalty SaaS | **API** connector, differential pull | Batch | pp. 504, 525 |

### Volumes (1 GB = 1,000 MB = 10⁶ KB)
- S1: 400 × 25,000 × 0.8 KB = 8,000,000 KB = **8 GB/day**
- S2: 3,000 × 0.5 = 1,500 KB/s = **1.5 MB/s** → × 86,400 = **129.6 GB/day**
- S3: 12 × 2 = **24 GB/day**
- S4: 2.4 M × 1 KB = **2.4 GB/day**
- **Total ≈ 164 GB/day**

### Partitions
Peak = 6 × 1.5 = 9 MB/s; × 1.2 headroom = 10.8 MB/s → 10.8 ÷ 2 = 5.4 → **6 partitions** (round up).

### API check
100 req/min × 500 = 50,000 records/min → 2,400,000 ÷ 50,000 = **48 minutes/day**, well within a day → **feasible** as a nightly differential pull.

### (b) Late and duplicate events
- **Event time, not arrival time:** aggregate by the sale's timestamp. Set a **late-data cut-off** (e.g. 6 h + margin) after which the day's window is closed; events later than that go to a correction path (PDF p. 510).
- **Duplicates:** at-least-once delivery means repeats and out-of-order messages (PDF p. 511). **Dedup on (store_id, transaction_id)** before aggregating.
- **Errors:** malformed or oversized events go to a **dead-letter queue**, not dropped silently (PDF p. 516).
- **Recompute:** keep raw events (retention/replay, PDF pp. 512, 514) and recompute the affected day once the late events arrive, overwriting it (idempotent, PDF p. 811).

### Marking scheme (3 + 2)
(a) method table with reasons 1 · volumes + total ½ · partitions with round-up 1 · API check ½. (b) cut-off/event time 1 · dedup key + DLQ/recompute 1.`,
    },
    {
      title: "A-Q2 · Topic 2 · Card-fraud model: contract compliance, lineage and the regulator",
      level: "Paper A",
      marks: 5,
      question: `A bank's card-fraud model uses a daily **merchant-risk feed** from a partner. The **data contract** requires: delivery by 05:00, completeness ≥ 99.5%, and \`risk_score\` in [0, 1]. Over 30 days, the feed was **late on 3 days**, **below 99.5% completeness on 2 days**, and **both late and incomplete on 1 of those days**. The model screens **40,000 transactions/day**. A regulator now asks the bank to justify the transactions it **declined on non-compliant days**.
(a) Compute the number of non-compliant days, the compliance rate, and how many screened transactions came from non-compliant days. Describe what the data contract and the data lineage must record so that each such decision can be explained. **[3]**
(b) Discuss how integrating lineage and contracts changes **transparency** and **accountability** in this explainable-AI system. **[2]**`,
      solution: `### (a)
Non-compliant days = late ∪ incomplete = 3 + 2 − 1 = **4 days** → compliance = 26 ÷ 30 = **86.7%**.
Transactions screened on those days = 4 × 40,000 = **160,000** (their declines need a data trail).

**Contract must record** (PDF p. 495): what data (fields, meaning, \`risk_score\` range), method (full/incremental), frequency and deadline, completeness threshold, and **contacts** for the partner and the bank; versioned and machine-checkable.

**Lineage must record** (PDF pp. 496, 740, 746): for each run, which feed file and version was used (or that it was quarantined); the transformations into features; the model version; and per decision, the feature values and their top contributions (SHAP, PDF p. 899). Regulators require documented lineage (traceability, PDF p. 551).

### (b)
- **Transparency:** the bank can show, for any declined transaction, the exact input file, its contract status (late/incomplete), the features and the model version. The explanation is reproducible, not reconstructed from memory (PDF pp. 746, 999).
- **Accountability:**
  - the contract names who owns the feed, so breaches are attributable and escalated (PDF p. 495);
  - validation governance asks *“who's accountable end-to-end?”* and keeps decisions traceable and auditable (PDF p. 964);
  - the organisation can demonstrate compliance (PDF p. 1255).
- **Cost:** metadata capture and contract maintenance add effort.

### Marking scheme
(a) 4 days and 86.7% 1 · 160,000 ½ · contract contents 1 · lineage contents ½. (b) transparency 1 · accountability 1.`,
    },
    {
      title: "A-Q3 · Topic 3 · Basket values: missing data, an extreme order, and the model",
      level: "Paper A",
      marks: 5,
      question: `An e-commerce team predicts next-month spend. Average basket value (₹) for 12 customers:
**450, 520, –, 610, 480, 39,000, 550, –, 505, 590, –, 470** (– = missing).
(a) Compute the missing-value ratio, the mean and median of the observed values, the IQR fences (1.5 × IQR) and the z-score of 39,000. Show the effect on the mean if the missing values are filled with the observed mean, and propose a better treatment with its resulting mean and variance. **[3]**
(b) Explain how your treatment affects the **reliability** and **performance** of a linear-regression model, and what must be true of the statistics used in production. **[2]**`,
      solution: `### (a)
Missing-value ratio = 3 ÷ 12 = **25%** (PDF p. 388). Observed (9), sorted: 450, 470, 480, 505, 520, 550, 590, 610, 39,000.
- Mean = 43,175 ÷ 9 = **₹4,797.2**; median = **₹520** (the 5th value).
- **IQR** *(not in PDF: exam method)*: Q1 = median(450, 470, 480, 505) = 475; Q3 = median(550, 590, 610, 39,000) = 600; IQR = 125. Fences = 475 − 187.5 = **287.5** and 600 + 187.5 = **787.5** → **39,000 is an outlier**.
- **z-score** = (39,000 − 4,797.2) ÷ 12,092.6 = **2.83**. Below 3, so the z-rule **misses** it: the outlier inflates the SD (masking). IQR is more robust.
- **Mean imputation** fills ₹4,797 for 3 ordinary customers: a value higher than every normal customer's. Mean stays 4,797, variance 109.7 million. This is **bias injected by imputation** (PDF p. 888).
- **Better:** verify 39,000 (a bulk B2B order or a typo?). If it is not a regular consumer basket, remove or cap it. Then **median-impute** with the clean median (505 + 520) ÷ 2 = **₹512.5**, and add a *was_missing* flag (PDF pp. 885–888). Result: 11 values, mean **₹519.3**, population variance **2,117.2** (SD 46.0).

### (b)
- **Reliability:** the model is not driven by one atypical order. A robust fill avoids biased guesses. Linear regression is sensitive to outliers (PDF p. 569).
- **Performance:** a better fit for the majority. Keep the treatment only if hold-out error improves (PDF p. 570).
- **Production:** the median, fences and scaling statistics must be computed on the **training split only** and **reused** at serving, or you get leakage and skew (PDF pp. 888, 891).

### Marking scheme
(a) ratio, mean, median ½ · IQR fences + verdict 1 · z masking ½ · mean-imputation effect + better treatment with numbers 1. (b) reliability 1 · performance/production 1.`,
    },
    {
      title: "A-Q4 · Topic 4 · Reproducing a 14-month-old claims model",
      level: "Paper A",
      marks: 5,
      question: `An insurer must re-create claims model **v5**, trained 14 months ago, for an audit. Its training table (**2 TB**) changes by **0.5% per day**, and any day of the last **540 days** must be reproducible.
(a) Compare the storage needed for (i) daily full snapshots, (ii) valid_from / valid_to versioning (append only changed rows), (iii) weekly full snapshots plus daily changes. Recommend one, and list everything besides the data that must be versioned to reproduce v5. **[3]**
(b) Explain the impact of lineage and reproducibility on the insurer's ability to prove **data provenance** and **model integrity**. **[2]**`,
      solution: `### (a) Daily change = 0.5% × 2 TB = 0.01 TB
- (i) Full daily snapshots: 540 × 2 TB = **1,080 TB**
- (ii) valid_from / valid_to: 2 + 540 × 0.01 = **7.4 TB** (PDF p. 725)
- (iii) Weekly full + daily changes: ⌈540 ÷ 7⌉ = 78 snapshots × 2 TB = 156 TB + 5.4 TB = **161.4 TB**

**Recommend (ii)** (or a tool that doesn't copy unchanged data, PDF p. 726): about **146× less** than (i), and it supports time travel to any date. Full duplication is the least space-efficient (PDF p. 724); storage is the main versioning challenge (PDF p. 727).

**Also version** (lineage-tracker components, PDF pp. 743–745): infrastructure as code, implementation code, the **feature list/feature versions** (feature store), model algorithm code, and the **container image**, plus hyperparameters and run metadata (PDF p. 746).

### (b)
- **Provenance:** the insurer can show where every training row came from and each transformation applied (PDF pp. 739, 746). Tools such as DVC and Pachyderm record provenance automatically (PDF pp. 732–733).
- **Integrity:** re-running v5 with the same data, code, features and image reproduces the same model. This proves the audited model is the one that was validated and deployed (reproducibility tests, PDF p. 963; Delta versioning → audit trails, reproducible experiments, PDF p. 737).
- Without these, the audit can't be answered.

### Marking scheme
(a) three storage figures 1½ · recommendation with reason ½ · other components 1. (b) provenance 1 · integrity 1.`,
    },
    {
      title: "A-Q5 · Topic 5 · Ride-hailing feature store: sizing for scale",
      level: "Paper A",
      marks: 5,
      question: `A ride-hailing company serves ETA and pricing models from a feature store. **8 million riders × 60 features** and **0.5 million drivers × 200 features**, 8 bytes per value. The online store keeps the latest values with **40% key/index overhead** and **3 replicas**. The offline store keeps **hourly** driver snapshots and **daily** rider snapshots for **90 days**.
(a) Compute the online-store size and the offline-store size. Explain which part of the feature store each number scales with. **[3]**
(b) How does this design make the ML system scalable, and what consistency trade-off must the pricing team accept? **[2]**`,
      solution: `### (a)
Riders = 8 M × 60 × 8 B = **3.84 GB**; drivers = 0.5 M × 200 × 8 B = **0.8 GB**.
**Online** = (3.84 + 0.8) × 1.4 × 3 = **19.49 GB**. This scales with *entities × features × replicas*: only the **latest value per entity** (PDF p. 914).
**Offline** = drivers 0.8 GB × 24 × 90 = 1,728 GB + riders 3.84 GB × 90 = 345.6 GB = **≈ 2,073.6 GB ≈ 2.07 TB**. This scales with *history × snapshot frequency*; it lives in a lake/warehouse (PDF pp. 907, 914).

### (b)
- **Scalability:**
  - online and offline stores scale independently: add replicas near the consumers for request load (PDF p. 919), add cheap storage for history;
  - features are computed once and reused by ETA and pricing (PDF p. 904);
  - the registry keeps definitions consistent as teams grow (PDF p. 918).
- **Trade-off:** online stores are usually **eventually consistent** (PDF p. 914), so a replica may briefly serve a slightly older value. The team must monitor **staleness** (PDF p. 917) and accept small differences between replicas.

### Marking scheme
(a) rider/driver sizes ½ · online 1 · offline 1 · scaling explanation ½. (b) two scalability points 1 · eventual-consistency trade-off 1.`,
    },
    {
      title: "A-Q6 · Topic 6 · Bank pipeline DAG: critical path, SLA and retries",
      level: "Paper A",
      marks: 5,
      question: `A bank's nightly credit-model workflow: **A1** ingest core-banking (25 min), **A2** ingest cards (15), **A3** ingest bureau file (35); **B1** validate (10, after A1–A3); **B2** process / build features (20, after B1); **C** train model (45, after B2); **D** evaluate vs production (10); **E** deploy only if better (5). The run starts at **00:30** and must finish by **03:00**.
(a) Construct the DAG. Compute the critical path, the end-to-end time with unlimited workers and with everything run one after another, and state whether the SLA is met. **[3]**
(b) One night B1 fails twice (each failed attempt runs its full 10 minutes) and succeeds on the third attempt; retry delay is 5 minutes. When does the run finish? Explain two benefits of managing this workflow as a DAG. **[2]**`,
      solution: `### (a)
\`\`\`flow
A1 core banking 25 -> B1 validate 10
A2 cards 15 -> B1 validate 10
A3 bureau 35 -> B1 validate 10 -> B2 features 20 -> C train 45 -> D evaluate 10 -> E deploy if better 5
\`\`\`
- B1 waits for the slowest ingestion: max(25, 15, 35) = 35.
- **Critical path:** A3 → B1 → B2 → C → D → E = 35 + 10 + 20 + 45 + 10 + 5 = **125 min** → finishes **02:35 ✓** (SLA 150 min).
- Sequential: 25 + 15 + 35 + 10 + 20 + 45 + 10 + 5 = **165 min** → 03:15 ✗.
- Parallel ingestion is what makes the SLA (PDF p. 772: tasks can be upstream, downstream or parallel).

### (b) Retries
- B1: 35 → 45 (fail), retry 50 → 60 (fail), retry 65 → **75** (success).
- B2 75–95, C 95–140, D 140–150, E 150–155 → **155 min → 03:05**: the **SLA is missed by 5 minutes**, so an SLA alert fires (PDF p. 779).
- Only B1 re-runs; A1–A3 stay successful.

**Benefits** (any two):
- the scheduler enforces dependency order and triggers tasks automatically (PDF pp. 777–778);
- retries handle transient errors without a human (PDF p. 779);
- logs, SLAs and saved state make failures visible and auditable (PDF pp. 779, 781);
- E deploys only if D shows the model is better (PDF p. 793).

### Marking scheme
(a) DAG 1 · critical path 125 with SLA verdict 1 · sequential 165 ½ · reason ½. (b) 155 min / 03:05 with SLA miss 1 · two benefits 1.`,
    },
    {
      title: "A-Q7 · Topic 7 · 1,500 samples, k = 5: compute and bias–variance",
      level: "Paper A",
      marks: 5,
      question: `A bank has **1,500** labelled loan applications. Training takes **4 seconds per 1,000 training samples** (linear).
(a) For **5-fold** cross-validation state the fold size, training/validation size per fit, number of fits, total training samples and total time. Compare in a table with an 80/20 hold-out, 10-fold and LOOCV. **[3]**
(b) Explain the trade-off between bias and variance when choosing k, and justify k = 5 for this dataset. **[2]**`,
      solution: `### (a)
5-fold: fold = 1,500 ÷ 5 = **300**; each fit trains on **1,200** and validates on **300**; **5 fits**; every sample validated once and trained on 4 times (PDF pp. 945, 947).
| Scheme | Fits | Train / validate | Total trained | Time |
|---|---|---|---|---|
| Hold-out 80/20 | 1 | 1,200 / 300 | 1,200 | 4.8 s |
| **5-fold** | **5** | **1,200 / 300** | **6,000** | **24 s** |
| 10-fold | 10 | 1,350 / 150 | 13,500 | 54 s |
| LOOCV | 1,500 | 1,499 / 1 | 2,248,500 | 8,994 s ≈ 2.5 h |
5-fold is 5× the hold-out but ~375× cheaper than LOOCV (*execution is longer*, PDF p. 948).

### (b) *(The bias–variance wording is the exam method; the PDF says a single partition can increase bias, p. 947, and LOOCV lowers bias, p. 948.)*
- **Small k** (e.g. 3): models train on less data (66.7%), so the estimate is **pessimistically biased**; cheap.
- **Large k** (10, LOOCV): training sets are almost the full data (**less bias**). But they overlap heavily and validation folds are tiny, so the estimate has **higher variance**, and compute grows with k.
- **k = 5:** 80% training data, 300-sample folds, 5 fits: a balance of bias, variance and cost for 1,500 samples. Keep a separate test set untouched (PDF pp. 943–944).

### Marking scheme
(a) 5-fold numbers 1 · comparison table with times 2. (b) bias side 1 · variance/compute + justification 1.`,
    },
    {
      title: "A-Q8 · Topic 8 · 22-language government helpdesk: tokens and context",
      level: "Paper A",
      marks: 5,
      question: `A government helpdesk LLM must answer in the languages listed in the DPDP Act's schedule. The training corpus has **3.0 billion words**: Hindi 40%, English 30%, Tamil 10%, Bengali 10%, other languages 10%. The current subword tokenizer produces **tokens per word**: English 1.3, Hindi 2.2, Tamil 3.1, Bengali 2.5, others 2.8. The context window is **8,192 tokens**.
(a) Compute the tokens per language, the total, each language's share of tokens, and the words per context window for English, Hindi and Tamil. **[3]**
(b) Describe the preprocessing, tokenization and embedding choices that would make this system work well across languages. **[2]**`,
      solution: `### (a) tokens = words × share × tokens per word
| Language | Words | Tokens | Share |
|---|---|---|---|
| Hindi | 1.2 B | 2.64 B | 41.7% |
| English | 0.9 B | 1.17 B | 18.5% |
| Tamil | 0.3 B | 0.93 B | 14.7% |
| Bengali | 0.3 B | 0.75 B | 11.8% |
| Others | 0.3 B | 0.84 B | 13.3% |
| **Total** | 3.0 B | **6.33 B** | 100% |
Words per 8,192-token window: English 8,192 ÷ 1.3 ≈ **6,301**; Hindi ≈ **3,723**; Tamil ≈ **2,642**. A Tamil user gets **less than half** the context of an English user and costs about 2.4× more per word.

### (b)
- **Preprocessing:**
  - detect and **tag the language** (ISO codes) to route, balance and evaluate per language (PDF pp. 1198, 1208);
  - deduplicate mirrored translations (PDF p. 1197);
  - normalise carefully per language: removing diacritics (PDF p. 1206) can change meaning in Indic scripts.
- **Tokenization:** a **subword** tokenizer trained on a **balanced multilingual corpus** handles rich morphology and unseen words (PDF p. 1204) and lowers tokens per word for Tamil and Bengali.
- **Embedding layer:** a lookup table/weight matrix with one row per token. A larger shared vocabulary costs more parameters but gives shorter sequences. Positional encoding is added, and similar tokens learn nearby vectors (PDF pp. 1210–1211).

### Marking scheme
(a) token table with total 1½ · shares ½ · words per window + inequality comment 1. (b) preprocessing 1 · tokenizer + embedding 1.`,
    },
    // ======================================================================= PAPER B
    {
      title: "B-Q1 · Topic 1 · Insurer: snapshot misses the window, then a silent schema change",
      level: "Paper B",
      marks: 5,
      question: `An insurer ingests its policy database (**400 million rows × 1.5 KB**) into a lakehouse every night. **0.8%** of rows change per day. The network link gives **80 MB/s** and the nightly window is **2 hours**.
(a) Show whether a nightly **full snapshot** fits the window, compute the same for **differential** ingestion, and recommend an ingestion method that also avoids overloading the production database. **[3]**
(b) Last month the source team renamed \`cust_id\` to \`customer_id\` without notice and features were wrong for 3 days. Explain how a **data contract** and **schema-evolution handling** at ingestion would have prevented this, and what version change the contract should get. **[2]**`,
      solution: `### (a)
- Full snapshot = 400 M × 1.5 KB = **600 GB** → 600,000 MB ÷ 80 MB/s = 7,500 s = **125 min > 120 min** → **does not fit**.
- Differential = 0.8% × 600 GB = **4.8 GB** (3.2 M rows) → 4,800 ÷ 80 = **60 s**.
- **Recommend log-based CDC:** read changes from the database log and stream them (PDF pp. 522–524), giving differential ingestion with no heavy scans of the primary. If batch queries are unavoidable, run them on a **read replica** or off-hours (PDF pp. 524, 528). Snapshots stay for an occasional full reload (PDF p. 504).

### (b)
- **Data contract** (PDF p. 495): the schema (field names and types) is part of the agreement, with named owners on both sides. A rename is a **breaking change**: it needs notice and a contract version bump **(major: e.g. 2.x.x → 3.0.0**, PDF p. 721).
- **At ingestion:** validate incoming data against the contract and fail fast/quarantine on a schema mismatch (pre-ingestion validation, PDF pp. 650–651). Use a **schema registry** to version changes and talk proactively with upstream teams (schema evolution, PDF p. 508).
- **Lineage** shows which features and models used \`cust_id\` (PDF p. 496), so the 3 days can be reprocessed.

### Marking scheme
(a) snapshot 125 min vs 120 1 · differential 4.8 GB / 60 s 1 · CDC + read replica recommendation 1. (b) contract + versioning 1 · validation/schema registry + lineage 1.`,
    },
    {
      title: "B-Q2 · Topic 2 · Declined by v3, approved by v4: explaining a changed decision",
      level: "Paper B",
      marks: 5,
      question: `A customer was **declined** by credit model **v3** in March and **approved** by **v4** in June, with almost the same profile. Decline threshold: risk > 0.25. Base risk 0.10 in both models. Feature contributions:
| Feature | v3 | v4 |
|---|---|---|
| credit_utilisation | +0.15 | +0.06 |
| days_past_due | +0.08 | +0.08 |
| income | −0.05 | −0.05 |
Lineage shows \`credit_utilisation\` **v1** (*maximum* monthly utilisation) was replaced by **v2** (*average* monthly utilisation) in May.
(a) Compute both risk scores and decisions, and explain the change using lineage and feature/contract versions. **[3]**
(b) The customer complains. How do data lineage and data contracts make the bank **transparent** and **accountable** in its reply? **[2]**`,
      solution: `> ⚠️ Additive contributions are the exam method; the PDF says SHAP measures each feature's contribution (p. 899).
### (a)
- v3: 0.10 + 0.15 + 0.08 − 0.05 = **0.28 > 0.25 → decline**
- v4: 0.10 + 0.06 + 0.08 − 0.05 = **0.19 ≤ 0.25 → approve**
- The only difference is **credit_utilisation**: +0.15 → +0.06. The customer's behaviour didn't change; the **feature definition** did (v1 max → v2 average).
- Lineage links each decision to its model version and feature versions (PDF pp. 744–746). Feature versioning records the definition change and supports rollback and audit (PDF pp. 931–932). The feature's definition, owner and change approval sit in the registry/contract (PDF pp. 924–927).

### (b)
- **Transparency:** the bank can tell the customer exactly why March differed from June (a documented definition change, not their data) and reproduce both explanations (PDF pp. 746, 999).
- **Accountability:**
  - the feature owner and the approval workflow for v2 are named (ownership and approval, PDF pp. 925–927);
  - the registry recorded who approved v4 after fairness/explainability checks (PDF p. 1042);
  - if v3 treated customers unfairly, the bank can identify everyone affected and review them (impact analysis, PDF p. 1000).

### Marking scheme
(a) both scores and decisions 1 · attribute the change to the definition 1 · lineage/versioning references 1. (b) transparency 1 · accountability 1.`,
    },
    {
      title: "B-Q3 · Topic 3 · Deleting rows biases average spend",
      level: "Paper B",
      marks: 5,
      question: `A purchase-behaviour survey has **2,000 customers**: **600 high spenders** (average monthly spend ₹80k) and **1,400 low spenders** (₹20k). **Income** is missing for **30%** of high spenders and **5%** of low spenders.
(a) Compute the number and percentage of rows with missing income, the true average spend, and the average spend after deleting rows with missing income. What type of missingness is this, and what is the bias? **[3]**
(b) Propose a better treatment and explain its effect on the reliability and performance of a churn model that uses income and spend. **[2]**`,
      solution: `### (a)
Missing = 0.30 × 600 + 0.05 × 1,400 = 180 + 70 = **250 rows (12.5%)**.
True mean spend = (600 × 80 + 1,400 × 20) ÷ 2,000 = 76,000 ÷ 2,000 = **₹38k**.
After row deletion: (420 × 80 + 1,330 × 20) ÷ 1,750 = (33,600 + 26,600) ÷ 1,750 = **₹34.4k** → bias **−₹3.6k (−9.5%)**. High spenders are under-represented.
Type: missingness depends on **another observed variable** (spend group) → **MAR**. If it depended on income itself (rich people hiding income), it would be **MNAR** (PDF pp. 882–884). Row deletion under MAR **creates bias** (PDF p. 886).

### (b)
**Impute income within spend groups** (median per group, like *the median temperature of July*, PDF p. 887) and add an **income_missing** flag, since the missingness itself carries information.
- **Reliability:** the sample keeps the true mix of spenders, so no systematic bias (PDF p. 886).
- **Performance:** all 2,000 rows are kept, so more signal and less overfitting.
- **Caveat:** imputation can inject bias or noise, or leak test information. Fit it on the training split only (PDF p. 888).

### Marking scheme
(a) 250 / 12.5% ½ · ₹38k and ₹34.4k 1 · bias −9.5% ½ · MAR with reason 1. (b) treatment 1 · reliability/performance 1.`,
    },
    {
      title: "B-Q4 · Topic 4 · A corrupted source: impact analysis with lineage",
      level: "Paper B",
      marks: 5,
      question: `Lineage for a retail bank's ML platform: sources **S1–S3** → datasets **D1–D5** → 12 features → models **M1–M4** → dashboards. Source **S2** was corrupted for 5 days. Lineage shows: S2 → D2, D4; D2 → F3, F4, F5; D4 → F9; M1 uses F3, F4; M2 uses F5, F9; M4 uses F9; M3 uses none of these. M1 → dashboards Db1, Db2; M2 → Db3; M4 → Db6.
(a) List the affected features, models and dashboards, and the share of models that need re-validation. Explain how versioning lets you restore correct outputs. **[3]**
(b) Explain how lineage and reproducibility affect the bank's ability to ensure **data provenance** and **model integrity** after this incident. **[2]**`,
      solution: `### (a)
Affected features: F3, F4, F5, F9 = **4 of 12**. Models: **M1, M2, M4** = **3 of 4 (75%)**; M3 unaffected. Dashboards: **Db1, Db2, Db3, Db6 = 4**.
This is **data impact analysis** (PDF p. 1000): without lineage you would check everything.
**Restore:**
1. Re-ingest S2 for the 5 days.
2. Re-create D2 and D4 as new **versions**.
3. Recompute F3, F4, F5, F9.
4. Retrain or re-score M1, M2, M4, or **roll back** to the last good model/feature versions (versioning → rollback, PDF pp. 718, 931).

Semantic versions record it: the corrected datasets get a **patch** bump (bug fix, PDF p. 721).

### (b)
- **Provenance:** for any dashboard number or prediction, the bank can show which source rows and transformations produced it, including whether the corrupted S2 days were involved (PDF pp. 739–740, 746).
- **Integrity:**
  - reproducibility proves that the re-trained M1/M2/M4 match their documented data and code, and that M3 is untouched (PDF pp. 741, 963);
  - the registry records the new versions and approvals (PDF pp. 1028–1049).

### Marking scheme
(a) affected lists 1½ · 75% ½ · restore via versioning 1. (b) provenance 1 · integrity 1.`,
    },
    {
      title: "B-Q5 · Topic 5 · 12,000 requests/s × 300 features: latency and nodes",
      level: "Paper B",
      marks: 5,
      question: `A recommendation service peaks at **12,000 requests/s**; each request needs **300 features** from 3 entities. The end-to-end p99 budget is **50 ms**. Model inference takes **25 ms**. Computing features on the fly from raw tables takes **120 ms**; a batched online feature-store lookup takes **8 ms**. One online node serves **400,000 feature reads/s**.
(a) Show which approach meets the budget. Compute feature reads/s at peak and the number of nodes with **30% headroom**. **[3]**
(b) The offline features used for training were computed by a different Spark job than the online ones. Explain the risk and how a feature store removes it at scale. **[2]**`,
      solution: `### (a)
- On the fly: 120 + 25 = **145 ms > 50 ms ✗**. Feature store: 8 + 25 = **33 ms ≤ 50 ms ✓**.
- Reads/s = 12,000 × 300 = **3,600,000**; with 30% headroom: × 1.3 = 4,680,000 → ÷ 400,000 = 11.7 → **12 nodes**.
- The online store serves precomputed latest values at low latency and is replicated near consumers (PDF pp. 907, 914, 919).

### (b)
**Training-serving skew:** if the training and serving definitions differ, the model sees different feature values in production: *catastrophic and hard-to-debug performance problems* (PDF pp. 610, 912).
The feature store holds **one definition in the registry** (PDF p. 918), runs the transformation once (PDF p. 915) and serves the same values offline (training) and online (serving). This consistency holds however many models and teams use it (PDF pp. 611, 912).

### Marking scheme
(a) both latency checks 1 · reads/s ½ · 12 nodes with round-up 1 · why the store is fast ½. (b) skew definition 1 · single-definition fix 1.`,
    },
    {
      title: "B-Q6 · Topic 6 · Task C = load: a fan-out DAG and a proposed cycle",
      level: "Paper B",
      marks: 5,
      question: `Tasks: **A** ingest data (sensor waits for the file; 30 min once it arrives), **B** process the ingested data (25), **C1** load to warehouse (15), **C2** load to feature store (10), **C3** data-quality report (5); **D** train model (40, after C2); **E** refresh dashboards (10, after C1).
(a) Construct the DAG, compute the critical path and minimum end-to-end time, and compare with sequential execution. A colleague proposes "re-run A if D's accuracy is low". Show why this is rejected and suggest an alternative. **[3]**
(b) C1 appends to the warehouse table. Explain what goes wrong if C1 is retried after a partial load, and the DAG design rules that prevent it. **[2]**`,
      solution: `### (a)
\`\`\`flow
Sensor: file arrives -> A ingest 30 -> B process 25 -> C2 load feature store 10 -> D train 40
B process 25 -> C1 load warehouse 15 -> E refresh dashboards 10
B process 25 -> C3 quality report 5
\`\`\`
- Paths: A-B-C2-D = 30 + 25 + 10 + 40 = **105 min (critical path)**; A-B-C1-E = 80; A-B-C3 = 60.
- Minimum end-to-end = **105 min**; sequential = 30 + 25 + 15 + 10 + 5 + 40 + 10 = **135 min**. The fan-out C1/C2/C3 runs in parallel.
- **“Re-run A if D is low”** adds an edge D → A, creating the cycle **A → B → C2 → D → A**. A DAG must be **acyclic**, or the pipeline could run endlessly (PDF pp. 773–774), so the scheduler rejects it.
- **Alternative:** let D raise an **alert** or **trigger a new DAG run** (next schedule or event), not a loop inside the DAG (triggers, PDF p. 792).

### (b)
A retried **append** after a partial load **duplicates rows**: the partial rows plus the full reload. Downstream sums (dashboards, features) are inflated.
**Rules:**
- **Idempotent:** rerunning gives the same result as running once. Overwrite the run's partition, or merge on a key (PDF pp. 811, 817).
- **Atomic:** load into staging and publish only when complete, so it succeeds or fails fully (PDF pp. 812, 818).

### Marking scheme
(a) DAG 1 · 105 vs 135 1 · cycle explanation + alternative 1. (b) duplication explained 1 · idempotent + atomic fix 1.`,
    },
    {
      title: "B-Q7 · Topic 7 · Tuning with 5-fold CV: cost and stability of the estimate",
      level: "Paper B",
      marks: 5,
      question: `On a **1,500-sample** dataset you tune a gradient-boosting model over **3 learning rates × 4 depths** with **5-fold** CV, then refit the best configuration on all data. Training costs **0.75 s per 1,000 samples**. The best configuration's 5 fold accuracies are **0.82, 0.85, 0.79, 0.84, 0.80**.
(a) Compute the number of fits and the total training time, and the same for 10-fold CV. Compute the mean and (population) standard deviation of the fold accuracies. **[3]**
(b) Interpret the spread of fold scores in terms of bias and variance, and say whether you would move to 10-fold. **[2]**`,
      solution: `### (a)
- Configurations = 3 × 4 = 12.
- **5-fold:** 12 × 5 = 60 fits on 1,200 samples (0.9 s each) = 54 s, + 1 refit on 1,500 (1.125 s) → **61 fits, ≈ 55.1 s**.
- **10-fold:** 12 × 10 = 120 fits on 1,350 samples (1.0125 s each) = 121.5 s, + 1.125 → **121 fits, ≈ 122.6 s**, about **2.2×** the cost.
- Fold accuracies: mean = 4.10 ÷ 5 = **0.82**. Deviations 0, +0.03, −0.03, +0.02, −0.02 → variance = 0.0026 ÷ 5 = 0.00052 → **SD ≈ 0.023**.

### (b) *(exam method; the PDF covers the k-fold procedure, pp. 945–947)*
- An SD of about 0.02 is the **variance** of the estimate across data splits; the mean 0.82 is the estimate. Each model sees 80% of the data, so the estimate is slightly pessimistic (**bias**).
- 10-fold would reduce that bias a little (90% training data) but makes folds smaller (150) and doubles the cost.
- With this moderate spread, **5-fold is adequate**. Move to 10-fold only if decisions between configurations are closer than the spread, and keep a held-out test set (PDF pp. 943–944).

### Marking scheme
(a) fits and times for 5-fold 1 · 10-fold 1 · mean and SD 1. (b) bias/variance interpretation 1 · recommendation 1.`,
    },
    {
      title: "B-Q8 · Topic 8 · Choosing the vocabulary size: embedding parameters vs tokens",
      level: "Paper B",
      marks: 5,
      question: `A multilingual LLM uses **2,048-dimensional** embeddings. For **1 billion words** of Indic text, candidate tokenizers give these average tokens per word:
| Vocabulary | 32k | 64k | 128k | 256k |
|---|---|---|---|---|
| tokens/word | 3.4 | 2.6 | 2.0 | 1.7 |
(a) Compute the embedding-layer parameters and fp16 memory (2 bytes per parameter) for each vocabulary, and the total Indic tokens. Recommend a size. **[3]**
(b) Explain how the embedding layer works and why the choice matters for multilingual quality. **[2]**`,
      solution: `### (a)
Embedding layer = lookup table / weight matrix with **one row per token** (PDF p. 1211) → parameters = vocabulary × 2,048.
| Vocab | Params | fp16 memory | Indic tokens |
|---|---|---|---|
| 32,000 | 65.5 M | 0.13 GB | 3.4 B |
| 64,000 | 131.1 M | 0.26 GB | 2.6 B |
| 128,000 | 262.1 M | 0.52 GB | 2.0 B |
| 256,000 | 524.3 M | 1.05 GB | 1.7 B |
- From 32k → 128k, tokens fall **41%** (3.4 → 2.0 B) for +197 M parameters.
- From 128k → 256k, they fall only 15% more for +262 M parameters.
- **Recommend 128k**: the knee of the curve.
*(The parameter count is the rows × columns of the PDF's lookup table: exam method.)*

### (b)
- Each token ID selects its row: the initial vector. **Positional encoding** is added and the vectors go to the transformer blocks; the matrix is learned with the model so that **semantically similar tokens move close together** (PDF pp. 1210–1211).
- For multilingual text, a vocabulary built on a balanced multilingual corpus gives Indic words fewer, more meaningful **subword** pieces (PDF p. 1204). The result: shorter sequences, more context per window and better-trained rows.
- Too large a vocabulary leaves rare-language rows under-trained and costs memory.

### Marking scheme
(a) parameter + memory table 1½ · tokens ½ · recommendation with reason 1. (b) mechanism 1 · multilingual effect 1.`,
    },
    // ======================================================================= PAPER C
    {
      title: "C-Q1 · Topic 1 · Telecom: three systems, one customer count",
      level: "Paper C",
      marks: 5,
      question: `After standardising identifiers (email lower-case; phone to 10 digits), a telecom's three systems hold these **distinct customers**: **Billing 5.0 M**, **CRM 4.2 M**, **App 3.1 M**. Matching finds: Billing∩CRM 3.6 M, Billing∩App 2.6 M, CRM∩App 2.3 M, in all three 2.1 M.
(a) Compute the number of **unique (golden) customers**, the customers found in only one system, and the average number of source records per golden customer. Name the ingestion method you would use for each system and justify it. **[3]**
(b) 3% of the Billing∩App matches (78,000) are **ambiguous** (one phone shared by a family). How should ingestion handle them, and which ingestion challenges from the course does this project illustrate? **[2]**`,
      solution: `### (a) Inclusion–exclusion *(exam method; the PDF covers golden sources/MDM, pp. 100, 201)*
Unique = 5.0 + 4.2 + 3.1 − 3.6 − 2.6 − 2.3 + 2.1 = **5.9 M golden customers**.
Only one system: Billing 5.0 − 3.6 − 2.6 + 2.1 = **0.9 M**; CRM 4.2 − 3.6 − 2.3 + 2.1 = **0.4 M**; App 3.1 − 2.6 − 2.3 + 2.1 = **0.3 M** → 1.6 M; so 4.3 M are in two or more systems.
Records per golden customer = 12.3 ÷ 5.9 ≈ **2.08**.
**Methods:**
- Billing DB: **log-based CDC** (PDF pp. 522–524).
- CRM SaaS: **API** differential pull (PDF pp. 504, 525).
- App events: **event streaming** (PDF p. 526).

All land raw first, then go to matching (PDF p. 489).

### (b)
- **Ambiguous matches:** don't auto-merge. **Quarantine** them with a flag (dead-letter-style review, PDF p. 516), keep the native IDs, and resolve with more attributes. Record the decision in **lineage** (PDF p. 496). In ML splits, keep each golden customer, and each unresolved cluster, on **one side** (dedupe before splitting, PDF p. 349).
- **Challenges illustrated** (PDF p. 491): **complexity takes time** (custom matching per source), **change takes time** (every source change means rework; 90% of effort goes on maintenance and break-fix), and **maintenance and rework**.
- Data contracts with each source owner reduce the surprises (PDF p. 495).

### Marking scheme
(a) 5.9 M 1 · single-system counts + 2.08 1 · methods 1. (b) ambiguous handling 1 · challenges named 1.`,
    },
    {
      title: "C-Q2 · Topic 2 · Write the contract, validate the feed, explain the decision",
      level: "Paper C",
      marks: 5,
      question: `A lender's credit-scoring system receives an **employment feed** from an HR-verification vendor. Eight records arrived today:
| id | employment_type | monthly_income | updated_at (hours ago) |
|---|---|---|---|
| 1 | salaried | 85,000 | 3 |
| 2 | self-employed | 1,20,000 | 5 |
| 3 | SALARIED | 60,000 | 2 |
| 4 | salaried | (null) | 4 |
| 5 | student | 0 | 1 |
| 6 | salaried | 72,000 | 30 |
| 7 | self-employed | 95,000 | 6 |
| 8 | salaried | −5,000 | 2 |
(a) Write the key clauses of a data contract for this feed (at least five, including validity rules). Apply your validity rules to the 8 records and compute the rejection rate. Decide whether to accept the batch if the contract allows at most 10% invalid records. **[3]**
(b) Explain how this contract, together with data lineage, makes the lender's explainable-AI decisions more **transparent** and its staff more **accountable**. **[2]**`,
      solution: `### (a) Contract clauses (PDF p. 495)
1. **What:** fields \`id\`, \`employment_type\`, \`monthly_income\`, \`updated_at\`.
2. **Method:** incremental (changed records).
3. **Frequency:** daily by 06:00.
4. **Owners/contacts:** vendor data team and lender ingestion team.
5. **Validity:** \`employment_type\` ∈ {salaried, self-employed} (lower-case); \`monthly_income\` not null and ≥ 0; \`updated_at\` ≤ 24 h old.
6. **Threshold:** ≤ 10% invalid, otherwise quarantine.
7. **Versioning:** semantic versions (PDF p. 721).

Stored in Git and checked automatically (PDF p. 495).

**Validation** (exam data):
- id 3: "SALARIED", a case violation (fixable by normalising, but invalid as delivered);
- id 4: null income;
- id 5: "student" is not an allowed type;
- id 6: 30 h > 24 h, stale;
- id 8: negative income.

**Invalid = 5 of 8 = 62.5% > 10% → reject (quarantine) the batch** and notify the vendor contact.

### (b)
- **Transparency:** every decision's explanation can name the employment data used, its contract version and validation status, traced through lineage to the vendor file (PDF pp. 496, 746). Customers and regulators see a documented chain, not a black box (traceability, PDF p. 551).
- **Accountability:**
  - the contract assigns responsibility to the vendor and the ingestion owner (PDF p. 495);
  - rejected batches and who approved overrides are logged;
  - governance ensures bad data does not propagate (PDF p. 497).

### Marking scheme
(a) ≥ 5 sensible clauses 1 · violations identified 1 · 62.5% and decision 1. (b) transparency 1 · accountability 1.`,
    },
    {
      title: "C-Q3 · Topic 3 · A ₹25,000 VIP: z-scores, scaling and a log transform",
      level: "Paper C",
      marks: 5,
      question: `Monthly spend (₹) of six loyalty-programme customers: **1,200, 1,350, 1,100, 1,500, 1,250, 25,000**.
(a) Compute the z-scores (population SD), the min-max scaled values, and the z-scores after a **log₁₀ transform**. What do these show about scaling with an extreme value present? **[3]**
(b) The ₹25,000 customer is a genuine VIP, not an error. Should you remove the value? Explain the effect of your choice on the reliability and performance of (i) a logistic-regression model and (ii) a tree-based model. **[2]**`,
      solution: `### (a)
- Mean = 31,400 ÷ 6 = **₹5,233.3**; population SD = **₹8,840.8**.
- z-scores: −0.46, −0.44, −0.47, −0.42, −0.45, **+2.24**. Five customers are squashed into about −0.47 to −0.42, so their real differences (₹1,100 vs ₹1,500) almost vanish.
- **Min-max:** 0.004, 0.011, 0, 0.017, 0.006, **1**. The five normal customers sit in 0–0.017: the feature carries almost no information for them.
- **log₁₀:** 3.079, 3.130, 3.041, 3.176, 3.097, 4.398 → z = −0.50, −0.39, −0.58, −0.30, −0.46, 2.23. The ordinary customers are spread more evenly and the VIP stays distinguishable.
- **Shows:** an extreme value dominates min-max and z-scaling. A log transform reduces skew (PDF p. 891); standardisation is said to help with outliers (PDF p. 350).

### (b)
**Keep it** (genuine); don't delete real examples (PDF p. 570). Use a log transform or cap for models that are sensitive.
- **(i) Logistic regression** is sensitive to outliers (PDF p. 569). Without treatment the coefficient is dominated by one customer (worse reliability); with the log, performance on the majority improves.
- **(ii) Trees** split on thresholds and are much less affected by scale (PDF p. 891 notes scaling matters especially for some classical algorithms), so keep the raw value.
- Either way, compute scaling statistics on the training split only and reuse them (PDF p. 891), and keep a change only if hold-out performance improves (PDF p. 570).

### Marking scheme
(a) z-scores 1 · min-max ½ · log z ½ · interpretation 1. (b) keep vs remove with reason ½ · logistic ¾ · tree ¾.`,
    },
    {
      title: "C-Q4 · Topic 4 · Re-training gives AUC 0.83 instead of 0.86: what wasn't tracked?",
      level: "Paper C",
      marks: 5,
      question: `A fraud team re-trains model **v7** "with the same code" and gets **AUC 0.83** instead of the documented **0.86**. Its lineage record contains: dataset snapshot v12 ✓, code commit ✓, hyperparameters ✓, random seed ✗, feature definitions ✗ (the feature store has moved from v3 to v4), container image ✗ (a library was upgraded), infrastructure configuration ✗.
(a) Using the lineage-tracker components from the course, compute what share of the required components was captured, identify the likely causes of the AUC gap, and state what must be versioned to make v7 reproducible. **[3]**
(b) Explain how this failure affects data and model management, and the organisation's ability to show provenance and integrity to an auditor. **[2]**`,
      solution: `### (a)
Course lineage-tracker components (PDF pp. 743–745): (1) infrastructure as code, (2) data, (3) implementation code, (4) model feature list (feature-store versions), (5) model algorithm code, (6) model container image.
Captured: data ✓, implementation code ✓, algorithm code ✓ (in the same commit) = **3 of 6 (50%)**. Missing: IaC, feature list, container image (plus the random seed).
**Likely causes of 0.86 → 0.83:**
- **feature definitions v3 → v4**: different feature values;
- **library upgrade** in the container image;
- **random seed** not fixed.
- Infrastructure differences can matter too.

**To reproduce:** pin the feature-set version in the feature store (PDF pp. 744, 931–932), store the container image in a registry (PDF p. 745), keep the IaC in version control (PDF p. 743), and log the seed with the run metadata (PDF p. 746).

### (b)
- **Data and model management:** the team cannot roll back or compare experiments fairly, and debugging becomes guesswork (versioning benefits, PDF pp. 718, 931).
- **Provenance:** they can show which raw data was used (snapshot v12), but **not** the exact features derived from it.
- **Integrity:** they cannot prove the deployed v7 is the one validated (reproducibility tests and change control, PDF p. 963).
- Fix: treat the lineage record as a **release gate** in the model registry (PDF pp. 1028–1049).

### Marking scheme
(a) six components + 50% 1 · causes 1 · what to version 1. (b) management impact 1 · provenance/integrity 1.`,
    },
    {
      title: "C-Q5 · Topic 5 · From 5 to 40 models: reuse, cost and governance",
      level: "Paper C",
      marks: 5,
      question: `In year 1 an e-commerce company had **5 models × 30 features**. By year 3 it runs **40 models × 30 features**, but a feature-registry audit finds only **300 unique features**. Each feature pipeline costs **₹500/day** to run.
(a) Compute the pipelines and daily cost with and without a feature store in year 3, and the % saving. Explain which feature-store components make this reuse possible. **[3]**
(b) With 40 models and many teams, what new problems appear, and which feature-governance practices from the course address them? **[2]**`,
      solution: `### (a)
- Without a store: 40 × 30 = **1,200 pipelines** → 1,200 × ₹500 = **₹6,00,000/day**.
- With a store: **300 pipelines** → **₹1,50,000/day** → saving **75%** (year 1 needed only 150).
- **Components** (PDF pp. 912–918):
  - the **registry** is the single source of truth, so teams discover existing features;
  - **transform** computes each feature once on a schedule;
  - **storage**: offline for training, online for serving;
  - **serving** gives one access path everywhere.

  Reuse also includes *log and wait*: features computed at prediction time are reused for retraining (PDF p. 904).

### (b)
**New problems:** duplicate or conflicting definitions, unclear ownership, uncontrolled changes, compliance and access risks (PDF p. 921).
**Governance** (PDF pp. 922–933):
- naming and definition standards (e.g. user_transaction_counts_7d);
- an **owner** per feature;
- **approval workflows** (proposal → review → approval);
- **lifecycle stages** (experimental → staging → production → deprecated → retired);
- **access control**;
- **versioning**.

Implement it as code in Git with CI checks (PDF p. 933).

### Marking scheme
(a) pipelines and costs 1½ · 75% ½ · components 1. (b) problems ½ · governance practices 1½.`,
    },
    {
      title: "C-Q6 · Topic 6 · When B fails for good: trigger rules and scheduling",
      level: "Paper C",
      marks: 5,
      question: `An hourly DAG: **A** ingest (20 min) → **B** process (12 min per attempt) → **C** train (30 min). Two extra tasks: **F** cleanup of temporary files and **N** notify the team (2 min), both downstream of C with trigger rule **all_done**. B is configured with **3 retries** and a **4-minute retry delay**. One run, B fails on every attempt.
(a) Construct the DAG and compute when the run ends (minutes after start). State the status of C, F and N, and how many task instances the scheduler creates per day for the normal (successful) case. **[3]**
(b) Explain why using all_done for F was a bad choice here, and two benefits of a DAG-based orchestrator over cron scripts in this failure. **[2]**`,
      solution: `### (a)
\`\`\`flow
Hourly schedule -> A ingest 20 -> B process 12, retries 3 -> C train 30
C train 30 -> F cleanup, all_done
C train 30 -> N notify, all_done
\`\`\`
- **B:** 1 attempt + 3 retries = 4 attempts → 4 × 12 + 3 × 4 = 60 min → B finally **fails at 20 + 60 = 80 min**.
- **C** is **upstream_failed** (not run): the default rule is all_success (PDF p. 821).
- **F and N** run because their upstream is "done", so the run ends at about **82 min** (N 2 min; F in parallel).
- Normal day: 24 runs × 5 tasks = **120 task instances** (72 for A, B and C alone).
- Note: an 82-minute run on an **hourly** schedule overlaps the next run, so limit concurrency or extend the interval.

### (b)
- **all_done on cleanup is dangerous:** it deletes the temporary data even though the main task failed, making debugging impossible. Use all_done only for things like a final notification (PDF p. 821).
- **Benefits over cron** (any two):
  - automatic **retries** for transient errors (PDF p. 779);
  - downstream tasks don't run on bad input (dependencies);
  - **logs and saved state** show exactly which task failed and why, so you can re-run only B onwards (PDF pp. 779, 781, 806);
  - actionable **alerts** with DAG ID, task ID and log link (PDF p. 823).

### Marking scheme
(a) DAG ½ · 80/82 min 1 · statuses of C, F, N 1 · 120 instances ½. (b) all_done risk 1 · two benefits 1.`,
    },
    {
      title: "C-Q7 · Topic 7 · 1,500 daily records: why shuffled k = 5 leaks the future",
      level: "Paper C",
      marks: 5,
      question: `A retailer has **1,500 consecutive daily records** (about 4 years) to forecast tomorrow's demand. A data scientist runs **shuffled 5-fold CV** and reports MAPE 6%; the deployed model's MAPE is 14%.
(a) State the fold sizes and fits for shuffled 5-fold CV. Explain why its estimate is optimistic. Design a **forward-chaining** scheme with 5 test blocks of 250 days (each trained only on earlier days): give the training size of each split and the total training samples, compared with shuffled 5-fold. **[3]**
(b) Discuss the bias–variance and computational trade-offs of choosing k for this dataset. **[2]**`,
      solution: `### (a)
- Shuffled 5-fold: folds of **300**, train **1,200** / validate **300**, **5 fits** (PDF pp. 947, 949).
- **Why optimistic:** shuffling puts days *after* the validation days into training. Features such as recent sales then include information from the **future** (*feature coming from the future*: leakage, PDF p. 599). Real deployment only has the past, hence 6% vs 14%.
- **Forward chaining** *(not in PDF: exam method)*: test blocks 2–6 of 250 days, each trained on all earlier days:

| Split | Train days | Test days |
|---|---|---|
| 1 | 1–250 (250) | 251–500 |
| 2 | 1–500 (500) | 501–750 |
| 3 | 1–750 (750) | 751–1,000 |
| 4 | 1–1,000 (1,000) | 1,001–1,250 |
| 5 | 1–1,250 (1,250) | 1,251–1,500 |

  Total training samples = 250 + 500 + 750 + 1,000 + 1,250 = **3,750**, versus 5 × 1,200 = 6,000 for shuffled 5-fold: **37.5% cheaper**, and honest.

### (b)
- **Bias:** early splits train on little data (250 days), so the estimate is pessimistic for them. More splits mean more small-training folds. With a single partition, the PDF warns of increased bias (p. 947).
- **Variance:** few test blocks mean a noisier average; many tiny blocks mean noisy individual scores.
- **Compute:** grows with the number of splits. LOOCV is impossible here anyway, because it ignores time order and takes 1,500 fits (PDF p. 948).
- About 5 blocks of 250 days is a balanced choice; weight the later (larger-training) splits when judging the model.

### Marking scheme
(a) fold sizes ½ · leakage explanation 1 · forward-chaining table + 3,750 vs 6,000 1½. (b) bias/variance 1 · compute 1.`,
    },
    {
      title: "C-Q8 · Topic 8 · Cleaning funnel and balanced language sampling",
      level: "Paper C",
      marks: 5,
      question: `A bank builds a multilingual assistant from **20 million** crawled documents. The pipeline: exact dedup removes **15%**, MinHash near-dedup removes **10%** of the rest, language identification drops **6%** (low confidence), toxicity filtering removes **2%**; PII is masked (no documents removed). The cleaned corpus is **70% English, 20% Hindi, 10% Tamil**. To avoid English dominance, training samples languages with probability proportional to the **square root** of their share.
(a) Compute the documents left after each step and the fraction kept, and the sampling share of each language. **[3]**
(b) For this corpus, explain normalisation and tokenization choices, and how the embedding layer supports cross-lingual behaviour. **[2]**`,
      solution: `### (a) Funnel
| Step | Documents |
|---|---|
| Start | 20,000,000 |
| Exact dedup (× 0.85) | 17,000,000 |
| Near dedup (× 0.90) | 15,300,000 |
| Language ID (× 0.94) | 14,382,000 |
| Toxicity (× 0.98) | **14,094,360** |
Kept ≈ **70.5%**. Dedup: PDF pp. 1196–1197; language detection: p. 1198; toxicity: pp. 1201–1203; PII masking: L15 pseudonymisation, pp. 1285–1286.

**Square-root sampling** *(not in PDF: exam method)*: √70 = 8.37, √20 = 4.47, √10 = 3.16; sum 16.0 → **English 52.3%, Hindi 27.9%, Tamil 19.8%**. Hindi and Tamil are boosted, so the model sees enough of them; language tags make this possible (PDF p. 1208).

### (b)
- **Normalisation** (PDF pp. 1205–1206): lowercasing and punctuation handling are safe for English. Removing accents or diacritics must be **language-aware**, since it can change words in Indic scripts.
- **Tokenization** (PDF p. 1204): a shared **subword** vocabulary trained on the balanced sample handles complex morphology and out-of-vocabulary words in all three languages.
- **Embedding layer** (PDF pp. 1210–1211): a learnable lookup table mapping each token ID to a vector, plus positional encoding. Training on mixed-language data places semantically similar tokens close together, which supports cross-lingual behaviour.

### Marking scheme
(a) funnel 1½ · 70.5% ½ · sampling shares 1. (b) normalisation ½ · tokenization ¾ · embeddings ¾.`,
    },
  ],

  quiz: [],
};
