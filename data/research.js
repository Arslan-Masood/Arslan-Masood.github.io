/**
 * Research Focus Pillars
 * Edit or add cards describing your main research themes.
 */
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.researchThemes = [
  {
    title: "Bioimage Profiling & High-Content Microscopy",
    summary:
      "Developing deep learning and representation-learning methods for multiplexed fluorescence microscopy and automated drug sensitivity & resistance testing (DSRT) platforms to support functional precision medicine."
  },
  {
    title: "Biologically Informed Molecular Representations",
    summary:
      "Extending chemical language models beyond pure SMILES pretraining by integrating large-scale in vitro assay profiles (VitroBERT) and multimodal phenotypic signals into predictive molecular embeddings."
  },
  {
    title: "Extreme Low-Data In Vivo Toxicity & Activity Cliffs",
    summary:
      "Designing contrastive, multimodal, and imbalance-aware learning objectives to predict rare, severe endpoints such as drug-induced liver injury (DILI) and identify subtle structural activity cliffs."
  },
  {
    title: "Bayesian Active Learning & Uncertainty Quantification",
    summary:
      "Combining pretrained transformer representations with principled epistemic uncertainty estimates to prioritize the most informative experiments in iterative, data-efficient drug design."
  }
];
