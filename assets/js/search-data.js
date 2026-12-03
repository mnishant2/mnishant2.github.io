// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-research",
          title: "research",
          description: "What I work on, grouped loosely by theme. Most of it comes back to one question. When can we trust what a language model tells us, and how would we know?",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "Papers in reverse chronological order. The full list, with citations, is on Google Scholar.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "The short version. The PDF has more detail.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-do-we-truly-forget-or-do-we-just-stop-recalling",
        
          title: 'Do we truly forget, or do we just stop recalling? <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "Bedtime thoughts on how human memory works, and what it might teach us about building memory for AI.",
        section: "Posts",
        handler: () => {
          
            window.open("https://becominghuman.ai/do-we-truly-forget-or-do-we-just-stop-recalling-87a80692e2ef", "_blank");
          
        },
      },{id: "post-ancient-wisdom-modern-agents-philosophical-underpinnings-of-modern-ai",
        
          title: 'Ancient wisdom, modern agents: philosophical underpinnings of modern AI <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "Reading reinforcement learning through early Hindu philosophy, after a rabbit hole while brushing up on RL.",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@mnishant2/ancient-wisdom-modern-agents-philosophical-underpinnings-of-modern-ai-2b3c3d2ac7c4", "_blank");
          
        },
      },{id: "post-deep-learning-in-histopathology",
        
          title: 'Deep learning in histopathology <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "An introduction to deep learning for digital pathology, published in Towards Data Science.",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/data-science/deep-learning-in-histopathology-35c0294d38eb", "_blank");
          
        },
      },{id: "news-started-my-phd-at-the-university-of-amsterdam-and-amsterdam-umc-with-iacer-calixto-and-ameen-abu-hanna",
          title: 'Started my PhD at the University of Amsterdam and Amsterdam UMC with Iacer...',
          description: "",
          section: "News",},{id: "news-new-preprint-with-giovanni-cinà-and-colleagues-on-confirmation-bias-in-feature-attribution-methods-paper",
          title: 'New preprint with Giovanni Cinà and colleagues on confirmation bias in feature attribution...',
          description: "",
          section: "News",},{id: "news-gave-the-tutorial-bridging-the-explainability-gap-in-nlp-with-iacer-calixto-at-ranlp-2023-in-varna-page",
          title: 'Gave the tutorial Bridging the Explainability Gap in NLP with Iacer Calixto at...',
          description: "",
          section: "News",},{id: "news-our-paper-on-llm-aided-semi-supervision-for-dialogue-summarisation-appeared-in-findings-of-emnlp-2023-paper",
          title: 'Our paper on LLM-aided semi-supervision for dialogue summarisation appeared in Findings of EMNLP...',
          description: "",
          section: "News",},{id: "news-invited-talk-at-the-dutch-clinical-nlp-workshop-dcnlp-in-utrecht",
          title: 'Invited talk at the Dutch Clinical NLP Workshop (DCNLP) in Utrecht.',
          description: "",
          section: "News",},{id: "news-attended-the-ellis-summer-school-on-machine-learning-for-healthcare-and-biology-in-manchester",
          title: 'Attended the ELLIS Summer School on machine learning for healthcare and biology in...',
          description: "",
          section: "News",},{id: "news-organised-a-workshop-on-llms-in-healthcare-for-the-amsterdam-public-health-research-institute",
          title: 'Organised a workshop on LLMs in healthcare for the Amsterdam Public Health research...',
          description: "",
          section: "News",},{id: "news-presented-medpath-at-ijcnlp-aacl-2025-in-mumbai-paper-code",
          title: 'Presented MedPath at IJCNLP-AACL 2025 in Mumbai. [paper] [code]',
          description: "",
          section: "News",},{id: "news-our-benchmark-of-transformer-models-for-detecting-adverse-drug-events-in-dutch-icu-notes-was-published-in-drug-safety-paper",
          title: 'Our benchmark of transformer models for detecting adverse drug events in Dutch ICU...',
          description: "",
          section: "News",},{id: "news-our-paper-on-differentially-private-de-identification-of-dutch-clinical-notes-appeared-at-the-clinicalnlp-workshop-at-lrec-2026-paper",
          title: 'Our paper on differentially private de-identification of Dutch clinical notes appeared at the...',
          description: "",
          section: "News",},{id: "news-joined-jpmorgan-ai-research-in-london-as-an-ai-research-associate-intern-working-on-llm-evaluation-and-reward-design",
          title: 'Joined JPMorgan AI Research in London as an AI Research Associate Intern, working...',
          description: "",
          section: "News",},{id: "news-an-early-version-of-medmarks-appeared-at-the-fm4ls-workshop-at-icml-2026-paper",
          title: 'An early version of Medmarks appeared at the FM4LS workshop at ICML 2026....',
          description: "",
          section: "News",},{id: "news-selected-as-a-mentee-for-spar-the-supervised-program-for-alignment-research",
          title: 'Selected as a mentee for SPAR, the Supervised Program for Alignment Research.',
          description: "",
          section: "News",},{id: "news-submitted-a-paper-with-anthony-yazdani-douglas-teodoro-and-colleagues-to-nejm-ai-on-a-multilingual-model-for-medical-information-extraction-and-de-identification-that-hospitals-can-adapt-locally",
          title: 'Submitted a paper with Anthony Yazdani, Douglas Teodoro and colleagues to NEJM AI,...',
          description: "",
          section: "News",},{id: "news-submitted-grape-mt-our-work-on-groupwise-quality-estimation-for-machine-translation-and-its-use-as-an-rl-reward-to-acl-rolling-review",
          title: 'Submitted GRAPE-MT, our work on groupwise quality estimation for machine translation and its...',
          description: "",
          section: "News",},{id: "news-our-paper-on-how-well-linear-probes-hold-up-under-distribution-shift-was-presented-as-an-oral-at-emnlp-2026-in-budapest-paper-code",
          title: 'Our paper on how well linear probes hold up under distribution shift was...',
          description: "",
          section: "News",},{id: "news-our-scoping-review-of-explainability-in-decoder-only-clinical-llms-is-out-in-artificial-intelligence-in-medicine-paper",
          title: 'Our scoping review of explainability in decoder-only clinical LLMs is out in Artificial...',
          description: "",
          section: "News",},{id: "news-medmarks-our-open-benchmark-suite-for-medical-llms-is-at-neurips-2026-in-sydney-in-the-evaluations-amp-amp-datasets-track-paper-code",
          title: 'Medmarks, our open benchmark suite for medical LLMs, is at NeurIPS 2026 in...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6D%6E%69%73%68%61%6E%74%32@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=WEecRr4AAAAJ", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/mnishant2", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/mnishant2", "_blank");
        },
      },{
        id: 'social-medium',
        title: 'Medium',
        section: 'Socials',
        handler: () => {
          window.open("https://medium.com/@mnishant2", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
