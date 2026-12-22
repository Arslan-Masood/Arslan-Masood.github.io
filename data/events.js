/**
 * News, Talks & Events
 *
 * HOW TO ADD A NEW EVENT:
 * Copy the template below and paste it at the TOP of the array (newest first).
 *
 *   {
 *     date: "Jan 2027",                 // Display date (e.g. "Mar 2027" or "2027")
 *     category: "talk",                 // Options: "talk" | "conference" | "publication" | "milestone" | "award"
 *     title: "Invited talk at ...",     // Short headline
 *     location: "Helsinki, Finland",    // Optional location or venue
 *     description: "One-line summary.", // Optional extra context
 *     links: [                          // Optional links (slides, paper, event page, etc.)
 *       { label: "Slides", url: "https://..." }
 *     ]
 *   },
 */
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.events = [
  {
    date: "2026",
    category: "milestone",
    title: "Joined FIMM (University of Helsinki) as a Postdoctoral Researcher",
    location: "Helsinki, Finland",
    description:
      "Working with Dr. Lassi Paavolainen (Bioimage Profiling) and Dr. Vilja Pietiäinen (FIMM-HCA) on deep learning for multiplexed microscopy and functional precision medicine.",
    links: [
      {
        label: "Profile",
        url: "https://researchportal.helsinki.fi/en/persons/c651717b-16df-4216-add9-bd37348d308a"
      }
    ]
  },
  {
    date: "Sep 2026",
    category: "milestone",
    title: "Defended PhD thesis in Computer Science at Aalto University",
    location: "Espoo, Finland",
    description:
      "Doctoral dissertation: \"Molecular representation learning for extreme low data in vivo toxicity modeling\" (Aalto University publication series Doctoral Theses 204/2026).",
    links: [
      { label: "Thesis (URN)", url: "https://urn.fi/URN:ISBN:978-952-64-3341-7" }
    ]
  },
  {
    date: "2026",
    category: "publication",
    title: "Preprint released on Multimodal Soft Contrastive Learning for DILI Activity Cliffs",
    location: "Research Square",
    description:
      "Unifying Disjoint Phenotypic Contexts: A Multimodal Soft Contrastive Approach to Identify DILI Activity Cliffs.",
    links: [
      { label: "Preprint", url: "https://doi.org/10.21203/rs.3.rs-9875956/v1" }
    ]
  },
  {
    date: "Aug 2025",
    category: "publication",
    title: "VitroBert published in Journal of Cheminformatics",
    location: "Journal of Cheminformatics",
    description:
      "VitroBert: modeling DILI by pretraining BERT on in vitro data — joint work between Aalto University and Johnson & Johnson Innovative Medicine.",
    links: [
      { label: "Paper (DOI)", url: "https://doi.org/10.1186/s13321-025-01048-7" }
    ]
  },
  {
    date: "Apr 2025",
    category: "conference",
    title: "Presented at LMRL Workshop, ICLR 2025",
    location: "Singapore",
    description:
      "Presented \"Multi-Modal Representation Learning for Molecules\" at the Learning Meaningful Representations of Life (LMRL) Workshop.",
    links: []
  },
  {
    date: "Apr 2025",
    category: "publication",
    title: "Bayesian active learning with pretrained BERT published in Journal of Cheminformatics",
    location: "Journal of Cheminformatics",
    description:
      "Molecular property prediction using pretrained-BERT and Bayesian active learning: a data-efficient approach to drug design.",
    links: [
      { label: "Paper (DOI)", url: "https://doi.org/10.1186/s13321-025-00986-6" },
      { label: "Code", url: "https://github.com/Arslan-Masood/Active-learning-with-BERT" }
    ]
  },
  {
    date: "Sep 2024",
    category: "conference",
    title: "Talk and poster at AIDD 2024 Closing Conference (ICANN 2024)",
    location: "Lugano, Switzerland",
    description:
      "Gave an oral talk on MolBERT with Focal Loss and presented a poster on Deep Bayesian Experimental Design for Drug Discovery.",
    links: [
      { label: "Focal Loss Paper", url: "https://doi.org/10.1007/978-3-031-72381-0_8" },
      { label: "Bayesian ED Paper", url: "https://doi.org/10.1007/978-3-031-72381-0_12" }
    ]
  },
  {
    date: "Jul 2024",
    category: "conference",
    title: "Presented at ML4MLS Workshop, ICML 2024",
    location: "Vienna, Austria",
    description:
      "Presented poster \"Dissecting Drug-Induced Liver Injury\" at the Machine Learning for Life and Material Sciences Workshop.",
    links: []
  },
  {
    date: "Nov 2023",
    category: "talk",
    title: "Online Lecture: Dissecting Drug-Induced Liver Injury",
    location: "MSCA-AIDD Online Lecture Series",
    description:
      "Presented research on dissecting mechanisms and predictive modeling of drug-induced liver injury to the AIDD consortium.",
    links: [
      { label: "AIDD Lectures", url: "https://aidd.ochem.eu/lectures" }
    ]
  }
];
