// DMML — Exam summary: everything from all eight lectures on one page, for the night before the exam.
// The per-lecture sections are the lectures' own ⚡ Recap blocks (single source of truth), so this page
// always matches the Recap tabs. Sections 1–3 (how to answer, traps, checklist) live here.

import l1 from "./l1.js";
import l2 from "./l2.js";
import l3 from "./l3.js";
import l4 from "./l4.js";
import l5 from "./l5.js";
import l6 from "./l6.js";
import l7 from "./l7.js";
import l8 from "./l8.js";
import l9 from "./l9.js";
import l10 from "./l10.js";
import l11 from "./l11.js";
import l12 from "./l12.js";
import l13 from "./l13.js";
import l14 from "./l14.js";
import l15 from "./l15.js";
import l16 from "./l16.js";

const LECTURES = [l1, l2, l3, l4, l5, l6, l7, l8, l9, l10, l11, l12, l13, l14, l15, l16].map((l, i) => ({
  id: `l${i + 1}`,
  heading: `L${i + 1}. ${l.title}`,
  slides: "",
  blocks: l.recap,
}));

export default {
  title: "DMML Exam Summary",
  source: "Lectures 1–16 + EC-3 paper (past week) + older comprehensive paper · consolidated PDF page numbers throughout",
  overview:
    "Read this the night before and on the morning of the exam. The **latest paper (EC-3, past week)** had **8 scenario questions × 5 marks**, each split **(a) 3 marks + (b) 2 marks**, and **7 of 8 included a numerical**. The older comprehensive was six theory questions. Prepare both styles: **calculate, then justify**. Every answer is about **applying** a concept to a scenario. This page gives you, for each lecture, the **definitions, lists and diagram** you must be able to reproduce, plus the **example** that makes an answer concrete. Section 1 tells you how to write; sections L1–L8 are the eight lecture recaps (the same as each lecture's ⚡ Recap tab) and tell you what to write; sections 2–3 are the traps to avoid and a final checklist.",

  summary: [
    {
      id: "paper",
      heading: "1. What the paper looks like, and how to answer",
      slides: "",
      blocks: [
        {
          type: "table",
          caption: "🎯 The 8 sure-shot topics: where to study them and their numericals",
          head: ["#", "Topic", "Lesson on this site", "Main PDF pages", "Numericals (✍️ Solved Questions)"],
          rows: [
            ["1", "Ingestion pipeline from different sources", "L7 Lesson 5 (+ L4 Lessons 7–8)", "198–205, 486–533", "T1-N1 volume/partitions · T1-N2 snapshot vs CDC · T1-N3 replay · QP Q1, Q2, Q4"],
            ["2", "Explainable AI (finance) with lineage + data contracts", "L7 Lesson 6", "495–497, 551, 739–746, 960–964, 1042, 1252–1255", "T2-N1 contract breach · T2-N2 lineage impact · T2-N3 explaining a decision"],
            ["3", "Missing values & outliers (customer purchases)", "L11 Lesson 5", "348–350, 388, 569–570, 882–896", "T3-N1 impute/IQR/scale · T3-N2 row-deletion cost · T3-N3 scaling leakage"],
            ["4", "Lineage & reproducibility → provenance, integrity", "L9 Lesson 7", "715–746, 996–1001", "T4-N1 versioning storage · T4-N2 point-in-time set · T4-N3 version bumps"],
            ["5", "Feature stores & scalability", "L11 Lesson 7", "904–933", "T5-N1 sizing · T5-N2 throughput/nodes · T5-N3 reuse · T5-N4 freshness"],
            ["6", "DAG: A ingest → B process → C (train)", "L10 Lesson 3", "772–794, 811–823", "T6-N1 timing/retry · T6-N3 workers & SLA · QP Q5, Q6"],
            ["7", "1,500 samples, k = 5: compute, bias–variance", "L12 Lesson 1", "942–949", "T7-N1 table · T7-N2 time budget · QP Q7"],
            ["8", "LLM preprocessing, tokenisation, embeddings (multilingual)", "L14 Lesson 3", "1185–1218", "T8-N1 tokens · T8-N2 embedding params · T8-N3 padding · T8-N4 funnel · QP Q8"],
          ],
        },
        {
          type: "callout",
          kind: "exam",
          title: "How to write a (3 + 2)-mark numerical answer",
          text: "**(a)** formula in words → substitute **with units** → result in **bold** → one-line meaning (\"12 min > 1 min, so micro-batch fails W1\"). **(b)** 2 justified points with PDF terms (\"idempotent\", \"training-serving skew\", \"leakage\"). State any assumption (e.g. 1 GB = 1,000 MB; Task C = training). If a method is not in the PDF (critical path, IQR, group k-fold, DPO), still use it, and say what it is.",
        },
        {
          type: "table",
          caption: "Older comprehensive: $6 \\times 5$ marks (theory)",
          head: ["Q", "Asked", "Lecture", "Style"],
          rows: [
            ["1", "How graph data models influence query languages + example", "L1", "Mechanism + example"],
            ["2", "Apply “data as an asset” to a data-management strategy", "L2", "Strategy"],
            ["3", "Architecture by centralisation for a global organisation", "L3", "Design with trade-offs"],
            ["4", "Traditional vs Modern Data Stack", "L4", "Compare"],
            ["5", "Data engineering pipeline, with a diagram", "L6", "Describe with diagram"],
            ["6", "Selection bias with examples", "L8", "Describe with examples"],
          ],
        },
        {
          type: "callout",
          kind: "exam",
          title: "Not asked last time, so prepare them well",
          text: "**L5** (storage types, consistency, reverse ETL, the ML infrastructure stack, CI/CD/CT, DoorDash) and **L7** (source types, data contracts, CDC, streaming ingestion concerns). Also likely: **Lambda vs Kappa**, **leakage and drift**, **deployment strategies**.",
        },
        {
          type: "p",
          text: "```flow\n1. Define / set context -> 2. Key concepts (4–6 points) -> 3. Diagram or comparison table -> 4. Apply to the scenario + real example -> 5. Trade-offs + one-line conclusion\n```",
        },
        {
          type: "table",
          caption: "Decode the verb",
          head: ["If the question says…", "Write…"],
          rows: [
            ["**Compare / differentiate**", "A table with 6–8 rows, then a one-line verdict"],
            ["**…with a (suitable) diagram**", "A labelled box-and-arrow diagram **first**, then explain each box. No diagram = lost marks"],
            ["**…with examples**", "Definition → sub-types → 2–3 concrete examples → impact"],
            ["**How would you apply / design…**", "Options → evaluate against **every** criterion named → recommendation → why"],
            ["**How can an organisation…**", "Strategy: goals → controls → risks and mitigation → KPI → example"],
          ],
        },
        {
          type: "p",
          text: "**Time:** about 15–18 minutes per answer: 2 to plan headings and the diagram, 12 to write, 2 for the example and conclusion. Make each criterion in the question a **visible sub-heading**.",
        },
      ],
    },
    ...LECTURES,
    {
      id: "traps",
      heading: "2. Traps that cost marks",
      slides: "",
      blocks: [
        {
          type: "list",
          items: [
            "**Skipping a clause.** If the question lists integration, security and performance, each needs its own heading.",
            "**No diagram when the question asks for one.** Draw boxes and arrows, even rough ones.",
            "**Definitions only.** Every PYQ said *apply / design / how can*. Tie each point to the scenario.",
            "**Mixing up pairs:** backward vs forward compatibility; data drift vs concept drift; mesh (organisational) vs fabric (technical); Lambda (two paths) vs Kappa (one stream); ETL vs ELT; star vs snowflake.",
            "**Forgetting the liability side** of “data as an asset”.",
            "**No example.** Use the slides' own: Netflix, DoorDash, IMD, Airbnb, Booking.com, Pinterest, the EU-tax drill-down, the hospital quality examples, the product survey.",
          ],
        },
      ],
    },
    {
      id: "checklist",
      heading: "3. Final 5-minute checklist",
      slides: "",
      blocks: [
        {
          type: "callout",
          kind: "remember",
          title: "Can you, without looking…",
          text: "1. Compare the five data models, and write one Cypher query?\n2. List the three ways to reduce data liability, in order?\n3. Draw Lambda and Kappa, and compare centralised / decentralised / hybrid?\n4. Reproduce the TDS vs MDS table (8 rows)?\n5. Compare file, block and object storage, and draw experiment → CI → CD → CT?\n6. Draw the 4-step data engineering pipeline with activities under each step?\n7. List the streaming-ingestion concerns with a fix for each, and define a data contract?\n8. Explain selection bias with its three sub-types, the three causes of leakage, and PSI?\n\nIf yes to all eight, you're ready. Good luck!",
        },
      ],
    },
  ],
};
