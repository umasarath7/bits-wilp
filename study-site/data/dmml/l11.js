// DMML — Lecture 11: Feature Preparations
// Source: CourseFiles/DMML/L11-Feature Preparations.pptx (110 slides)
// Teaching style: "Lesson N: Why …?" — the why first, a running example, real-world cases, glossary at the end.

export default {
  title: "Feature Preparation",
  source: "Consolidated exam PDF (Final Curated Watermark DMML.pdf) pp. 826–935 · all page numbers on this page are PDF pages",
  overview:
    "A model never sees “the data”: it sees **features**, carefully chosen and prepared measurements. This lecture follows a feature through its whole life. It defines **features vs feature definitions vs feature values** (PDF pp. 829–840), walks the **feature life-cycle** from collection to retirement (PDF pp. 841–847), tackles the hardest input of all, **labels** (hand labels, natural labels, weak/semi-supervision, transfer and active learning, PDF pp. 848–871), shows how to make more data with **augmentation** (PDF pp. 872–879), teaches the everyday **feature-engineering operations** (missing values, scaling, discretization, encoding, feature crossing, PDF pp. 880–896), explains what makes a **good feature** (importance, generalization, cost, PDF pp. 897–905), and ends with the **feature store** (PDF pp. 906–919) and **feature governance** (PDF pp. 920–933). Main sources: Chip Huyen's *Designing ML Systems* and *Reliable Machine Learning*.",

  simpleIntro: "A model is like a chef who can only taste what you put on the plate. **Features** are the ingredients you choose and prepare; **labels** are the answers you teach it with. This lecture covers how to pick and prepare ingredients (feature engineering), how to get answers when labelling is costly, how to make extra training data, and how big companies keep features organised and shared (the **feature store**) under clear rules (**governance**).",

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
              "title": "Features",
              "text": "The prepared inputs a model learns from.",
              "tag": "Ingredients",
              "example": "temperature, humidity, pressure (not the record ID!)"
            },
            {
              "title": "Labels",
              "text": "The correct answers for training, often the most expensive part.",
              "tag": "Answer key",
              "example": "spam / not spam; house price"
            },
            {
              "title": "Feature store",
              "text": "One shared, governed shelf of features for training **and** serving.",
              "tag": "The pantry",
              "example": "Offline history + online latest values"
            }
          ]
        }
      ]
    },
    {
      "id": "s-def",
      "heading": "2. Feature definition vs feature value",
      "slides": "829–847",
      "blocks": [
        {
          "type": "table",
          "head": [
            "",
            "Meaning",
            "Example"
          ],
          "rows": [
            [
              "**Feature definition**",
              "The **recipe** (code) for extracting it",
              "“Country from the customer's IP address”"
            ],
            [
              "**Feature value**",
              "One **result** of the recipe",
              "“India”"
            ]
          ]
        },
        {
          "type": "p",
          "text": "**Who invents features?** Humans (domain knowledge, can imagine **new** data to collect, spot bias) or algorithms (AutoML, **embeddings**: “cat” → [0.2, 0.8, 0.1]), which are fast but only find what's already in the data."
        },
        {
          "type": "p",
          "text": "```flow\nCollect -> Clean -> Define -> Extract -> Store -> Evaluate -> Train and serve -> Update -> Delete values -> Retire\n```"
        }
      ]
    },
    {
      "id": "s-labels",
      "heading": "3. Labels: why they're hard and five ways around it",
      "slides": "848–871",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Problem with hand labels",
            "Picture"
          ],
          "rows": [
            [
              "**Expensive**",
              "Spam: anyone. X-rays: a radiologist"
            ],
            [
              "**Privacy**",
              "Patient data can't leave the hospital"
            ],
            [
              "**Slow**",
              "Speech transcription can take 400× the audio length"
            ],
            [
              "**Disagreement**",
              "Is this film a comedy or a family drama?"
            ],
            [
              "**Mixed quality**",
              "Adding 1M cheap labels made a model **worse**: track where labels came from (lineage)"
            ]
          ]
        },
        {
          "type": "table",
          "head": [
            "Way around",
            "One-line idea",
            "Example"
          ],
          "rows": [
            [
              "**Natural labels**",
              "Behaviour labels itself",
              "Click = good recommendation"
            ],
            [
              "**Weak supervision**",
              "Rules write the labels (Snorkel)",
              "Note says ‘pneumonia’ → EMERGENT"
            ],
            [
              "**Semi-supervision**",
              "A few labels spread to the rest",
              "Train, add confident guesses, retrain"
            ],
            [
              "**Transfer learning**",
              "Borrow an already-trained brain",
              "Fine-tune BERT"
            ],
            [
              "**Active learning**",
              "The model asks for the labels it needs",
              "Label only the most uncertain samples"
            ]
          ]
        },
        {
          "type": "callout",
          "kind": "remember",
          "title": "Remember",
          "text": "**W**eak, **S**emi, **T**ransfer, **A**ctive: “**W**e **S**hare **T**rained **A**nswers.”"
        },
        {
          "type": "check",
          "q": "A model picks the 100 emails it is least sure about and asks humans to label only those. This is…",
          "options": [
            "Weak supervision",
            "Active learning",
            "Transfer learning",
            "Augmentation"
          ],
          "answer": 1,
          "why": "The model queries the most useful samples."
        }
      ]
    },
    {
      "id": "s-aug",
      "heading": "4. Augmentation: more data from the data you have",
      "slides": "872–879",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Type",
            "Simple idea",
            "Example"
          ],
          "rows": [
            [
              "**Label-preserving**",
              "Change it, meaning stays",
              "A rotated dog photo is still a dog; swap a word for a synonym"
            ],
            [
              "**Perturbation**",
              "Add a little noise",
              "Noisy images make the model tougher against attacks"
            ],
            [
              "**Synthesis**",
              "Create new samples",
              "“Find me a [CUISINE] restaurant near [LOCATION]”; **MixUp** blends a dog and cat image 70/30"
            ]
          ]
        }
      ]
    },
    {
      "id": "s-ops",
      "heading": "5. Everyday feature operations",
      "slides": "880–896",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Missing type",
            "Why missing",
            "Survey example"
          ],
          "rows": [
            [
              "**MNAR**",
              "Because of the value itself",
              "Rich people hide income"
            ],
            [
              "**MAR**",
              "Because of another column",
              "One gender skips age"
            ],
            [
              "**MCAR**",
              "No reason (rare)",
              "Job field forgotten"
            ]
          ]
        },
        {
          "type": "p",
          "text": "**Fix by deleting** (columns or rows: may lose information or add bias) or **imputing** (default/mean/median: may add bias). Never fill “children” with 0, because then you can't tell “none” from “didn't say”. **No method is perfect.**"
        },
        {
          "type": "table",
          "head": [
            "Operation",
            "Why",
            "Watch out"
          ],
          "rows": [
            [
              "**Scaling**",
              "Age 20–40 vs income 10k–150k shouldn't look unequal",
              "Use **training** min/max only (else leakage); log for skewed data"
            ],
            [
              "**Binning**",
              "Treat 9,000.50 like 10,000",
              "Boundaries"
            ],
            [
              "**Hashing trick**",
              "New brands appear daily; hash them into fixed slots (2¹⁸ = 262,144)",
              "Collisions are rare but possible"
            ],
            [
              "**Feature crossing**",
              "Marital status × children captures combinations",
              "Too many features → overfitting"
            ]
          ]
        },
        {
          "type": "callout",
          "kind": "example",
          "title": "The Amazon brand story",
          "text": "Brands numbered 0…2 million → **crash** on a new brand → UNKNOWN bucket → new brands get no traffic → top-99% + UNKNOWN → 20 new brands all treated alike → **hashing trick** fixes it."
        },
        {
          "type": "check",
          "q": "Values are missing because high earners refuse to report income. Type?",
          "options": [
            "MCAR",
            "MAR",
            "MNAR",
            "None"
          ],
          "answer": 2,
          "why": "Missing because of the value itself."
        }
      ]
    },
    {
      "id": "s-good",
      "heading": "6. Good features: important, general, worth the cost",
      "slides": "897–905",
      "blocks": [
        {
          "type": "list",
          "items": [
            "**Importance:** how much worse the model gets without it (SHAP, XGBoost). At Facebook the top 10 features gave half the importance; the last 300 under 1%.",
            "**Generalises:** a comment's ID is useless; values seen in training must also appear in real use (Sunday never in training → DAY_OF_WEEK hurts).",
            "**Coverage:** a feature known for only 1% of people rarely helps.",
            "**Worth it:** A/B test the model with one new feature and estimate the **ROI** (value vs cost)."
          ]
        },
        {
          "type": "callout",
          "kind": "warn",
          "title": "Too many features",
          "text": "More leakage risk, overfitting, memory/cost, slower predictions, and technical debt."
        }
      ]
    },
    {
      "id": "s-store",
      "heading": "7. The feature store: a shared pantry",
      "slides": "906–919",
      "blocks": [
        {
          "type": "table",
          "head": [
            "",
            "Offline store",
            "Online store"
          ],
          "rows": [
            [
              "Like…",
              "The warehouse of past stock",
              "The counter with today's fresh items"
            ],
            [
              "Holds",
              "Years of history",
              "Only the latest value"
            ],
            [
              "For",
              "Training (point-in-time correct)",
              "Live predictions in milliseconds"
            ],
            [
              "Tech",
              "S3, BigQuery, Snowflake",
              "Redis, DynamoDB, Cassandra"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Five parts: **serving, storage, transform, monitoring, registry** (the single source of truth). The big win: training and serving use the **same definitions**, so there's no **training-serving skew**."
        },
        {
          "type": "check",
          "q": "A fraud model needs a customer's latest transaction count within 20 ms. Which store?",
          "options": [
            "Offline store",
            "Online store",
            "Data lake",
            "Registry"
          ],
          "answer": 1,
          "why": "Low-latency latest values live in the online store."
        }
      ]
    },
    {
      "id": "s-gov",
      "heading": "8. Governance: rules for the pantry",
      "slides": "920–933",
      "blocks": [
        {
          "type": "p",
          "text": "Without rules: duplicate features, conflicting definitions, unknown origins, privacy violations."
        },
        {
          "type": "callout",
          "kind": "remember",
          "title": "Remember",
          "text": "Five principles: **D**iscoverable, **U**nderstandable, **T**rustworthy, **A**ccountable, **C**ompliant (“**DUTAC**”)."
        },
        {
          "type": "p",
          "text": "```flow\nPropose in Git -> Automatic checks -> Review -> Approve -> Staging -> Production -> Deprecated -> Retired\n```"
        },
        {
          "type": "p",
          "text": "Plus: naming like `user_transaction_counts_7d`, a named **owner** for every feature, tags like **PII**, role-based access, and versioning. **Start simple**, then grow."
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
          "text": "- **Definition** = recipe; **value** = one result.\n- **Labels:** expensive, private, slow, disputed. Fixes: natural, weak, semi, transfer, active.\n- **Augment:** transform, perturb, synthesise (MixUp).\n- **Missing:** MNAR / MAR / MCAR; delete or impute, never perfect.\n- **Scale with training statistics; hash unseen categories; cross for combinations.**\n- **Feature store:** offline (history) + online (latest); same definitions → no skew.\n- **Governance:** DUTAC, owners, approval, lifecycle, versioning."
        }
      ]
    }
  ],

  summary: [
    {
      id: "what",
      heading: "Lesson 1: What exactly is a feature?",
      slides: "829–840",
      blocks: [
        {
          type: "p",
          text: "**PDF p. 830's puzzle.** To predict tomorrow's weather we have columns like RecordID, scientist's name, country, date, latitude, longitude, temperature, morning/evening, humidity, cloud cover, **IP address**, wind direction and pressure. Which are useful inputs? Temperature, humidity, pressure, wind and cloud cover clearly are; the record ID, scientist's name and IP address clearly aren't. Choosing and preparing those useful inputs is feature work.",
        },
        {
          type: "callout",
          kind: "formula",
          title: "Definitions (PDF pp. 831–832)",
          text: "A **feature** is *an individual measurable property of a data set*: any aspect of the data useful for the model's goal. Features are the **link between the model and the data**, and usually involve some preprocessing.\n- **Feature definition** = the **code or description** of what to extract. *“The customer's source country, found by looking up their IP address in a geolocation service.”*\n- **Feature value** = one **specific output** of that definition. *“India”, “Russia”, “The Dominican Republic”.*",
        },
        {
          type: "table",
          caption: "Recap of the four feature activities (PDF pp. 834–838, from Lecture 6)",
          head: ["Activity", "What it does", "Examples"],
          rows: [
            ["**Feature creation**", "Make new features from existing data", "One-hot encoding, binning, splitting, calculated fields"],
            ["**Transformation & imputation**", "Replace missing or invalid values; reshape", "Cartesian products of features, non-linear transforms, domain features"],
            ["**Feature extraction**", "Reduce the data with dimensionality reduction", "PCA, ICA, LDA"],
            ["**Feature selection**", "Keep the subset that lowers the error", "Feature-importance scores, correlation matrix"],
          ],
        },
        {
          type: "table",
          caption: "Who engineers features? (PDF pp. 838–840)",
          head: ["", "Human-driven", "Algorithmic / automated"],
          rows: [
            ["**How**", "Domain understanding + brainstorming + statistical checks (YarnIt: time of day, humidity, price might predict yarn purchases)", "AutoML picks features and applies transforms (log scaling, thresholds); **embeddings** learn representations (“cat” → [0.2, 0.8, 0.1])"],
            ["**Strength**", "Can imagine **new data worth collecting**; understands collection and **bias**", "As good as or better than humans on constrained problems; fast"],
            ["**Limit**", "Slow, needs experts", "Can only find features that **already exist** in the data"],
          ],
        },
      ],
    },
    {
      id: "lifecycle",
      heading: "Lesson 2: The life of a feature, from birth to retirement",
      slides: "841–847",
      blocks: [
        {
          type: "p",
          text: "```flow\nCollect or create data -> Clean and normalise -> Define candidate feature -> Extract values -> Store values -> Evaluate -> Train and serve\nTrain and serve -> Update definition -> Delete values -> Discontinue feature\n```",
        },
        {
          type: "table",
          caption: "The stages (PDF pp. 843–847)",
          head: ["Stage", "What happens"],
          rows: [
            ["**Collection / creation**", "No data, no features"],
            ["**Cleaning / normalisation**", "Coarse preprocessing: drop malformed examples, scale to common ranges, delete data you may not train on for **policy** reasons"],
            ["**Candidate definition**", "A hypothesis, from experts or tools, about which data will help"],
            ["**Value extraction**", "Code that reads raw data and outputs features. If you serve online, the **same logic must run at serving time**: ideally the same code for training and serving"],
            ["**Store values**", "Write them where training can read them **quickly and consistently**"],
            ["**Evaluation**", "**Coarse-grained:** is it worth integrating? **Fine-grained:** continuously judge quality and value vs cost"],
            ["**Training & serving**", "The whole point: use features in models"],
            ["**Update definition**", "Fix a bug or improve it; **version** the definition and optionally re-process old data"],
            ["**Delete values**", "Permission revoked (by a person or government), or too old / inefficient"],
            ["**Discontinue**", "Remove serving code → remove stored values → stop extraction → delete the feature code"],
          ],
        },
      ],
    },
    {
      id: "labels",
      heading: "Lesson 3: Labels: the expensive part, and five ways around it",
      slides: "848–871",
      blocks: [
        {
          type: "p",
          text: "**Features are inputs; labels are the answers** (PDF pp. 849–850). In house-price prediction, bedrooms, area and location are features; the price is the label. Features should be measurable, ideally independent, and can be numeric, categorical or text. Labels depend on the features and can be categorical (spam / not spam) or numeric (price). **Most production ML is supervised**, so it needs labels (PDF p. 851).",
        },
        {
          type: "table",
          caption: "Why hand labels hurt (PDF pp. 852–857)",
          head: ["Problem", "Example"],
          rows: [
            ["**Expensive**", "Spam labelling: 20 crowd workers trained in 15 minutes. Chest X-rays: board-certified **radiologists**, scarce and costly"],
            ["**Privacy threat**", "Patient or financial data often **can't leave the organisation** to be labelled"],
            ["**Slow**", "Phonetic speech transcription can take **400×** the audio's length, slowing iteration"],
            ["**Label multiplicity**", "Annotators disagree (is a film comedy or family drama? which entities in “Darth Sidious…Galactic Emperor of the First Galactic Empire”?). Fix: a **clear problem definition** (e.g. “pick the longest substring”) taught to all annotators"],
            ["**Lineage**", "A team added 1M crowd-labelled samples to 100K good ones and accuracy **fell**: the new labels were worse and couldn't be separated. Track the **origin of every sample and label**"],
          ],
        },
        {
          type: "p",
          text: "**Natural labels (PDF p. 858).** Some tasks label themselves: in a recommender, a recommendation that is **clicked** is POSITIVE; one not clicked within, say, 10 minutes is NEGATIVE.",
        },
        {
          type: "table",
          caption: "Handling the lack of labels (PDF pp. 859–871)",
          head: ["Method", "Idea", "Needs ground truth?", "Example / note"],
          rows: [
            ["**Weak supervision**", "Write **labelling functions (LFs)** that encode heuristics; combine, denoise and reweight their (noisy, conflicting) outputs. Also called **programmatic labelling** (**Snorkel**)", "No (a small hand-labelled set is recommended to check LFs)", "“If the nurse's note mentions pneumonia → EMERGENT”. LF types: keywords, regex, database lookup, other models' outputs"],
            ["**Semi-supervision**", "Start from a **small set of labels** and spread them using structure", "Yes, an initial set", "**Self-training** (add confident predictions), **similarity/clustering/kNN**, **perturbation** (small noise keeps the label)"],
            ["**Transfer learning**", "Reuse a model trained on a cheap base task (e.g. language modelling) for your **downstream** task, **zero-shot** or **fine-tuned**", "No for the base task", "ImageNet models for detection; **BERT, GPT-3** for text"],
            ["**Active learning**", "The model **asks** for labels on the most useful samples", "Yes (annotators answer queries)", "**Uncertainty sampling** (least confident) or **query-by-committee** (most disagreement)"],
          ],
        },
        {
          type: "callout",
          kind: "tip",
          title: "Weak supervision: pros and cons (PDF p. 862)",
          text: "**Pros:** great for **private data** (experts see only a small cleared subset to write LFs); expertise becomes **versioned, reusable, shareable** code; just re-run LFs when data changes. **Cons:** labels may be **too noisy**, and LFs don't cover every sample, which is exactly why you still train an ML model to **generalise** beyond them.",
        },
        {
          type: "callout",
          kind: "remember",
          title: "Memory hook",
          text: "**W**eak = rules write labels · **S**emi = a few labels spread · **T**ransfer = borrow a trained brain · **A**ctive = the model asks. (“**W**e **S**hare **T**rained **A**nswers.”)",
        },
      ],
    },
    {
      id: "augment",
      heading: "Lesson 4: Making more data: augmentation",
      slides: "872–879",
      blocks: [
        {
          type: "p",
          text: "**Data augmentation** is *a family of techniques to increase the amount of training data*. It began for small datasets (medical imaging) but now also makes models **robust to noise and adversarial attacks**. It is standard in computer vision and growing in NLP (PDF p. 874).",
        },
        {
          type: "table",
          caption: "Three types (PDF pp. 875–879)",
          head: ["Type", "How", "Examples"],
          rows: [
            ["**Label-preserving transformations**", "Change the sample but not its meaning", "Images: crop, flip, rotate, invert, erase part (a rotated dog is still a dog). Text: swap a word for a synonym or a close word in embedding space"],
            ["**Perturbation**", "Add small noise", "Noisy images. **Adversarial attacks** use noise to fool a model; **adversarial augmentation** trains on such samples to fix weak spots (**DeepFool** finds the minimum noise that causes misclassification; BERT uses perturbation in NLP)"],
            ["**Data synthesis**", "Generate new samples", "NLP **templates**: “Find me a [CUISINE] restaurant within [NUMBER] miles of [LOCATION]”. Vision **MixUp**: $x' = \\gamma x_1 + (1 - \\gamma)x_2$, with label $\\gamma \\cdot 0 + (1 - \\gamma) \\cdot 1$ for DOG = 0, CAT = 1"],
          ],
        },
        {
          type: "p",
          text: "**MixUp benefits:** better generalisation, less memorisation of corrupt labels, more robustness to adversarial examples, and more stable GAN training (PDF p. 879).",
        },
      ],
    },
    {
      id: "ops",
      heading: "Lesson 5: Everyday feature-engineering operations",
      slides: "880–896",
      blocks: [
        {
          type: "table",
          caption: "Three kinds of missing values (PDF pp. 882–884)",
          head: ["Type", "Why it's missing", "Survey example"],
          rows: [
            ["**MNAR** (not at random)", "Because of the **value itself**", "High earners don't report **income**"],
            ["**MAR** (at random)", "Because of **another observed variable**", "Gender-A respondents tend not to report **age**"],
            ["**MCAR** (completely at random)", "No pattern at all (rare: investigate first)", "People randomly forget the **job** field"],
          ],
        },
        {
          type: "table",
          caption: "Deletion or imputation? (PDF pp. 885–888)",
          head: ["Method", "How", "Risk"],
          rows: [
            ["**Column deletion**", "Drop a variable with too many blanks (e.g. 50%+ of marital status)", "Lose useful information (marital status predicts home buying)"],
            ["**Row deletion**", "Drop samples with blanks; OK if MCAR and few", "Loses information if MNAR; creates **bias** if MAR"],
            ["**Imputation**", "Fill with a default, or the mean/median/mode (e.g. July's median temperature)", "Adds your own bias/noise, even **leakage**. Filling “number of children” with **0** hides who simply didn't answer"],
          ],
        },
        {
          type: "callout",
          kind: "warn",
          title: "There is no perfect way (PDF p. 888)",
          text: "Deletion risks losing information or adding bias; imputation risks injecting bias, noise or leakage. Often several techniques are combined.",
        },
        {
          type: "p",
          text: "**Scaling (PDF pp. 889–891).** Age ranges 20–40 but income 10,000–150,000; a model sees only numbers and may treat the bigger one as more important. **Feature scaling** brings features to similar ranges and often boosts performance (especially gradient-boosted trees and logistic regression, per the slide). For **skewed** features use a **log transform**. Watch out: scaling needs **global statistics** (min, max, mean), so compute them on **training data only** and **reuse** them for new data, or you leak information; if new data drifts, those statistics go stale.",
        },
        {
          type: "p",
          text: "**Discretization / binning / quantization (PDF p. 892).** Turn a continuous value into buckets so 9,000.50 and 10,000 are treated alike. Rarely used; the hard part is **boundaries** (where does exactly 1.5 go?).",
        },
        {
          type: "callout",
          kind: "example",
          title: "Encoding categories: the Amazon brand story (PDF pp. 893–895)",
          text: "Encoding 2 million brands as numbers 0…1,999,999 worked on historical data, then **crashed in production** on an unseen brand. Adding an **UNKNOWN** bucket stopped the crash, but new brands got no traffic. Encoding only the top 99% and grouping the rest as UNKNOWN helped, until 20 new brands (luxury and knock-off alike) arrived and were all treated as unpopular. **Fix: the hashing trick** (popularised by Microsoft's **Vowpal Wabbit**): hash each category into a **fixed space**, e.g. 18 bits = 262,144 slots, so **any category, even an unseen one, gets an index**. Fixed categories such as age brackets need none of this.",
        },
        {
          type: "p",
          text: "**Feature crossing (PDF p. 896).** Combine features to capture **non-linear** relationships, e.g. marital status × number of children for predicting house purchases. Essential for models that are bad at non-linear relationships (linear/logistic regression, tree models), but the number of features can **explode** and the model may **overfit**.",
        },
        {
          type: "callout",
          kind: "exam",
          title: "Sure-shot topic 3: Customer purchase behaviour: apply transformations for missing values and outliers; effect on reliability and performance",
          text: `**1. What the question is really asking.** You have customer data (spend, frequency, channel, income) with **gaps** and **extreme values**. Show **which technique you apply and why** (based on *why* the value is missing and *what* the outlier is), then explain how each choice changes the model's **reliability** (trustworthy, unbiased, no leakage) and **performance** (accuracy, generalisation). Expect a small **numerical**: impute, detect the outlier, scale, and compare mean/variance before and after.`,
        },
        {
          type: "table",
          caption: "2. Core concepts from the PDF",
          head: ["Concept", "What the PDF says", "PDF p."],
          rows: [
            ["Three kinds of missing", "**MNAR**: missing because of the value itself (high earners hide income). **MAR**: missing because of another observed variable (gender A hides age). **MCAR**: no pattern (rare)", "882–884"],
            ["Deletion", "**Column deletion** if too many missing (e.g. > 50% marital status) but may drop important info; **row deletion** works when MCAR and few rows; can create bias (MAR) or lose info (MNAR)", "885–886"],
            ["Imputation", "Fill with defaults, or **mean, median, mode** (e.g. July median temperature); risks: bugs (0 children), injected bias, noise, **leakage**", "887–888"],
            ["Missing-value ratio", "Number of absent values ÷ number of records (attribute profiling)", "388"],
            ["Outliers", "Examples dissimilar to the majority, measured by a distance (e.g. Euclidean); **linear/logistic regression and AdaBoost are sensitive**; exclusion is debatable, justified if hold-out performance improves", "569–570"],
            ["Clean step", "Remove outliers and duplicates, replace inaccurate data, impute missing data to minimise bias", "348"],
            ["Scaling", "Normalisation → range **[0, 1]**; standardisation → **mean 0, SD 1** (helps with outliers); log transform for skew; **reuse training statistics** for new data (leakage risk)", "350, 889–891"],
            ["Other ops", "Discretisation (binning), encoding categoricals (UNKNOWN bucket, hashing trick), feature crossing", "892–896"],
            ["Noise", "Imputation can guess missing attributes; noise hurts small datasets (overfitting)", "566"],
          ],
        },
        {
          type: "p",
          text: "**3. Step-by-step process (draw this).**\n```flow\nProfile: missing ratio, min, max, distribution -> Diagnose why missing: MNAR, MAR, MCAR -> Treat missing: drop or impute -> Detect outliers: distance or rule -> Treat outliers: fix, cap or remove -> Scale and encode with training statistics -> Validate on hold-out: did performance improve?\n```\n1. **Profile** each attribute: count, type, min/max/avg/median, missing-value ratio, distribution (PDF p. 388).\n2. **Diagnose** the missing type (PDF pp. 882–884), e.g. income missing more often for high spenders is **MNAR**.\n3. **Treat missing values:** drop a column only if mostly empty and unimportant; drop rows only if MCAR and few; otherwise **impute** with median (skewed spend) or mode (categories) and add a *was_missing* flag (PDF pp. 885–888).\n4. **Detect outliers** by distance from the majority (PDF p. 569). Separate **errors** (age 100 instead of 10, PDF p. 348) from **genuine** big spenders.\n5. **Treat outliers:** fix errors; cap or keep genuine extremes; prefer robust methods if they matter (PDF p. 570).\n6. **Scale/encode** using statistics computed on the **training split only**, and reuse them at serving (PDF p. 891).\n7. **Validate:** keep a transformation only if hold-out performance improves (PDF p. 570).",
        },
        {
          type: "callout",
          kind: "example",
          title: "4. Applied to customer purchase behaviour",
          text: "| Field | Problem | Treatment | Why |\n|---|---|---|---|\n| monthly_spend | 2 of 10 missing; one value ₹95k among ₹12–18k | Median imputation + cap/check the ₹95k | Spend is skewed; the mean is dragged by the outlier |\n| income | Missing mostly for high earners (MNAR) | Impute + **missing flag** | The missingness itself is informative |\n| preferred_channel | 1 missing | **Mode** (\"app\") | Categorical |\n| marital_status | 55% missing | Consider column deletion, check importance first | PDF p. 885 example |\n| age | 100 typed for 10 | Correct as an error | PDF p. 348 example |\n\nWorked numbers: see *T3-N1* in ✍️ Solved Questions.",
        },
        {
          type: "table",
          caption: "5. Effect on reliability and performance",
          head: ["Technique", "Reliability effect", "Performance effect"],
          rows: [
            ["Row deletion", "Can **bias** the sample if not MCAR (PDF p. 886)", "Fewer rows → weaker model; with many features most rows may be lost (T3-N2: 21.7%)"],
            ["Column deletion", "Removes a possibly important signal (PDF p. 885)", "Lower accuracy if the feature was predictive"],
            ["Mean imputation", "Distorted by outliers; shrinks variance; risk of injecting own bias (PDF p. 888)", "Can mislead linear models"],
            ["Median / mode imputation", "Robust to extremes; keeps all rows", "Usually better than mean on skewed spend"],
            ["Imputation with full-data stats", "**Leakage**: test information enters training (PDF p. 888)", "Optimistic test score, worse in production"],
            ["Outlier removal / capping", "Stops a few errors dominating; but deleting genuine examples is not methodologically sound, especially for small data (PDF p. 570)", "Big gains for sensitive models (linear, logistic, AdaBoost, PDF p. 569)"],
            ["Scaling with training stats", "Consistent features in training and serving (no skew)", "Often a performance boost; gibberish predictions without it (PDF p. 891)"],
          ],
        },
        {
          type: "callout",
          kind: "exam",
          title: "6. Model answer outline (3 + 2 marks)",
          text: "**(a) 3 marks:** classify the missing data (MNAR/MAR/MCAR) with a purchase example (1); the chosen treatments for missing values and outliers, with the numbers worked (1); scaling/encoding with training statistics (1).\n**(b) 2 marks:** effect on **reliability** (bias, leakage, consistency) and **performance** (accuracy, overfitting), one point each with a page reference.",
        },
        {
          type: "callout",
          kind: "remember",
          title: "7. Quick reference: open during the exam",
          text: "**Missing types** pp. 882–884 · **deletion** pp. 885–886 · **imputation** pp. 887–888 · **missing ratio** p. 388 · **outliers** pp. 569–570 · **clean/partition/scale** (L6) pp. 348–350 · **scaling** pp. 889–891 · **discretisation, encoding, crossing** pp. 892–896 · **leakage** (L8) pp. 593–599.\n🧮 **Numericals:** ✍️ Solved Questions → *T3-N1* (impute, detect outlier, scale), *T3-N2* (cost of row deletion), *T3-N3* (leakage from scaling statistics). ⚠️ IQR fences and z-scores are **not in the PDF**; they are given in T3-N1 as the exam method.",
        },
      ],
    },
    {
      id: "good",
      heading: "Lesson 6: What makes a good feature?",
      slides: "897–905",
      blocks: [
        {
          type: "p",
          text: "More features usually help at first, and the production feature list **only grows**. But too many features mean more chances for **leakage**, **overfitting**, more **memory and cost** to serve, higher **latency** for online prediction, and useless features become **technical debt** (PDF p. 898).",
        },
        {
          type: "callout",
          kind: "formula",
          title: "Feature importance (PDF pp. 899–900)",
          text: "*How much the model's performance drops if the feature is removed.* Use built-in importance (e.g. **XGBoost**) or model-agnostic tools: **SHAP** (also gives each feature's contribution to **one specific prediction**) and **InterpretML**. A few features dominate: in Facebook's click-through model, the **top 10 features gave about half** the total importance and the **last 300 gave under 1%**.",
        },
        {
          type: "table",
          caption: "Feature generalization (PDF pp. 901–903)",
          head: ["Check", "Meaning", "Example"],
          rows: [
            ["**Useful at all?**", "Some fields never generalise", "A spam comment's **comment ID** is useless; the **user ID** of the poster might help"],
            ["**Coverage**", "% of samples with a value; very low coverage rarely generalises (unless missingness itself is informative, MNAR); big train/test coverage gaps signal different distributions", "“Number of children” known for only 1% of people"],
            ["**Value distribution**", "Values seen in training should overlap values in test", "Taxi ETA retrained weekly on Mon–Sat: **DAY_OF_WEEK** never shows Sunday in training, so it hurts; **HOUR_OF_DAY** overlaps 100% and helps"],
          ],
        },
        {
          type: "p",
          text: "**Reuse and evaluation (PDF pp. 904–905).** **Log and wait:** reuse the features the prediction service already extracted for retraining (saves compute, keeps training and serving consistent). **Feature stores** let teams share features. To judge a new feature: retrain the existing model **with one extra feature**, send a fraction of traffic to it (**A/B test**), and estimate a rough **ROI**: a feature can add value yet cost more to collect, store and maintain than it is worth.",
        },
      ],
    },
    {
      id: "store",
      heading: "Lesson 7: The feature store",
      slides: "906–919",
      blocks: [
        {
          type: "callout",
          kind: "formula",
          title: "Definition (PDF p. 907)",
          text: "A **feature store** is *a service that ingests large volumes of data, computes features and stores them*, giving training pipelines and online applications easy access. It is a **dual database**: an **offline store** for training (batch, history) and an **online store** for low-latency serving.",
        },
        {
          type: "table",
          caption: "Offline vs online store (PDF pp. 907–914)",
          head: ["", "Offline store", "Online store"],
          rows: [
            ["**Holds**", "Months or years of feature history", "Only the **latest** value per entity (the current state of the world)"],
            ["**Used for**", "Training; **point-in-time correct** (“time-travel”) views", "Real-time inference: one fresh feature vector at a time"],
            ["**Speed**", "Batch, scale-out", "Low latency, high throughput; usually **eventually consistent**"],
            ["**Technology**", "Hive, BigQuery, Parquet, S3, Snowflake, Redshift (extend the existing lake/warehouse to avoid silos)", "Redis, DynamoDB, Cassandra, MySQL Cluster"],
          ],
        },
        {
          type: "table",
          caption: "Five components (PDF pp. 911–918)",
          head: ["Component", "Job"],
          rows: [
            ["**Serving**", "Give training and serving the **same** feature definitions: prevents **training-serving skew**. SDKs for notebooks; a fast API for online"],
            ["**Storage**", "Offline + online layers"],
            ["**Transform**", "Manage and orchestrate jobs (Spark, Pandas) that keep features **fresh**, plus ingest externally computed values"],
            ["**Monitoring**", "“When ML breaks it's usually data”: track correctness, quality, staleness, availability, latency, error rates, job lag"],
            ["**Registry**", "The **single source of truth**: standard feature definitions and metadata, a catalog to discover, collaborate and publish; it configures ingestion, transforms and storage"],
          ],
        },
        {
          type: "p",
          text: "**What it stores and does (PDF p. 908):** feature **definitions** (as code), feature **values** (easy to write, read and use), **serving** fast enough that expensive CPUs/GPUs never wait on I/O, and **metadata** (feature metadata helps model builders; pipeline metadata helps reliability engineers). **Two storage shapes (PDF p. 919):** **columns** (structured, ordered, often by time: column-oriented storage) or **blobs** (unordered, unstructured bytes). Stores are often **replicated** near training compute.",
        },
        {
          type: "callout",
          kind: "exam",
          title: "Sure-shot topic 5: Feature stores and scalability: how does a feature store affect the scalability of ML models?",
          text: `**1. What the question is really asking.** As an organisation grows from 1 model to 100, every team recomputing its own features **doesn't scale** (duplicate compute, inconsistent definitions, slow online lookups). Explain the feature store's **architecture** (online + offline stores, transform, registry, monitoring) and show **how each part lets the ML system scale**: in data volume, request rate, number of models and number of teams. Expect a **sizing or latency numerical**.`,
        },
        {
          type: "table",
          caption: "2. Core concepts from the PDF",
          head: ["Concept", "What the PDF says", "PDF p."],
          rows: [
            ["Feature store", "A service that **ingests large volumes of data, computes features and stores them**; ML pipelines and online apps get easy access", "907"],
            ["Dual database", "**Online** store: low-latency serving (MySQL Cluster, Redis, Cassandra). **Offline** store: **scale-out SQL** for training and governance (Hive, BigQuery, Parquet)", "907, 909"],
            ["Storage", "Offline = months/years of history in a lake/warehouse (S3, BigQuery, Snowflake, Redshift); online = **latest value per entity**, usually **eventually consistent**", "913–914"],
            ["Serving", "Training and serving definitions must match, else **training-serving skew**; SDKs for offline, low-latency API for online", "912"],
            ["Transform", "Store manages and **orchestrates transformations**, recomputing features regularly for freshness", "915–916"],
            ["Operational monitoring", "Metrics on storage (availability, capacity, utilisation, **staleness**) and serving (**throughput, latency, error rates**)", "917"],
            ["Registry", "Single source of truth for feature definitions; automated jobs use it to schedule ingestion, transformation, storage", "918"],
            ["Types and replication", "Column vs blob storage; stores may be **replicated** to sit near the consumers", "919"],
            ["Reuse", "**“Log and wait”** reuses features already computed at prediction time for retraining: saves computation and keeps consistency", "904"],
            ["Governance at scale", "Discoverability, ownership, approval workflows, access control, versioning", "920–933"],
          ],
        },
        {
          type: "p",
          text: "**3. Architecture and how each part scales.**\n```flow\nBatch sources and streams -> Transform jobs: compute features once -> Offline store: history for training -> Training pipelines of many models\nTransform jobs: compute features once -> Online store: latest values -> Low-latency serving for many models\nRegistry: definitions, owners, versions -> Transform jobs: compute features once\n```\n1. **Compute once, reuse many times:** one feature definition serves every model, so N models don't mean N pipelines (PDF pp. 904, 918).\n2. **Offline store scales with data:** scale-out SQL on a lake/warehouse holds years of history (PDF pp. 907, 914).\n3. **Online store scales with requests:** key-value lookups of precomputed values; replicate near consumers (PDF pp. 914, 919).\n4. **Transform scales with freshness:** orchestrated recomputation keeps values fresh (PDF p. 915).\n5. **Registry scales with teams:** discovery and governance avoid duplicate, conflicting features (PDF pp. 918, 921–922).\n6. **Monitoring** keeps throughput, latency and staleness visible as load grows (PDF p. 917).",
        },
        {
          type: "callout",
          kind: "example",
          title: "4. Applied: an e-commerce company with 15 models",
          text: "Without a store, the recommendation, churn, fraud and pricing teams each compute *customer_spend_30d* their own way: **4 pipelines, 4 definitions, possible skew**. With a store it is defined once in the registry, computed once, kept in the **offline store** for training and the **online store** (Redis-like) for 5 ms lookups at checkout. Online capacity grows by adding replicas, not by rewriting pipelines. Numbers: see *T5-N1 to T5-N3*.",
        },
        {
          type: "table",
          caption: "5. Impact on scalability (and trade-offs)",
          head: ["Dimension of scale", "How the feature store helps", "Trade-off"],
          rows: [
            ["Data volume", "Offline store on scale-out SQL / lake holds years of features (PDF p. 914)", "Storage cost of history"],
            ["Request rate (QPS)", "Online store serves precomputed values at low latency; replicate near consumers (PDF pp. 907, 919)", "Eventually consistent: a lookup may be slightly stale (PDF p. 914)"],
            ["Number of models", "Reuse: compute once, serve many (PDF p. 904)", "Shared features need owners and change control"],
            ["Number of teams", "Registry = common catalog; discoverability and governance (PDF pp. 918, 922)", "Governance overhead (approval workflows, PDF pp. 926–927)"],
            ["Consistency", "Same definition for training and serving → no training-serving skew (PDF p. 912)", "Platform must be maintained; a single point of failure if poorly run"],
          ],
        },
        {
          type: "callout",
          kind: "exam",
          title: "6. Model answer outline (3 + 2 marks)",
          text: "**(a) 3 marks:** definition + dual-database diagram (1); components: transform, storage, serving, registry, monitoring (1); a sizing/latency/throughput calculation (1).\n**(b) 2 marks:** two scalability benefits (reuse; online/offline split) + one trade-off (eventual consistency or staleness, governance overhead).",
        },
        {
          type: "callout",
          kind: "remember",
          title: "7. Quick reference: open during the exam",
          text: "**Definition, online vs offline** pp. 907, 909–910 · **serving & skew** p. 912 · **storage** pp. 913–914 · **transform** pp. 915–916 · **monitoring** p. 917 · **registry** p. 918 · **types & replication** p. 919 · **reuse (log and wait)** p. 904 · **governance** pp. 920–933 · **training-serving skew** (L8) pp. 610–611 · **DoorDash feature store** (L5) pp. 315–317.\n🧮 **Numericals:** ✍️ Solved Questions → *T5-N1* (online/offline sizing), *T5-N2* (throughput, latency, nodes), *T5-N3* (reuse savings), *T5-N4* (freshness/staleness).",
        },
      ],
    },
    {
      id: "gov",
      heading: "Lesson 8: Feature governance",
      slides: "920–933",
      blocks: [
        {
          type: "p",
          text: "Once a feature store holds mission-critical features, ad-hoc management leads to **duplicate features, inconsistent definitions, unknown origins and compliance violations** (PDF p. 921). Governance gives shared rules for a feature's whole life.",
        },
        {
          type: "table",
          caption: "Five principles (PDF p. 922)",
          head: ["Principle", "Meaning"],
          rows: [
            ["**Discoverability**", "Easy to find existing features → reuse, no duplicates"],
            ["**Understandability**", "Clear definitions, docs and metadata"],
            ["**Trustworthiness**", "Quality, accuracy, lineage: validated and monitored"],
            ["**Accountability**", "A named **owner** for each feature"],
            ["**Compliance**", "Privacy laws (**GDPR, CCPA**) and internal policies"],
          ],
        },
        {
          type: "table",
          caption: "Components of the framework (PDF pp. 924–932)",
          head: ["Component", "Details"],
          rows: [
            ["**Definition standards**", "Naming like `user_transaction_counts_7d` (entity_group_aggregation_window); standard data types; descriptions; tags (**PII**, experimental, finance); required metadata (owner, sources, logic, update frequency)"],
            ["**Ownership & stewardship**", "Owner keeps logic correct, monitors quality and drift, updates docs, manages access, handles retirement"],
            ["**Approval workflow**", "Proposal → review (value, does it already exist?, technical soundness, standards, performance, compliance) → approval → deployment (often via Git pull requests)"],
            ["**Lifecycle stages**", "Experimental → Staging → Production → **Deprecated** (notify users, set a date) → **Retired**"],
            ["**Access control**", "Who can define, modify, approve, consume (RBAC)"],
            ["**Versioning**", "Why: reproducibility, rollback, experimentation, audit, collaboration. What: definitions, transformation code, feature data (snapshots/time travel), feature-group schemas"],
          ],
        },
        {
          type: "callout",
          kind: "tip",
          title: "Doing it in practice (PDF p. 933)",
          text: "Centralise metadata in the **registry** · manage feature definitions **as code** in Git (reviews, history, CI/CD) · **enforce policies automatically** in CI (required metadata, naming, linters) · **RBAC** · **start simple** (naming, owners, descriptions), then iterate.",
        },
      ],
    },
  ],

  recap: [
    {
      type: "callout",
      kind: "idea",
      title: "In one line",
      text: "Define features carefully, get labels cleverly, engineer and test features honestly, then share them through a governed feature store.",
    },
    {
      type: "list",
      items: [
        "**Feature definition** = code/description; **feature value** = one output (“India”).",
        "**Life-cycle:** collect → clean → define → extract → store → evaluate → train/serve → update → delete → discontinue.",
        "**Hand labels:** expensive, privacy, slow, multiplicity (fix: clear definition), lineage. **Natural labels:** clicks.",
        "**Lack of labels:** weak supervision (LFs, Snorkel) · semi-supervision (self-training, clustering, perturbation) · transfer learning (BERT, fine-tune) · active learning (uncertainty, committee).",
        "**Augmentation:** label-preserving transforms · perturbation/adversarial · synthesis (templates, MixUp).",
        "**Missing values:** MNAR / MAR / MCAR; deletion vs imputation (no perfect way).",
        "**Ops:** scaling (train statistics only; log for skew) · discretization · hashing trick for unseen categories · feature crossing (non-linear, may overfit).",
        "**Good features:** importance (SHAP), coverage, overlapping value distributions, ROI.",
        "**Feature store:** offline (history, training, time travel) + online (latest, low latency); serving, storage, transform, monitoring, registry; prevents training-serving skew.",
        "**Governance:** discoverable, understandable, trustworthy, accountable, compliant; owners, approvals, lifecycle, access, versioning.",
      ],
    },
    {
      type: "callout",
      kind: "exam",
      title: "Exam hook",
      text: "Likely 5-markers: methods for lack of labels with examples · missing-value types and handling · feature store architecture (online vs offline) · feature governance framework · Amazon brand / hashing trick scenario.",
    },
  ],

  glossary: [
    ["Feature", "Attribute", "Measurable property of the data used as model input"],
    ["Feature definition / value", "—", "Extraction code or description / one specific output of it"],
    ["Feature engineering", "—", "Selecting and transforming variables into model-ready features"],
    ["PCA / ICA / LDA", "Principal / Independent Component Analysis; Linear Discriminant Analysis", "Dimensionality-reduction techniques"],
    ["AutoML", "Automated machine learning", "Automates feature selection, transforms and model search"],
    ["Embedding", "—", "Learned numeric vector representing an item (e.g. a word)"],
    ["Label", "Target", "The answer the model learns to predict"],
    ["Label multiplicity", "Label ambiguity", "Several possible labels for one instance (annotator disagreement)"],
    ["Natural labels", "—", "Labels produced automatically by user behaviour (clicks)"],
    ["Weak supervision", "Programmatic labelling", "Labels from heuristic labelling functions"],
    ["LF", "Labelling function", "Code that encodes a heuristic to label data (Snorkel)"],
    ["Semi-supervision", "—", "Spreading a small set of labels using structure (self-training, clustering, perturbation)"],
    ["Transfer learning", "—", "Reusing a model trained on a base task for a downstream task"],
    ["Zero-shot / fine-tuning", "—", "Using a base model directly / continuing training on the new task"],
    ["Active learning", "Query learning", "The model selects which samples humans should label"],
    ["Query-by-committee", "—", "Label the samples on which several models disagree most"],
    ["Data augmentation", "—", "Techniques that increase the amount of training data"],
    ["Adversarial attack / augmentation", "—", "Noise that fools a model / training on such noisy samples"],
    ["DeepFool", "—", "Algorithm finding the minimum noise causing misclassification"],
    ["MixUp", "—", "Blending two samples and their labels: $x' = \\gamma x_1 + (1 - \\gamma)x_2$"],
    ["MNAR / MAR / MCAR", "Missing Not At Random / At Random / Completely At Random", "Why a value is missing: itself / another variable / no reason"],
    ["Imputation", "—", "Filling missing values (default, mean, median, mode)"],
    ["Feature scaling", "—", "Bringing features to similar ranges"],
    ["Discretization", "Binning, quantization", "Turning continuous values into buckets"],
    ["Hashing trick", "—", "Hash categories into a fixed-size index space (handles unseen values)"],
    ["Feature crossing", "—", "Combining features to model non-linear relationships"],
    ["SHAP", "SHapley Additive exPlanations", "Measures overall and per-prediction feature contributions"],
    ["Feature coverage", "—", "% of samples that have a value for a feature"],
    ["Log and wait", "—", "Reusing features extracted at prediction time for retraining"],
    ["ROI", "Return on investment", "Value of a feature vs cost to collect, store and maintain"],
    ["Feature store", "—", "Service that computes, stores and serves features (offline + online)"],
    ["Training-serving skew", "—", "Features computed differently in training and serving"],
    ["Point-in-time correct", "Time travel", "Feature values as they were at each training example's time"],
    ["Feature registry", "—", "Single source of truth for feature definitions and metadata"],
    ["PII", "Personally Identifiable Information", "Data that identifies a person"],
    ["GDPR / CCPA", "General Data Protection Regulation / California Consumer Privacy Act", "Privacy laws"],
    ["RBAC", "Role-Based Access Control", "Permissions assigned by role"],
  ],

  examTips: [
    "For ‘lack of labels’ questions, give all four methods in a table (idea, needs labels?, example) and end with which you'd pick for the scenario.",
    "For missing values: define MNAR/MAR/MCAR with the survey examples, then compare deletion and imputation with their risks.",
    "Feature store answers need the **offline vs online** table and the phrase **‘prevents training-serving skew’**.",
    "Use the lecture's stories: Amazon brands (hashing trick), taxi DAY_OF_WEEK (generalization), Facebook top-10 features (importance), 1M noisy labels (lineage).",
  ],

  problems: [
    {
      title: "🎯 T3-N1 · Customer spend: impute, detect the outlier, scale",
      marks: 5,
      question: `Monthly spend (₹ thousand) of 10 customers: **12, 15, 14, –, 18, 16, –, 13, 95, 17** (– = missing). Preferred channel of 7 customers: app, app, web, store, app, –, web.
(a) Compute the missing-value ratio; the mean and median of the observed spend; the result of mean vs median imputation (mean and variance); and test 95 with IQR fences and with a z-score. Impute the missing channel. (3)
(b) Recommend a pipeline and explain its effect on the model's reliability and performance; show the min-max scaled values after cleaning. (2)`,
      solution: `### Profiling
Missing-value ratio = 2 ÷ 10 = **20%** (PDF p. 388). Observed (8): 12, 13, 14, 15, 16, 17, 18, 95.
Mean = 200 ÷ 8 = **25**; median = (15 + 16) ÷ 2 = **15.5**. The mean is pulled up by 95; the median is not.
### Mean vs median imputation (PDF p. 887), population variance
- Mean-imputed (fill 25, 25): mean **25**, variance **562.8**. Both fills sit above every normal customer, a biased guess.
- Median-imputed (fill 15.5, 15.5): mean **23.1**, variance **577.24**.
### Outlier test
> ⚠️ **Not in the PDF** (the PDF says *“measured by some distance metric”*, p. 569). IQR and z-score are the exam methods.
- **IQR:** Q1 = median(12, 13, 14, 15) = 13.5; Q3 = median(16, 17, 18, 95) = 17.5; IQR = 4. Fences = 13.5 − 1.5 × 4 = **7.5** and 17.5 + 1.5 × 4 = **23.5** → **95 is an outlier**.
- **z-score:** SD = 26.52 → z(95) = (95 − 25) ÷ 26.52 = **2.64 < 3** → the z-rule **misses** it, because the outlier inflates the SD itself (masking). Prefer the IQR rule on small, skewed data.
### Channel (categorical)
Mode of {app, app, web, store, app, web} = **app** → impute "app".
### (b) Recommended pipeline and effect
1. Check 95: is it a data error (₹9.5k typed as 95k) or a genuine VIP? If an error, fix or remove it (PDF pp. 348, 570).
2. **Option A (remove, then median-impute with 15):** 9 values, mean **15**, variance **3.11** (SD 1.76).
3. **Option B (cap at the upper fence 23.5, then median-impute with 15.5):** mean **15.95**, variance **9.17**.
4. Add a *spend_was_missing* flag.

**Min-max after Option A** (min 12, max 18): 12→0, 13→0.167, 14→0.333, 15→0.5, 16→0.667, 17→0.833, 18→1. **With 95 left in**, every normal customer is squashed into 0–0.072 and 95 → 1: the feature loses almost all its information.

**Reliability:** the model is no longer driven by one bad record. The median is a robust, unbiased fill, and the missing flag preserves the information that a value was missing (MNAR).
**Performance:** sensitive models (linear/logistic regression, AdaBoost, PDF p. 569) fit the majority better. Keep the change only if hold-out performance improves (PDF p. 570). Compute all statistics on the **training split** only (PDF p. 891).`,
    },
    {
      title: "🎯 T3-N2 · What does row deletion really cost?",
      marks: 5,
      question: `A customer-churn dataset has 50,000 rows and 6 features; each feature is missing for 4% of rows, independently (MCAR). A 7th feature, marital_status, is missing for 55% of rows.
(a) How many rows survive row deletion on the 6 features? What fraction is lost? (3)
(b) Should marital_status be deleted? Give the reliability/performance argument. (2)`,
      solution: `### (a)
P(a row has all 6 values) = 0.96⁶ = **0.7828**. Rows kept = 50,000 × 0.7828 ≈ **39,138**; lost ≈ **10,862 (21.7%)**, even though each feature is only 4% missing.
Row deletion is acceptable only when values are MCAR **and** few rows are affected (PDF p. 886). Here it throws away a fifth of the data, so **imputation is better**.
### (b)
At 55% missing, **column deletion** is tempting (PDF p. 885 uses exactly this example). But marital status may be highly correlated with the target (married couples buy houses, PDF p. 885), so dropping it can reduce accuracy.
Check its importance first (PDF p. 899). If kept, impute plus add a missing indicator. If the missingness is MAR or MNAR, deleting rows or columns can **bias** the model (PDF p. 886).`,
    },
    {
      title: "🎯 T3-N3 · Leakage from scaling statistics",
      marks: 5,
      question: `Training spend values range from 12 to 18 (₹ thousand). The test set contains a customer with spend 30.
(a) Min-max scale the test value using training statistics. What happens if the scaler is fitted on train + test instead? (3)
(b) Explain why the PDF calls scaling "a common source of data leakage" and how to prevent it in production. (2)`,
      solution: `### (a)
Train statistics: (30 − 12) ÷ (18 − 12) = **3.0**, outside [0, 1], which is the honest signal that this customer is unusual.
Fitted on train + test (max = 30): the training maximum 18 now maps to (18 − 12) ÷ (30 − 12) = **0.333**, so every training value is re-scaled using information from the test set.
### (b)
Scaling needs **global statistics** (min, max, mean). If they are computed on data that includes the test set, test information leaks into training and the test score becomes optimistic (PDF p. 891; leakage, PDF p. 888).
Fix: fit statistics on the **training split only**, store them (feature store / metadata), and **reuse them** for new data at serving. Monitor drift: if new data differs a lot, the stored statistics are no longer useful (PDF p. 891).`,
    },
    {
      title: "🎯 T5-N1 · Sizing the online and offline feature store",
      marks: 5,
      question: `20 million customers, 120 features per customer, 8 bytes per feature value. The online store keeps the latest value per customer; key/index overhead adds 50%, and data is replicated 3 times. The offline store keeps a daily snapshot for 2 years (730 days), with 5× columnar compression.
(a) Compute the online store size and the offline store size. (3)
(b) Explain why the two stores are sized so differently and how this supports scalability. (2)`,
      solution: `### (a)
Raw latest values = 20,000,000 × 120 × 8 B = **19.2 GB**.
Online = 19.2 × 1.5 (overhead) × 3 (replicas) = **86.4 GB**, which fits in memory on e.g. 4 × 32 GB nodes (128 GB).
Offline = 19.2 GB × 730 = **14,016 GB ≈ 14.0 TB** raw → ÷ 5 compression = **≈ 2.8 TB**.
### (b)
The **online** store keeps only the **latest value per entity** (current state of the world) for low-latency lookups (PDF p. 914). The **offline** store keeps **months or years of history** for training, on scale-out SQL / lake storage (PDF pp. 907, 914).
Splitting them lets each scale independently: add replicas for request load (PDF p. 919), add cheap storage for history.
*(Sizes are exam-style assumptions; the PDF gives the concepts, not formulas.)*`,
    },
    {
      title: "🎯 T5-N2 · Throughput, latency and number of online-store nodes",
      marks: 5,
      question: `The fraud model must answer within 100 ms. It needs 120 features per request at a peak of 3,000 requests/s. Computing the features on the fly from raw tables takes about 400 ms; an online feature-store lookup takes 5 ms. One online-store node handles 100,000 feature reads/s.
(a) Which approach meets the SLA? How many feature reads/s are needed at peak, and how many nodes with 25% headroom? (3)
(b) Name two operational metrics the feature store should monitor as load grows. (2)`,
      solution: `### (a)
On-the-fly: 400 ms > 100 ms → **fails**. Feature store: 5 ms ≪ 100 ms → **meets the SLA**, leaving time for the model itself.
Reads/s = 3,000 × 120 = **360,000**; with headroom 360,000 × 1.25 = 450,000 → 450,000 ÷ 100,000 = **5 nodes** (round up).
### (b)
Serving metrics: **throughput, latency, error rates**; storage metrics: **availability, capacity, utilisation, staleness** (PDF p. 917).`,
    },
    {
      title: "🎯 T5-N3 · Savings from feature reuse",
      marks: 5,
      question: `15 models each use 40 features. Without a feature store, each team builds its own pipeline per feature; a registry review shows only 220 **unique** features. Each feature pipeline costs 0.5 CPU-hours/day.
(a) Compute the pipelines and CPU-hours/day with and without a feature store, and the % saving. (3)
(b) Besides compute, what does reuse give the organisation? (2)`,
      solution: `### (a)
Without: 15 × 40 = **600** pipelines → 600 × 0.5 = **300 CPU-h/day**.
With a store: **220** pipelines → 220 × 0.5 = **110 CPU-h/day**.
Saving = (600 − 220) ÷ 600 = **63.3%**.
### (b)
- **Consistency:** one definition per feature, so models use the same feature in training and serving (no training-serving skew, PDF p. 912).
- **Discoverability and governance:** teams find and reuse features through the registry (PDF pp. 918, 922).
- Reusing features already computed at prediction time for retraining (**log and wait**) saves computation and keeps prediction and training consistent (PDF p. 904).`,
    },
    {
      title: "🎯 T5-N4 · Is the feature fresh enough?",
      marks: 5,
      question: `Feature "restaurant average preparation time in the last 15 minutes" is recomputed by a batch job every 5 minutes; the job takes 1 minute; the online store is eventually consistent with up to 10 s replication lag. The ETA model needs the feature to be no more than 1 minute stale.
(a) Compute the worst-case staleness and decide. (3)
(b) Propose a fix and explain how to avoid training-serving skew. (2)`,
      solution: `### (a)
Worst case = interval + processing + replication = 5 min + 1 min + 10 s = **6 min 10 s > 1 min** → **fails**.
### (b)
- Compute the feature with a **streaming transform** (window updated continuously) and write it to the online store. The store orchestrates transformations to keep values fresh (PDF p. 915).
- Write the **same definition** to the offline store for training, and use the same feature code at training and serving (PDF pp. 611, 912). Monitor **staleness** (PDF p. 917).
*(Same pattern as QP Q2 W1, solved on the L13 page.)*`,
    },
  ],

  theory: [
    {
      title: "Handling the lack of labels",
      marks: 5,
      question: "A hospital wants to classify patient notes as EMERGENT or not, but radiologists and doctors have little time to label, and notes cannot leave the hospital. Explain why hand labelling is difficult here and describe the techniques for handling the lack of labels. Which would you recommend?",
      solution: `
### What the examiner wants
The drawbacks of hand labels tied to the scenario, the four techniques with how they work, and a justified recommendation.

### Model answer
**Why hand labels are hard (PDF pp. 852–857):** **expensive** (needs scarce clinical experts), **privacy** (notes can't be sent to outside annotators), **slow** (slow iteration when requirements change), **label multiplicity** (doctors disagree; needs a clear definition of “emergent”), and **lineage** (mixing labels of different quality can lower accuracy).

| Technique | How it works | Needs labels? | In this hospital |
|---|---|---|---|
| **Weak supervision** | **Labelling functions** encode heuristics; combine and denoise their outputs (Snorkel) | No (a few to check LFs) | LF: note mentions *pneumonia* → EMERGENT; regex on vital signs; lookup in a dangerous-disease list; output of an existing triage system |
| **Semi-supervision** | Spread a small labelled set: self-training, clustering/kNN, perturbation | A small set | Label 500 notes, train, add high-confidence predictions, retrain |
| **Transfer learning** | Fine-tune a model pre-trained on a large text corpus | Few for fine-tuning | Fine-tune a clinical BERT on a few hundred labelled notes |
| **Active learning** | Model asks experts to label only the most uncertain notes (uncertainty sampling, query-by-committee) | Yes, targeted | Doctors label 50 uncertain notes a day instead of random ones |

\`\`\`flow
Doctors write LFs on a small cleared sample -> Apply LFs to all notes inside the hospital -> Denoise into weak labels -> Fine-tune pre-trained clinical language model -> Active learning: doctors label most uncertain notes -> Better model
\`\`\`

**Recommendation:** start with **weak supervision**: it suits **strict privacy** (experts only see a small cleared subset; LFs run on the rest without anyone looking) and turns expertise into **versioned, reusable code** (PDF p. 862). Combine with **transfer learning** for accuracy and **active learning** to spend scarce doctor time where it matters. Train an ML model anyway, because LFs don't cover every note and the model must **generalise** beyond them.`,
    },
    {
      title: "Missing values: types and treatment",
      marks: 5,
      question: "A housing-survey dataset has missing income, age and job values, and marital status is missing for over 50% of rows. Explain the three types of missing values with these examples and discuss how to handle them.",
      solution: `
### Model answer
**Types (PDF pp. 882–884):**

| Type | Cause | Example |
|---|---|---|
| **MNAR**: missing not at random | The value itself | High earners don't disclose **income** |
| **MAR**: missing at random | Another observed variable | Respondents of gender A often skip **age** |
| **MCAR**: completely at random | No pattern (rare) | **Job** left blank by accident |

**Deletion (PDF pp. 885–886):**
- **Column deletion:** drop *marital status* (50%+ missing). Easy, but it may be **highly predictive** of buying a house (married couples are more likely to own).
- **Row deletion:** fine if values are **MCAR** and few; with **MNAR** it removes informative rows; with **MAR** it **biases** the sample (fewer gender-A respondents).

**Imputation (PDF p. 887):** fill with a default (empty string for job) or the mean/median/mode (e.g. median temperature for July). Danger: filling *number of children* with **0** mixes “no children” with “didn't answer”. Add a “was missing” indicator, and compute fill statistics on **training data only** to avoid **leakage**.

\`\`\`flow
Find missing values -> Diagnose: MNAR, MAR or MCAR -> Few and MCAR: delete rows -> Informative missingness: impute + missing flag -> Validate model on held-out data
\`\`\`

**Conclusion (PDF p. 888):** there is **no perfect way**: deletion risks losing information and adding bias; imputation risks injecting bias, noise or leakage. Diagnose the type first, combine techniques, and check the effect on held-out performance.`,
    },
    {
      title: "Feature store: online vs offline and its components",
      marks: 5,
      question: "A food-delivery company trains ETA models on months of history and serves predictions in milliseconds. Explain how a feature store supports both needs, its main components, and how it prevents training-serving skew.",
      solution: `
### Model answer
**Definition (PDF p. 907):** a feature store ingests data, **computes, stores and serves features** for training pipelines and online applications, built as a **dual database**.

| | Offline store | Online store |
|---|---|---|
| Content | Months/years of history | Latest value per entity (restaurant, driver) |
| Use | Training with **point-in-time correct** views (time travel) | Real-time inference, one fresh feature vector |
| Tech | S3, BigQuery, Snowflake, Hive, Parquet | Redis, DynamoDB, Cassandra |

\`\`\`flow
Orders stream + order history -> Transform jobs (Spark/Pandas) using registry definitions -> Offline store: avg_prep_time_30d history -> Training
Transform jobs -> Online store: latest restaurant_load, driver_distance -> ETA model API in milliseconds
\`\`\`

**Components (PDF pp. 911–918):** **serving** (SDK for notebooks, low-latency API), **storage** (offline + online), **transform** (orchestrated jobs keep features fresh, e.g. \`restaurant_orders_last_15m\`), **monitoring** (staleness, availability, latency, error rates, job lag: “when ML breaks, it's usually data”), **registry** (single source of truth for definitions and metadata; catalog for reuse).

**Preventing training-serving skew (PDF p. 912):** the **same feature definition** from the registry computes values for both stores, so a feature like *average prep time* means exactly the same at training and at serving; mismatches “cause catastrophic and hard-to-debug performance problems”. Point-in-time correctness also prevents **leakage** of future values into training.

**Extra benefits:** feature **reuse** across teams, less duplicated pipelines, governance and lineage.`,
    },
    {
      title: "Feature governance framework",
      marks: 5,
      question: "Several teams in a bank publish features to a shared feature store and are seeing duplicate and inconsistent features. Propose a feature governance framework.",
      solution: `
### Model answer
**Why (PDF p. 921):** without rules, feature stores suffer **duplication, inconsistent definitions, unknown origins and compliance violations**.

**Principles (PDF p. 922):** **discoverability** (find before you build), **understandability** (clear docs), **trustworthiness** (validated, monitored, lineage), **accountability** (named owner), **compliance** (GDPR/CCPA, internal policy).

**Components (PDF pp. 924–932):**
1. **Definition standards:** naming like \`customer_txn_count_7d\`; standard types; mandatory description; tags (PII, finance, experimental); required metadata (owner, source, logic, refresh frequency).
2. **Ownership:** each feature group has an owning team responsible for correctness, drift monitoring, docs, access and retirement.
3. **Approval workflow:** proposal → review (does it already exist? correct and efficient? standards? performance? compliance?) → approval → deployment, via **Git pull requests**.
4. **Lifecycle:** experimental → staging → production → deprecated (notify, set date) → retired.
5. **Access control:** RBAC, so only approved roles can see PII-tagged features.
6. **Versioning:** definitions, transformation code, data snapshots and group schemas, for reproducibility, rollback, audit.

\`\`\`flow
Propose feature in Git PR -> Automated checks: naming, metadata, linter -> Review board -> Approve -> Staging -> Production in registry -> Monitor -> Deprecate -> Retire
\`\`\`

**Implementation (PDF p. 933):** centralise in the **registry**, features **as code** with CI/CD policy checks, RBAC, and **start simple** (names, owners, descriptions) before adding heavier workflows.`,
    },
    {
      title: "🎯 Topic 3 model answer: missing values and outliers in customer purchase data",
      marks: 5,
      question: "You are working on an ML project on customer purchase behaviour. Apply data transformation techniques such as handling missing values and outliers, and explain how these techniques affect the reliability and performance of the model.",
      solution: `### What the examiner wants
Types of missing data, the chosen treatment with a reason, outlier handling, scaling, then reliability vs performance, with a small worked example.
### Model answer
**Profile first.** For each attribute record type, min/max/avg/median, distribution and the **missing-value ratio** = absent values ÷ records (PDF p. 388).

**Missing values: diagnose why** (PDF pp. 882–884).
- **MNAR:** missing because of the value itself, e.g. high spenders hide income.
- **MAR:** missing because of another variable, e.g. one customer segment skips age.
- **MCAR:** no pattern (rare).

**Treat** (PDF pp. 885–888).
- **Column deletion** only if mostly empty and unimportant (> 50% marital-status example).
- **Row deletion** only if MCAR and few rows: with 6 features each 4% missing, 21.7% of rows would be lost.
- Otherwise **impute**: **median** for skewed spend, **mode** for channel, a default where it is safe, plus a *was_missing* flag.

**Outliers** (PDF pp. 569–570).
- Examples far (by a distance measure) from the majority, e.g. spend 95 vs 12–18.
- Fix data-entry errors (age 100 for 10, PDF p. 348); cap or keep genuine extremes.
- Keep the change only if hold-out performance improves.

**Scaling** (PDF pp. 350, 889–891). Normalise to [0, 1] or standardise to mean 0 / SD 1, with statistics from the **training data only**, reused at serving.

\`\`\`flow
Profile -> Diagnose MNAR, MAR, MCAR -> Impute or delete -> Detect and treat outliers -> Scale with training statistics -> Validate on hold-out
\`\`\`

**Effect on reliability.**
- Correct handling avoids bias: wrong deletion biases MAR data (PDF p. 886).
- It avoids leakage: imputation or scaling statistics taken from the test set inflate scores (PDF pp. 888, 891).
- It keeps training and serving consistent.

**Effect on performance.**
- Outlier treatment helps sensitive models (linear/logistic regression, AdaBoost, PDF p. 569).
- Scaling often boosts performance (PDF p. 891).
- Keeping rows (imputation) preserves signal and reduces overfitting on small data (noise, PDF p. 566).

**Caution.** There is no perfect method: deletion risks losing information, imputation risks injecting bias or noise (PDF p. 888).`,
    },
    {
      title: "🎯 Topic 5 model answer: how a feature store affects scalability",
      marks: 5,
      question: "How does a feature store impact the scalability of ML models? Explain its architecture and the trade-offs.",
      solution: `### What the examiner wants
A definition, the online/offline diagram, components, then scalability along data, requests, models and teams, with a trade-off and a number.
### Model answer
**Definition.** A feature store ingests large volumes of data, computes features and stores them, giving pipelines and online applications easy access (PDF p. 907). It is a **dual database** (PDF pp. 907, 909):
- **online** (low latency: MySQL Cluster, Redis, Cassandra);
- **offline** (scale-out SQL: Hive, BigQuery, Parquet).

\`\`\`flow
Sources -> Transform once -> Offline store: history -> Training of many models
Transform once -> Online store: latest values -> Real-time serving
Registry: definitions and owners -> Transform once
\`\`\`

**Components** (PDF pp. 912–918): serving, storage, transform, operational monitoring, registry.

**Impact on scalability.**
1. **More models:** features computed once and reused (PDF p. 904). 600 team pipelines shrink to 220 shared ones, a 63% compute saving.
2. **More data:** the offline store lives on lake/warehouse storage and holds years of history (PDF p. 914).
3. **More requests:** the online store serves precomputed values in milliseconds and can be replicated near consumers (PDF pp. 914, 919). 3,000 requests/s × 120 features = 360,000 reads/s → 5 nodes with headroom.
4. **More teams:** the registry gives discoverability and governance (PDF pp. 918, 922).
5. **Consistency at scale:** the same definition in training and serving prevents training-serving skew (PDF p. 912).

**Trade-offs.**
- The online store is **eventually consistent** (PDF p. 914), so a lookup can be slightly stale.
- Batch recomputation may be too stale for real-time features.
- Governance overhead (PDF pp. 926–927).
- The store is a platform to run and monitor (PDF p. 917).`,
    },
  ],

  quiz: [
    { q: "“The customer's source country from IP lookup” is a:", options: ["Feature value", "Feature definition", "Label", "Embedding"], answer: 1, why: "The rule/code is the definition; “India” is a value (PDF p. 832)." },
    { q: "Which feature activity uses PCA, ICA or LDA?", options: ["Feature selection", "Feature extraction", "Imputation", "Crossing"], answer: 1, why: "Dimensionality reduction (PDF p. 836)." },
    { q: "A clicked recommendation counted as POSITIVE is an example of:", options: ["Weak supervision", "Natural labels", "Active learning", "MixUp"], answer: 1, why: "PDF p. 858." },
    { q: "Snorkel's labelling functions belong to:", options: ["Semi-supervision", "Weak supervision", "Transfer learning", "Active learning"], answer: 1, why: "Programmatic labelling (PDF p. 860)." },
    { q: "Which method needs an initial set of labels and adds high-confidence predictions?", options: ["Weak supervision", "Self-training (semi-supervision)", "Hashing trick", "Augmentation"], answer: 1, why: "PDF p. 864." },
    { q: "Labelling the samples the model is least certain about is:", options: ["Active learning", "Transfer learning", "Perturbation", "Imputation"], answer: 0, why: "Uncertainty sampling (PDF p. 870)." },
    { q: "High earners not disclosing income is:", options: ["MCAR", "MAR", "MNAR", "Not missing"], answer: 2, why: "Missing because of the value itself (PDF p. 883)." },
    { q: "Why must scaling statistics come from training data only?", options: ["To save memory", "To avoid data leakage", "Because test data has no min", "It doesn't matter"], answer: 1, why: "PDF p. 891." },
    { q: "The hashing trick solves:", options: ["Missing values", "Unseen categories at serving time", "Overfitting", "Label noise"], answer: 1, why: "Fixed hash space for any category (PDF p. 895)." },
    { q: "Why might DAY_OF_WEEK hurt a taxi-ETA model trained on Mon–Sat and tested on Sunday?", options: ["Low coverage", "Train and test values don't overlap", "It is a label", "It is too important"], answer: 1, why: "PDF p. 903." },
    { q: "Which store holds only the latest feature value per entity for low-latency inference?", options: ["Offline store", "Online store", "Registry", "Data lake"], answer: 1, why: "PDF p. 914." },
    { q: "The feature-store component that is the single source of truth for definitions is the:", options: ["Registry", "Online store", "Monitor", "Transform"], answer: 0, why: "PDF p. 918." },
    { q: "Which is NOT one of the five feature-governance principles?", options: ["Discoverability", "Accountability", "Compliance", "Maximum feature count"], answer: 3, why: "PDF p. 922." },
    { topic: "Topic 3", type: "num", q: "Spend observed: 12, 13, 14, 15, 16, 17, 18, 95. Median?", answer: 15.5, tol: 0.01, why: "(15 + 16)/2." },
    { topic: "Topic 3", type: "num", q: "Same data: Q1 = 13.5, Q3 = 17.5. Upper IQR fence (Q3 + 1.5 IQR)?", answer: 23.5, tol: 0.01, why: "17.5 + 1.5 × 4 = 23.5 (exam method; not in PDF)." },
    { topic: "Topic 3", q: "Income is missing more often for high earners. This is…", options: ["MCAR", "MAR", "MNAR", "noise"], answer: 2, why: "Missing because of the value itself (PDF p. 883).", wrong: ["No pattern.", "Caused by another observed variable.", null, "Not the term."] },
    { topic: "Topic 5", type: "num", q: "3,000 requests/s × 120 features. Feature reads per second?", answer: 360000, tol: 1, why: "3,000 × 120." },
    { topic: "Topic 5", q: "Which store keeps only the latest feature value per entity?", options: ["Offline store", "Online store", "Registry", "Data lake"], answer: 1, why: "PDF p. 914.", wrong: ["Keeps history.", null, "Holds definitions.", "Raw data."] },
  ],
};
