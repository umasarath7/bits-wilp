// DMML — Lecture 14: Data Pipelines for LLMs
// Source: CourseFiles/DMML/L14-Data Pipelines for LLMs.pptx (92 slides)
// Teaching style: "Lesson N: Why …?" — the why first, a running example, real-world cases, glossary at the end.

export default {
  title: "Data Pipelines for LLMs",
  source: "Consolidated exam PDF (Final Curated Watermark DMML.pdf) pp. 1151–1242 · all page numbers on this page are PDF pages",
  overview:
    "A **large language model (LLM)** learns to predict the next word from enormous amounts of text (PDF p. 1155). Its quality is decided by its **data**: what text goes in, how clean it is, and, for chatbots answering company questions, which documents it can **look up** at answer time. This lecture separates **LLM data pipelines, LLM (inference) pipelines and LLMOps pipelines**, and explains why LLM data work differs from classical ML (PDF pp. 1154–1159). It covers the four pipeline types, **pre-training, fine-tuning, evaluation & feedback, and RAG** (PDF pp. 1160–1183), the **core components** (sourcing, cleaning, normalisation and tokenisation, metadata, embeddings, vector indexing, context engineering, monitoring, PDF pp. 1184–1218), a full **architecture** (batch preprocessing + real-time retrieval + feedback loop, PDF pp. 1219–1226), **engineering considerations** (PDF pp. 1227–1233) and **tools** (PDF pp. 1234–1239).",

  simpleIntro: "ChatGPT-style models (**LLMs**) learned language by reading a huge library of text. So the **text you feed them decides how good they are**. And when a company wants a chatbot that knows *its own* policies, the bot looks up the right pages at answer time: that's **RAG**. This lecture shows how text is collected, cleaned, cut into pieces, turned into numbers (embeddings), stored for fast lookup, fed to the model, and improved through feedback.",

  simple: [
    {
      "id": "s-big",
      "heading": "1. The big picture",
      "slides": "1154–1156",
      "blocks": [
        {
          "type": "cards",
          "items": [
            {
              "title": "Train",
              "text": "Pre-train on huge public text, then fine-tune on your domain.",
              "tag": "Teach the model",
              "example": "Common Crawl, then legal documents"
            },
            {
              "title": "Look things up (RAG)",
              "text": "Store your documents as vectors; fetch the relevant ones for each question.",
              "tag": "Open-book exam",
              "example": "HR policy chatbot"
            },
            {
              "title": "Keep improving",
              "text": "Evaluate, collect thumbs up/down, fix data, update.",
              "tag": "Feedback loop",
              "example": "RLHF, A/B tests"
            }
          ]
        },
        {
          "type": "table",
          "head": [
            "Pipeline",
            "Job in one line"
          ],
          "rows": [
            [
              "**LLM data pipeline**",
              "Get the text ready (clean, tokenise, embed)"
            ],
            [
              "**LLM pipeline**",
              "Turn a question into an answer (prompt → model → parse)"
            ],
            [
              "**LLMOps pipeline**",
              "Run it all safely (versions, CI/CD, hallucination and cost monitoring)"
            ]
          ]
        }
      ]
    },
    {
      "id": "s-diff",
      "heading": "2. Why LLM data is different",
      "slides": "1157–1159",
      "blocks": [
        {
          "type": "table",
          "head": [
            "",
            "Classic ML",
            "LLMs"
          ],
          "rows": [
            [
              "Learns from",
              "Tables",
              "Libraries of text"
            ],
            [
              "Data shape",
              "Structured",
              "Unstructured"
            ],
            [
              "Size",
              "Smaller, one task",
              "Enormous, general"
            ],
            [
              "Same data every stage?",
              "Yes",
              "No: different data for pre-training, fine-tuning, RAG, evaluation"
            ],
            [
              "Feedback",
              "Occasional",
              "Constant (RLHF, user logs)"
            ],
            [
              "Freshness & sources",
              "Relaxed",
              "RAG must be current and show which document it used"
            ]
          ]
        }
      ]
    },
    {
      "id": "s-types",
      "heading": "3. Four pipelines",
      "slides": "1160–1177",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Pipeline",
            "Like…",
            "Data"
          ],
          "rows": [
            [
              "**Pre-training**",
              "Going to school: learn language and general knowledge",
              "Wikipedia, Common Crawl, books"
            ],
            [
              "**Fine-tuning**",
              "Professional training for one job",
              "Curated domain or instruction data"
            ],
            [
              "**RAG**",
              "An open-book exam with today's notes",
              "Your company's documents"
            ],
            [
              "**Evaluation & feedback**",
              "Regular report cards",
              "Human ratings, test sets, user feedback"
            ]
          ]
        },
        {
          "type": "p",
          "text": "**Fine-tuning in 3 steps:** choose the right base model (a smaller one tuned well can beat a giant on a narrow task) → set the learning rate carefully (too high erases what it knew) → prevent overfitting (dropout, weight decay, early stopping)."
        },
        {
          "type": "p",
          "text": "**Evaluation:** metrics (perplexity, BLEU, ROUGE, bias, safety) → automated unit/functional/load tests → tools (Deepchecks, Arize, OpenAI Evals) → release gradually with **feature flags** and keep a **rollback**."
        }
      ]
    },
    {
      "id": "s-rag",
      "heading": "4. RAG step by step",
      "slides": "1178–1183",
      "blocks": [
        {
          "type": "p",
          "text": "```flow\nCompany documents -> Cut into chunks -> Turn chunks into vectors (embeddings) -> Store in a vector database\nQuestion -> Turn into a vector -> Find the closest chunks -> Give chunks + question to the LLM -> Answer citing the source\n```"
        },
        {
          "type": "callout",
          "kind": "tip",
          "title": "Why vectors?",
          "text": "An **embedding** turns text into a list of numbers so that **similar meanings sit close together**. “Leave policy” and “holiday rules” land near each other even with no shared words."
        },
        {
          "type": "check",
          "q": "In RAG, what does the system search when a user asks a question?",
          "options": [
            "The LLM's weights",
            "A vector database of document chunks",
            "The internet",
            "The training logs"
          ],
          "answer": 1,
          "why": "The query vector is compared with stored chunk vectors."
        }
      ]
    },
    {
      "id": "s-clean",
      "heading": "5. Getting the text ready",
      "slides": "1184–1209",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Step",
            "Why",
            "How"
          ],
          "rows": [
            [
              "**Deduplicate**",
              "The web repeats itself; duplicates cause memorising",
              "Hashing (exact), MinHash LSH (near-duplicates)"
            ],
            [
              "**Detect language**",
              "Don't answer in the wrong language",
              "Language classifiers (110+ languages)"
            ],
            [
              "**Check copyright**",
              "Models can recite books word for word",
              "Fuzzy matching, detection tools"
            ],
            [
              "**Filter toxicity**",
              "Hateful web text becomes bad behaviour",
              "Toxicity classifiers, blocklists, safety APIs"
            ],
            [
              "**Normalise**",
              "Same thing, same form",
              "Lowercase, café → cafe, can't → cannot, dates → 2024-01-31"
            ],
            [
              "**Tokenise**",
              "Models read tokens, not words",
              "Word / **subword** (token + ##ization) / character"
            ],
            [
              "**Tag metadata**",
              "Know where each piece came from",
              "Domain, language, quality, version, source, sensitivity"
            ]
          ]
        },
        {
          "type": "check",
          "q": "Two crawled pages are identical except for a footer. Which technique catches them?",
          "options": [
            "Exact hashing",
            "Near-duplicate matching (MinHash LSH)",
            "Tokenisation",
            "Lowercasing"
          ],
          "answer": 1,
          "why": "Exact hashing misses small differences; MinHash catches near-duplicates."
        }
      ]
    },
    {
      "id": "s-vec",
      "heading": "6. Embeddings, vector indexes and context",
      "slides": "1210–1215",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Index",
            "Simple idea"
          ],
          "rows": [
            [
              "**HNSW**",
              "A road map linking similar vectors: hop quickly to the nearest"
            ],
            [
              "**IVF**",
              "Sort vectors into neighbourhoods; search only the closest ones"
            ],
            [
              "**PQ**",
              "Compress vectors to save memory"
            ],
            [
              "**Flat**",
              "Compare with everything: exact but slow"
            ]
          ]
        },
        {
          "type": "p",
          "text": "**Context engineering** = packing the prompt well: tell the model its **role**, add the user's **history** and **retrieved** facts, and **compress** (summaries, ranking) because the context window is limited (e.g. 128K tokens)."
        }
      ]
    },
    {
      "id": "s-arch",
      "heading": "7. The whole system",
      "slides": "1216–1226",
      "blocks": [
        {
          "type": "p",
          "text": "```flow\nOffline: sources -> ingest -> clean -> tokenize -> chunk -> embed -> vector store\nOnline: question -> retrieve and assemble context -> LLM -> answer\nLoop: logs and thumbs up/down -> human review -> cleaned data back into the offline pipeline\n```"
        },
        {
          "type": "callout",
          "kind": "remember",
          "title": "Remember",
          "text": "**Offline builds the library, online answers questions, the loop keeps it improving.**"
        }
      ]
    },
    {
      "id": "s-cons",
      "heading": "8. Things that can go wrong (and fixes)",
      "slides": "1227–1233",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Concern",
            "Fix"
          ],
          "rows": [
            [
              "Too slow / too big",
              "Spark, Ray, GPUs; distillation and quantisation for speed"
            ],
            [
              "Bad data → hallucinations",
              "Cleaning, dedup, bias checks, Delta Lake lineage"
            ],
            [
              "Can't see problems",
              "Monitor drift, cost, latency (MLflow, LangFuse, Arize)"
            ],
            [
              "Privacy / copyright",
              "Automatic PII redaction and copyright checks"
            ],
            [
              "Stale vectors",
              "Regenerate embeddings, refresh indexes"
            ],
            [
              "Cost",
              "Smaller models, caching, planning"
            ]
          ]
        },
        {
          "type": "callout",
          "kind": "remember",
          "title": "Remember",
          "text": "“**S**mart **Q**ueries **O**ften **G**et **V**ery **L**ow **C**ost”: Scalability, Quality, Observability, Governance, Vector DataOps, Latency, Cost."
        }
      ]
    },
    {
      "id": "s-tools",
      "heading": "9. Tools to recognise",
      "slides": "1234–1239",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Need",
            "Tools"
          ],
          "rows": [
            [
              "Connect LLM to data",
              "LangChain, LlamaIndex"
            ],
            [
              "Agents",
              "AutoGen, CrewAI"
            ],
            [
              "Serve models",
              "vLLM, Ollama (local)"
            ],
            [
              "Fine-tune",
              "Hugging Face, Unsloth, DeepSpeed"
            ],
            [
              "Vector DB",
              "Pinecone, Chroma, pgvector"
            ],
            [
              "Observe",
              "LangFuse, Arize"
            ],
            [
              "Cloud",
              "AWS Bedrock, Databricks"
            ]
          ]
        }
      ]
    },
    {
      "id": "s-remember",
      "heading": "10. What to remember for your exam",
      "slides": "",
      "blocks": [
        {
          "type": "callout",
          "kind": "remember",
          "title": "Remember",
          "text": "- **3 pipelines:** data, LLM (inference), LLMOps.\n- **4 types:** pre-training, fine-tuning, RAG, evaluation & feedback.\n- **RAG:** chunk → embed → vector DB; question → embed → search → LLM.\n- **Clean:** dedup, language, copyright, toxicity; normalise; tokenise; tag.\n- **Indexes:** HNSW, IVF, PQ, flat. **Context:** role, assembly, retrieval, compression.\n- **Considerations:** SQOGVLC; quantise/distil for latency; redact PII."
        }
      ]
    }
  ],

  summary: [
    {
      id: "intro",
      heading: "Lesson 1: Why are LLM data pipelines different?",
      slides: "1154–1159",
      blocks: [
        {
          type: "table",
          caption: "Three kinds of pipeline (PDF p. 1156)",
          head: ["Pipeline", "Centred on", "Does"],
          rows: [
            ["**LLM data pipeline**", "**Data**", "Cleaning, tokenisation, embedding generation for vector databases: data ready for training or **RAG**"],
            ["**LLM pipeline**", "**Inference**", "Chains prompt engineering, model calls (API or local) and output parsing: user prompt → final answer"],
            ["**LLMOps pipeline**", "**Operations**", "Whole lifecycle: version control, CI/CD, monitoring for drift and **hallucinations**, **cost** (token usage)"],
          ],
        },
        {
          type: "table",
          caption: "Traditional ML vs LLMs (PDF pp. 1157–1159)",
          head: ["Parameter", "Traditional ML", "LLMs"],
          rows: [
            ["**Focus**", "**Data-centric**: improve quality, consistency, diversity", "**Knowledge-centric**: broad understanding of language and the world"],
            ["**Data type**", "Mostly structured after processing", "**Unstructured** text with no schema: hard to organise, search and parse"],
            ["**Scale**", "Smaller, task-specific datasets", "Vast, diverse corpora"],
            ["**Diversity of data**", "Same data through all stages", "**Different datasets per stage** → separate pipelines"],
            ["**Feedback**", "Considered, less central", "Constantly updated after deployment: **RLHF** (human evaluation) and user interaction logs"],
            ["**Quality, traceability, freshness**", "Tolerant; manual traceability via the registry", "**Curation critical**; for RAG track **which document produced which answer**; RAG needs **up-to-the-minute** data (news, policies)"],
          ],
        },
        {
          type: "callout",
          kind: "idea",
          title: "In plain words",
          text: "Classical ML learns from **tables**; an LLM learns from **libraries**. And a RAG chatbot is like a student allowed to bring **today's notes** into the exam, so the notes must be clean, current and traceable.",
        },
      ],
    },
    {
      id: "types",
      heading: "Lesson 2: Four types of LLM pipeline",
      slides: "1160–1183",
      blocks: [
        {
          type: "p",
          text: "**Pipeline vs stage (PDF p. 1161).** A **pipeline** is a multi-stage funnel toward a goal with its **own data, orchestration, tools and SLAs**, able to run independently. A **stage** is a milestone inside one pipeline. **Stages of LLM training (PDF p. 1162):** data preparation (collect, clean, tokenise) → **pre-training** (most resource-intensive: grammar, semantic relationships, world knowledge) → **fine-tuning** (adapt to customer support, document review…) → **evaluation** (accuracy, bias, reliability) → **deployment**.",
        },
        {
          type: "table",
          caption: "The four pipelines (PDF p. 1183 summary)",
          head: ["Pipeline", "Purpose", "Example data"],
          rows: [
            ["**Pre-training**", "Ingest and process large-scale raw text: learn grammar, syntax, context, facts, reasoning", "Wikipedia, Common Crawl, BooksCorpus"],
            ["**Fine-tuning**", "Curate domain-specific or instruction data", "Domain adaptation, ChatGPT-style instruction tuning"],
            ["**RAG**", "Combine external knowledge with the LLM at answer time", "Enterprise Q&A, documentation assistants"],
            ["**Evaluation & feedback**", "Continuous evaluation, RLHF, preference tuning", "OpenAI's reward modelling, human/AI feedback loops"],
          ],
        },
        {
          type: "p",
          text: "**Pre-training refresh (PDF p. 1165):** CI/CD can retrain when **new information** appears, **user feedback** shows weaknesses, or **performance drops** (e.g. a finance assistant retrained on current stock data).",
        },
        {
          type: "table",
          caption: "Fine-tuning in three steps (PDF pp. 1166–1169)",
          head: ["Step", "Key points"],
          rows: [
            ["**1. Choose the pre-trained model**", "It sets the limits of what tuning can do; bigger = better reasoning but costlier; a smaller model fine-tuned well often wins on narrow tasks"],
            ["**2. Tune parameters and hyperparameters**", "**Learning rate** too high overwrites pre-trained knowledge, too low changes nothing; **batch size** trades stability, memory and convergence"],
            ["**3. Prevent overfitting**", "Strong validation but brittle in production → **dropout**, **weight decay**, **early stopping**"],
          ],
        },
        {
          type: "p",
          text: "Fine-tuning gives a **generalist** foundation model **preferences** for terminology, structure and decision boundaries in a domain (clinical notes, legal analysis, risk assessment), using **transfer learning** on a small, curated dataset.",
        },
        {
          type: "table",
          caption: "Evaluation & feedback pipeline (PDF pp. 1170–1177): “with power comes responsibility”",
          head: ["Step", "What"],
          rows: [
            ["**1. Define metrics**", "Performance (**perplexity, BLEU, ROUGE**), **fairness & bias**, **robustness & safety** against adversarial inputs"],
            ["**2. Automate tests**", "Unit (small outputs), functional (scenarios), **load** (many queries)"],
            ["**3. Integrate tools**", "Deepchecks, Arize AI, OpenAI Evals, Hugging Face Evaluate; monitoring with Grafana and Prometheus"],
            ["**4. Deploy with confidence**", "**Feature flags** (gradual rollout) and **rollback** mechanisms"],
            ["**Best practices**", "**A/B tests** (fast vs detailed chatbot), **real-time user feedback**, monitor logs for **drift** and anomalous behaviour"],
          ],
        },
        {
          type: "callout",
          kind: "formula",
          title: "RAG: Retrieval-Augmented Generation (PDF pp. 1178–1182)",
          text: "Augment the LLM with **your own business data** so answers are current and specific. Two pipelines:\n1. **Recurring ingestion:** ingest documents → pre-process (**split text into chunks** that fit the embedding model) → **generate embeddings** (high-dimensional vectors) → **store** in a **vector database**.\n2. **Inference:** embed the user **query** → find the most similar stored vectors → the **LLM** writes an answer from the query + retrieved context.",
        },
        {
          type: "p",
          text: "```flow\nDocuments -> Chunk -> Embed -> Vector DB\nUser question -> Embed query -> Similarity search in Vector DB -> Top chunks + question -> LLM -> Answer with sources\n```",
        },
      ],
    },
    {
      id: "components",
      heading: "Lesson 3: Core components of an LLM data pipeline",
      slides: "1184–1218",
      blocks: [
        {
          type: "table",
          caption: "Data sourcing (PDF pp. 1186–1194)",
          head: ["Source", "Strength", "Caution"],
          rows: [
            ["**Public datasets**", "Diversity and scale", "Quality, relevance, inherent bias"],
            ["**Domain-specific datasets**", "Industry jargon and nuance (medical, legal, finance)", "Curation effort"],
            ["**User-generated content**", "Varied styles, constantly updated", "Noise, toxicity"],
            ["**Licensed corpora**", "Legal, high-quality books/articles", "**Cost** (fees, subscriptions)"],
            ["**Code repositories**", "Technical language, coding help", "Respect **licences** and privacy"],
            ["**Synthesised data**", "When real data is scarce, sensitive or costly", "Check quality and relevance"],
          ],
        },
        {
          type: "table",
          caption: "Cleaning & filtering (PDF pp. 1195–1203)",
          head: ["Step", "Why", "Techniques"],
          rows: [
            ["**Deduplication**", "Web crawls repeat pages (mirrors, reposts, boilerplate); duplicates waste compute and cause memorisation/leakage", "**Exact** (hashing: fast, misses near-duplicates) · **semantic** (embeddings: accurate, expensive) · **approximate** (**MinHash LSH**, Jaccard: balanced, for trillion-token data) · **suffix arrays** (repeated substrings)"],
            ["**Language detection**", "Wrong language → wrong answers", "Built-in token patterns, prompt engineering, external classifiers (**MediaPipe**, 110+ languages), perplexity-based (“binoculars”)"],
            ["**Copyright checks**", "Models can memorise and reproduce copyrighted text (e.g. a model reciting *Harry Potter*'s first line)", "Detection (CopyrightCatcher, DE-COP), fuzzy matching, copyright traps; mitigation: machine unlearning, temperature, real-time agent checks. Courts debate **fair use**"],
            ["**Toxicity filtering**", "Hateful/offensive web text becomes model behaviour; sources: imperfect data, randomness, no ground truth (hallucination)", "Classifiers (FastText, DeBERTa, Celadon), keyword blocklists, safety APIs (Perspective API, Azure Content Safety)"],
          ],
        },
        {
          type: "table",
          caption: "Normalisation and tokenisation (PDF pp. 1204–1206)",
          head: ["Step", "Examples"],
          rows: [
            ["**Normalisation** (standard format)", "Lowercasing; removing accents (café → cafe); expanding contractions (can't → cannot); handling punctuation; dates to ISO (2024-01-31); removing emojis/special characters"],
            ["**Word tokenisation**", "“Tokenization is important!” → [Tokenization, is, important, !]"],
            ["**Subword tokenisation**", "tokenization → [token, ##ization] (handles rare/new words)"],
            ["**Character tokenisation**", "[t, o, k, e, n, …]"],
          ],
        },
        {
          type: "p",
          text: "**Metadata tagging (PDF pp. 1207–1209).** Attach structured information to data and to every request (who, what, where, why: user, feature, app version, model provider, session ID) for **traceability and root-cause analysis**. Tags: **domain** (legal, medical), **language** (ISO codes like en-US), **quality** (high/medium/low/vetted: filters noise and reduces hallucinations), **version** (v1.0), plus source, **sensitivity** and timestamp. Methods: LLM-assisted auto-tagging, expert labelling, keyword/entity extraction (spaCy, NLTK), structure-aware formats (JSON-LD, DITA).",
        },
        {
          type: "table",
          caption: "Embeddings (PDF pp. 1210–1211)",
          head: ["Term", "Meaning"],
          rows: [
            ["**Embedding** (the vector)", "Numbers representing a token, sentence or image; similar meanings sit close together"],
            ["**Embedding layer** (component)", "The LLM's learnable **lookup table**: token ID → vector; trained with the whole model (self-supervised); then positional encoding → transformer blocks"],
            ["**Embedding model** (system)", "A separate network (small transformer, Word2Vec) whose only job is producing embeddings, e.g. for **semantic search**"],
          ],
        },
        {
          type: "table",
          caption: "Vector indexing (PDF pp. 1212–1213): Approximate Nearest Neighbour (ANN) search",
          head: ["Index", "How", "Trade-off"],
          rows: [
            ["**HNSW**", "Graph connecting similar vectors; fast traversal", "Very fast, popular"],
            ["**IVF** (inverted file)", "k-means clusters; search only the closest clusters", "Fewer comparisons"],
            ["**PQ** (product quantisation)", "Split vectors into sub-vectors, replace with centroids", "Saves memory, faster"],
            ["**Flat**", "Store raw vectors, compare with all", "Exact but slow (linear)"],
          ],
        },
        {
          type: "table",
          caption: "Context engineering (PDF pp. 1214–1215)",
          head: ["Component", "Idea"],
          rows: [
            ["**Role & intent conditioning**", "Tell the model who it is and why it's answering (persona) before giving details"],
            ["**Dynamic context assembly**", "Merge user history, environment variables and external data (APIs, DBs) just in time"],
            ["**Retrieval layer**", "Fetch only the most relevant pieces from a vector DB (Pinecone, Weaviate, FAISS)"],
            ["**Context compression**", "Context windows are limited (e.g. 128K tokens for GPT-4 Turbo): **summarise** old turns, **rank** by relevance, **hierarchical memory** (short/medium/long term)"],
          ],
        },
        {
          type: "p",
          text: "**Monitoring & feedback (PDF pp. 1216–1217).** **Observability** (logs, traces, latency, **token usage**), continuous **evaluation** (relevance, accuracy, safety, bias, often **LLM-as-a-judge**), **data tracking** (drift in queries, prompt templates, temperature). Loop: **monitor → evaluate → act** (automatic retraining/fine-tuning, or **human-in-the-loop** thumbs up/down) → **update** prompts or models → redeploy.",
        },
        {
          type: "callout",
          kind: "remember",
          title: "Memory hook: the order of the components",
          text: "“**S**ome **C**ats **N**ever **M**eet **E**very **V**isiting **C**at's **M**other”: **S**ourcing → **C**leaning → **N**ormalisation/tokenisation → **M**etadata → **E**mbeddings → **V**ector index → **C**ontext engineering → **M**onitoring.",
        },
        {
          type: "callout",
          kind: "exam",
          title: "Sure-shot topic 8: LLM data preprocessing, tokenization and embedding layers for effective multilingual processing",
          text: `**1. What the question is really asking.** Text arrives in **many languages** (and mixtures such as Hinglish). Explain the pipeline that makes it usable by an LLM: **clean and filter** (dedup, language detection, toxicity, copyright), **normalise**, **tokenise** (why **subword** suits many languages), **tag metadata** (language codes), and the **embedding layer** that turns token IDs into vectors. Then say what makes it work *well across languages*. Expect a **numerical** on token counts, vocabulary × dimension parameters, padding/truncation or a cleaning funnel.`,
        },
        {
          type: "table",
          caption: "2. Core concepts from the PDF",
          head: ["Concept", "What the PDF says", "PDF p."],
          rows: [
            ["Pipeline components", "Sourcing & ingestion → cleaning & filtering → normalisation & tokenisation → metadata tagging → embedding generation → vector indexing → context engineering → monitoring & feedback", "1185, 1218"],
            ["Data preparation stage", "Datasets are collected, cleaned and **tokenised into units the machine can read**", "1162"],
            ["Deduplication", "Exact (hashing), semantic (embeddings), approximate (**MinHash LSH, Jaccard**), suffix arrays; web data is mirrored and translated, so redundancy is systemic", "1196–1197"],
            ["Language detection", "Wrong language = reply in a language the user doesn't understand. **LLMs handle multiple languages by training on diverse multilingual datasets and shared linguistic patterns.** Methods: built-in, prompt engineering, external classifiers (110+ languages)", "1198"],
            ["Copyright and toxicity", "Detect verbatim reproduction; classifier, blocklist and safety-API filtering", "1199–1203"],
            ["Normalisation", "Standard, consistent format: lowercasing, **removing accents and diacritics**, expanding contractions, handling punctuation", "1205–1206"],
            ["Tokenisation", "Word (\"Tokenization is important!\" → 4 tokens), **subword** (\"tokenization\" → [\"token\", \"##ization\"], useful for **complex morphology and out-of-vocabulary words**), character (12 tokens)", "1204"],
            ["Metadata tagging", "Domain, **language (ISO codes such as en-US, fr-FR) to ensure accurate tokenisation and multilingual capability**, quality, version, source, sensitivity, timestamp", "1207–1209"],
            ["Embedding layer", "Converts token IDs to high-dimensional vectors; **a lookup table / weight matrix**: the row for each token ID is its vector; fully learnable; then **positional encoding**; similar tokens end up close together", "1210–1211"],
            ["Vector index", "ANN indexes: HNSW, IVF, PQ, flat", "1212–1213"],
            ["Context window", "Limited (e.g. 128K tokens); summarisation, vector ranking, hierarchical memory", "1215"],
          ],
        },
        {
          type: "p",
          text: "**3. Step-by-step pipeline (draw this).**\n```flow\nMultilingual sources: web, documents, chats -> Language detection and ISO tag -> Deduplicate: exact and MinHash -> Filter: toxicity, copyright, PII -> Normalise per language -> Subword tokenizer with shared vocabulary -> Token IDs -> Embedding layer: lookup row per ID -> Positional encoding -> Transformer blocks\nToken IDs -> Embedding model -> Vector index for RAG\n```\n1. **Detect and tag the language** of every document (ISO code); use the tag to route, balance and evaluate per language (PDF pp. 1198, 1208).\n2. **Deduplicate** across languages and mirrors (PDF p. 1197). **Filter** toxic and copyrighted content (PDF pp. 1199–1203).\n3. **Normalise carefully:** lowercasing and punctuation handling are safe. **Removing diacritics** (PDF p. 1206) can change meaning in some languages, so apply it per language, not blindly (exam reasoning).\n4. **Tokenise with subwords** trained on a **multilingual corpus**: one shared vocabulary handles rich morphology and unseen words in every language (PDF p. 1204).\n5. **Embedding layer:** each token ID selects one row of the learnable weight matrix (vocabulary × dimension); add positional encoding; training places semantically similar tokens, including across languages, close together (PDF pp. 1210–1211).\n6. For RAG, an **embedding model** creates document vectors stored in a vector index (PDF pp. 1180, 1212–1213).",
        },
        {
          type: "callout",
          kind: "example",
          title: "4. Applied: a bank's support assistant in English, Hindi and Tamil",
          text: "- Chats are **language-tagged** (en-IN, hi-IN, ta-IN), and code-mixed \"Hinglish\" is detected as such.\n- Near-duplicate FAQ translations are removed with MinHash.\n- PII is masked (L15 pseudonymisation).\n- A **shared subword vocabulary** splits Hindi and Tamil words into reusable pieces instead of marking them unknown.\n- The embedding layer maps every piece to a vector, so \"balance\" and its Hindi equivalent can end up close together.\n- Per-language metadata lets you check quality **per language**, not just on average.\n\nNumbers: *T8-N1 to T8-N4*.",
        },
        {
          type: "table",
          caption: "5. Effect on multilingual quality, cost and scale",
          head: ["Choice", "Benefit", "Trade-off"],
          rows: [
            ["Subword tokenisation", "Handles morphology and out-of-vocabulary words in every language (PDF p. 1204)", "Some languages need more tokens per word → shorter effective context, higher cost (T8-N1)"],
            ["Larger shared vocabulary", "Fewer tokens per word for non-English text", "Embedding matrix = vocabulary × dimension grows (T8-N2)"],
            ["Language detection + ISO tags", "Correct routing, tokenisation and per-language evaluation (PDF pp. 1198, 1208)", "Misdetection of short or code-mixed text"],
            ["Normalisation", "Consistency, less variability (PDF p. 1205)", "Over-normalising (diacritics) can destroy meaning"],
            ["Deduplication", "No over-weighted mirrored content; less memorisation (PDF p. 1197)", "Semantic dedup is computationally expensive"],
            ["Learned embeddings", "Semantically similar tokens close together, contextual (PDF pp. 1210–1211)", "Need enough data per language"],
          ],
        },
        {
          type: "callout",
          kind: "exam",
          title: "6. Model answer outline (3 + 2 marks)",
          text: "**(a) 3 marks:** the pipeline diagram (1); preprocessing steps with the multilingual twist (language detection/tags, dedup, careful normalisation) (1); tokenisation types + why subword, with a token-count or vocabulary × dimension calculation (1).\n**(b) 2 marks:** the embedding layer as a lookup table/weight matrix with positional encoding (1); trade-offs: vocabulary size vs parameters, tokens per word vs context and cost (1).",
        },
        {
          type: "callout",
          kind: "remember",
          title: "7. Quick reference: open during the exam",
          text: "**Components** p. 1185 & summary p. 1218 · **data preparation** p. 1162 · **dedup** pp. 1196–1197 · **language detection** p. 1198 · **copyright** pp. 1199–1200 · **toxicity** pp. 1201–1203 · **tokenisation** p. 1204 · **normalisation** pp. 1205–1206 · **metadata (language ISO)** pp. 1207–1209 · **embeddings** pp. 1210–1211 · **vector index** pp. 1212–1213 · **context windows** p. 1215 · **batch preprocessing** pp. 1221–1222.\n🧮 **Numericals:** ✍️ Solved Questions → *T8-N1* (tokens per language, context), *T8-N2* (embedding parameters), *T8-N3* (padding/truncation), *T8-N4* (cleaning funnel), *QP Q8* (ratings → preference pairs).",
        },
      ],
    },
    {
      id: "arch",
      heading: "Lesson 4: The full architecture",
      slides: "1219–1226",
      blocks: [
        {
          type: "p",
          text: "```flow\nRaw text sources -> Ingestion -> Cleaning and filtering -> Tokenization -> Chunking -> Embedding generation -> Vector store\nUser query -> Retrieval and context assembly from Vector store -> LLM inference -> Response to user\nResponse to user -> Monitoring and logging -> Human review and labelling -> Back to Cleaning and filtering\n```",
        },
        {
          type: "table",
          caption: "Three parts (PDF pp. 1221–1226)",
          head: ["Part", "What it does"],
          rows: [
            ["**1. Batch preprocessing** (offline)", "Builds the RAG knowledge base from large static corpora: ingest (scrapers, connectors) → clean (noise, boilerplate, duplicates, sensitive content) → tokenise → **chunk** (e.g. 256 or 512 tokens **with overlap** to keep context) → embed → store in a vector DB (Pinecone, Weaviate, **pgvector**)"],
            ["**2. Real-time retrieval** (online)", "Embed the query → similarity search → assemble retrieved chunks + query into a prompt → LLM → answer"],
            ["**3. Feedback loop**", "Log interactions and thumbs up/down → humans review negative cases, correct and label → clean data re-enters the batch pipeline → new embeddings update the vector store (or fine-tune the model)"],
          ],
        },
      ],
    },
    {
      id: "consider",
      heading: "Lesson 5: Engineering considerations",
      slides: "1227–1233",
      blocks: [
        {
          type: "table",
          head: ["Factor", "Challenge", "Best practice"],
          rows: [
            ["**Scalability & performance**", "Huge compute, bottlenecks", "Distributed processing (**Spark** for preprocessing, **Ray** for distributed training/inference), GPUs, load balancing, cloud/edge"],
            ["**Data quality**", "Poor data → **hallucinations**, bias, unreliable output", "Automated pipelines, deduplication, bias and toxicity detection; **Delta Lake** for lineage and compliance"],
            ["**Observability**", "Drift, security holes, unpredictable behaviour", "Lineage incl. **data versions and embedding updates**; MLflow, Prometheus, W&B; alerts for drift, adversarial attacks, anomalies"],
            ["**Governance & privacy**", "Personal data and copyright", "Automate **PII redaction** and copyright checks inside the pipeline; governance framework"],
            ["**Vector DataOps**", "Stale or broken embeddings", "Efficient **embedding regeneration**, automatic index updates, vector-quality monitoring"],
            ["**Latency**", "Slow inference for real-time apps", "**Distillation**, **quantisation**, edge deployment"],
            ["**Cost**", "Expensive to run", "Optimise resources; plan and forecast with LLMOps expertise"],
          ],
        },
        {
          type: "callout",
          kind: "remember",
          title: "Memory hook",
          text: "“**S**mart **Q**ueries **O**ften **G**et **V**ery **L**ow **C**ost”: Scalability, Quality, Observability, Governance, Vector DataOps, Latency, Cost.",
        },
      ],
    },
    {
      id: "tools",
      heading: "Lesson 6: Tools and frameworks",
      slides: "1234–1239",
      blocks: [
        {
          type: "table",
          head: ["Category", "Tools"],
          rows: [
            ["**App development & orchestration**", "**LangChain** (connect LLMs to data, APIs, conversation state), **LlamaIndex** (private data for RAG), Haystack, Semantic Kernel (Microsoft), Dify"],
            ["**Agent frameworks**", "**AutoGen** (multi-agent conversations), **CrewAI** (role-playing agents), SuperAGI"],
            ["**Serving & inference**", "**vLLM** (high-throughput serving), **Ollama** (run models locally), OpenLLM"],
            ["**Fine-tuning**", "**Hugging Face Transformers**, Unsloth (faster, less memory), DeepSpeed (large-model optimisation)"],
            ["**Vector databases**", "Chroma, **Pinecone** (managed), Elasticsearch, **pgvector** (also Weaviate, FAISS, Milvus)"],
            ["**Data orchestration**", "Airflow, Prefect, Kubeflow Pipelines"],
            ["**Tracking & observability**", "MLflow, W&B, **LangFuse** (LLM app tracing/evaluation), **Arize** (drift and hallucinations; Phoenix)"],
            ["**Cloud**", "Databricks Lakehouse, **AWS Bedrock** (managed foundation models)"],
          ],
        },
        {
          type: "p",
          text: "**The emerging toolchain (PDF p. 1235):** **LLMs** (OpenAI, Anthropic, Cohere, PaLM 2, Dolly, MosaicML) → **AI memory** (proprietary data in vector stores: Pinecone, Chroma, Milvus, Vertex AI Matching Engine) → **orchestration** (LangChain, LlamaIndex) → **evaluation** (Arize, Phoenix).",
        },
      ],
    },
  ],

  recap: [
    {
      type: "callout",
      kind: "idea",
      title: "In one line",
      text: "LLMs need huge, clean, traceable text: source it, clean it (dedup, language, copyright, toxicity), tokenise, tag, embed and index it, assemble the right context at query time, and keep improving through feedback.",
    },
    {
      type: "list",
      items: [
        "**3 pipelines:** data (prepare text), LLM (prompt → answer), LLMOps (lifecycle, drift, hallucination, cost).",
        "**LLM vs ML data:** knowledge-centric, unstructured, vast, different data per stage, RLHF feedback, provenance + freshness for RAG.",
        "**4 pipeline types:** pre-training (Common Crawl), fine-tuning (choose model, hyperparameters, prevent overfitting), evaluation & feedback (metrics, automated tests, tools, feature flags, rollback), RAG.",
        "**RAG:** chunk → embed → vector DB; query → embed → similarity search → LLM with context.",
        "**Cleaning:** dedup (exact, semantic, MinHash LSH, suffix arrays), language detection, copyright checks, toxicity filtering.",
        "**Tokenisation:** word / subword / character; normalisation (lowercase, accents, contractions, ISO dates).",
        "**Metadata:** domain, language, quality, version, source, sensitivity, timestamp.",
        "**Vector indexes:** HNSW, IVF, PQ, flat (ANN search).",
        "**Context engineering:** role conditioning, dynamic assembly, retrieval, compression.",
        "**Considerations:** scalability, quality, observability, governance (PII redaction), vector DataOps, latency (distil, quantise), cost.",
        "**Tools:** LangChain, LlamaIndex, vLLM, Ollama, Hugging Face, Pinecone, pgvector, LangFuse, Arize, Bedrock.",
      ],
    },
    {
      type: "callout",
      kind: "exam",
      title: "Exam hook",
      text: "Likely 5-markers: design a RAG pipeline with a diagram · LLM vs traditional ML data pipelines · data cleaning for LLM training (dedup, toxicity, copyright) · engineering considerations for a production LLM system.",
    },
  ],

  glossary: [
    ["LLM", "Large Language Model", "Model trained on vast text to predict the next token"],
    ["LLMOps", "LLM Operations", "Managing the LLM lifecycle: versions, CI/CD, monitoring, cost"],
    ["Hallucination", "—", "Confident but false or nonsensical output"],
    ["RAG", "Retrieval-Augmented Generation", "Answering with documents retrieved from your own data"],
    ["RLHF", "Reinforcement Learning from Human Feedback", "Refining a model with human preference judgements"],
    ["Pre-training / fine-tuning", "—", "Learning language from huge corpora / adapting to a domain or task"],
    ["Foundation model", "—", "Large general-purpose pre-trained model"],
    ["Perplexity / BLEU / ROUGE", "—", "Language-model and text-overlap quality metrics"],
    ["Feature flag", "—", "Switch for gradually rolling out a change"],
    ["Common Crawl", "—", "Large public web-crawl dataset"],
    ["Deduplication", "—", "Removing repeated documents"],
    ["MinHash LSH", "Locality-Sensitive Hashing", "Probabilistic near-duplicate detection"],
    ["Jaccard similarity", "—", "Overlap of two sets divided by their union"],
    ["Toxicity filtering", "—", "Removing offensive or hateful content"],
    ["Fair use", "—", "Legal doctrine on permitted use of copyrighted material"],
    ["Machine unlearning", "—", "Removing the influence of specific training data"],
    ["Tokenisation (word / subword / character)", "—", "Splitting text into tokens at different granularity"],
    ["Normalisation", "—", "Converting text to a standard form"],
    ["PII", "Personally Identifiable Information", "Data that identifies a person; redact before use"],
    ["Embedding / embedding layer / embedding model", "—", "Vector / LLM lookup table / separate model producing vectors"],
    ["Chunking", "—", "Splitting documents into pieces (e.g. 512 tokens) with overlap"],
    ["Vector database", "—", "Store optimised for similarity search over embeddings"],
    ["ANN", "Approximate Nearest Neighbour", "Fast, approximately correct similarity search"],
    ["HNSW / IVF / PQ", "Hierarchical Navigable Small World / Inverted File / Product Quantization", "Vector index types"],
    ["Context window", "—", "Maximum tokens the model can consider at once"],
    ["Context engineering", "—", "Designing what information goes into the prompt"],
    ["LLM-as-a-judge", "—", "Using an LLM to grade another model's outputs"],
    ["HITL", "Human-in-the-loop", "Humans review and correct outputs"],
    ["Distillation / quantisation", "—", "Smaller student model / lower-precision weights to cut latency and cost"],
    ["LangChain / LlamaIndex", "—", "Frameworks connecting LLMs to data and tools"],
    ["vLLM / Ollama", "—", "Fast LLM serving / running LLMs locally"],
    ["pgvector", "—", "Vector search extension for PostgreSQL"],
  ],

  examTips: [
    "For RAG questions, draw **both** pipelines (ingestion and query) and name a vector DB, an embedding model and an orchestration framework.",
    "For LLM vs ML data, use the six parameters: focus, data type, scale, diversity, feedback, quality/traceability/freshness.",
    "For data cleaning, give the four steps with one technique each: dedup (MinHash LSH), language detection (classifier), copyright (fuzzy match), toxicity (classifier/blocklist).",
    "Mention the feedback loop (monitor → evaluate → act → update) and governance (PII redaction) to score the last marks.",
  ],

  problems: [
    {
      title: "🎯 T8-N1 · Tokens per language and the context window",
      marks: 5,
      question: `A multilingual corpus has 200 million English words and 50 million Hindi words. The subword tokenizer produces on average 1.3 tokens per English word and 2.6 tokens per Hindi word. The model's context window is 4,096 tokens.
(a) Compute the token count per language and in total, and how many words of each language fit in one context window. Also tokenise "Tokenization is important!" at word level and "tokenization" at subword and character level as in the PDF. (3)
(b) What does this imply for multilingual cost and quality, and how can preprocessing help? (2)`,
      solution: `### (a)
English tokens = 200 M × 1.3 = **260 M**; Hindi = 50 M × 2.6 = **130 M**; total **390 M** tokens.
Words per 4,096-token window: English 4,096 ÷ 1.3 ≈ **3,151**; Hindi 4,096 ÷ 2.6 ≈ **1,575**. Half as much Hindi text fits.
PDF examples (p. 1204):
- word level: ["Tokenization", "is", "important", "!"] → **4** tokens;
- subword: ["token", "##ization"] → **2**;
- character: t-o-k-e-n-i-z-a-t-i-o-n → **12**.
### (b)
Languages that split into more tokens cost more per word (compute, API cost) and fit less context. Remedies:
- train the subword vocabulary on a **balanced multilingual corpus**, so common Hindi pieces become single tokens;
- tag the language (ISO codes) to monitor tokens per word per language (PDF p. 1208);
- summarise or rank context to fit the window (PDF p. 1215).
*(Token ratios are given data; the PDF gives the tokenisation types.)*`,
    },
    {
      title: "🎯 T8-N2 · Embedding-layer parameters: vocabulary × dimension",
      marks: 5,
      question: `An LLM uses 4,096-dimensional embeddings. Compare (i) an English-focused vocabulary of 32,000 tokens and (ii) a multilingual vocabulary of 250,000 tokens.
(a) Compute the embedding-layer parameters and memory at 2 bytes per parameter (fp16). (3)
(b) Explain how the embedding layer works and the trade-off of the larger vocabulary. (2)`,
      solution: `### (a)
The embedding layer is a **lookup table / weight matrix** with **one row per token ID** (PDF p. 1211), so parameters = vocabulary × dimension.
- (i) 32,000 × 4,096 = **131,072,000 ≈ 131 M** → × 2 B = **0.26 GB**
- (ii) 250,000 × 4,096 = **1,024,000,000 ≈ 1.02 B** → × 2 B = **2.05 GB** (about 7.8× larger)
### (b)
A token ID selects its row: the initial embedding vector. Positional encoding is added and the vectors go to the transformer blocks; the matrix is learned with the rest of the model so that similar tokens end up close together (PDF pp. 1210–1211).
**Trade-off:** a larger multilingual vocabulary splits non-English words into fewer tokens (shorter sequences, better coverage), but adds many parameters and memory, and rare-language rows get less training.
*(Parameter count = rows × columns of the PDF's lookup table: exam method.)*`,
    },
    {
      title: "🎯 T8-N3 · Padding and truncation in a batch",
      marks: 5,
      question: `A batch has 4 tokenised sequences of lengths 120, 300, 512 and 800; the maximum sequence length is 512.
(a) How many tokens are lost to truncation? How many padding tokens are added, and what share of the batch's slots is padding? (3)
(b) Suggest two ways to reduce waste and information loss. (2)`,
      solution: `> ⚠️ **Padding/truncation is not in the PDF**; it mentions limited context windows and compression (p. 1215). Exam method.
### (a)
Truncation: 800 → 512, losing **288** tokens.
Padding to 512: (512 − 120) + (512 − 300) + 0 + 0 = 392 + 212 = **604** pad tokens.
Slots = 4 × 512 = 2,048 → padding share = 604 ÷ 2,048 = **29.5%** (real tokens 1,444).
### (b)
- **Group sequences of similar length** into a batch, so less padding is needed.
- **Split long documents** into chunks (text splitting, PDF p. 1179), or summarise them instead of cutting the end (PDF p. 1215).
- Because tokens per word differ by language, check how often each language is truncated using the language tags.`,
    },
    {
      title: "🎯 T8-N4 · Cleaning funnel for a multilingual corpus",
      marks: 5,
      question: `10 million crawled documents pass through: exact dedup (removes 12%), MinHash near-dedup (removes 8% of what remains), language filter (keeps 85%, the 5 target languages) and a toxicity filter (removes 3%).
(a) How many documents remain after each step and at the end? What fraction is kept? (3)
(b) Why is each step needed for a multilingual LLM? (2)`,
      solution: `### (a)
| Step | Documents left |
|---|---|
| Start | 10,000,000 |
| Exact dedup (× 0.88) | 8,800,000 |
| Near dedup (× 0.92) | 8,096,000 |
| Language filter (× 0.85) | 6,881,600 |
| Toxicity filter (× 0.97) | **6,675,152** |
Kept ≈ **66.8%**.
### (b)
- **Exact + MinHash dedup:** mirrored and translated pages repeat systemically. MinHash/Jaccard balances accuracy and compute at scale (PDF pp. 1196–1197).
- **Language detection:** keeps the target languages and tags them; the wrong language degrades the user experience (PDF p. 1198).
- **Toxicity filter:** scraped data contains toxic content the model would learn (PDF pp. 1201–1203).`,
    },
    {
      title: "📌 QP Q8 · Telecom support assistant: ratings, preference pairs, cleaning and pipeline choice",
      marks: 5,
      qp: 8,
      pyq: "EC-3 question paper (past week), Q8",
      question: `A telecom company wants to fine-tune an LLM support assistant using 400,000 logged conversations. 4% received a thumbs-up/down rating; 70% of ratings were positive. Only 900 distinct prompts have both a positive and a negative response. Tariff plans change every month.
(a) Compute the rated conversations, positives and negatives, and the number of preference pairs available for DPO. Explain two biases in using ratings as labels and how you would clean/filter the logs (PII, outdated tariff information, duplicates) before fine-tuning. How would you split the data for evaluation? (3)
(b) Compare a pre-training/continued pre-training pipeline, a fine-tuning pipeline and retrieval-augmented generation for keeping tariff information current, and recommend a combination. (2)`,
      solution: `### (a) Counts
Rated = 4% × 400,000 = **16,000**; positive = 70% × 16,000 = **11,200**; negative = **4,800**.
A DPO preference pair needs the **same prompt** with a chosen and a rejected response, so **900 pairs** (not 4,800).
> ⚠️ DPO is **not in the PDF**; it lists *RLHF, preference tuning* in the evaluation & feedback pipeline (p. 1183) and thumbs up/down feedback (p. 1217).

**Two biases**
1. **Selection/self-selection bias:** only 4% rate, and people with very good or very bad experiences rate more, so labels don't represent typical conversations (selection bias, PDF pp. 582–583; reporting bias, p. 580).
2. **Feedback-loop / labelling bias:** ratings judge the *current* assistant's answers and the user's mood (e.g. annoyed at the tariff itself), not correctness (*not a result of a feedback loop*, PDF p. 559; labelling bias, p. 579).

**Cleaning**
- **PII:** detect and mask or pseudonymise phone numbers, names and account IDs (L15 pseudonymisation, PDF pp. 1285–1286).
- **Outdated tariffs:** tag every conversation with its **timestamp/version** (metadata, PDF p. 1208); drop or relabel answers that quote superseded plans.
- **Duplicates:** exact and near-duplicate removal (PDF p. 1197).
- Toxicity filter (PDF p. 1203).

**Split**
- **By time**: train on older months, evaluate on the latest month, so the evaluation reflects new tariffs.
- **By customer/prompt**, so the same customer or near-duplicate prompt isn't in both sets (leakage, PDF p. 349).
- Keep a held-out set of prompts for automated evaluation (PDF pp. 1171–1172).
### (b)
| Pipeline | What it does (PDF) | For monthly tariffs |
|---|---|---|
| Pre-training / continued pre-training | Learns general language from large corpora; can be retrained when new information arrives (pp. 1164–1165) | Far too costly to repeat every month; facts still go stale |
| Fine-tuning | Adapts a pre-trained model to a domain/task with curated data (pp. 1166–1168) | Good for tone, procedure, policy; facts baked in go stale monthly |
| RAG | Retrieves current documents at query time from a vector DB (pp. 1178–1182) | **Best**: update the tariff documents and re-index; no retraining |

**Recommendation:** **RAG over the current tariff catalogue** (re-indexed every month) + **fine-tuning** (SFT, plus preference tuning on the 900 pairs) for style and support procedure. No continued pre-training. Add the **evaluation & feedback pipeline** for ongoing quality checks (PDF pp. 1170–1177).`,
    },
  ],

  theory: [
    {
      title: "Designing a RAG pipeline",
      marks: 5,
      question: "A company wants an internal chatbot that answers employees' questions about HR policies, which change every quarter. Design a RAG-based data pipeline with a diagram, explaining each component and how answers stay current and traceable.",
      solution: `
### What the examiner wants
Both pipelines (offline ingestion and online inference), each component's role, freshness, provenance, and a feedback loop.

### Model answer
**Why RAG:** the base LLM doesn't know company policies and its training data goes stale. RAG **augments the LLM with business data at answer time** (PDF p. 1178).

\`\`\`flow
HR policy PDFs + intranet pages -> Ingest -> Clean: dedup, remove boilerplate, redact PII -> Chunk 512 tokens with overlap -> Embed -> Vector DB with metadata: doc, version, date
Employee question -> Embed query -> Similarity search: top chunks -> Context assembly: role + chunks + question -> LLM -> Answer with cited policy sections
Answer -> Thumbs up/down + logs -> Human review -> Fix documents or tags -> Re-embed
\`\`\`

**Components:**
1. **Ingestion:** connectors pull policy documents; re-run whenever HR publishes a new version (**freshness**).
2. **Cleaning:** deduplicate old copies, strip headers/footers, **redact PII** (PDF pp. 1195–1197, 1232).
3. **Tokenise and chunk:** split into ~256–512-token chunks with overlap so each fits the embedding model (PDF p. 1222).
4. **Metadata tagging:** domain = HR, version = 2025-Q3, effective date, sensitivity (PDF p. 1208), so retrieval can filter to the **current** version.
5. **Embeddings + vector index:** vectors stored in a vector DB (Pinecone, pgvector) with an ANN index such as **HNSW** (PDF p. 1213).
6. **Context engineering:** persona (“You are the HR assistant”), retrieved chunks, conversation summary to fit the context window (PDF pp. 1214–1215).
7. **LLM inference:** answers only from the provided context and **cites the source document**, giving **traceability** (PDF p. 1159).
8. **Monitoring & feedback:** log queries, latency and token cost; LLM-as-a-judge and user ratings; human review fixes bad answers (PDF pp. 1216–1217, 1225–1226).

**Tools:** LlamaIndex or LangChain, an embedding model, Pinecone/pgvector, Airflow for re-ingestion, LangFuse/Arize for observability.`,
    },
    {
      title: "Why LLM data pipelines differ from classical ML pipelines",
      marks: 5,
      question: "Explain how data pipelines for LLMs differ from those for traditional ML models, and distinguish the LLM data pipeline, LLM pipeline and LLMOps pipeline.",
      solution: `
### Model answer
| Parameter | Traditional ML | LLMs |
|---|---|---|
| Focus | Data-centric (quality, consistency) | **Knowledge-centric**: broad understanding of language and the world |
| Data type | Mostly structured | **Unstructured** text, no schema |
| Scale | Task-specific, smaller | Vast, diverse corpora (Common Crawl, Wikipedia) |
| Data per stage | Same data throughout | **Different datasets** for pre-training, fine-tuning, RAG, evaluation → separate pipelines |
| Feedback | Secondary | Continuous: **RLHF**, user-interaction logs |
| Quality, traceability, freshness | Tolerant | Curation critical; **provenance** of each RAG answer; **up-to-the-minute** data |

**Three pipelines (PDF p. 1156):**
- **LLM data pipeline** (data-centric): cleaning, tokenisation, embeddings, ready for training or RAG.
- **LLM pipeline** (inference-centric): prompt engineering → model call → output parsing.
- **LLMOps pipeline** (operations-centric): version control, CI/CD, monitoring drift and **hallucinations**, **token-cost** optimisation.

\`\`\`flow
LLM data pipeline: clean, tokenize, embed -> LLM pipeline: prompt, call model, parse -> LLMOps: version, deploy, monitor, cost
\`\`\`

**Example:** a bank's credit model uses one structured table through all stages, while its customer-service LLM needs web text for pre-training, curated banking dialogues for fine-tuning, fresh policy documents for RAG, and human ratings for RLHF.`,
    },
    {
      title: "Cleaning and preparing text for LLM training",
      marks: 5,
      question: "Describe the data cleaning, filtering, normalisation and tokenisation steps needed before training an LLM on web-scraped text, with techniques for each.",
      solution: `
### Model answer
Poor data leads to **inaccuracy, bias, incoherence and hallucinations** (PDF pp. 1195, 1230).

| Step | Problem | Techniques |
|---|---|---|
| **Deduplication** | Mirrors, reposts, boilerplate repeat everywhere; wastes compute, causes memorisation | Exact hashing · semantic (embeddings) · **MinHash LSH + Jaccard** (scales to trillions of tokens) · suffix arrays |
| **Language detection** | Wrong-language data or replies | Classifiers (MediaPipe, 110+ languages), prompt-based, perplexity-based |
| **Copyright checks** | Model may memorise and reproduce books or news | CopyrightCatcher, DE-COP, fuzzy matching, copyright traps; machine unlearning |
| **Toxicity filtering** | Hateful content becomes model behaviour | Classifiers (FastText, DeBERTa), blocklists, Perspective API / Azure Content Safety |
| **PII redaction** | Privacy law | Automated detection and masking (PDF p. 1232) |
| **Normalisation** | Inconsistent forms | Lowercase, strip accents, expand contractions, ISO dates, remove special characters |
| **Tokenisation** | Model needs units | Word, **subword** (token + ##ization, handles rare words), character |
| **Metadata tagging** | Traceability and filtering | Domain, language, quality, version, source, sensitivity |

\`\`\`flow
Web crawl -> Dedup: MinHash LSH -> Language filter -> Copyright and toxicity filters -> PII redaction -> Normalize -> Tokenize -> Tag metadata -> Training corpus v1.0
\`\`\`

At scale this runs on **Spark** or **Ray**, with **Delta Lake** for versioning and lineage (PDF pp. 1229–1230).`,
    },
    {
      title: "Engineering considerations for production LLM systems",
      marks: 5,
      question: "What engineering considerations must be addressed when running LLM data pipelines in production? Suggest techniques and tools for each.",
      solution: `
### Model answer
| Consideration | Risk | Techniques / tools |
|---|---|---|
| **Scalability & performance** | Massive compute, bottlenecks | Spark for preprocessing, **Ray** for distributed training/inference, GPUs, load balancing |
| **Data quality** | Hallucinations, bias | Automated cleaning, dedup, bias/toxicity detection; **Delta Lake** lineage |
| **Observability** | Drift, attacks, anomalies | Track data and **embedding versions**; MLflow, Prometheus, W&B, LangFuse, Arize; alerts |
| **Governance & privacy** | PII, copyright | Automated **PII redaction** and copyright checks in the pipeline |
| **Vector DataOps** | Stale embeddings | Regenerate embeddings, auto-update indexes, monitor vector quality |
| **Latency** | Slow real-time answers | **Distillation**, **quantisation**, edge deployment, vLLM serving |
| **Cost** | Token and GPU bills | Resource optimisation, caching, smaller fine-tuned models, forecasting |

\`\`\`flow
Ingest at scale: Spark -> Quality and PII gates -> Versioned embeddings -> Low-latency serving: vLLM, quantized -> Observability: drift, cost, hallucinations -> Feedback and retrain
\`\`\`

**Evaluation and deployment safety (PDF pp. 1171–1174):** automated unit, functional and load tests; metrics (perplexity, BLEU, ROUGE, bias, safety); **feature flags** for gradual rollout and **rollback**; A/B tests and user feedback after release.`,
    },
    {
      title: "🎯 Topic 8 model answer: preprocessing, tokenisation and embeddings for multilingual LLMs",
      marks: 5,
      question: "Explain how LLM data preprocessing, tokenization and embedding layers can be designed to support effective multilingual processing.",
      solution: `### What the examiner wants
A pipeline diagram, each stage with its multilingual twist, tokenisation types and why subword, how the embedding layer works, and the trade-offs.
### Model answer
\`\`\`flow
Multilingual text -> Language detection and ISO tags -> Deduplicate -> Filter toxicity, copyright, PII -> Normalise per language -> Subword tokenizer -> Token IDs -> Embedding layer and positional encoding -> Transformer
\`\`\`

**Preprocessing.**
- **Language detection** (PDF p. 1198): LLMs handle multiple languages by training on diverse multilingual datasets and shared linguistic patterns. Detection uses built-in ability, prompts or external classifiers (110+ languages).
- **Language metadata:** ISO codes (en-US, fr-FR) ensure accurate tokenisation and multilingual capability (PDF p. 1208).
- **Deduplication** with exact hashing or MinHash/Jaccard, since translated and mirrored pages repeat (PDF pp. 1196–1197).
- **Toxicity and copyright filtering** (PDF pp. 1199–1203).
- **Normalisation:** lowercasing, accents/diacritics, contractions, punctuation (PDF pp. 1205–1206). Apply it **per language**, since stripping diacritics can change meaning.

**Tokenisation** (PDF p. 1204): word ("Tokenization is important!" → 4 tokens), **subword** ("tokenization" → ["token", "##ization"]), character (12 tokens). **Subword** suits multilingual text: it handles complex morphology and out-of-vocabulary words, and one shared vocabulary covers all languages. Languages with more tokens per word cost more and fit less in the context window: 1.3 vs 2.6 tokens/word gives about 3,151 vs 1,575 words per 4,096-token window.

**Embedding layer** (PDF pp. 1210–1211): a **lookup table / weight matrix**; each token ID selects its row as the initial vector, then positional encoding is applied and the vectors pass to the transformer blocks. It is learned with the model, so semantically similar tokens move close together. Size = vocabulary × dimension: 250,000 × 4,096 ≈ 1.02 B parameters vs 131 M for a 32,000-token vocabulary.

**Trade-offs.** Bigger vocabulary → fewer tokens per word but more parameters; aggressive normalisation → consistency but lost meaning; semantic dedup → better quality but expensive.`,
    },
  ],

  quiz: [
    { q: "Which pipeline chains prompt engineering, model calls and output parsing?", options: ["LLM data pipeline", "LLM pipeline", "LLMOps pipeline", "Pre-training pipeline"], answer: 1, why: "Inference-centric (PDF p. 1156)." },
    { q: "Compared with traditional ML, LLM data is mostly:", options: ["Structured", "Unstructured", "Numeric only", "Small"], answer: 1, why: "PDF p. 1157." },
    { q: "Wikipedia and Common Crawl are typical data for which pipeline?", options: ["Fine-tuning", "Pre-training", "Evaluation", "RAG queries"], answer: 1, why: "PDF p. 1183." },
    { q: "A learning rate that is too high during fine-tuning can:", options: ["Overwrite useful pre-trained knowledge", "Do nothing", "Reduce cost", "Remove toxicity"], answer: 0, why: "PDF p. 1168." },
    { q: "BLEU, ROUGE and perplexity are used in which pipeline step?", options: ["Deduplication", "Evaluation metrics", "Tokenisation", "Chunking"], answer: 1, why: "PDF p. 1171." },
    { q: "In RAG, documents are split into chunks mainly to:", options: ["Fit the embedding model and retrieve precise pieces", "Encrypt them", "Remove duplicates", "Translate them"], answer: 0, why: "PDF pp. 1179, 1222." },
    { q: "Which deduplication technique balances accuracy and cost for trillion-token datasets?", options: ["Exact hashing", "Semantic embeddings", "MinHash LSH approximate matching", "Manual review"], answer: 2, why: "PDF p. 1197." },
    { q: "Splitting “tokenization” into [token, ##ization] is:", options: ["Word tokenisation", "Subword tokenisation", "Character tokenisation", "Normalisation"], answer: 1, why: "PDF p. 1204." },
    { q: "Converting “31st January 2024” to 2024-01-31 is part of:", options: ["Tokenisation", "Normalisation", "Embedding", "Indexing"], answer: 1, why: "PDF p. 1206." },
    { q: "Which vector index groups vectors into k-means clusters and searches only the closest ones?", options: ["HNSW", "IVF", "Flat", "PQ"], answer: 1, why: "PDF p. 1213." },
    { q: "Summarising old turns and ranking text to fit the context window is:", options: ["Context compression", "Toxicity filtering", "Pre-training", "Quantisation"], answer: 0, why: "PDF p. 1215." },
    { q: "Which technique reduces LLM inference latency?", options: ["Deduplication", "Quantisation", "Chunk overlap", "Language detection"], answer: 1, why: "PDF p. 1233." },
    { q: "Which tool is for running LLMs locally?", options: ["Pinecone", "Ollama", "LangFuse", "Arize"], answer: 1, why: "PDF p. 1237." },
    { topic: "Topic 8", type: "num", q: "Vocabulary 250,000, embedding dimension 4,096. Embedding-layer parameters (in millions)?", answer: 1024, tol: 0.5, why: "250,000 × 4,096 = 1,024,000,000." },
    { topic: "Topic 8", type: "num", q: "Hindi 2.6 tokens/word, context 4,096 tokens. Words per window (round down)?", answer: 1575, tol: 0.5, why: "4,096/2.6 = 1,575.4." },
    { topic: "Topic 8", q: "Which tokenisation best handles complex morphology and out-of-vocabulary words?", options: ["Word", "Subword", "Character only", "None"], answer: 1, why: "PDF p. 1204.", wrong: ["Unknown words break it.", null, "Very long sequences.", "No."] },
    { topic: "Topic 8", type: "num", q: "QP Q8: 400,000 conversations, 4% rated, 70% positive. Negative ratings?", answer: 4800, tol: 0.5, why: "16,000 × 0.3." },
  ],
};
