/**
 * Invited Talks, Seminars & Conference Presentations
 *
 * HOW TO ADD A NEW TALK OR PRESENTATION:
 * Copy the template below and paste it at the TOP of the array (newest first).
 *
 *   {
 *     date: "May 2027",
 *     type: "invited",           // Options: "invited" | "talk" | "poster"
 *     title: "Talk title ...",
 *     venue: "Conference or Institution",
 *     location: "City, Country", // Optional
 *     links: [                   // Optional (slides, video, event page)
 *       { label: "Slides", url: "https://..." }
 *     ]
 *   },
 */
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.talks = [
  {
    date: "Apr 2025",
    type: "poster",
    title: "Multi-Modal Representation Learning for Molecules",
    venue: "Learning Meaningful Representations of Life (LMRL) Workshop, ICLR 2025",
    location: "Singapore",
    links: []
  },
  {
    date: "Oct 2024",
    type: "poster",
    title: "ToxBERT: Bridging Chemical and Biological Contexts for Molecular Toxicity Prediction",
    venue: "Computer Science Research Day 2024, Aalto University",
    location: "Espoo, Finland",
    links: []
  },
  {
    date: "Sep 2024",
    type: "talk",
    title: "Balancing Imbalanced Toxicity Models: Using MolBERT with Focal Loss",
    venue: "AI in Drug Discovery (AIDD) Workshop, ICANN 2024",
    location: "Lugano, Switzerland",
    links: [
      { label: "Proceedings", url: "https://doi.org/10.1007/978-3-031-72381-0_8" }
    ]
  },
  {
    date: "Sep 2024",
    type: "poster",
    title: "Deep Bayesian Experimental Design for Drug Discovery",
    venue: "AI in Drug Discovery (AIDD) Workshop, ICANN 2024",
    location: "Lugano, Switzerland",
    links: [
      { label: "Proceedings", url: "https://doi.org/10.1007/978-3-031-72381-0_12" }
    ]
  },
  {
    date: "Jul 2024",
    type: "poster",
    title: "Dissecting Drug-Induced Liver Injury",
    venue: "Machine Learning for Life and Material Sciences (ML4MLS) Workshop, ICML 2024",
    location: "Vienna, Austria",
    links: []
  },
  {
    date: "Nov 2023",
    type: "invited",
    title: "Dissecting Drug-Induced Liver Injury",
    venue: "MSCA-AIDD Consortium Online Lecture Series",
    location: "Online",
    links: [
      { label: "Program", url: "https://aidd.ochem.eu/lectures" }
    ]
  },
  {
    date: "May 2023",
    type: "invited",
    title: "Dose-Time Dependent DILI Modeling",
    venue: "Janssen Discovery Data Science Meeting",
    location: "Johnson & Johnson Innovative Medicine",
    links: []
  },
  {
    date: "Nov 2022",
    type: "invited",
    title: "Dose-Time Dependent DILI Modeling",
    venue: "Institute of Structural Biology (STB) Seminar, Helmholtz Munich",
    location: "Munich, Germany",
    links: []
  },
  {
    date: "Oct 2022",
    type: "invited",
    title: "Dose-Time Dependent DILI Modeling",
    venue: "Finnish Center for Artificial Intelligence (FCAI) Virtual Drug Design Lab Seminar",
    location: "Finland",
    links: []
  },
  {
    date: "Feb 2022",
    type: "invited",
    title: "Dose-Time Dependent DILI Modeling",
    venue: "Finnish Center for Artificial Intelligence (FCAI) Virtual Drug Design Lab Seminar",
    location: "Finland",
    links: []
  }
];
