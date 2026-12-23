/**
 * Publications, Preprints & Doctoral Thesis
 *
 * HOW TO ADD A PUBLICATION:
 * Add a new object at the TOP of the array.
 * Supported `type` values: "journal" | "conference" | "preprint" | "thesis"
 */
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.publications = [
  {
    id: "masood2026unifying",
    title:
      "Unifying Disjoint Phenotypic Contexts: A Multimodal Soft Contrastive Approach to Identify DILI Activity Cliffs",
    authors: [
      "Muhammad Arslan Masood",
      "Tianyu Cui",
      "Markus Heinonen",
      "Samuel Kaski"
    ],
    venue: "Research Square (Preprint)",
    year: 2026,
    type: "preprint",
    summary:
      "Introduces a multimodal soft contrastive framework that unifies disjoint phenotypic contexts to uncover drug-induced liver injury (DILI) activity cliffs.",
    links: [
      { label: "Preprint", url: "https://doi.org/10.21203/rs.3.rs-9875956/v1" }
    ],
    bibtex: `@article{masood2026unifying,
  title   = {Unifying Disjoint Phenotypic Contexts: A Multimodal Soft Contrastive Approach to Identify DILI Activity Cliffs},
  author  = {Masood, Muhammad Arslan and Cui, Tianyu and Heinonen, Markus and Kaski, Samuel},
  journal = {Research Square},
  year    = {2026},
  doi     = {10.21203/rs.3.rs-9875956/v1}
}`
  },
  {
    id: "masood2026thesis",
    title:
      "Molecular representation learning for extreme low data in vivo toxicity modeling",
    authors: ["Muhammad Arslan Masood"],
    venue: "Aalto University publication series Doctoral Theses, 204/2026",
    year: 2026,
    type: "thesis",
    summary:
      "Doctoral dissertation supervised by Prof. Samuel Kaski and advised by Dr. Tianyu Cui and Dr. Markus Heinonen (Department of Computer Science, Aalto University).",
    links: [
      { label: "Aaltodoc / URN", url: "https://urn.fi/URN:ISBN:978-952-64-3341-7" }
    ],
    bibtex: `@phdthesis{masood2026molecular,
  title  = {Molecular representation learning for extreme low data in vivo toxicity modeling},
  author = {Masood, Muhammad Arslan},
  school = {Aalto University},
  year   = {2026},
  series = {Aalto University publication series Doctoral Theses},
  number = {204/2026},
  url    = {https://urn.fi/URN:ISBN:978-952-64-3341-7}
}`
  },
  {
    id: "masood2025vitrobert",
    title: "VitroBert: modeling DILI by pretraining BERT on in vitro data",
    url: "https://arslan-masood.github.io/VitroBERT/",
    authors: [
      "Muhammad Arslan Masood",
      "Anamya Ajjolli Nagaraja",
      "Katia Belaid",
      "Natalie Mesens",
      "Hugo Ceulemans",
      "Samuel Kaski",
      "Dorota Herman",
      "Markus Heinonen"
    ],
    venue: "Journal of Cheminformatics",
    year: 2025,
    type: "journal",
    summary:
      "Pretrains a molecular transformer on large-scale in vitro biological assay profiles to transfer biological context to low-data in vivo DILI prediction.",
    links: [
      { label: "Project Page", url: "https://arslan-masood.github.io/VitroBERT/", accent: true },
      { label: "Paper (DOI)", url: "https://doi.org/10.1186/s13321-025-01048-7" },
      { label: "Code", url: "https://github.com/Arslan-Masood/VitroBERT" },
      { label: "Model", url: "https://huggingface.co/arslanmasood/VitroBERT-Public" },
      { label: "Data", url: "https://huggingface.co/datasets/arslanmasood/VitroBERT-Datasets" },
      { label: "Demo", url: "https://huggingface.co/spaces/arslanmasood/VitroBERT-Explorer" }
    ],
    bibtex: `@article{masood2025vitrobert,
  title   = {VitroBert: modeling DILI by pretraining BERT on in vitro data},
  author  = {Masood, Muhammad Arslan and Nagaraja, Anamya Ajjolli and Belaid, Katia and Mesens, Natalie and Ceulemans, Hugo and Kaski, Samuel and Herman, Dorota and Heinonen, Markus},
  journal = {Journal of Cheminformatics},
  volume  = {17},
  number  = {1},
  pages   = {119},
  year    = {2025},
  doi     = {10.1186/s13321-025-01048-7}
}`
  },
  {
    id: "masood2025active",
    title:
      "Molecular property prediction using pretrained-BERT and Bayesian active learning: a data-efficient approach to drug design",
    authors: ["Muhammad Arslan Masood", "Samuel Kaski", "Tianyu Cui"],
    venue: "Journal of Cheminformatics",
    year: 2025,
    type: "journal",
    summary:
      "Combines pretrained chemical language models with Bayesian active learning to guide label acquisition under tight experimental budgets.",
    links: [
      { label: "Paper (DOI)", url: "https://doi.org/10.1186/s13321-025-00986-6" },
      {
        label: "Code",
        url: "https://github.com/Arslan-Masood/Active-learning-with-BERT"
      }
    ],
    bibtex: `@article{masood2025molecular,
  title   = {Molecular property prediction using pretrained-BERT and Bayesian active learning: a data-efficient approach to drug design},
  author  = {Masood, Muhammad Arslan and Kaski, Samuel and Cui, Tianyu},
  journal = {Journal of Cheminformatics},
  year    = {2025},
  doi     = {10.1186/s13321-025-00986-6}
}`
  },
  {
    id: "masood2025lmrl",
    title: "Multi-Modal Representation Learning for Molecules",
    authors: ["Muhammad Arslan Masood"],
    venue: "Learning Meaningful Representations of Life (LMRL) Workshop, ICLR 2025, Singapore",
    year: 2025,
    type: "conference",
    summary:
      "Workshop presentation at ICLR 2025 on integrating chemical structure and biological modalities for molecular representation learning.",
    links: [],
    bibtex: `@inproceedings{masood2025multimodal,
  title     = {Multi-Modal Representation Learning for Molecules},
  author    = {Masood, Muhammad Arslan},
  booktitle = {Learning Meaningful Representations of Life (LMRL) Workshop at ICLR 2025},
  address   = {Singapore},
  year      = {2025}
}`
  },
  {
    id: "masood2024focal",
    title: "Balancing Imbalanced Toxicity Models: Using MolBERT with Focal Loss",
    authors: [
      "Muhammad Arslan Masood",
      "Samuel Kaski",
      "Hugo Ceulemans",
      "Dorota Herman",
      "Markus Heinonen"
    ],
    venue: "AIDD 2024 (ICANN 2024), Lecture Notes in Computer Science",
    year: 2024,
    type: "conference",
    summary:
      "Evaluates weighted Focal Loss with MolBERT embeddings to improve predictive performance on heavily imbalanced toxicity datasets.",
    links: [
      { label: "Paper (DOI)", url: "https://doi.org/10.1007/978-3-031-72381-0_8" }
    ],
    bibtex: `@inproceedings{masood2024balancing,
  title     = {Balancing Imbalanced Toxicity Models: Using MolBERT with Focal Loss},
  author    = {Masood, Muhammad Arslan and Kaski, Samuel and Ceulemans, Hugo and Herman, Dorota and Heinonen, Markus},
  booktitle = {AI in Drug Discovery (AIDD 2024), Lecture Notes in Computer Science},
  publisher = {Springer},
  year      = {2024},
  doi       = {10.1007/978-3-031-72381-0_8}
}`
  },
  {
    id: "masood2024bed",
    title: "Deep Bayesian Experimental Design for Drug Discovery",
    authors: ["Muhammad Arslan Masood", "Tianyu Cui", "Samuel Kaski"],
    venue: "AIDD 2024 (ICANN 2024), Lecture Notes in Computer Science",
    year: 2024,
    type: "conference",
    summary:
      "Applies deep Bayesian experimental design strategies to optimize compound selection in low-data drug discovery campaigns.",
    links: [
      { label: "Paper (DOI)", url: "https://doi.org/10.1007/978-3-031-72381-0_12" }
    ],
    bibtex: `@inproceedings{masood2024deep,
  title     = {Deep Bayesian Experimental Design for Drug Discovery},
  author    = {Masood, Muhammad Arslan and Cui, Tianyu and Kaski, Samuel},
  booktitle = {AI in Drug Discovery (AIDD 2024), Lecture Notes in Computer Science},
  publisher = {Springer},
  year      = {2024},
  doi       = {10.1007/978-3-031-72381-0_12}
}`
  }
];
