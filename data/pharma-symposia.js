/**
 * Pharma Collaboration & Consortium Symposia Data
 *
 * Edit this file to update:
 * 1. Direct pharmaceutical / industrial R&D collaborations (`collaborations`)
 * 2. Pan-European MSCA-AIDD Network Workshops & Symposia (`symposia`)
 */
window.PHARMA_SYMPOSIA_DATA = {
  eyebrow: "Industrial R&D & European Consortium Training",
  title: "Pharma Collaboration & Symposia",
  subtitle:
    "Bridging probabilistic machine learning and real-world pharmaceutical R&D through joint doctoral research with Johnson & Johnson Innovative Medicine (Janssen Pharmaceutica) and six pan-European symposia across the EU Horizon 2020 MSCA-AIDD consortium.",

  /* -------------------------------------------------------------------------
     1. Direct Industrial R&D Collaborations
     ------------------------------------------------------------------------- */
  collaborations: [
    {
      partner: "Johnson & Johnson Innovative Medicine (Janssen Pharmaceutica NV)",
      role: "Joint Academic–Industrial Doctoral Research (MSCA-AIDD Fellow)",
      location: "Beerse, Belgium & Aalto University, Finland",
      period: "2021 – 2026",
      summary:
        "Conducted joint doctoral research between Aalto University's Probabilistic Machine Learning group and Discovery Data Science / Preclinical Safety teams at Janssen Pharmaceutica. Collaborated and co-published directly with Janssen scientists (Dr. Hugo Ceulemans, Dr. Dorota Herman, Dr. Natalie Mesens, and Katia Belaid) on industrial toxicology bottlenecks where in vivo animal and clinical labels are scarce, noisy, and heavily imbalanced.",
      highlights: [
        "Developed VitroBERT to transfer biological context from large-scale in vitro assay profiles into molecular transformer representations for low-data in vivo drug-induced liver injury (DILI) prediction.",
        "Investigated imbalance-aware training objectives (MolBERT with weighted Focal Loss) for highly skewed preclinical toxicity endpoints.",
        "Presented research outcomes directly to industrial R&D teams, including the Janssen Discovery Data Science Meeting (May 2023)."
      ],
      links: [
        {
          label: "VitroBert (J. Cheminform. 2025)",
          url: "https://doi.org/10.1186/s13321-025-01048-7"
        },
        {
          label: "Imbalanced Toxicity Models (LNCS 2024)",
          url: "https://doi.org/10.1007/978-3-031-72381-0_8"
        }
      ]
    }
  ],

  /* -------------------------------------------------------------------------
     2. Pan-European Consortium Symposia (MSCA-AIDD)
     ------------------------------------------------------------------------- */
  consortiumSectionTitle: "MSCA-AIDD Network Workshops & Symposia",
  consortiumIntro:
    "As one of 16 fellows in the EU Horizon 2020 Advanced Machine Learning for Innovative Drug Discovery (AIDD) network, I participated in all six pan-European technical symposia (2021–2024)—including intensive on-site workshops organized and hosted by pharmaceutical R&D hubs.",
  officialUrl: "https://aidd.ochem.eu/lectures",

  consortiumPharmaPartners: [
    "Janssen Pharmaceutica (J&J) · Beneficiary",
    "AstraZeneca · Beneficiary",
    "Bayer AG · Beneficiary",
    "Novartis (NIBR) · Associated Partner",
    "Pfizer · Associated Partner",
    "Enamine · Associated Partner"
  ],

  symposia: [
    {
      number: "01",
      date: "Oct 18–29, 2021",
      city: "Munich, Germany",
      title: "Inaugural Symposium: Foundations of AI & Cheminformatics for Drug Discovery",
      host: "Helmholtz Munich (HMGU)",
      hostType: "academic",
      pharmaHighlight: "Guest speakers from MIT, Google Research & NVIDIA",
      summary:
        "The inaugural two-week consortium meeting at Helmholtz Zentrum München brought together all 16 MSCA-AIDD doctoral fellows with academic PIs, pharma supervisors, and invited scientists from MIT, Google Research, and NVIDIA. Intensive technical lectures and workshops established a shared research foundation across modern cheminformatics, machine learning for molecular data, and applied computational drug discovery, setting the collaborative agenda between university groups and pharmaceutical R&D partners.",
      themes: [
        "Cheminformatics",
        "ML for Molecules",
        "Applied Drug Discovery",
        "Cross-Consortium Onboarding"
      ]
    },
    {
      number: "02",
      date: "May 8–18, 2022",
      city: "Lugano, Switzerland",
      title: "Frontier Machine Learning, Synthesis Planning & Molecular Representations",
      host: "IDSIA & Swiss Partners",
      hostType: "academic",
      pharmaHighlight: "Academic & industry lecturers (IDSIA, Firmenich, EPFL, JKU)",
      summary:
        "Hosted in Lugano, the second network symposium focused on core machine learning paradigms and representation methods for chemistry. Invited lectures—including sessions by Jürgen Schmidhuber, Philippe Schwaller, Günter Klambauer, and Florian Häse—covered sequential decision-making and reinforcement learning, artificial curiosity, retrosynthesis and synthesis planning, molecular string representations (SELFIES), machine-learning force fields for flexible molecules, few- and zero-shot learning in drug discovery, and high-performance computing (HPC) at scale.",
      themes: [
        "Reinforcement Learning",
        "Synthesis Planning",
        "SELFIES & ML Force Fields",
        "Few- & Zero-Shot Learning",
        "HPC for Drug Discovery"
      ]
    },
    {
      number: "03",
      date: "Oct 17–26, 2022",
      city: "Leuven & Beerse, Belgium",
      title: "Probabilistic ML, Federated Learning & High-Content Imaging in Pharma",
      host: "KU Leuven & Janssen Pharmaceutica (J&J)",
      hostType: "pharma",
      pharmaHighlight: "Dedicated on-site Pharma Research Day at Janssen (J&J)",
      summary:
        "Co-organized by KU Leuven with a dedicated on-site research day at Janssen Pharmaceutica (Johnson & Johnson Innovative Medicine), this symposium bridged statistical machine learning with large-scale pharmaceutical R&D. Academic sessions addressed Bayesian inference, variational methods, Bayesian deep learning, causality and domain adaptation, uncertainty quantification, and AI ethics, alongside industry talks from AstraZeneca and Reaxys. The on-site Janssen day showcased flagship industrial AI initiatives—including MELLODDY federated learning across pharmaceutical companies, high-content microscopy and JUMP-Cell Painting for image-based drug discovery, and graph transformers for chemical reactivity.",
      themes: [
        "Janssen (J&J) Pharma Day",
        "MELLODDY Federated Learning",
        "High-Content Imaging & Cell Painting",
        "Bayesian Deep Learning",
        "Causality & Uncertainty"
      ]
    },
    {
      number: "04",
      date: "Mar 20–23, 2023",
      city: "Espoo, Finland",
      title: "Collaborative AI, Uncertainty Estimation & Biomedical Modeling",
      host: "Aalto University",
      hostType: "academic",
      pharmaHighlight: "Probabilistic ML & industrial QSAR automation (AstraZeneca)",
      summary:
        "Hosted at Aalto University by Prof. Samuel Kaski's Probabilistic Machine Learning group and Finnish AI faculty, the fourth workshop centered on human-in-the-loop modeling and principled uncertainty quantification in biomedicine. Lectures and hands-on tutorials covered collaborative AI-assisted experimental design for drug discovery, predicting cancer drug combination responses, deep latent-variable models for longitudinal biomedical data, efficient uncertainty estimation via node-based Bayesian neural networks, neural network potentials, and automated QSAR pipelines using Optuna (presented by AstraZeneca).",
      themes: [
        "Human-in-the-Loop AI",
        "Bayesian Neural Networks",
        "Drug Combination Prediction",
        "Longitudinal Biomedical Models",
        "Automated QSAR"
      ]
    },
    {
      number: "05",
      date: "Jul 3–7, 2023",
      city: "Gothenburg, Sweden",
      title: "Pharmaceutical R&D Symposium: Medicinal Chemistry, Safety & Digital Pathology",
      host: "AstraZeneca R&D",
      hostType: "pharma",
      pharmaHighlight: "Directly hosted & organized by AstraZeneca R&D",
      summary:
        "Organized and hosted directly at AstraZeneca's Gothenburg R&D hub, the fifth symposium provided an end-to-end industrial perspective on deploying AI inside active pharmaceutical pipelines. AstraZeneca scientists and invited domain leaders delivered sessions on AI from a medicinal chemistry perspective, predicting chemical reaction selectivity, overcoming drug safety and toxicity liabilities with machine learning, building production AI workflows for digital pathology, graph-based learning and biomedical knowledge graphs, and data-driven enhanced sampling of membrane protein conformations.",
      themes: [
        "Hosted by AstraZeneca",
        "AI in Medicinal Chemistry",
        "Safety & Toxicity Liabilities",
        "Digital Pathology AI",
        "Knowledge Graphs & GNNs"
      ]
    },
    {
      number: "06",
      date: "Mar 4–12, 2024",
      city: "Berlin, Germany",
      title: "Final Consortium Symposium: Industrial CADD, Toxicology & Structural Biology",
      host: "Bayer AG",
      hostType: "pharma",
      pharmaHighlight: "Hosted by Bayer AG (jointly linked with MSCA AiChemist)",
      summary:
        "Hosted at Bayer AG in Berlin in conjunction with the sister MSCA AiChemist network, the final network symposium synthesized computational drug discovery methods with pharmaceutical R&D practice. Bayer scientists led technical sessions on computer-aided drug design (CADD), toxicology, integrated structural biology, targeted radiotherapies, CRISPR, and PyTorch deep learning—joined by speakers from AstraZeneca, ETH Zurich, and UNC. The meeting also featured consortium-wide research poster sessions, where I presented my work \"Dissecting Drug-Induced Liver Injury.\"",
      themes: [
        "Hosted by Bayer AG",
        "Industrial CADD & Toxicology",
        "Integrated Structural Biology",
        "Multi-Objective Optimization",
        "Poster Presentation"
      ]
    }
  ],

  closingConference: {
    date: "Sep 17–20, 2024",
    city: "Lugano, Switzerland",
    title: "AIDD Closing Conference — 1st International Workshop on AI in Drug Discovery (ICANN 2024)",
    summary:
      "The four-year consortium culminated in the AIDD Workshop co-located with ICANN 2024 (proceedings published in Springer Lecture Notes in Computer Science), uniting fellows, academic PIs, and pharma partners to disseminate final results. I delivered an oral presentation on \"Balancing Imbalanced Toxicity Models: Using MolBERT with Focal Loss\" and presented a poster on \"Deep Bayesian Experimental Design for Drug Discovery.\"",
    links: [
      { label: "Focal Loss Paper", url: "https://doi.org/10.1007/978-3-031-72381-0_8" },
      { label: "Bayesian ED Paper", url: "https://doi.org/10.1007/978-3-031-72381-0_12" },
      { label: "AIDD Lectures Archive", url: "https://aidd.ochem.eu/lectures" }
    ]
  }
};
