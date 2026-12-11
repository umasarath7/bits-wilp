// DMML — the same 24 predicted questions as predicted.js, regrouped BY TOPIC (3 possible questions per sure-shot topic).
// Questions and solutions are imported, not copied, so the two pages can never disagree.
import predicted from "./predicted.js";

const TOPICS = [
  "T1 Ingestion",
  "T2 XAI + lineage + contracts",
  "T3 Missing values & outliers",
  "T4 Lineage & reproducibility",
  "T5 Feature store",
  "T6 DAG",
  "T7 1,500 samples, k = 5",
  "T8 Multilingual LLM",
];

const topicOf = (p) => Number(p.title.match(/Topic (\d)/)[1]);

const problems = predicted.problems
  .map((p) => ({ ...p, level: TOPICS[topicOf(p) - 1] }))
  .sort((a, b) => topicOf(a) - topicOf(b) || a.title.localeCompare(b.title));

const angles = (topic, rows, revise) => ({
  id: `t${topic}`,
  heading: `${TOPICS[topic - 1].replace(/^T(\d)/, "Topic $1:")}`,
  slides: "",
  blocks: [
    {
      type: "table",
      head: ["Q", "Scenario", "(a) 3 marks: you calculate / design", "(b) 2 marks: the twist"],
      rows,
    },
    { type: "callout", kind: "remember", title: "Revise before the exam", text: revise },
  ],
});

export default {
  title: "Predicted Paper: by Topic (3 possible questions each)",
  source: "Same 24 questions as the Predicted Paper page, grouped by sure-shot topic · page numbers are PDF pages of Final Curated Watermark DMML.pdf",
  overview:
    "For each sure-shot topic you get the **three ways the professor is most likely to ask it**. The tables below show them side by side (scenario, what part (a) makes you calculate, and the twist in part (b)), so you can see the pattern for a topic at a glance. Then open **✍️ Solved Questions** and use the **topic buttons** (T1 … T8) to see the 3 full questions with solutions for that topic. These are the same questions as the **🔮 Predicted Paper** page (Paper A/B/C), just regrouped.",

  summary: [
    angles(
      1,
      [
        ["A-Q1", "Retail chain: POS DBs, clickstream, SFTP files, SaaS API", "Method + mode per source; GB/day; peak MB/s → partitions; API-limit check", "Late (6 h) and duplicate events"],
        ["B-Q1", "Insurer: 600 GB policy table, 2-h window", "Snapshot 125 min vs differential 60 s → CDC / read replica", "Silent column rename → contract + schema registry, major version"],
        ["C-Q1", "Telecom: Billing / CRM / App", "Inclusion–exclusion → 5.9 M golden customers; method per system", "Ambiguous matches; ingestion challenges (p. 491)"],
      ],
      "Ingestion methods & modes pp. 484–533 (CDC 522–524, API 525, streaming 526, files 530) · challenges p. 491 · contract p. 495 · late/duplicates/DLQ pp. 510–516 · schema evolution p. 508 · semantic versions p. 721.",
    ),
    angles(
      2,
      [
        ["A-Q2", "Card-fraud bank, partner merchant-risk feed", "Contract breaches over 30 days (4 days, 86.7%); 160,000 decisions; what contract & lineage record", "Transparency vs accountability"],
        ["B-Q2", "Loan declined by v3, approved by v4", "Additive scores 0.28 vs 0.19; change traced to feature definition v1 → v2", "Reply to the customer: transparent and accountable"],
        ["C-Q2", "Lender, HR-verification employment feed", "Write ≥ 5 contract clauses; validate 8 records → 62.5% invalid → reject", "Transparency vs accountability"],
      ],
      "Contract p. 495 · lineage pp. 496, 739–746 · governance p. 497 · traceability p. 551 · SHAP p. 899 · feature versioning & ownership pp. 924–932 · validation governance p. 964 · registry p. 1042.",
    ),
    angles(
      3,
      [
        ["A-Q3", "12 basket values, 3 missing, one ₹39,000", "Missing ratio, mean/median, IQR fences vs z (masking), mean vs median imputation", "Reliability, performance, train-only statistics"],
        ["B-Q3", "2,000 customers, income missing by spend group", "Row deletion: ₹38k → ₹34.4k (−9.5%); MAR vs MNAR", "Better treatment and its effect on the model"],
        ["C-Q3", "Six spends with a genuine ₹25,000 VIP", "z-scores, min-max, log₁₀ then z", "Keep or drop? Logistic regression vs trees"],
      ],
      "Missing values pp. 882–888 (MCAR/MAR/MNAR 882–884, deletion bias 886, imputation 887–888) · ratio p. 388 · outliers pp. 569–570 · scaling pp. 350, 889–891.",
    ),
    angles(
      4,
      [
        ["A-Q4", "Reproduce a 14-month-old claims model (2 TB)", "Storage: daily copies 1,080 TB vs valid_from/to 7.4 TB vs weekly + diffs 161.4 TB; what else to version", "Provenance vs integrity"],
        ["B-Q4", "Corrupted source S2 in a lineage graph", "Impact analysis: 4 features, 3 of 4 models, 4 dashboards; restore via versions", "Provenance vs integrity"],
        ["C-Q4", "Re-training gives AUC 0.83 instead of 0.86", "Tracker components captured 3/6; causes; what to pin", "Effect on data/model management and audit"],
      ],
      "Versioning pp. 715–737 (strategies 724–726, semantic versions 721, Delta 737) · lineage-tracker components pp. 743–745 · lineage pp. 739–746 · reproducibility tests p. 963 · impact analysis p. 1000 · registry pp. 1028–1049.",
    ),
    angles(
      5,
      [
        ["A-Q5", "Ride-hailing riders & drivers", "Online 19.5 GB (×1.4 overhead, ×3 replicas) vs offline 2.07 TB (snapshots)", "Scalability vs eventual consistency"],
        ["B-Q5", "12,000 req/s × 300 features, 50 ms budget", "33 ms vs 145 ms; 3.6 M reads/s → 12 nodes with 30% headroom", "Training-serving skew"],
        ["C-Q5", "From 5 to 40 models", "1,200 vs 300 pipelines → ₹6 L vs ₹1.5 L/day (75% saving); components", "Feature governance at scale"],
      ],
      "Feature store pp. 904–933 (architecture/components 907, 912–919, online vs offline 914, staleness 917, replicas 919, governance 921–933) · skew pp. 610–611.",
    ),
    angles(
      6,
      [
        ["A-Q6", "Bank credit model, 3 parallel ingests", "Critical path 125 min vs sequential 165; SLA 150 met", "Retries push it to 155 min → SLA missed; DAG benefits"],
        ["B-Q6", "A ingest → B process → C1/C2/C3 load", "Fan-out DAG: 105 vs 135 min; “re-run A if D is low” = a cycle", "Retried append → duplicates; idempotent + atomic"],
        ["C-Q6", "Hourly DAG where B fails permanently", "4 attempts → fails at 80 min, ends 82; C upstream_failed; 120 task instances/day", "all_done on cleanup; DAG orchestrator vs cron"],
      ],
      "DAG basics pp. 772–779 (acyclic 773–774, retries/SLA 779) · triggers & deploy-if-better pp. 792–794 · idempotent/atomic pp. 811–818 · trigger rules p. 821 · alerts p. 823.",
    ),
    angles(
      7,
      [
        ["A-Q7", "Bank, 1,500 loan applications", "Fold 300, train 1,200, 5 fits, 24 s; table vs hold-out / 10-fold / LOOCV", "Bias–variance in choosing k; why k = 5"],
        ["B-Q7", "Tuning 12 configs with 5-fold", "61 fits ≈ 55 s vs 121 fits ≈ 123 s; fold mean 0.82, SD 0.023", "Reading the spread; move to 10-fold?"],
        ["C-Q7", "1,500 consecutive daily records", "Shuffled k-fold leaks the future; forward chaining 3,750 vs 6,000 trained samples", "Bias, variance and compute for time data"],
      ],
      "Cross-validation pp. 942–949 (k-fold 945–947, LOOCV 948) · test-set discipline pp. 943–944 · leakage pp. 593–599 (future features 599), p. 349. Bias–variance wording and forward chaining are exam methods (not in PDF).",
    ),
    angles(
      8,
      [
        ["A-Q8", "22-language government helpdesk", "Tokens per language (6.33 B), shares, words per 8,192 window (EN 6,301 vs TA 2,642)", "Preprocessing, tokenizer, embeddings across languages"],
        ["B-Q8", "Vocabulary 32k → 256k, d = 2,048", "Embedding params 65.5 M → 524 M vs Indic tokens 3.4 → 1.7 B; pick 128k", "How the embedding layer works; why it matters"],
        ["C-Q8", "20 M crawled documents, EN/HI/TA", "Cleaning funnel → 14.09 M (70.5%); √-sampling 52.3 / 27.9 / 19.8%", "Normalisation, tokenization, cross-lingual embeddings"],
      ],
      "LLM data preprocessing pp. 1185–1218 (dedup 1196–1197, language ID 1198, toxicity 1201–1203, subword tokenization 1204, normalisation 1205–1206, language tags 1208, embeddings 1210–1211) · DPDP pp. 1259–1260 · pseudonymisation pp. 1285–1286.",
    ),
  ],

  problems,
  quiz: [],
};
