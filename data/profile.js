/**
 * Profile & Bio Configuration
 * Edit your name, affiliation, headshot path, email, CV PDF, bio, and links here.
 */
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.profile = {
  name: "Arslan Masood",
  credentials: "PhD",
  // Names to highlight in bold inside publication author lists
  authorNames: ["Arslan Masood", "Muhammad Arslan Masood"],
  role: "Postdoctoral Researcher",
  affiliation: "Institute for Molecular Medicine Finland (FIMM), HiLIFE, University of Helsinki",
  location: "Helsinki, Finland",

  // Toggle animated Nordic Lights (Aurora Borealis) full-page background
  auroraBackground: true,

  // Optional hero cover background image behind your name, title, and social links
  coverPhoto: "assets/images/cover.jpg",

  // Profile portrait (4:5 lake kayaking portrait; formal headshot backed up at "assets/images/profile-headshot.jpg")
  photo: "assets/images/profile.jpg",
  initials: "AM",

  // Optional: uncomment to display an Email button
  // email: "first.last@helsinki.fi",

  // Optional: drop your CV PDF into assets/files/cv.pdf and uncomment below
  // cvPdf: "assets/files/cv.pdf",

  bio: [
    "I am a Postdoctoral Researcher at the Institute for Molecular Medicine Finland (FIMM), HiLIFE, University of Helsinki, working with Dr. Lassi Paavolainen (Bioimage Profiling group) and Dr. Vilja Pietiäinen (FIMM High Content Imaging and Analysis, FIMM-HCA). My research applies deep learning and multimodal machine learning to multiplexed microscopy, image-based profiling, and functional precision medicine.",
    "I completed my PhD in Computer Science at Aalto University in collaboration with Johnson & Johnson Innovative Medicine (Janssen Pharmaceutica) as a Marie Skłodowska-Curie Fellow in the AIDD network. My doctoral work focused on molecular representation learning, extreme low-data in vivo toxicity modeling (including drug-induced liver injury and activity cliffs), and Bayesian active learning for data-efficient drug discovery."
  ],

  interests: [
    "AI for Drug Discovery",
    "Bioimage Profiling",
    "Molecular Representation Learning",
    "Toxicity Modeling & DILI",
    "Bayesian Active Learning",
    "Uncertainty Quantification",
    "Multimodal Machine Learning"
  ],

  links: [
    {
      label: "Google Scholar",
      url: "https://scholar.google.com/citations?user=I4Sp-5wAAAAJ&hl=en",
      icon: "scholar"
    },
    {
      label: "GitHub",
      url: "https://github.com/Arslan-Masood",
      icon: "github"
    },
    {
      label: "ORCID",
      url: "https://orcid.org/0000-0002-9190-3023",
      icon: "orcid"
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/arslan-masood-26469890/",
      icon: "linkedin"
    },
    {
      label: "University of Helsinki",
      url: "https://researchportal.helsinki.fi/en/persons/c651717b-16df-4216-add9-bd37348d308a",
      icon: "university"
    }
  ]
};
