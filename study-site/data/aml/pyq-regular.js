// AML — Regular comprehensive paper (EC-3 regular, onsite, 6 Dec 2026), fully solved.
// Source: CourseFiles/AML/AML QP Regular.pdf (6 questions, 40 marks). Every number checked in Python.
// Each item carries `s` (the session that teaches it); session pages import their items via forSession().
// Page numbers are pages of the consolidated PDF (Watermark_BITS_WILP_AML.pdf).

const PYQ = (q) => `Regular paper (6 Dec 2026), ${q}`;

const problems = [
  {
    s: 9,
    title: "Regular Q1(a): Entropy and information gain on 10 loan records",
    pyq: PYQ("Q1(a)"),
    level: "Medium",
    marks: 5,
    hint: "Count Yes/No for the whole table first (5/5). Then, for each attribute, count Yes/No inside each value, find each child's entropy and take the size-weighted average.",
    question: `A bank has the following 10 loan records. Compute the entropy of the class label and the information gain for **Income** and **Employed**. Which attribute becomes the root?

| ID | Income | Employed | Default |
|---|---|---|---|
| 1 | High | Y | No |
| 2 | High | N | No |
| 3 | High | Y | No |
| 4 | Low | Y | No |
| 5 | Low | N | Yes |
| 6 | Low | N | Yes |
| 7 | Low | Y | Yes |
| 8 | High | N | Yes |
| 9 | Low | N | Yes |
| 10 | Low | Y | No |`,
    solution: `### What is being asked
Pick the root of an ID3 tree: the attribute with the **highest information gain** (Session 9, Lessons 2 and 4; PDF pp. 374–392).

### Formulas
$$H(D) = -\\sum_i p_i\\log_2 p_i, \\qquad IG(A) = H(D) - \\sum_{v}\\frac{|D_v|}{|D|}H(D_v)$$

### Working
**Class label:** Yes = 5 (IDs 5, 6, 7, 8, 9), No = 5 → $H(D) = -0.5\\log_2 0.5 - 0.5\\log_2 0.5 = $ **1.0**

**Income**
| Value | Records | Yes / No | Entropy |
|---|---|---|---|
| High | 1, 2, 3, 8 | 1 / 3 | $-\\frac14\\log_2\\frac14 - \\frac34\\log_2\\frac34 = 0.8113$ |
| Low | 4, 5, 6, 7, 9, 10 | 4 / 2 | $-\\frac46\\log_2\\frac46 - \\frac26\\log_2\\frac26 = 0.9183$ |

Weighted = $0.4(0.8113) + 0.6(0.9183) = 0.8755$ → $IG(\\text{Income}) = 1 - 0.8755 = $ **0.1245**

**Employed**
| Value | Records | Yes / No | Entropy |
|---|---|---|---|
| Y | 1, 3, 4, 7, 10 | 1 / 4 | 0.7219 |
| N | 2, 5, 6, 8, 9 | 4 / 1 | 0.7219 |

Weighted = $0.5(0.7219) + 0.5(0.7219) = 0.7219$ → $IG(\\text{Employed}) = 1 - 0.7219 = $ **0.2781**

### Answer
$H(D) = 1$; IG(Income) = 0.1245; IG(Employed) = 0.2781 → **Employed becomes the root** (higher gain: its children are purer).

### Marking scheme (5)
H(D) 1 · Income child entropies and IG 1½ · Employed child entropies and IG 1½ · root with reason 1.`,
  },
  {
    s: 14,
    title: "Regular Q2(a): Single linkage, Manhattan distance, five points",
    pyq: PYQ("Q2(a)"),
    level: "Easy",
    marks: 4,
    hint: "Manhattan = |Δx| + |Δy|. Several pairs tie at the smallest distance. Say how you break the tie, and note that the number of clusters after two merges is the same either way.",
    question: `Consider the five data points A(1, 1), B(2, 2), C(3, 3), D(8, 8), E(9, 9). Using agglomerative hierarchical clustering with **single linkage** and **Manhattan distance**:
1. Calculate the pairwise distance matrix. **[2]**
2. Perform the first two cluster-merging steps and show the clusters formed. **[1]**
3. Identify the number of clusters remaining after the two merging steps. **[1]**`,
    solution: `### Approach
Single linkage (MIN): distance between clusters = **closest pair** of members (Session 14, Lessons 4–5; PDF pp. 646–659; Session 11 pp. 451–468).

### 1. Distance matrix: $d = |x_1 - x_2| + |y_1 - y_2|$
| | A | B | C | D | E |
|---|---|---|---|---|---|
| A | 0 | 2 | 4 | 14 | 16 |
| B | 2 | 0 | 2 | 12 | 14 |
| C | 4 | 2 | 0 | 10 | 12 |
| D | 14 | 12 | 10 | 0 | 2 |
| E | 16 | 14 | 12 | 2 | 0 |

### 2. Merging
The minimum distance 2 occurs **three times** (A–B, B–C, D–E). Break ties by taking the first pair in matrix order, and **say so in the answer**.
- **Step 1:** merge **A and B** at distance 2 → {A, B}, {C}, {D}, {E}.
  Update with MIN: d({A,B}, C) = min(4, 2) = 2; d({A,B}, D) = min(14, 12) = 12; d({A,B}, E) = 14.
- **Step 2:** smallest is again 2: {A,B}–C and D–E tie. Merge **{A, B} with C** → {A, B, C}, {D}, {E}.

### 3. Clusters remaining
5 − 2 = **3 clusters**: {A, B, C}, {D}, {E}.
(Any tie order gives 3 clusters after two merges. Continuing: {D, E} at 2, then the two groups at min = d(C, D) = 10.)

### Marking scheme (4)
Matrix 2 · two merges with updated distances 1 · 3 clusters 1.`,
  },
  {
    s: 11,
    title: "Regular Q3(a): K-means (k = 2) to convergence and distortion J",
    pyq: PYQ("Q3(a)"),
    level: "Medium",
    marks: 5,
    hint: "Use squared distances (no square roots needed to find the nearest centroid). Recompute the centroids as means, reassign, and stop when nothing changes.",
    question: "Cluster P1(1, 2), P2(2, 1), P3(4, 5), P4(5, 4), P5(6, 6) using k-means (k = 2, Euclidean distance) with initial centroids $\\mu_1 = P1$ and $\\mu_2 = P3$. Show iterations until convergence and give the final distortion J.",
    solution: `### Approach
Alternate the **assignment (E) step** (nearest centroid) and the **update (M) step** (centroid = mean) until assignments stop changing (Session 11, Lesson 4; PDF pp. 469–489; Session 14 pp. 614–626).
$$J = \\sum_n\\sum_k r_{nk}\\|x_n - \\mu_k\\|^2$$

### Iteration 1: $\\mu_1 = (1, 2)$, $\\mu_2 = (4, 5)$
| Point | $d^2$ to $\\mu_1$ | $d^2$ to $\\mu_2$ | Cluster |
|---|---|---|---|
| P1 (1, 2) | 0 | 18 | 1 |
| P2 (2, 1) | 2 | 20 | 1 |
| P3 (4, 5) | 18 | 0 | 2 |
| P4 (5, 4) | 20 | 2 | 2 |
| P5 (6, 6) | 41 | 5 | 2 |
Update: $\\mu_1 = \\left(\\frac{1+2}{2}, \\frac{2+1}{2}\\right) = (1.5, 1.5)$; $\\mu_2 = \\left(\\frac{4+5+6}{3}, \\frac{5+4+6}{3}\\right) = (5, 5)$

### Iteration 2: $\\mu_1 = (1.5, 1.5)$, $\\mu_2 = (5, 5)$
| Point | $d^2$ to $\\mu_1$ | $d^2$ to $\\mu_2$ | Cluster |
|---|---|---|---|
| P1 | 0.5 | 25 | 1 |
| P2 | 0.5 | 25 | 1 |
| P3 | 18.5 | 1 | 2 |
| P4 | 18.5 | 1 | 2 |
| P5 | 40.5 | 2 | 2 |
Assignments are unchanged → centroids unchanged → **converged**.

### Final distortion
$J = 0.5 + 0.5 + 1 + 1 + 2 = $ **5**

### Answer
C1 = {P1, P2}, $\\mu_1 = (1.5, 1.5)$; C2 = {P3, P4, P5}, $\\mu_2 = (5, 5)$; **J = 5** (after 2 iterations).

### Marking scheme (5)
Iteration 1 distances and assignment 1½ · new centroids 1 · iteration 2 and convergence check 1½ · J 1.`,
  },
  {
    s: 12,
    title: "Regular Q4(a): NOR perceptron and one delta-rule update of a sigmoid neuron",
    pyq: PYQ("Q4(a)"),
    level: "Medium",
    marks: 5,
    hint: "NOR is 1 only for (0, 0), so w₀ ≥ 0 but w₀ + w₁ < 0, w₀ + w₂ < 0. For the update: net → sigmoid → δ = (t − o)·o(1 − o) → Δwᵢ = η·δ·xᵢ with x₀ = 1.",
    question: `1. Design a single perceptron for the **NOR** gate (inputs 0/1, output 1 if $w^Tx \\ge 0$, $x_0 = +1$) and verify it. **[2]**
2. A sigmoid neuron has weights $(w_0, w_1, w_2) = (0.1, 0.4, -0.2)$ and input $(x_1, x_2) = (1, 2)$, with target t = 1. Using $E = \\frac12(t - o)^2$ and $\\eta = 0.5$, compute the output and the updated weights after one delta-rule update. **[3]**`,
    solution: `### 1. NOR perceptron (method of PDF p. 501: write one inequality per row)
| $x_1$ | $x_2$ | NOR | Condition |
|---|---|---|---|
| 0 | 0 | 1 | $w_0 \\ge 0$ |
| 0 | 1 | 0 | $w_0 + w_2 < 0$ |
| 1 | 0 | 0 | $w_0 + w_1 < 0$ |
| 1 | 1 | 0 | $w_0 + w_1 + w_2 < 0$ |
Choose $w_0 = 1$; then $w_1, w_2 < -1$: take $w_1 = w_2 = -2$ → **w = (1, −2, −2)**.
**Verify:** (0,0): 1 ≥ 0 → 1 ✓ · (0,1): −1 → 0 ✓ · (1,0): −1 → 0 ✓ · (1,1): −3 → 0 ✓. (Other answers such as (0.5, −1, −1) are equally correct.)

### 2. One delta-rule update (Session 12, Lesson 2; PDF pp. 502–504)
- **Net:** $w^Tx = 0.1(1) + 0.4(1) + (-0.2)(2) = $ **0.1**
- **Output:** $o = \\sigma(0.1) = \\frac{1}{1 + e^{-0.1}} = $ **0.5250**
- **Gradient of E for a sigmoid unit:** $\\frac{\\partial E}{\\partial w_i} = -(t - o)\\,o(1 - o)\\,x_i$, so
  $\\delta = (t - o)\\,o(1 - o) = 0.4750 \\times 0.2494 = $ **0.1185**
- **Update:** $\\Delta w_i = \\eta\\,\\delta\\,x_i = 0.5 \\times 0.1185 \\times (1, 1, 2) = (0.0592, 0.0592, 0.1185)$
- **New weights:** $(0.1592,\\; 0.4592,\\; -0.0815)$

**Check:** the new net is 0.4555 → o = 0.6119, closer to t = 1 ✓.
> ⚠️ The PDF's delta rule (p. 502) is written for an **un-thresholded linear** unit: $\\Delta w_i = \\eta(t - o)x_i$. The question says *sigmoid neuron*, so include $o(1 - o)$. If you use the linear form you get (0.3375, 0.6375, 0.2750); state which rule you used.

### Marking scheme (5)
Weights 1 + verification 1 · net and output 1 · δ with sigmoid derivative 1 · updated weights 1.`,
  },
  {
    s: 13,
    title: "Regular Q5: Convolve a 4×4 image; layer sizes and parameters of a small CNN",
    pyq: PYQ("Q5(a)"),
    level: "Medium",
    marks: 5,
    hint: "For the 2×2 kernel [[1, 0], [0, −1]] each output = top-left − bottom-right of the window. Sizes: (n + 2p − f)/s + 1; parameters = (f·f·n_C + 1) × filters; pooling has none.",
    question: `1. Convolve (valid, stride 1) the 4×4 image with the kernel $\\begin{bmatrix}1 & 0\\\\0 & -1\\end{bmatrix}$. **[2]**
$$\\text{Image} = \\begin{bmatrix}1 & 2 & 0 & 1\\\\3 & 1 & 2 & 0\\\\0 & 1 & 4 & 2\\\\2 & 3 & 1 & 1\\end{bmatrix}$$
2. The input is 32×32×3. Conv1 has 8 filters of 5×5 (stride 1, no padding), followed by 2×2 max pooling (stride 2), then Conv2 with 16 filters of 3×3 (stride 1, same padding). Give the output size after each layer and the number of parameters in each conv layer. **[3]**`,
    solution: `### 1. Convolution (Session 13, Lesson 3; PDF pp. 545–549)
Output size $(n - f + 1) = 4 - 2 + 1 = 3$ → 3×3. As in the course, slide the kernel without flipping it. Each output = $1\\cdot a + 0\\cdot b + 0\\cdot c + (-1)\\cdot d$ = **top-left − bottom-right** of each 2×2 window:
- Row 1: 1 − 1 = 0, 2 − 2 = 0, 0 − 0 = 0
- Row 2: 3 − 1 = 2, 1 − 4 = −3, 2 − 2 = 0
- Row 3: 0 − 3 = −3, 1 − 1 = 0, 4 − 1 = 3
$$\\text{Output} = \\begin{bmatrix}0 & 0 & 0\\\\2 & -3 & 0\\\\-3 & 0 & 3\\end{bmatrix}$$
(This kernel responds to **diagonal** intensity changes.)

### 2. Sizes and parameters (PDF pp. 558–572; Lessons 5–6)
Formulas: output $= \\lfloor\\frac{n + 2p - f}{s}\\rfloor + 1$; params $= (f \\times f \\times n_C + 1) \\times \\text{filters}$; pooling has no parameters.
| Layer | Calculation | Output | Parameters |
|---|---|---|---|
| Input | | 32×32×3 | |
| Conv1: 8 × 5×5, s = 1, p = 0 | 32 − 5 + 1 = 28 | **28×28×8** | $(5 \\cdot 5 \\cdot 3 + 1) \\times 8 = $ **608** |
| Max pool 2×2, s = 2 | (28 − 2)/2 + 1 = 14 | **14×14×8** | **0** |
| Conv2: 16 × 3×3, s = 1, same (p = 1) | 14 + 2 − 3 + 1 = 14 | **14×14×16** | $(3 \\cdot 3 \\cdot 8 + 1) \\times 16 = $ **1,168** |
Total learnable parameters = 1,776. Conv2's filters have depth **8** (the channels coming in), not 3: a common slip.

### Marking scheme (5)
Convolution output 2 · three output sizes 1½ · two parameter counts 1½.`,
  },
];

const theory = [
  {
    s: 9,
    title: "Regular Q1(b): Overfitting in decision trees: two remedies, one limitation",
    pyq: PYQ("Q1(b)"),
    marks: 3,
    question: "What is overfitting in a decision tree? Give two techniques to handle it and one limitation of decision trees.",
    solution: `**Overfitting** (PDF p. 395): the tree has **low training error but high generalisation (test) error**. It keeps splitting until it memorises noise and rare cases. Causes: noise, lack of representative samples, too much model complexity (too many nodes; p. 397).

**Two techniques** (PDF pp. 405–407):
1. **Pre-pruning (early stopping):** stop growing a node when the number of instances is below a threshold, when the split doesn't improve Gini or information gain, or when the estimated generalisation error is already low.
2. **Post-pruning:** grow the full tree, then trim **bottom-up**. Replace a subtree with a leaf (labelled with the majority class) if the generalisation error improves.
(Also acceptable: validation-set model selection; ensembles such as random forests, Session 10.)

**One limitation** (PDF p. 393): splits test **one attribute at a time** → only **rectilinear (axis-parallel)** boundaries, which model relationships among continuous attributes poorly. Also valid: **data fragmentation** (deep nodes have too few records); greedy, unstable splits.

*Marking: definition 1 · two techniques 1 · limitation 1.*`,
  },
  {
    s: 14,
    title: "Regular Q2(b): A dendrogram with one very high merge: merge or not?",
    pyq: PYQ("Q2(b)"),
    marks: 2,
    question: "A retail company applies agglomerative clustering to group customers based on their annual spending and purchase frequency. The dendrogram shows that two large clusters merge at a very high distance compared with previous merging steps. Should the company merge these two clusters? Justify your answer. How can the company use this information to make business decisions?",
    solution: `**Don't merge.** In a dendrogram the **height of a join = the distance at which the two clusters merged** (PDF pp. 644–645). A big jump means the two groups are **far apart**: they are genuinely different, well-separated segments. Forcing them together would mix dissimilar customers.

**Cut the dendrogram just below that jump** → **2 natural segments** (e.g. high-spend/frequent vs low-spend/occasional). The large gap is the hierarchical version of the elbow idea for choosing the number of clusters (PDF p. 692).

**Business use:** target each segment differently. Loyalty perks and premium offers for the high-value group; discounts and re-engagement campaigns for the occasional buyers. Plan stock and budgets per segment, and track customers moving between segments.

*Marking: decision with dendrogram reasoning 1 · business use 1.*`,
  },
  {
    s: 3,
    title: "Regular Q3(b): FP = 0 or FN = 0? Airport baggage vs speeding fines",
    pyq: PYQ("Q3(b)"),
    marks: 3,
    question: `Consider two classification tasks: (1) **airport security**, detecting whether a passenger's baggage contains a dangerous item; (2) **traffic camera**, automatically issuing a speeding fine when a vehicle is detected as speeding. For each task answer:
1. What is the effect on precision and recall if FP and FN are zero?
2. Which of FP = 0 and FN = 0 is more desirable for each task?`,
    solution: `**Formulas** (PDF pp. 154–157): $\\text{Precision} = \\frac{TP}{TP + FP}$, $\\text{Recall} = \\frac{TP}{TP + FN}$.

**1. Effect**
- **FP = 0** → precision = TP/TP = **1** (every alarm is real).
- **FN = 0** → recall = **1** (nothing positive is missed).
- Both zero → precision = recall = 1 (and F1 = 1): a perfect classifier. This holds for both tasks, as long as TP > 0.

**2. Which matters more**
| Task | Positive = | Costly error | Prefer |
|---|---|---|---|
| Airport baggage | dangerous item | **FN**: a weapon goes through (catastrophic); FP = a manual bag check (cheap) | **FN = 0 → recall = 1** |
| Speeding fine | speeding | **FP**: an innocent driver is fined (legal and reputational cost); FN = one speeder escapes | **FP = 0 → precision = 1** |

*Marking: precision/recall effect 1 · airport with reason 1 · traffic with reason 1.*`,
  },
  {
    s: 12,
    title: "Regular Q4(b): Three hyperparameters and two regularisation techniques",
    pyq: PYQ("Q4(b)"),
    marks: 3,
    question: "Name any three hyperparameters of a deep network and any two regularization techniques.",
    solution: `**Hyperparameters** (PDF p. 524: *how many layers? how many units in each layer? what learning rate? what activation function?*; p. 167: batch size, how long to run, regularisation constant):
1. **Number of hidden layers** (depth)
2. **Units per layer** (width)
3. **Learning rate** η
(Also: activation function, batch size, number of epochs, regularisation constant λ.)

**Regularisation techniques:**
1. **L2 penalty / weight decay:** add $\\frac{\\lambda}{2}\\|w\\|^2$ to the error so weights stay small (Session 4 regularisation, PDF pp. 199–202).
2. **Early stopping:** stop training when validation error starts rising (PDF p. 171).
(Also accepted: **dropout**, which randomly switches off units during training. This is *not in the PDF*, but it is standard.)

*Marking: three hyperparameters 1½ · two techniques 1½.*`,
  },
  {
    s: 15,
    title: "Regular Q6(a): Demographic parity vs equality of opportunity",
    pyq: PYQ("Q6(a)"),
    marks: 3,
    question: "Compare demographic parity with equality of opportunity. Give one situation where demographic parity can be unfair or inappropriate.",
    solution: `| | Demographic parity (PDF p. 723) | Equality of opportunity (PDF p. 725) |
|---|---|---|
| Condition | $P(\\hat Y = 1 \\mid A = 0) = P(\\hat Y = 1 \\mid A = 1)$ | $P(\\hat Y = 1 \\mid Y = 1, A = 0) = P(\\hat Y = 1 \\mid Y = 1, A = 1)$ |
| In words | Same **positive-prediction rate** in every group | Same **true-positive rate** for the **qualified** members of every group |
| Uses true label Y? | No | Yes (only Y = 1) |
| Type | Group fairness | Group fairness (a relaxation of equalised odds, which also equalises FPR) |

**When demographic parity is unfair:** when **true qualification rates genuinely differ** between groups.
- *Example:* a disease-screening model, where one group really has a higher prevalence.
- *Example:* a job needing a certification that 60% of applicants in group A hold but only 30% in group B.

Forcing equal selection rates means either rejecting qualified people in one group or selecting unqualified people in the other. Equality of opportunity avoids this: it only asks that **qualified** people be treated alike (PDF p. 745).

*Marking: correct definitions/comparison 2 · situation 1.*`,
  },
  {
    s: 3,
    title: "Regular Q6(b): Daily retraining: 12-hour 97% model or 2-hour 94% model?",
    pyq: PYQ("Q6(b)"),
    marks: 2,
    question: "A weather forecasting organisation needs to train its model frequently using newly collected data. Model A takes 12 hours to train and achieves 97% accuracy; Model B takes 2 hours and achieves 94%. Which model would you recommend if predictions need to be updated every day? Justify your choice.",
    solution: `**Recommend Model B** (with a stated trade-off).
- **Freshness:** weather data changes daily. The PDF's MLOps material stresses **automatic retraining** on new data and retraining triggered by data skew (PDF pp. 178–180). B retrains in 2 h and leaves 22 h for data validation, model validation, deployment and **re-runs if something fails**. A uses half the day on training alone: one failure or delay and the day's forecast is stale.
- **Cost:** B uses about 6× less compute every day, and its speed allows more tuning and experiments.
- **Accuracy:** the 3-point gap is real. If forecast accuracy were safety-critical (e.g. cyclone warnings) and the 12-h run reliably fits the schedule, A could be justified, perhaps retrained weekly with B for daily updates.

*Marking: choice 1 · justification with the trade-off 1.*`,
  },
];


export const forSession = (n) => ({
  problems: problems.filter((p) => p.s === n),
  theory: theory.filter((p) => p.s === n),
});

export default {
  title: "Regular Comprehensive Paper (Solved)",
  source: "CourseFiles/AML/AML QP Regular.pdf · EC-3 regular onsite, 6 Dec 2026 · 6 questions · 40 marks",
  overview:
    "The actual **regular end-semester paper**, fully solved. Each solution explains the approach, shows the formula and the working, and gives a marking scheme and PDF pages. The paper took **about 80% from Sessions 9–15** (trees, clustering, neural networks, CNNs, fairness) and the rest from Session 3 (precision/recall, model choice). Every topic below is now marked **“Asked in the regular paper”** in its lesson. These exact questions are unlikely to repeat tomorrow, but **the method is what gets tested**, so make sure you can do each one quickly. For the topics *not* asked, go to **🔮 Predicted Paper**.",

  summary: [
    {
      id: "pattern",
      heading: "Paper pattern and where each question is taught",
      slides: "",
      blocks: [
        {
          type: "table",
          head: ["Q", "Asked", "Marks", "Taught in"],
          rows: [
            ["1", "(a) entropy + information gain on 10 loan records, choose the root · (b) overfitting, 2 remedies, 1 limitation", "5 + 3", "S9 L2, L4 · L5–L7 (PDF pp. 374–407)"],
            ["2", "(a) single linkage, Manhattan: matrix, two merges, clusters left · (b) dendrogram with one very high merge", "4 + 2", "S14 L4–L5, S11 L2–L3 (pp. 451–468, 644–659)"],
            ["3", "(a) k-means, k = 2, to convergence + distortion J · (b) FP = 0 vs FN = 0: airport vs speed camera", "5 + 3", "S11 L4, S14 L2 · S3 L3–L4 (pp. 469–489, 154–157)"],
            ["4", "(a) NOR perceptron + one delta-rule update (sigmoid) · (b) 3 hyperparameters + 2 regularisers", "5 + 3", "S12 L1–L2, L5 (pp. 496–504, 524)"],
            ["5", "(a) 4×4 convolution with a 2×2 kernel · conv/pool output sizes and parameters", "2 + 3", "S13 L3, L5–L6 (pp. 545–572)"],
            ["6", "(a) demographic parity vs equality of opportunity · (b) 12-h/97% vs 2-h/94% model for daily retraining", "5", "S15 L4 · S3 L8 (pp. 722–725, 178–180)"],
          ],
        },
        {
          type: "callout",
          kind: "exam",
          title: "What this tells us about tomorrow",
          text: "- **Blueprint:** 6 questions, 40 marks; each question is (a) a numerical worth 4–5 marks + (b) a short theory/application part worth 2–3.\n- **Weighting:** about 80% from Sessions 9–15, about 20% from earlier sessions (here Session 3 only).\n- **Untouched so far:** ensembles (bagging, random forest, AdaBoost), Gini and continuous splits, EM, complete/average linkage, DBSCAN, elbow, silhouette/Hopkins/BCubed, backpropagation, padding/stride/pooling as a numerical, RNNs, Simpson's paradox, equalised-odds calculations, and all of Sessions 4–7.\n- A makeup paper usually keeps the **same blueprint**. Expect the same six slots, filled with the topics above. See **🔮 Predicted Paper**.",
        },
      ],
    },
  ],

  problems: problems,
  theory: theory,
  quiz: [],
};
