// AML — the same 24 predicted questions as predicted.js, regrouped BY PAPER SLOT / TOPIC.
// Imported, not copied, so the two pages can never disagree.
import predicted, { SLOTS } from "./predicted.js";

const ORDER = { "Paper A": 1, "Paper B": 2, "Paper C": 3, "Safety net": 4 };

const problems = predicted.problems
  .map((p) => ({ ...p, level: SLOTS[p.slot], paper: p.level }))
  .sort((a, b) => a.slot.localeCompare(b.slot) || ORDER[a.paper] - ORDER[b.paper]);

const section = (slot, rows, revise) => ({
  id: slot.toLowerCase(),
  heading: SLOTS[slot],
  slides: "",
  blocks: [
    { type: "table", head: ["Version", "(a) numerical", "(b) short part"], rows },
    { type: "callout", kind: "remember", title: "Revise before the exam", text: revise },
  ],
});

export default {
  title: "Predicted Paper: by Topic (4 versions of each slot)",
  source: "Same 24 questions as the Predicted Paper page, grouped by the regular paper's six slots · page numbers are PDF pages",
  overview:
    "The regular paper had six fixed slots. For each slot you see **four versions** side by side: **Papers A, B and C** (topics the regular paper did *not* ask) and the **Safety net** (the regular topic again, with new numbers). Read the table to see the pattern, then open **✍️ Solved Questions** and use the **Q1 … Q6 buttons** to work through one slot at a time. Parts marked **(S1–S7)** are the roughly 20% of marks expected from the pre-midsem sessions.",

  summary: [
    section(
      "Q1",
      [
        ["A", "Gini with a continuous attribute: threshold scan, root = Age ≤ 42.5", "Bootstrap 632/368; random forest vs bagging"],
        ["B", "AdaBoost: ε, α, reweighting over two rounds; final vote", "Fusion rules: sum/product/max/median"],
        ["C", "Majority-vote ensemble error (0.216, 0.163); bootstrap; correlation", "Tree characteristics; data fragmentation"],
        ["Safety", "Information-gain root on 8 records (Windy)", "—"],
      ],
      "Gini and splits pp. 370–379 · IG pp. 380–392 · characteristics/overfitting pp. 393–407 · ensembles pp. 409–419 · bagging/random forest pp. 420–423 · AdaBoost pp. 424–431, 439–450.",
    ),
    section(
      "Q2",
      [
        ["A", "Complete linkage, Euclidean: matrix, heights, cut at 5", "Single vs complete: chaining vs compact"],
        ["B", "Average linkage, Manhattan: matrix, heights, cut at 5", "Hopkins H = 0.173 → clustered"],
        ["C", "EM: responsibilities, new μ₁, μ₂, π₁", "K-means (hard) vs EM (soft) for one point"],
        ["Safety", "Single linkage, Manhattan: two merges, 3 clusters", "Dendrogram heights; outlier"],
      ],
      "Agglomerative clustering pp. 451–468 · dendrogram pp. 639–645 · linkages pp. 646–651 · single/complete/average problems pp. 652–668 · EM pp. 490–495 · Hopkins pp. 685–691.",
    ),
    section(
      "Q3",
      [
        ["A", "DBSCAN: neighbourhoods, core/border/noise, clusters", "ROC (TPR, FPR) at three thresholds **(S3)**"],
        ["B", "Elbow: SSE for k = 1–4 vs √(n/2)", "Naive Bayes posterior + Laplace **(S6)**"],
        ["C", "Silhouette of two points; BCubed precision/recall", "SVM margin, support vectors **(S7)**"],
        ["Safety", "K-means to convergence, J = 8.667", "FP vs FN: screening vs spam **(S3)**"],
      ],
      "K-means pp. 469–489, 614–637 · choosing k pp. 627–633, 692 · DBSCAN pp. 670–683 · evaluation pp. 685–701 · ROC pp. 161–165 · Naive Bayes pp. 305–320 · SVM pp. 325–340.",
    ),
    section(
      "Q4",
      [
        ["A", "Backprop on a 2-2-1 sigmoid net: δ's and all updated weights", "Linear-regression gradient-descent step **(S4)**"],
        ["B", "MLP forward pass with ReLU; 4-8-8-3 has 139 parameters; why non-linear", "Logistic regression: h, class, log-loss, boundary **(S5)**"],
        ["C", "XOR with OR/NAND/AND network; perceptron-rule update", "Min-max scaling and distance **(S2)**"],
        ["Safety", "NAND perceptron + sigmoid delta rule (t = 0)", "—"],
      ],
      "Perceptron pp. 496–501 · delta rule pp. 502–503 · activations/networks pp. 504–508 · backprop pp. 509–519 · deep learning pp. 520–525 · gradient descent pp. 216–233 · logistic pp. 268–278 · scaling/distance pp. 91–96, 105–115.",
    ),
    section(
      "Q5",
      [
        ["A", "Padding/stride output sizes", "Dense 6,144,000 vs conv 896 parameters"],
        ["B", "Max and average pooling", "RNNs: unfolding, sequence types"],
        ["C", "Vertical-edge detector on a 5×5 image", "Char-RNN data for “neural net”"],
        ["Safety", "4×4 convolution with a 2×2 kernel", "Conv–pool–conv sizes and parameters"],
      ],
      "Why CNNs pp. 527–533 · convolution pp. 545–549 · edges pp. 550–552 · padding/stride pp. 558–566 · parameters p. 567 · pooling pp. 568–572 · architectures pp. 573–577 · RNN pp. 578–595.",
    ),
    section(
      "Q6",
      [
        ["A", "Demographic parity, equal opportunity, equalised odds from a table", "MLOps level 0 → 1; data + model validation **(S3)**"],
        ["B", "Simpson's paradox: 70% vs 40% overall", "5-fold CV + grid search = 61 fits **(S1, S3)**"],
        ["C", "Fairness through unawareness; five FAccT concerns", "Batch vs online learning **(S1)**"],
        ["Safety", "Demographic parity vs equal opportunity from counts", "Fast vs accurate model, hourly vs weekly"],
      ],
      "FAccT pp. 703–709 · Simpson's paradox pp. 710–714 · unawareness pp. 720–721 · criteria pp. 722–725, 744–745 · practice pp. 726–743 · MLOps pp. 174–189 · cross-validation pp. 43–46, 166–173 · learning types pp. 20–36.",
    ),
  ],

  problems,
  quiz: [],
};
