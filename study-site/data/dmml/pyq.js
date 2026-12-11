// DMML — Previous comprehensive paper, solved.
// Model answers live in the lecture files (single source of truth); this page collects them in paper order.
// Source: CourseFiles/DMML/Previous Papers/*.jpeg (6 questions × 5 marks)

import l1 from "./l1.js";
import l2 from "./l2.js";
import l3 from "./l3.js";
import l4 from "./l4.js";
import l6 from "./l6.js";
import l8 from "./l8.js";
import l7 from "./l7.js";
import l10 from "./l10.js";
import l12 from "./l12.js";
import l13 from "./l13.js";
import l14 from "./l14.js";

// EC-3 paper (past week): each answer is a problem item tagged with qp: n in its lecture file.
const pickQP = (lecture, n) => {
  const q = lecture.problems.find((p) => p.qp === n);
  return { ...q, title: q.title.replace(/^📌 QP Q\d+ · /, `EC-3 Q${n}: `) };
};

const pick = (lecture, label, n) => {
  const q = lecture.theory.find((t) => t.pyq);
  return { ...q, title: `Q${n} (${label}): ${q.title}`, pyq: true };
};

export default {
  title: "Previous Comprehensive Paper (Solved)",
  source: "Two papers: EC-3 (past week, 8 × 5 marks, numerical-heavy) + older comprehensive (6 × 5 marks)",
  overview:
    "Two solved papers. **EC-3 (past week):** 8 scenario questions × 5 marks, each split (a) 3 + (b) 2, and **7 of 8 contain a numerical** (volumes, partitions, replay time, duplicate inflation, critical path, cross-validation cost, label counts). These are in ✍️ Solved Questions as *EC-3 Q1–Q8*, with full working, and also on their lecture pages (L3, L7, L10, L12, L13, L14), marked 📌 PYQ. **Older comprehensive:** six 5-mark theory/application questions, roughly one per lecture, also in ✍️ Solved Questions.",

  summary: [
    {
      id: "ec3",
      heading: "EC-3 paper (past week): pattern & mapping",
      slides: "",
      blocks: [
        {
          type: "table",
          caption: "8 questions × 5 marks, every question split (a) 3 marks + (b) 2 marks",
          head: ["Q", "Scenario", "What (a) asks: mostly numerical", "What (b) asks", "Lecture · PDF pages", "Solution"],
          rows: [
            ["1", "Lending: 3 source systems → one customer table", "Standardise email/phone, matching rule, crosswalk, count customers (= 2)", "Ambiguous matches at ingestion; split by customer", "L7, L6 · pp. 100, 349, 495–497, 516, 593", "L7 → QP Q1"],
            ["2", "Food delivery, 20,000 events/s", "1.73 TB/day, 100 MB/s peak, 25 partitions, 15-min micro-batch fails 1-min freshness", "Stream vs batch per workload; avoid training-serving skew", "L13, L11, L8 · pp. 611, 909–912, 1146–1148", "L13 → QP Q2"],
            ["3", "Hospital platform R1–R5", "0/1/2 scoring matrix: lake 4, warehouse 5, lakehouse 9", "Delete in Delta/Iceberg vs audit of model v7", "L3, L9, L15 · pp. 102–112, 686–688, 737, 1259", "L3 → QP Q3"],
            ["4", "Traffic sensors, mph bug, 7-day Kafka", "9.33 B messages, 12.96 h replay; Kappa replay impossible (9 > 7 days)", "Architecture + one cost", "L3, L7, L5 · pp. 118–120, 133–138, 263, 512–514", "L3 → QP Q4"],
            ["5", "Retried append doubles rows", "3.2 M rows, +60% day revenue, ≈ +2% spend_30d", "Idempotent, scalable load; dedup resent orders", "L10, L7, L9 · pp. 505, 725, 737, 811–818", "L10 → QP Q5"],
            ["6", "Hospital DAG A–J", "Critical path C-F-G-H-I-J = 115 min; cycle D→G→H→D rejected", "Only D re-runs; D idempotent and atomic", "L10 · pp. 772–779, 811–821", "L10 → QP Q6"],
            ["7", "1,600 samples, 200 patients", "Fits/sizes/time: 8-fold 33.6 s, LOOCV 7,675 s, LOGO 955 s, group 8-fold 33.6 s", "LOOCV 0.94 vs group 0.78: leakage; report 0.78", "L12 · pp. 945–949, 349, 593", "L12 → QP Q7"],
            ["8", "Telecom LLM assistant, 400,000 logs", "16,000 rated, 11,200 +, 4,800 −, 900 DPO pairs; biases; cleaning; time-based split", "Pre-training vs fine-tuning vs RAG → RAG + fine-tuning", "L14, L8, L15 · pp. 1164–1183, 1197, 1208, 580–583", "L14 → QP Q8"],
          ],
        },
        {
          type: "callout",
          kind: "exam",
          title: "What this tells you about your exam",
          text: "- **7 of 8 questions had a numerical in part (a)**: volumes and MB/s, partitions, replay time, duplicate inflation, critical path, CV fits and time, label counts. Part (b) is design and justification.\n- The 8 **sure-shot topics** map one-to-one onto this pattern (ingestion, XAI + lineage/contracts, transformations, lineage & reproducibility, feature stores, DAG, k-fold, LLM preprocessing). Each topic's lesson now has a 🎯 box (7-part answer) and 3–4 🎯 numericals in ✍️ Solved Questions.\n- Always: **write the formula, substitute with units, give the result, then one line of interpretation**. Budget about 4–5 minutes per mark-group.",
        },
      ],
    },
    {
      id: "pattern",
      heading: "Older comprehensive paper: pattern & mapping",
      slides: "",
      blocks: [
        {
          type: "table",
          head: ["Q", "Topic", "Lecture", "Question style"],
          rows: [
            ["1", "Graph data models → query languages; example of efficient relationship queries", "L1 Data Representations", "Explain influence + example"],
            ["2", "“Data as an Asset” → value, protect, leverage, mitigate liability", "L2 DM Fundamentals", "Apply a principle to strategy"],
            ["3", "Architecture by **centralisation** for a global org (integration, security, performance)", "L3 Data Architectures", "Design with trade-offs"],
            ["4", "**Traditional vs Modern Data Stack**", "L4 Data Pipelines", "Compare"],
            ["5", "**Data engineering pipeline** (Data/Model/Code) **with diagram**", "L6 ML Lifecycle", "Describe with diagram"],
            ["6", "**Selection bias** with examples", "L8 Profiling & Validation", "Describe with examples"],
          ],
        },
        {
          type: "callout",
          kind: "exam",
          title: "What this tells you about the next paper",
          text: "Expect one question from almost **every lecture**. L5 (infrastructure/DataOps) and L7 (ingestion) weren't asked last time, so **prepare them well**. Likely picks: storage types, reverse ETL, CI/CD/CT, streaming ingestion challenges, CDC, data contracts. Also expect cross-lecture questions such as Lambda/Kappa, drift and leakage, and deployment strategies.",
        },
        {
          type: "callout",
          kind: "tip",
          title: "Time budget",
          text: "$6 \\times 5$ marks. Budget about **15–18 minutes per answer**: 2 minutes to plan (headings + diagram), 12 to write, 2 to add an example and a conclusion.",
        },
      ],
    },
  ],

  problems: [
    pickQP(l7, 1),
    pickQP(l13, 2),
    pickQP(l3, 3),
    pickQP(l3, 4),
    pickQP(l10, 5),
    pickQP(l10, 6),
    pickQP(l12, 7),
    pickQP(l14, 8),
  ],

  theory: [
    pick(l1, "Graph models", 1),
    pick(l2, "Data as an asset", 2),
    pick(l3, "Architecture by centralisation", 3),
    pick(l4, "TDS vs MDS", 4),
    pick(l6, "Data engineering pipeline", 5),
    pick(l8, "Selection bias", 6),
  ],

  quiz: [],
};
