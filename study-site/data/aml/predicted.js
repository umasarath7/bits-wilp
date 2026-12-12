// AML — Predicted papers for the makeup comprehensive exam.
// Built from the regular paper's blueprint (CourseFiles/AML/AML QP Regular.pdf: 6 questions, 40 marks, (a) numerical + (b) short part)
// but filled with the topics the regular paper did NOT ask. About 80% of marks from Sessions 8–15, about 20% from Sessions 1–7.
// 3 full papers (A, B, C) + 6 "safety net" questions (same topic as a regular question, new numbers).
// Every number was computed in Python. Page numbers = consolidated PDF (Watermark_BITS_WILP_AML.pdf).

export const SLOTS = {
  Q1: "Q1 Trees & ensembles (S9–S10)",
  Q2: "Q2 Hierarchical clustering & EM (S11, S14)",
  Q3: "Q3 Clustering: density, k & evaluation (S11, S14)",
  Q4: "Q4 Neural networks (S12)",
  Q5: "Q5 CNNs & RNNs (S13)",
  Q6: "Q6 Fairness & ML practice (S15, S1–S3)",
};

export default {
  title: "Predicted Paper: Makeup Comprehensive (3 Papers + Safety Net)",
  source: "Regular paper blueprint (6 Q · 40 marks) · unasked topics · 80% Sessions 8–15, 20% Sessions 1–7 · page numbers are PDF pages",
  overview:
    "The regular paper (6 Dec) set the **blueprint**: six questions, 40 marks, each with **(a) a 4–5-mark numerical** and **(b) a 2–3-mark short part**, in fixed slots (trees → hierarchical clustering → k-means/metrics → neural nets → CNN → fairness). A makeup paper normally keeps the blueprint and changes the content. So each slot below is filled with the **sub-topic the regular paper did not ask**: AdaBoost, Gini and continuous splits, complete/average linkage, DBSCAN, elbow, silhouette/BCubed, EM, backpropagation, padding/pooling, RNNs, Simpson's paradox, equalised odds. About **20% of the marks** come from Sessions 1–7 (ROC, gradient descent, Naive Bayes, logistic regression, SVM, cross-validation). **Paper A, B, C** are complete mock papers. **Safety net** repeats each regular question with new numbers, in case a topic comes back. Open **✍️ Solved Questions**, filter by paper, attempt it, then press **Show solution**.",

  summary: [
    {
      id: "method",
      heading: "1. How the predictions were made",
      slides: "",
      blocks: [
        {
          type: "table",
          caption: "Each slot of the regular paper → what it asked → what is still unasked (what the predictions use)",
          head: ["Slot (marks)", "Regular paper asked", "Still unasked → predicted"],
          rows: [
            ["Q1 (5 + 3)", "Entropy/IG root on 10 records · overfitting", "**Gini** with a continuous attribute · **AdaBoost** weights · **fusion rules** · ensemble error · bagging/random forest · tree characteristics"],
            ["Q2 (4 + 2)", "Single linkage, Manhattan · dendrogram jump", "**Complete** and **average** linkage · **EM** (soft clustering) · Hopkins statistic"],
            ["Q3 (5 + 3)", "K-means to convergence · FP vs FN", "**DBSCAN** · **elbow** method · **silhouette**, **BCubed** + a Session 3–7 numerical (ROC, Naive Bayes, SVM)"],
            ["Q4 (5 + 3)", "NOR perceptron + delta rule · hyperparameters, regularisation", "**Backpropagation** step · MLP forward pass and parameter count · XOR with two layers + Session 2/4/5 numerical"],
            ["Q5 (2 + 3)", "Convolution · conv/pool sizes and parameters", "**Padding/stride** sizes · **pooling** · ANN vs CNN parameters · **edge detector** · **RNN** types · char-RNN data"],
            ["Q6 (3 + 2)", "Demographic parity vs equal opportunity · fast vs accurate model", "**Equalised odds** calculation · **Simpson's paradox** · **unawareness**/FAccT + MLOps, cross-validation, batch vs online"],
          ],
        },
        {
          type: "callout",
          kind: "exam",
          title: "Read the paper like the examiner",
          text: "1. **(a) is always a calculation.** Write the formula, substitute with units, box the answer, and state the conclusion (root attribute, cluster count, class).\n2. **(b) is a short 'explain / which would you choose' part.** Two clear points with a reason earn the 2–3 marks.\n3. **Ties and conventions:** state how you break ties (linkage) and which formula you use (the delta rule with or without the sigmoid derivative). Examiners accept a stated, consistent choice.\n4. **Time:** split your time in proportion to the marks. Don't let one 5-mark numerical eat the time for two short parts.",
        },
      ],
    },
    {
      id: "papers",
      heading: "2. The three papers and the safety net",
      slides: "",
      blocks: [
        {
          type: "table",
          caption: "Each paper = 6 questions = 40 marks (Sessions 1–7 share: 8 marks per paper ≈ 20%)",
          head: ["Slot", "Paper A", "Paper B", "Paper C", "Safety net (regular topic, new numbers)"],
          rows: [
            ["Q1", "Gini with a continuous attribute · bagging/random forest", "AdaBoost two rounds · fusion rules", "Ensemble majority-vote error, bootstrap · tree characteristics", "Information-gain root (8 records)"],
            ["Q2", "Complete linkage + cut · single vs complete", "Average linkage · Hopkins H", "EM one iteration · hard vs soft", "Single linkage, Manhattan · outlier in the dendrogram"],
            ["Q3", "DBSCAN · **ROC points (S3)**", "Elbow + √(n/2) · **Naive Bayes (S6)**", "Silhouette + BCubed · **SVM margin (S7)**", "K-means to convergence · FP/FN choice"],
            ["Q4", "Backprop on a 2-2-1 net · **linear-regression GD step (S4)**", "MLP forward pass + parameters · **logistic regression (S5)**", "XOR network + perceptron rule · **normalisation & distance (S2)**", "NAND perceptron + delta rule"],
            ["Q5", "Padding/stride sizes · ANN vs CNN parameters", "Max/average pooling · RNN types", "Vertical-edge detector · char-RNN data", "Convolution + layer sizes"],
            ["Q6", "Equalised odds/DP/EO table · **MLOps (S3)**", "Simpson's paradox · **CV + grid search (S1, S3)**", "Unawareness & FAccT · **batch vs online (S1)**", "DP & EO from counts · fast vs accurate model"],
          ],
        },
        {
          type: "callout",
          kind: "tip",
          title: "How to use tonight",
          text: "- **Must do:** Paper A in full, timed, on paper.\n- **Then:** the (a) parts of Papers B and C; read their (b) answers.\n- **Last:** skim the Safety net and the **📌 Regular Paper (solved)** page so the asked topics are still fresh.\n- Prefer to revise one topic at a time? **🗂️ Predicted: by Topic** shows the four versions of each slot together.",
        },
      ],
    },
  ],

  problems: [
    // ======================================================================= PAPER A
    {
      title: "A-Q1 · Gini split with a continuous attribute; bagging and random forests",
      level: "Paper A",
      slot: "Q1",
      marks: 8,
      question: `(a) Ten customers, attributes **Age** (continuous) and **Student** (Yes/No), class **Buys**:

| Age | 22 | 25 | 28 | 30 | 35 | 40 | 45 | 50 | 55 | 60 |
|---|---|---|---|---|---|---|---|---|---|---|
| Student | N | Y | Y | N | Y | Y | N | Y | N | N |
| Buys | Y | Y | Y | N | Y | Y | N | N | N | N |

Compute the Gini index of the parent and of the split on Student. For Age, evaluate the candidate thresholds at the midpoints and find the best binary split. Which test becomes the root? **[5]**
(b) A random forest is trained on N = 1,000 records. How many distinct records does one bootstrap sample contain on average, and what are the rest used for? Give two ways a random forest differs from plain bagging. **[3]**`,
      solution: `### (a) Gini (Session 9, Lessons 2–3; PDF pp. 370–379)
$$\\text{Gini}(t) = 1 - \\sum_i p_i^2, \\qquad \\text{Gini}_{split} = \\sum_k \\frac{n_k}{n}\\text{Gini}(k)$$
- **Parent:** 5 Y / 5 N → $1 - 0.5^2 - 0.5^2 = $ **0.5**
- **Student:** Yes → Ages 25, 28, 35, 40, 50 = 4 Y / 1 N → $1 - 0.8^2 - 0.2^2 = 0.32$. No → 22, 30, 45, 55, 60 = 1 Y / 4 N → 0.32. Split = **0.32**.
- **Age:** the data is already sorted, so try each midpoint:

| Threshold | ≤ (Y/N) | > (Y/N) | Gini split |
|---|---|---|---|
| 23.5 | 1/0 | 4/5 | 0.444 |
| 26.5 | 2/0 | 3/5 | 0.375 |
| 29 | 3/0 | 2/5 | 0.286 |
| 32.5 | 3/1 | 2/4 | 0.417 |
| 37.5 | 4/1 | 1/4 | 0.320 |
| **42.5** | **5/1** | **0/4** | **0.167** |
| 47.5 | 5/2 | 0/3 | 0.286 |
| 52.5 | 5/3 | 0/2 | 0.375 |
| 57.5 | 5/4 | 0/1 | 0.444 |

At 42.5: $\\frac{6}{10}\\left(1 - (\\tfrac56)^2 - (\\tfrac16)^2\\right) + \\frac{4}{10}(0) = 0.6 \\times 0.2778 = $ **0.167**
**Root: Age ≤ 42.5** (lowest Gini 0.167 < 0.32; gain 0.5 − 0.167 = 0.333). The right branch (Age > 42.5) is already a pure "No" leaf.

### (b) Bagging and random forests (Session 10, Lessons 3–4; PDF pp. 420–423)
- One record is missed in all N draws with probability $(1 - \\frac1N)^N \\approx e^{-1} = 0.368$. So a bootstrap sample holds about **632 distinct records** (63.2%) and leaves about **368 out-of-bag**. The out-of-bag records give a free **validation estimate**.
- **Random forest vs bagging:** (1) at each node only a **random subset of features** is considered, which decorrelates the trees; (2) trees are grown **without pruning** (low bias, high variance, reduced by averaging); predictions are averaged or voted.

### Marking scheme
(a) parent and Student Gini 1½ · threshold table 2 · best split and root 1½. (b) 632/368 with formula 1½ · two differences 1½.`,
    },
    {
      title: "A-Q2 · Complete linkage, dendrogram cut, single vs complete",
      level: "Paper A",
      slot: "Q2",
      marks: 6,
      question: `(a) Points P(1, 1), Q(2, 1), R(5, 4), S(6, 5), T(6, 8). Using agglomerative clustering with **complete linkage** and **Euclidean** distance:
1. Compute the distance matrix. **[2]**
2. Show every merge and its height. **[1]**
3. How many clusters remain if the dendrogram is cut at height 5? **[1]**
(b) Repeat the merge heights with single linkage and explain why the two linkages differ. **[2]**`,
      solution: `### (a) (Session 14, Lessons 4–5; PDF pp. 646–668)
**1. Matrix** ($d = \\sqrt{\\Delta x^2 + \\Delta y^2}$)
| | P | Q | R | S | T |
|---|---|---|---|---|---|
| P | 0 | 1 | 5 | 6.40 | 8.60 |
| Q | 1 | 0 | 4.24 | 5.66 | 8.06 |
| R | 5 | 4.24 | 0 | 1.41 | 4.12 |
| S | 6.40 | 5.66 | 1.41 | 0 | 3 |
| T | 8.60 | 8.06 | 4.12 | 3 | 0 |

**2. Merges** (complete = **farthest** pair)
1. {P, Q} at **1.00**
2. {R, S} at **1.41**
3. Now d({P,Q},{R,S}) = max(5, 6.40, 4.24, 5.66) = 6.40; d({P,Q}, T) = 8.60; d({R,S}, T) = max(4.12, 3) = 4.12 → {R, S, T} at **4.12**
4. Everything at max(…) = **8.60**

**3.** Cut at height 5 → only joins below 5 are kept → **2 clusters**: {P, Q} and {R, S, T}.

### (b)
Single linkage (closest pair): {P,Q} 1.00 → {R,S} 1.41 → T joins at **3.00** (d(S,T)) → final at **4.24** (d(Q,R)).
- **Single** joins clusters as soon as *any* two points are close, so it can **chain** long, straggly clusters and is sensitive to noise.
- **Complete** needs *all* points to be close, so it produces **compact**, similar-diameter clusters but is sensitive to outliers (one far point raises the distance). The heights here show it: 3.00 vs 4.12 and 4.24 vs 8.60.

### Marking scheme
(a) matrix 2 · merges with heights 1 · 2 clusters 1. (b) single heights 1 · reason 1.`,
    },
    {
      title: "A-Q3 · DBSCAN core/border/noise; ROC points at three thresholds",
      level: "Paper A",
      slot: "Q3",
      marks: 8,
      question: `(a) Cluster the points A(1, 1), B(2, 1), C(1, 2), D(2, 2), E(3, 2), F(8, 7), G(8, 8), H(9, 8), J(9, 7), I(5, 8) with **DBSCAN**, ε = 1.5 (Euclidean), MinPts = 4 (a point counts itself). Give each point's ε-neighbourhood and density, classify core / border / noise points, and list the clusters. **[5]**
(b) A classifier gives these scores to 8 test cases (1 = positive): (0.95, 1), (0.85, 1), (0.75, 0), (0.65, 1), (0.55, 0), (0.45, 1), (0.35, 0), (0.25, 0). Predicting positive when score ≥ threshold, compute TPR and FPR at thresholds 0.8, 0.6 and 0.4. Which threshold would you use for a disease-screening test? **[3]**`,
      solution: `### (a) DBSCAN (Session 14, Lesson 6; PDF pp. 670–683)
Rule (p. 672): **core** if the ε-neighbourhood holds ≥ MinPts objects (itself included); **border** if not core but within ε of a core; otherwise **noise**.
| Point | ε-neighbourhood (d ≤ 1.5) | Density | Type |
|---|---|---|---|
| A | A, B, C, D | 4 | core |
| B | A, B, C, D, E | 5 | core |
| C | A, B, C, D | 4 | core |
| D | A, B, C, D, E | 5 | core |
| E | B (1.41), D (1), E | 3 | **border** (near core B, D) |
| F | F, G, H (1.41), J | 4 | core |
| G | F, G, H, J (1.41) | 4 | core |
| H | F (1.41), G, H, J | 4 | core |
| J | F, G (1.41), H, J | 4 | core |
| I | I only (nearest G at 3) | 1 | **noise** |
**Clusters:** C1 = {A, B, C, D, E} (E as a border point), C2 = {F, G, H, J}; **noise:** I. DBSCAN found the number of clusters itself and set I aside. K-means would have forced I into a cluster.

### (b) ROC points (Session 3, Lesson 5; PDF pp. 161–165). 4 positives, 4 negatives.
| Threshold | Predicted + | TP | FP | TPR = TP/4 | FPR = FP/4 |
|---|---|---|---|---|---|
| 0.8 | 0.95, 0.85 | 2 | 0 | 0.50 | 0.00 |
| 0.6 | + 0.75, 0.65 | 3 | 1 | 0.75 | 0.25 |
| 0.4 | + 0.55, 0.45 | 4 | 2 | **1.00** | 0.50 |
**Screening:** missing a sick patient (FN) is the costly error, so choose **0.4**: TPR = 1, catching every positive, and accept FPR = 0.5 (extra follow-up tests). (Full curve AUC by trapezoids = 0.8125: *not in PDF, exam method*.)

### Marking scheme
(a) neighbourhoods and densities 2 · core/border/noise 2 · clusters 1. (b) three (TPR, FPR) pairs 2 · threshold with reason 1.`,
    },
    {
      title: "A-Q4 · One backpropagation step on a 2-2-1 network; one gradient-descent step",
      level: "Paper A",
      slot: "Q4",
      marks: 8,
      question: `(a) A 2-2-1 network has sigmoid units everywhere. Weights are given as [bias, from x₁, from x₂] for hidden units and [bias, from h₁, from h₂] for the output:
h₁: (0.3, −0.2, 0.4) · h₂: (−0.1, 0.5, −0.3) · output: (0.1, 0.6, −0.5).
For input x = (0, 1), target t = 1, η = 0.5 and cost $E = \\frac12(t - o)^2$: do the forward pass, compute the error terms δ of all three units, and give all updated weights. **[5]**
(b) Fit $h_\\theta(x) = \\theta_0 + \\theta_1x$ to (1, 2), (2, 4), (3, 5), starting from θ₀ = θ₁ = 0 with α = 0.1. Compute the cost J and the parameters after one batch gradient-descent step. **[3]**`,
      solution: `### (a) Backpropagation (Session 12, Lesson 4; PDF pp. 509–519)
**Forward**
- $z_1 = 0.3 + (-0.2)(0) + 0.4(1) = 0.7$ → $a_1 = \\sigma(0.7) = 0.6682$
- $z_2 = -0.1 + 0 + (-0.3)(1) = -0.4$ → $a_2 = 0.4013$
- $z_o = 0.1 + 0.6(0.6682) - 0.5(0.4013) = 0.3003$ → **o = 0.5745**; E = ½(1 − 0.5745)² = **0.0905**

**Backward** (sigmoid derivative $a(1 - a)$; update $w \\leftarrow w - \\eta\\,\\delta\\cdot\\text{input}$)
- $\\delta_o = (o - t)\\,o(1 - o) = (-0.4255)(0.2444) = $ **−0.1040**
- $\\delta_1 = \\delta_o \\times 0.6 \\times a_1(1 - a_1) = -0.1040 \\times 0.6 \\times 0.2217 = $ **−0.0138**
- $\\delta_2 = \\delta_o \\times (-0.5) \\times a_2(1 - a_2) = -0.1040 \\times (-0.5) \\times 0.2402 = $ **+0.0125**

**Updates**
- Output: bias 0.1 + 0.5(0.1040)(1) = **0.1520**; from h₁ 0.6 + 0.5(0.1040)(0.6682) = **0.6347**; from h₂ −0.5 + 0.5(0.1040)(0.4013) = **−0.4791**
- h₁: (0.3 + 0.0069, −0.2, 0.4 + 0.0069) = **(0.3069, −0.2, 0.4069)**. Since x₁ = 0, its weight doesn't change.
- h₂: (−0.1 − 0.0062, 0.5, −0.3 − 0.0062) = **(−0.1062, 0.5, −0.3062)**

**Check:** new o = 0.5956, E falls to 0.0818 ✓.

### (b) Gradient descent (Session 4, Lesson 7; PDF pp. 216–233)
$J = \\frac{1}{2m}\\sum(h - y)^2$; $\\theta_j := \\theta_j - \\alpha\\frac1m\\sum(h - y)x_j$
- With θ = 0 every prediction is 0: errors −2, −4, −5 → $J = \\frac{4 + 16 + 25}{6} = $ **7.5**
- $\\frac1m\\sum(h - y) = -11/3 = -3.667$; $\\frac1m\\sum(h - y)x = -(2 + 8 + 15)/3 = -8.333$
- $\\theta_0 = 0 + 0.1(3.667) = $ **0.367**, $\\theta_1 = 0 + 0.1(8.333) = $ **0.833** (simultaneous update)
- New cost J = 1.51: it fell, so α is fine.

### Marking scheme
(a) forward pass 1½ · three δ's 1½ · updated weights 2. (b) J ½ · gradients 1½ · new θ 1.`,
    },
    {
      title: "A-Q5 · Padding/stride output sizes; why a CNN instead of a dense network",
      level: "Paper A",
      slot: "Q5",
      marks: 5,
      question: `(a) A 9×9 input is convolved. Give the output size for (i) f = 3, s = 2, p = 0; (ii) f = 3, s = 1, same padding (state p); (iii) f = 5, s = 2, p = 2. **[2]**
(b) A 64×64×3 image feeds either a dense layer of 500 units or a conv layer of 32 filters of 3×3. Compute the parameters of each and give two reasons for the difference. **[3]**`,
      solution: `### (a) $\\text{out} = \\left\\lfloor\\frac{n + 2p - f}{s}\\right\\rfloor + 1$ (Session 13, Lesson 5; PDF pp. 558–566)
- (i) ⌊(9 − 3)/2⌋ + 1 = **4 → 4×4**
- (ii) same padding: p = (f − 1)/2 = **1**; (9 + 2 − 3)/1 + 1 = **9 → 9×9**
- (iii) (9 + 4 − 5)/2 + 1 = **5 → 5×5**

### (b) (Lessons 1 and 6; PDF pp. 527–533, 567)
- **Dense:** inputs = 64 × 64 × 3 = 12,288 → 12,288 × 500 = **6,144,000 weights** (+ 500 biases = 6,144,500).
- **Conv:** $(3 \\cdot 3 \\cdot 3 + 1) \\times 32 = $ **896**, about 6,900× fewer, and independent of image size.

**Why:**
1. **Parameter sharing:** the same small filter slides over the whole image, because an edge detector useful in one place is useful everywhere.
2. **Local (sparse) connectivity:** each output looks at only a 3×3 patch, not all 12,288 pixels.

Fewer parameters → less overfitting and less memory and computation; the dense version grows with every extra pixel (the PDF's 784,000 and 150,528,000-weight examples).

### Marking scheme
(a) three sizes (with p = 1) 2. (b) two counts 1½ · two reasons 1½.`,
    },
    {
      title: "A-Q6 · Demographic parity, equalised odds and equal opportunity from a table; MLOps level 1",
      level: "Paper A",
      slot: "Q6",
      marks: 5,
      question: `(a) A loan model's outcomes for two groups (A = 0, A = 1):

| | Y = 1, Ŷ = 1 | Y = 1, Ŷ = 0 | Y = 0, Ŷ = 1 | Y = 0, Ŷ = 0 |
|---|---|---|---|---|
| A = 0 (10 people) | 4 | 1 | 1 | 4 |
| A = 1 (10 people) | 2 | 2 | 1 | 5 |

Check demographic parity, equality of opportunity and equalised odds. **[3]**
(b) The model's accuracy drops every quarter as customer behaviour changes. What does moving from MLOps level 0 to level 1 change, and what must be validated before each new model is deployed? **[2]**`,
      solution: `### (a) (Session 15, Lessons 4–5; PDF pp. 722–725, 744–745)
| | A = 0 | A = 1 | Equal? |
|---|---|---|---|
| **Demographic parity** $P(\\hat Y = 1 \\mid A)$ | (4 + 1)/10 = 0.50 | (2 + 1)/10 = 0.30 | ✗ |
| **TPR** $P(\\hat Y = 1 \\mid Y = 1, A)$ | 4/5 = 0.80 | 2/4 = 0.50 | ✗ |
| **FPR** $P(\\hat Y = 1 \\mid Y = 0, A)$ | 1/5 = 0.20 | 1/6 = 0.17 | ≈ |
- Demographic parity ✗ (0.5 vs 0.3).
- Equality of opportunity (equal TPR) ✗: qualified A = 1 applicants are approved only 50% of the time vs 80%.
- Equalised odds (equal TPR **and** FPR) ✗, because the TPRs differ.

**Fix direction:** raise the TPR for A = 1, e.g. with group-aware thresholds or better features. The gap is in who gets approved **among the qualified**.

### (b) MLOps (Session 3, Lessons 8–9; PDF pp. 174–189)
- **Level 0:** manual, script-driven training and hand-off; rarely retrained.
- **Level 1:** an **automated pipeline** with **continuous training**. New data or detected data skew triggers retraining automatically, and the pipeline itself is deployed (PDF pp. 178–181).
- **Validate first:** **data validation** before training (schema, value skews: retrain or stop?) and **model validation** after training (compare with the current model on a hold-out set before promoting; PDF pp. 180–181).

### Marking scheme
(a) three rates per group 1½ · three verdicts 1½. (b) level 0 → 1 1 · data + model validation 1.`,
    },
    // ======================================================================= PAPER B
    {
      title: "B-Q1 · AdaBoost: two rounds of weights and the final vote; fusion rules",
      level: "Paper B",
      slot: "Q1",
      marks: 8,
      question: `(a) AdaBoost on 8 training examples x₁ … x₈ starts with equal weights. Weak learner h₁ misclassifies **x₃ and x₇**. Compute ε₁, α₁, the updated and normalised weights. The second learner h₂ misclassifies **x₁ and x₃**: compute ε₂ and α₂. For a test point with h₁ = +1 and h₂ = −1, what does the two-learner ensemble predict? **[5]**
(b) Three classifiers output class probabilities for classes (C1, C2, C3): d₁ = (0.6, 0.3, 0.1), d₂ = (0.2, 0.5, 0.3), d₃ = (0.3, 0.5, 0.2). Which class wins under the sum (average), product, maximum and median rules? **[3]**`,
      solution: `### (a) AdaBoost (Session 10, Lesson 5; PDF pp. 424–431, 439–450)
$\\epsilon_j = \\sum p^t\\,1(\\text{wrong})$, $\\alpha_j = \\frac12\\ln\\frac{1 - \\epsilon_j}{\\epsilon_j}$; wrong × $e^{\\alpha}$, right × $e^{-\\alpha}$, then normalise.
- Start: $p^t = 1/8 = 0.125$
- **ε₁** = 0.125 + 0.125 = **0.25** → **α₁** = ½ ln(0.75/0.25) = ½ ln 3 = **0.5493**
- Unnormalised: wrong (x₃, x₇) = 0.125 × e^{0.5493} = **0.2165**; right = 0.125 × e^{−0.5493} = **0.0722**
- Z = 2(0.2165) + 6(0.0722) = **0.8660** → normalised: x₃, x₇ = **0.25** each; the other six = **0.0833** each. The misclassified pair now carries half the total weight.
  (Approach 1, β = ε/(1 − ε) = 1/3 multiplying the correct ones, gives exactly the same normalised weights.)
- **ε₂** = p(x₁) + p(x₃) = 0.0833 + 0.25 = **0.3333** → **α₂** = ½ ln 2 = **0.3466**
- **Vote:** H = sign(0.5493(+1) + 0.3466(−1)) = sign(+0.2027) = **+1**. The more accurate learner h₁ has the bigger say.

### (b) Fusion rules (Session 10, Lesson 2; PDF pp. 417–419)
| Rule | C1 | C2 | C3 | Winner |
|---|---|---|---|---|
| Sum / average | 0.367 | **0.433** | 0.200 | C2 |
| Product | 0.036 | **0.075** | 0.006 | C2 |
| Maximum | **0.6** | 0.5 | 0.3 | C1 |
| Median | 0.3 | **0.5** | 0.2 | C2 |
The **max** rule follows the single most confident classifier (d₁), so it disagrees with the others. Averaging is the most robust choice.

### Marking scheme
(a) ε₁, α₁ 1 · weights and normalisation 2 · ε₂, α₂ 1 · vote 1. (b) four rules ¾ each.`,
    },
    {
      title: "B-Q2 · Average linkage (Manhattan) and the Hopkins statistic",
      level: "Paper B",
      slot: "Q2",
      marks: 6,
      question: `(a) Points A(0, 0), B(1, 0), C(4, 0), D(5, 1), E(9, 1). Use agglomerative clustering with **average (group-average) linkage** and **Manhattan** distance:
1. Distance matrix. **[2]**
2. All merges with heights. **[1]**
3. Number of clusters when the dendrogram is cut at height 5. **[1]**
(b) To test clustering tendency, four random locations give nearest-data-point distances x = 3.1, 2.8, 4.0, 3.5, and four sampled data points give nearest-other-point distances y = 0.6, 0.9, 0.5, 0.8. Compute the Hopkins statistic and interpret it. **[2]**`,
      solution: `### (a) (Session 14, Lessons 4–5; PDF pp. 646–651, 660)
**1.** $d = |\\Delta x| + |\\Delta y|$
| | A | B | C | D | E |
|---|---|---|---|---|---|
| A | 0 | 1 | 4 | 6 | 10 |
| B | 1 | 0 | 3 | 5 | 9 |
| C | 4 | 3 | 0 | 2 | 6 |
| D | 6 | 5 | 2 | 0 | 4 |
| E | 10 | 9 | 6 | 4 | 0 |

**2.** Average linkage = **mean of all cross-pairs**
1. {A, B} at **1**
2. {C, D} at **2**
3. d({A,B},{C,D}) = (4 + 6 + 3 + 5)/4 = 4.5; d({A,B}, E) = (10 + 9)/2 = 9.5; d({C,D}, E) = (6 + 4)/2 = 5 → merge {A,B,C,D} at **4.5**
4. E joins at (10 + 9 + 6 + 4)/4 = **7.25**

**3.** Cut at 5 → **2 clusters**: {A, B, C, D} and {E}.
(Single linkage on the same points gives heights 1, 2, 3, 4. Average linkage weighs *all* cross-pairs, so its heights (1, 2, 4.5, 7.25) sit between single and complete linkage.)

### (b) Hopkins (Session 14, Lesson 7; PDF pp. 685–691)
$$H = \\frac{\\sum y_i}{\\sum x_i + \\sum y_i} = \\frac{2.8}{13.4 + 2.8} = \\textbf{0.173}$$
Data points are much closer to each other than random locations are to the data. **H ≈ 0 means highly clustered**: the data has real cluster structure, so clustering is meaningful. (Uniform data would give H ≈ 0.5.)

### Marking scheme
(a) matrix 2 · merges with averages 1 · 2 clusters 1. (b) H 1 · interpretation 1.`,
    },
    {
      title: "B-Q3 · Elbow method vs the √(n/2) rule; Naive Bayes spam posterior",
      level: "Paper B",
      slot: "Q3",
      marks: 8,
      question: `(a) For D = {2, 3, 4, 10, 11, 12, 24, 25, 26}, k-means returned: k = 1: one cluster; k = 2: {2, 3, 4, 10, 11, 12}, {24, 25, 26}; k = 3: {2, 3, 4}, {10, 11, 12}, {24, 25, 26}; k = 4: {2, 3}, {4}, {10, 11, 12}, {24, 25, 26}. Compute the within-cluster sum of squared errors for each k, choose k with the elbow method, and compare with the √(n/2) rule of thumb. **[5]**
(b) P(spam) = 0.4. P("offer" | spam) = 0.5, P("offer" | ham) = 0.1; P("meeting" | spam) = 0.1, P("meeting" | ham) = 0.4. An email contains "offer" but not "meeting". Classify it with Naive Bayes and give P(spam | email). If "lottery" never appeared in 20 spam emails, what is its Laplace-smoothed probability (present/absent)? **[3]**`,
      solution: `### (a) Elbow (Session 14, Lesson 3; PDF pp. 627–633, 692)
$SSE = \\sum_k\\sum_{x \\in C_k}(x - \\mu_k)^2$
| k | Means | SSE |
|---|---|---|
| 1 | 13 | 121 + 100 + 81 + 9 + 4 + 1 + 121 + 144 + 169 = **750** |
| 2 | 7, 25 | (25 + 16 + 9 + 9 + 16 + 25) + 2 = **102** |
| 3 | 3, 11, 25 | 2 + 2 + 2 = **6** |
| 4 | 2.5, 4, 11, 25 | 0.5 + 0 + 2 + 2 = **4.5** |
The drops are 648, 96, then only 1.5. The curve **bends at k = 3** (the elbow), so **k = 3**.
Rule of thumb: $\\sqrt{n/2} = \\sqrt{4.5} \\approx 2.1 → 2$, which underestimates here. The elbow uses the data; the rule only uses n.

### (b) Naive Bayes (Session 6, Lessons 4–6; PDF pp. 305–320)
- Spam score: $0.4 \\times 0.5 \\times (1 - 0.1) = 0.180$
- Ham score: $0.6 \\times 0.1 \\times (1 - 0.4) = 0.036$
- $P(\\text{spam} \\mid \\text{email}) = \\frac{0.180}{0.180 + 0.036} = $ **0.833** → **spam**. "Not meeting" uses 1 − P(meeting | class).
- **Laplace:** $\\frac{0 + 1}{20 + 2} = $ **0.045** (v = 2 values, present/absent), instead of 0, which would wipe out the whole product.

### Marking scheme
(a) four SSEs 3 · elbow choice 1 · √(n/2) comparison 1. (b) two scores 1 · posterior and class 1 · Laplace 1.`,
    },
    {
      title: "B-Q4 · MLP forward pass with ReLU, parameter count; logistic-regression prediction and loss",
      level: "Paper B",
      slot: "Q4",
      marks: 8,
      question: `(a) Input x = (2, −1). Three ReLU hidden units with [bias, w₁, w₂]: h₁ (0.5, 1.0, 0.5), h₂ (−1.0, 0.2, −0.4), h₃ (0.0, −0.5, 1.0). A sigmoid output unit has [bias, from h₁, h₂, h₃] = (−0.5, 0.8, 0.6, −0.4). Compute the hidden activations and the output. How many trainable parameters does a 4-8-8-3 fully connected network have? Why must hidden layers use non-linear activations? **[5]**
(b) A logistic-regression model has θ = (−3, 0.8, 0.5). For x = (2, 3) compute $h_\\theta(x)$ and the predicted class; give the log-loss if the true label is 0, and the decision-boundary equation. **[3]**`,
      solution: `### (a) (Session 12, Lessons 3 and 5; PDF pp. 504–508, 525)
- h₁: z = 0.5 + 1.0(2) + 0.5(−1) = 2.0 → ReLU **2.0**
- h₂: z = −1.0 + 0.4 + 0.4 = −0.2 → **0**
- h₃: z = 0 − 1.0 − 1.0 = −2.0 → **0**
- Output: $z_o = -0.5 + 0.8(2.0) + 0 + 0 = 1.1$ → $o = \\sigma(1.1) = $ **0.750**

ReLU switches off negative units, so here only h₁ passes information.

**Parameters** = (inputs + 1 bias) × units, layer by layer: (4 + 1)·8 + (8 + 1)·8 + (8 + 1)·3 = 40 + 72 + 27 = **139**.

**Why non-linear:** with only linear activations the whole network collapses to **one linear function**, so the decision boundary stays linear however deep it is. Non-linear hidden units (ReLU, sigmoid, tanh) let it learn curved, complex boundaries (PDF p. 525).

### (b) Logistic regression (Session 5; PDF pp. 268–278)
- $\\theta^Tx = -3 + 0.8(2) + 0.5(3) = 0.1$ → $h = \\sigma(0.1) = $ **0.525** ≥ 0.5 → **class 1**
- True y = 0: cost = $-\\log(1 - 0.525) = $ **0.744** (confident and wrong costs more)
- Boundary: $\\theta^Tx = 0$ → **0.8x₁ + 0.5x₂ = 3**

### Marking scheme
(a) hidden activations 1½ · output 1 · 139 parameters 1½ · non-linearity 1. (b) h and class 1 · loss 1 · boundary 1.`,
    },
    {
      title: "B-Q5 · Max and average pooling; RNNs and sequence types",
      level: "Paper B",
      slot: "Q5",
      marks: 5,
      question: `(a) Apply 2×2 max pooling and 2×2 average pooling (stride 2) to
$$\\begin{bmatrix}3 & 1 & 2 & 4\\\\5 & 0 & 1 & 2\\\\2 & 6 & 3 & 0\\\\1 & 2 & 4 & 8\\end{bmatrix}$$
How many parameters does a pooling layer learn? **[2]**
(b) Why is a recurrent network used for sequences rather than a feed-forward network? Explain unfolding, and give one application each of one-to-many, many-to-one and many-to-many models. **[3]**`,
      solution: `### (a) Pooling (Session 13, Lesson 6; PDF pp. 568–572)
Output size (4 − 2)/2 + 1 = 2 → 2×2.
- **Max:** $\\begin{bmatrix}5 & 4\\\\6 & 8\\end{bmatrix}$ (max of each 2×2 block)
- **Average:** $\\begin{bmatrix}2.25 & 2.25\\\\2.75 & 3.75\\end{bmatrix}$ (e.g. (3 + 1 + 5 + 0)/4 = 2.25)
- **Parameters: 0.** Pooling is a fixed operation applied to each channel separately, so nothing is learned.

### (b) RNNs (Session 13, Lesson 8; PDF pp. 578–592)
- **Why:** sequences have **variable length** and **order matters**. An RNN keeps a **hidden state** that carries information from earlier steps, and it applies the **same weights at every time step**.
- **Unfolding:** draw the loop as a chain, one copy of the cell per time step, each passing its hidden state to the next. It is trained like a deep network through time.
- **Types:**
  - one-to-many: generating a name or caption from one input;
  - many-to-one: sentiment of a sentence;
  - many-to-many: machine translation.

### Marking scheme
(a) max ¾ · average ¾ · zero parameters ½. (b) why 1 · unfolding 1 · three types 1.`,
    },
    {
      title: "B-Q6 · Simpson's paradox in admissions; cross-validation and grid-search cost",
      level: "Paper B",
      slot: "Q6",
      marks: 5,
      question: `(a) Admissions: Dept X: men 80 of 100 admitted, women 18 of 20. Dept Y: men 4 of 20, women 30 of 100. Compute the admission rates per department and overall. Is the process biased against women? Explain. **[3]**
(b) You have 600 labelled samples and tune 3 values of C × 4 values of γ with 5-fold cross-validation, then refit the best model on all data. Give the fold sizes and the total number of model fits. **[2]**`,
      solution: `### (a) Simpson's paradox (Session 15, Lesson 2; PDF pp. 710–714)
| | Men | Women |
|---|---|---|
| Dept X | 80/100 = **80%** | 18/20 = **90%** |
| Dept Y | 4/20 = **20%** | 30/100 = **30%** |
| Overall | 84/120 = **70%** | 48/120 = **40%** |
Women have the **higher** rate in **each** department but a **much lower** overall rate. Women mostly applied to the **harder** Dept Y, men to the easier Dept X. The department is a **confounder**.

The data does **not** show discrimination by the departments. Judging only on the aggregate would be misleading, and a model trained on aggregate data could learn the wrong lesson.

### (b) (Session 1 pp. 43–46; Session 3 pp. 166–173)
- Each fold = 600/5 = **120**; each fit trains on **480** and validates on 120.
- Fits = 3 × 4 configurations × 5 folds = 60, + 1 final refit = **61 fits**.

### Marking scheme
(a) rates 1½ · paradox explanation with confounder 1½. (b) fold sizes 1 · 61 fits 1.`,
    },
    // ======================================================================= PAPER C
    {
      title: "C-Q1 · Why ensembles work: majority-vote error and bootstrap; tree characteristics",
      level: "Paper C",
      slot: "Q1",
      marks: 8,
      question: `(a) Each base classifier has error rate 0.3 and the classifiers err independently. Compute the error of a majority-vote ensemble of 3 and of 5 classifiers. For bagging with N = 500 training records, how many distinct records does a bootstrap sample contain on average? Why does the improvement shrink if the base classifiers are highly correlated? **[5]**
(b) State three characteristics of decision-tree induction and explain data fragmentation. **[3]**`,
      solution: `### (a) (Session 10, Lessons 1 and 3; PDF pp. 409–423)
The ensemble is wrong when **more than half** of its classifiers are wrong (binomial; *not in PDF: exam method*):
- L = 3: $P(\\ge 2 \\text{ wrong}) = 3(0.3)^2(0.7) + (0.3)^3 = 0.189 + 0.027 = $ **0.216**
- L = 5: $10(0.3)^3(0.7)^2 + 5(0.3)^4(0.7) + (0.3)^5 = 0.1323 + 0.0284 + 0.0024 = $ **0.163**

Error falls from 0.30 → 0.216 → 0.163 (and → 0.078 for 11 learners).
- **Bootstrap:** $1 - (1 - \\frac{1}{500})^{500} \\approx 0.632$ → about **316 distinct records** (184 out-of-bag).
- **Correlation:** the calculation assumes independent mistakes. Correlated classifiers make the **same** mistakes, so voting cannot cancel them. That is why ensembles need **diversity** (different data via bagging, random features in random forests, reweighting in boosting; PDF pp. 410–416).

### (b) Characteristics (Session 9, Lesson 5; PDF p. 393)
- Non-parametric, and cheap to build and to classify with.
- Easy to interpret, with accuracy comparable to other classifiers.
- Robust to noise (with pruning) and unaffected by redundant or irrelevant attributes.
- Splits on one attribute at a time → **rectilinear** boundaries.

**Data fragmentation:** each split divides the records, so nodes deep in the tree hold **very few records**. Their decisions are statistically unreliable. Remedies: stop splitting below a minimum node size (pre-pruning) or prune afterwards.

### Marking scheme
(a) L = 3 and L = 5 errors 2½ · bootstrap 1 · correlation 1½. (b) three characteristics 1½ · fragmentation 1½.`,
    },
    {
      title: "C-Q2 · EM for a two-Gaussian mixture: one E-step and M-step",
      level: "Paper C",
      slot: "Q2",
      marks: 6,
      question: `(a) One-dimensional data {1, 3, 4, 6, 8}. A mixture of two Gaussians starts with μ₁ = 2, μ₂ = 7, σ₁ = σ₂ = 2, π₁ = π₂ = 0.5. Do one E-step (responsibility of cluster 1 for each point) and one M-step (new μ₁, μ₂ and π₁). **[4]**
(b) Compare the assignments made by k-means and by EM for the point x = 4. **[2]**`,
      solution: `### (a) EM (Session 11, Lesson 5; PDF pp. 490–495)
$\\gamma_{n1} = \\frac{\\pi_1\\mathcal N(x_n \\mid \\mu_1, \\sigma^2)}{\\pi_1\\mathcal N(x_n \\mid \\mu_1, \\sigma^2) + \\pi_2\\mathcal N(x_n \\mid \\mu_2, \\sigma^2)}$. With equal π and σ this simplifies to $\\gamma_{n1} = \\dfrac{1}{1 + e^{-[(x - 7)^2 - (x - 2)^2]/8}}$.
| x | $\\mathcal N_1$ | $\\mathcal N_2$ | $\\gamma_1$ | $\\gamma_2$ |
|---|---|---|---|---|
| 1 | 0.1760 | 0.0022 | **0.988** | 0.012 |
| 3 | 0.1760 | 0.0270 | **0.867** | 0.133 |
| 4 | 0.1210 | 0.0648 | **0.651** | 0.349 |
| 6 | 0.0270 | 0.1760 | 0.133 | **0.867** |
| 8 | 0.0022 | 0.1760 | 0.012 | **0.988** |
**M-step** (responsibility-weighted means): $\\sum\\gamma_1 = 2.651$
- $\\mu_1 = \\frac{0.988(1) + 0.867(3) + 0.651(4) + 0.133(6) + 0.012(8)}{2.651} = $ **2.67**
- $\\mu_2 = \\frac{\\sum\\gamma_2x}{\\sum\\gamma_2} = $ **6.35**
- $\\pi_1 = 2.651/5 = $ **0.53**

The means move toward their points.

### (b)
- **K-means (hard):** x = 4 is nearer μ₁ = 2 (distance 2) than μ₂ = 7 (distance 3), so it belongs **100% to cluster 1**.
- **EM (soft):** 65% cluster 1, 35% cluster 2. Its uncertainty is kept, and it pulls *both* means a little.

K-means is EM with hard 0/1 assignments and equal spherical variances.

### Marking scheme
(a) responsibilities 2 · μ₁, μ₂ 1½ · π₁ ½. (b) hard vs soft for x = 4 2.`,
    },
    {
      title: "C-Q3 · Silhouette coefficient and BCubed; SVM margin and support vectors",
      level: "Paper C",
      slot: "Q3",
      marks: 8,
      question: `(a) (i) One-dimensional clustering C1 = {1, 2, 4}, C2 = {8, 9}. Compute the silhouette coefficient of the points 4 and 8. **[3]**
(ii) Six objects are clustered as {o₁, o₂, o₃}, {o₄, o₅, o₆}; their true labels are a, a, b, b, b, b. Compute BCubed precision and recall. **[2]**
(b) A linear SVM has w = (1, −1), b = −1. Compute the margin width. For the points (3, 1), (1, 1), (0, 2), (4, 2) give f(x) = wᵀx + b and say which are support vectors. Classify (5, 1). **[3]**`,
      solution: `### (a)(i) Silhouette (Session 14, Lesson 7; PDF pp. 697–701)
$s = \\frac{b - a}{\\max(a, b)}$, a = mean distance to own cluster, b = mean distance to the nearest other cluster.
- **x = 4:** a = (3 + 2)/2 = 2.5; b = (4 + 5)/2 = 4.5 → s = 2/4.5 = **0.444** (sits near the edge of C1)
- **x = 8:** a = 1; b = (7 + 6 + 4)/3 = 5.667 → s = 4.667/5.667 = **0.824** (well placed)

### (a)(ii) BCubed (PDF pp. 694–696)
| Object | Precision (same label in its cluster) | Recall (same label found in its cluster) |
|---|---|---|
| o₁, o₂ | 2/3 | 2/2 = 1 |
| o₃ | 1/3 | 1/4 |
| o₄, o₅, o₆ | 3/3 = 1 | 3/4 |
Precision = (2/3 + 2/3 + 1/3 + 1 + 1 + 1)/6 = **0.778**; Recall = (1 + 1 + 0.25 + 0.75 × 3)/6 = **0.75**. o₃ is the misplaced object.

### (b) SVM (Session 7, Lessons 2 and 6; PDF pp. 325–340)
Margin = $\\frac{2}{\\|w\\|} = \\frac{2}{\\sqrt 2} = $ **1.414**
| Point | f = x₁ − x₂ − 1 | Meaning |
|---|---|---|
| (3, 1) | +1 | on the + margin → **support vector** |
| (1, 1) | −1 | on the − margin → **support vector** |
| (0, 2) | −3 | class −1, beyond the margin |
| (4, 2) | +1 | **support vector** |
(5, 1): f = 5 − 1 − 1 = 3 > 0 → **class +1**.

### Marking scheme
(a)(i) two silhouettes 3 · (ii) precision and recall 2. (b) margin 1 · support vectors 1½ · classification ½.`,
    },
    {
      title: "C-Q4 · XOR needs a hidden layer; one perceptron-rule update; feature scaling",
      level: "Paper C",
      slot: "Q4",
      marks: 8,
      question: `(a) (i) Why can't a single perceptron compute XOR? **[1]**
(ii) Using the course's sigmoid perceptrons OR (w₀ = −10, w₁ = w₂ = 20), NAND (30, −20, −20) and AND (−30, 20, 20), build a two-layer network for XOR and verify all four inputs. **[3]**
(iii) A perceptron with sign output has w = (−0.5, 0.2, 0.1) (x₀ = 1). For x = (1, 1) with target +1 and η = 0.1, apply one perceptron-rule update. **[1]**
(b) Customer p = (income ₹35,000, age 30) and q = (₹50,000, 45). Compute their Euclidean distance before and after min-max scaling (income range ₹20,000–80,000, age range 20–60). Why does this matter for k-means, k-NN and neural networks? **[3]**`,
      solution: `### (a) (Session 12, Lessons 1–3; PDF pp. 497–505)
**(i)** XOR's positive points (0,1), (1,0) and negative points (0,0), (1,1) sit on opposite diagonals. **No single straight line** separates them, and a perceptron only draws one line (PDF p. 500: *XOR is not possible*).

**(ii)** Hidden h₁ = OR, h₂ = NAND; output = AND(h₁, h₂).
| x₁ x₂ | h₁ = σ(−10 + 20x₁ + 20x₂) | h₂ = σ(30 − 20x₁ − 20x₂) | o = σ(−30 + 20h₁ + 20h₂) | XOR |
|---|---|---|---|---|
| 0 0 | σ(−10) ≈ 0 | σ(30) ≈ 1 | σ(−10) ≈ 0 | 0 ✓ |
| 0 1 | σ(10) ≈ 1 | σ(10) ≈ 1 | σ(10) ≈ 1 | 1 ✓ |
| 1 0 | ≈ 1 | ≈ 1 | ≈ 1 | 1 ✓ |
| 1 1 | σ(30) ≈ 1 | σ(−10) ≈ 0 | σ(−10) ≈ 0 | 0 ✓ |
A hidden layer creates new features in which XOR becomes linearly separable (*a two-level network can represent any Boolean function*, PDF p. 505).

**(iii)** $w^Tx = -0.5 + 0.2 + 0.1 = -0.2$ → o = −1 ≠ t → $w_i \\leftarrow w_i + \\eta(t - o)x_i = w_i + 0.1(2)x_i$ → **w = (−0.3, 0.4, 0.3)** (PDF p. 499). New net = 0.4 > 0 ✓.

### (b) Scaling (Session 2, Lessons 7 and 10; PDF pp. 91–96, 105–115)
- Raw: $\\sqrt{15000^2 + 15^2} \\approx $ **15,000**. Age contributes almost nothing; income's units dominate.
- Min-max $x' = \\frac{x - \\min}{\\max - \\min}$: p = (0.25, 0.25), q = (0.5, 0.625) → $\\sqrt{0.25^2 + 0.375^2} = $ **0.451**, and both features now count.
- **Why it matters:**
  - k-means and k-NN depend entirely on distances, so unscaled clusters and neighbours are decided by income alone;
  - neural networks and gradient descent converge faster and more stably with similar-scale inputs.

  Fit the min/max on training data only.

### Marking scheme
(a) (i) 1 · (ii) network 1 + verification 2 · (iii) 1. (b) both distances 2 · why 1.`,
    },
    {
      title: "C-Q5 · Vertical-edge detector; preparing data for a character RNN",
      level: "Paper C",
      slot: "Q5",
      marks: 5,
      question: `(a) Convolve the 5×5 image whose first three columns are 10 and last two columns are 0 (every row = 10 10 10 0 0) with the vertical-edge filter $\\begin{bmatrix}1 & 0 & -1\\\\1 & 0 & -1\\\\1 & 0 & -1\\end{bmatrix}$. Interpret the output. **[2]**
(b) A character-level RNN is trained on the text "neural net". Give the vocabulary size and one-hot length, the input and target sequences, and the first and last training pairs. **[3]**`,
      solution: `### (a) Edge detection (Session 13, Lesson 4; PDF pp. 545–552)
Output 3×3 (5 − 3 + 1). Each value = (sum of the left column) − (sum of the right column) of its window:
- window at columns 1–3: 30 − 30 = **0**
- columns 2–4: 30 − 0 = **30**
- columns 3–5: 30 − 0 = **30**
$$\\begin{bmatrix}0 & 30 & 30\\\\0 & 30 & 30\\\\0 & 30 & 30\\end{bmatrix}$$
The large values form a **vertical band where bright meets dark**: the filter has found the vertical edge. Flat regions give 0. (On a large image the band is thin relative to the image.)

### (b) Char-RNN data (Session 13, Lesson 9; PDF pp. 593–595)
- Characters: n, e, u, r, a, l, ␣, n, e, t → 10 symbols; **distinct = 8** (n, e, u, r, a, l, space, t) → one-hot length **8** (9 with an EOS symbol).
- Map char → integer (char2int) and back (int2char).
- **x** = n e u r a l ␣ n e t
- **y** = e u r a l ␣ n e t EOS: the **target is the input shifted by one**.
- First pair (n → e); last pair (t → EOS). This is a many-to-many model: one prediction per step.

### Marking scheme
(a) output 1½ · interpretation ½. (b) vocabulary 1 · x/y sequences 1½ · pairs ½.`,
    },
    {
      title: "C-Q6 · Fairness through unawareness and the FAccT concerns; batch vs online learning",
      level: "Paper C",
      slot: "Q6",
      marks: 5,
      question: `(a) A bank removes gender from its credit model and claims the model is now fair. Explain why "fairness through unawareness" can fail, and name the five FAccT concerns with one line each. **[3]**
(b) A news site must keep a topic classifier current as new stories arrive every minute. Should it use batch or online learning? Give one risk of your choice. **[2]**`,
      solution: `### (a) (Session 15, Lessons 1 and 3; PDF pp. 703–709, 720–721)
**Why unawareness fails:**
- Other features act as **proxies** for the removed attribute (pin code, shopping patterns, job title, first name). The model can still infer gender and reproduce historical bias (indirect evidence, PDF p. 721).
- Removing A also stops you **measuring** fairness by group.

Better: check group criteria such as demographic parity and equalised odds directly.

**FAccT concerns:**
- **Fairness:** no unjust discrimination against groups.
- **Accountability:** someone answers for the model's decisions.
- **Transparency:** decisions can be explained.
- **Privacy:** personal data is protected.
- **Security:** robust against attacks and misuse.

### (b) (Session 1, Lesson 6; PDF pp. 20–36)
**Online learning:** the model updates incrementally as each story or mini-batch arrives, so it stays current cheaply without retraining on everything.
**Risk:** a burst of bad or adversarial data (or a learning rate set too high) can quickly degrade the model. Monitor it and be able to roll back. Batch learning would be simpler and stable but always hours or days behind.

### Marking scheme
(a) proxy argument 1½ · five concerns 1½. (b) choice with reason 1 · risk 1.`,
    },
    // ======================================================================= SAFETY NET
    {
      title: "S-Q1 · (Regular topic again) Information-gain root, new data",
      level: "Safety net",
      slot: "Q1",
      marks: 5,
      question: `Eight days of play records:

| Day | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Outlook | Sunny | Sunny | Rainy | Rainy | Rainy | Sunny | Rainy | Sunny |
| Windy | F | T | F | F | T | F | T | T |
| Play | Y | N | Y | Y | N | Y | Y | N |

Compute H(Play), the information gain of Outlook and of Windy, and choose the root. **[5]**`,
      solution: `**H(Play):** 5 Y / 3 N → $-\\frac58\\log_2\\frac58 - \\frac38\\log_2\\frac38 = $ **0.954**
| Attribute | Value: Y/N | Entropy | Weighted | IG |
|---|---|---|---|---|
| Outlook | Sunny 2/2 · Rainy 3/1 | 1.0 · 0.811 | 0.5(1) + 0.5(0.811) = 0.906 | **0.049** |
| Windy | T 1/3 · F 4/0 | 0.811 · 0 | 0.5(0.811) + 0 = 0.406 | **0.549** |
**Root = Windy.** Windy = F is a pure "Yes" leaf; only the Windy = T branch needs another split. (Same method as regular Q1(a); PDF pp. 374–392.)

*Marking: H 1 · two IGs 3 · root 1.*`,
    },
    {
      title: "S-Q2 · (Regular topic again) Single linkage, Manhattan; spotting an outlier",
      level: "Safety net",
      slot: "Q2",
      marks: 6,
      question: `(a) Points P(1, 2), Q(2, 4), R(6, 5), S(7, 6), T(12, 8). Single linkage with Manhattan distance: matrix **[2]**, first two merges **[1]**, clusters remaining **[1]**.
(b) Complete the dendrogram heights. What does the last merge tell you about T? **[2]**`,
      solution: `### (a)
| | P | Q | R | S | T |
|---|---|---|---|---|---|
| P | 0 | 3 | 8 | 10 | 17 |
| Q | 3 | 0 | 5 | 7 | 14 |
| R | 8 | 5 | 0 | 2 | 9 |
| S | 10 | 7 | 2 | 0 | 7 |
| T | 17 | 14 | 9 | 7 | 0 |
1. {R, S} at **2**
2. {P, Q} at **3**

→ **3 clusters**: {R, S}, {P, Q}, {T}.

### (b)
Next, {P,Q}–{R,S} at min = d(Q, R) = **5**; then T joins at min = d(S, T) = **7**.
T joins **last and alone**, at the greatest height: it is far from everyone, a likely **outlier** (or a tiny segment of its own). Cutting at height 6 gives {P, Q, R, S} and {T}. (Method of regular Q2; PDF pp. 644–659.)

*Marking: matrix 2 · merges 1 · 3 clusters 1 · heights and outlier 2.*`,
    },
    {
      title: "S-Q3 · (Regular topic again) K-means to convergence; which error to avoid",
      level: "Safety net",
      slot: "Q3",
      marks: 8,
      question: `(a) Cluster (1, 1), (1, 3), (3, 2), (6, 6), (7, 5), (8, 7) with k-means, k = 2, initial centroids μ₁ = (1, 1), μ₂ = (3, 2). Iterate to convergence and give J. **[5]**
(b) For (1) cancer screening and (2) an email spam filter (positive = spam), which of FP = 0 and FN = 0 matters more, and which metric does it maximise? **[3]**`,
      solution: `### (a)
**Iteration 1** ($d^2$ to (1,1) / (3,2)): (1,1) 0/5 → 1; (1,3) 4/5 → 1; (3,2) 5/0 → 2; (6,6) 50/25 → 2; (7,5) 52/25 → 2; (8,7) 85/50 → 2.
New μ₁ = (1, 2), μ₂ = (6, 5).

**Iteration 2:** (3,2) now 4 vs 18 → **moves to cluster 1**; the others are unchanged.
New μ₁ = ((1 + 1 + 3)/3, (1 + 3 + 2)/3) = **(1.667, 2)**, μ₂ = **(7, 6)**.

**Iteration 3:** no point changes → converged.
**J** = (1.444 + 1.444 + 1.778) + (1 + 1 + 2) = **8.667**.

The point (3, 2) shows why you must iterate: it switched clusters in round 2.

### (b)
- **Cancer screening:** a missed tumour (**FN**) is the costly error, so FN = 0 → **recall = 1**.
- **Spam filter:** a real email lost in spam (**FP**) is the costly error, so FP = 0 → **precision = 1**.

*Marking: (a) iterations 3 · centroids 1 · J 1. (b) 1½ each.*`,
    },
    {
      title: "S-Q4 · (Regular topic again) NAND perceptron; delta-rule update with target 0",
      level: "Safety net",
      slot: "Q4",
      marks: 5,
      question: `(a) Design a perceptron for **NAND** (output 1 if wᵀx ≥ 0, x₀ = 1) and verify it. **[2]**
(b) A sigmoid neuron has w = (−0.2, 0.3, 0.5), input (x₁, x₂) = (2, 1), target t = 0, η = 0.5, $E = \\frac12(t - o)^2$. Compute o and the updated weights. **[3]**`,
      solution: `### (a)
NAND = 0 only for (1, 1): $w_0 \\ge 0$, $w_0 + w_1 \\ge 0$, $w_0 + w_2 \\ge 0$, $w_0 + w_1 + w_2 < 0$ → **w = (1.5, −1, −1)**.
Check: (0,0) 1.5 → 1 · (0,1) 0.5 → 1 · (1,0) 0.5 → 1 · (1,1) −0.5 → 0 ✓

### (b)
- net = −0.2 + 0.3(2) + 0.5(1) = **0.9** → o = σ(0.9) = **0.7109**
- δ = (t − o)o(1 − o) = (−0.7109)(0.2055) = **−0.1461**
- Δw = 0.5 × (−0.1461) × (1, 2, 1) = (−0.0731, −0.1461, −0.0731)
- New w = **(−0.2731, 0.1539, 0.4269)**

The target is 0, so every weight on a positive input **decreases**.

*Marking: (a) 2 · (b) o 1, δ 1, weights 1.*`,
    },
    {
      title: "S-Q5 · (Regular topic again) Convolution; conv–pool–conv sizes and parameters",
      level: "Safety net",
      slot: "Q5",
      marks: 5,
      question: `(a) Convolve (valid, stride 1) $\\begin{bmatrix}2 & 0 & 1 & 3\\\\1 & 4 & 2 & 0\\\\0 & 1 & 3 & 2\\\\3 & 2 & 0 & 1\\end{bmatrix}$ with $\\begin{bmatrix}0 & 1\\\\-1 & 0\\end{bmatrix}$. **[2]**
(b) Input 64×64×3 → Conv1: 16 filters 3×3, stride 1, no padding → max pool 2×2, stride 2 → Conv2: 32 filters 5×5, stride 2, no padding. Give each output size and each conv layer's parameters. **[3]**`,
      solution: `### (a)
Each output = **top-right − bottom-left** of the 2×2 window:
$$\\begin{bmatrix}0 - 1 & 1 - 4 & 3 - 2\\\\4 - 0 & 2 - 1 & 0 - 3\\\\1 - 3 & 3 - 2 & 2 - 0\\end{bmatrix} = \\begin{bmatrix}-1 & -3 & 1\\\\4 & 1 & -3\\\\-2 & 1 & 2\\end{bmatrix}$$

### (b)
| Layer | Size | Parameters |
|---|---|---|
| Conv1 | 64 − 3 + 1 = **62×62×16** | (3·3·3 + 1) × 16 = **448** |
| Pool | (62 − 2)/2 + 1 = **31×31×16** | 0 |
| Conv2 | ⌊(31 − 5)/2⌋ + 1 = **14×14×32** | (5·5·**16** + 1) × 32 = **12,832** |

*Marking: (a) 2 · (b) sizes 1½, parameters 1½.*`,
    },
    {
      title: "S-Q6 · (Regular topic again) Demographic parity vs equal opportunity in numbers; fast vs accurate model",
      level: "Safety net",
      slot: "Q6",
      marks: 5,
      question: `(a) Loan approvals. Men: 60 qualified (48 approved), 40 unqualified (12 approved). Women: 30 qualified (18 approved), 70 unqualified (7 approved). Compute the approval rate, TPR and FPR per group. Which fairness criterion is more appropriate here, and is it met? **[3]**
(b) A fraud model must be retrained **every hour**. Model A trains in 50 min with 96% recall; Model B in 8 min with 95%. Which do you choose? Would the answer change for weekly retraining? **[2]**`,
      solution: `### (a)
| | Approval rate (DP) | TPR (qualified approved) | FPR (unqualified approved) |
|---|---|---|---|
| Men | 60/100 = **0.60** | 48/60 = **0.80** | 12/40 = **0.30** |
| Women | 25/100 = **0.25** | 18/30 = **0.60** | 7/70 = **0.10** |
Qualification rates differ (60% vs 30%), so **demographic parity is inappropriate**: equal approval rates would force approving unqualified applicants or rejecting qualified ones. **Equality of opportunity** fits better, and it is **not met**: qualified women are approved 60% of the time vs 80% for men. Equalised odds also fails (FPR 0.30 vs 0.10).

### (b)
**Hourly: B.** A uses 50 of every 60 minutes, with no slack for validation, deployment or a failed run, and it costs more compute. One percentage point of recall is a small price.
**Weekly:** the 50-minute run is easy to fit, so **A** wins on recall. The choice depends on the retraining window (same reasoning as regular Q6(b); PDF pp. 178–180).

*Marking: (a) rates 1½, criterion and verdict 1½. (b) 1 each.*`,
    },
  ],

  quiz: [],
};
