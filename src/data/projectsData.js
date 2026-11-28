export const projectsData = [
  {
    id: 'ey-ml-playground',
    number: '01',
    category: 'Flagship No-Code ML Platform',
    title: 'EY ML Playground',
    description: 'Full-pipeline no-code machine learning platform enabling automated data ingestion, CP×CC eligibility audit, feature engineering, model training/tuning, and predictions playground.',
    techStack: ['React', 'FastAPI', 'PostgreSQL', 'statsmodels', 'pmdarima', 'scikit-optimize', 'Recharts'],
    githubUrl: 'https://github.com/sanchitchaudhary',
    liveUrl: '',
    image: '/projects/ey-ml-playground.svg',
    problem: 'Internal teams and business users spent weeks writing custom Python code for data ingestion, audit, feature selection, and model tuning for every client engagement.',
    approach: 'Architected a modular no-code pipeline governed by CP×CC segmentation rules. Users visually navigate from data audit → target selection → automated tuning → leaderboard → forecast visualization.',
    features: [
      'Data Ingestion & CP×CC eligibility framework',
      'Automated target selection & feature engineering',
      'Time-series forecasting (ARIMA, SARIMA, ARIMAX)',
      'Hyperparameter tuning via scikit-optimize (Grid, Random, Bayesian)',
      'Multi-Scenario Predictions Playground with CSV upload & confidence band charts'
    ],
    architectureStages: [
      {
        stage: '01',
        title: 'Data Ingestion',
        description: 'Ingests raw client datasets, validates CP×CC segmentation bounds, and generates statistical data audit metrics.'
      },
      {
        stage: '02',
        title: 'Feature Engine',
        description: 'Performs automated feature selection, correlation analysis, missing value imputations, and train/test splits.'
      },
      {
        stage: '03',
        title: 'Model Routing',
        description: 'Routes datasets into regression, forecasting (ARIMA/SARIMA/ARIMAX), or classification pipelines.'
      },
      {
        stage: '04',
        title: 'Tuning & Search',
        description: 'Executes Bayesian and Random hyperparameter optimization via scikit-optimize with cross-validation.'
      },
      {
        stage: '05',
        title: 'Predictions Hub',
        description: 'Surfaces PostgreSQL-backed model leaderboards, multi-scenario predictions, and interactive Recharts forecast graphs.'
      }
    ]
  },
  {
    id: 'hospital-locator',
    number: '02',
    category: 'Full-Stack Medical Care App',
    title: 'Hospital X-Ray Locator App',
    description: 'An application enabling patients to locate nearby diagnostic centers offering X-ray services, compare timings, reviews, and pricing with an integrated AI chatbot and predictive wait-time system.',
    techStack: ['React', 'FastAPI', 'Maps API', 'Predictive ML', 'Payments Integration', 'AI Chatbot'],
    githubUrl: 'https://github.com/sanchitchaudhary',
    liveUrl: '',
    image: '/projects/hospital-locator.svg',
    problem: 'Patients needing urgent diagnostic imaging faced long wait times, opaque pricing, and lack of real-time hospital availability information.',
    approach: 'Engineered a unified geospatial platform combining dynamic map queries, ML wait-time estimation, automated booking, and an AI support assistant.',
    features: [
      'Geospatial hospital locator with service timings & pricing',
      'Predictive ML model for estimated patient wait-times',
      'Integrated AI Chatbot for 24/7 medical query assistance',
      'Secure appointment booking & payment gateway integration',
      'Patient feedback and verified service reviews'
    ],
    architectureStages: [
      {
        stage: '01',
        title: 'Location Engine',
        description: 'Uses geolocation and Maps API to fetch nearby certified hospital facilities and X-ray service availability.'
      },
      {
        stage: '02',
        title: 'Wait-Time Predictor',
        description: 'Applies regression models to historical patient queue metrics to forecast real-time wait times.'
      },
      {
        stage: '03',
        title: 'AI Assistant',
        description: 'NLP-powered AI Chatbot processes natural language user queries regarding procedures and preparations.'
      },
      {
        stage: '04',
        title: 'Booking Pipeline',
        description: 'Handles slot reservation, slot locks, and role-based access for hospital administrators.'
      },
      {
        stage: '05',
        title: 'Payment Gateway',
        description: 'Processes online payment transactions and dispatches instant booking verification receipts.'
      }
    ]
  },
  {
    id: 'ats-resume-scanner',
    number: '03',
    category: 'Natural Language AI Engine',
    title: 'ATS Resume Scanner',
    description: 'An AI-powered resume analysis engine that parses uploaded resumes against target job descriptions using keyword overlap, section formatting checks, and skill-gap scoring.',
    techStack: ['Python', 'NLP', 'React', 'FastAPI', 'scikit-learn', 'TF-IDF'],
    githubUrl: 'https://github.com/sanchitchaudhary',
    liveUrl: '',
    image: '/projects/ats-resume-scanner.svg',
    problem: 'Job seekers often fail initial applicant tracking system (ATS) filters due to subtle formatting errors or missing industry-specific keywords.',
    approach: 'Developed an NLP-driven resume evaluator that mimics enterprise recruitment software, providing instant pass-through scoring and tailored improvement recommendations.',
    features: [
      'Resume PDF & DOCX document parsing engine',
      'TF-IDF & semantic keyword overlap calculation',
      'ATS formatting & section structure validator',
      'Skill-gap analysis & bullet point optimizer',
      'Interactive matching dashboard with actionable feedback'
    ],
    architectureStages: [
      {
        stage: '01',
        title: 'Document Parser',
        description: 'Extracts unstructured text from uploaded PDF/DOCX files, normalizing fonts, headers, and bullet structures.'
      },
      {
        stage: '02',
        title: 'NLP Extraction',
        description: 'Parses experience entities, technical skills, education credentials, and metrics using custom NLP models.'
      },
      {
        stage: '03',
        title: 'Similarity Vector',
        description: 'Computes TF-IDF cosine similarity vectors between candidate resumes and target job description requirements.'
      },
      {
        stage: '04',
        title: 'Structure Audit',
        description: 'Evaluates ATS readability score based on layout complexity, table usage, and standard section headers.'
      },
      {
        stage: '05',
        title: 'Feedback Matrix',
        description: 'Generates a detailed breakdown of missing keywords, match percentage, and targeted edit recommendations.'
      }
    ]
  },
  {
    id: 'opex-studio',
    number: '04',
    category: 'Enterprise Forecasting System',
    title: 'OpEx Studio (Takeda × EY)',
    description: 'An enterprise operational expenditure forecasting suite featuring Dynamic Time Warping (DTW) model routing across ARIMA, SARIMA, Prophet, LightGBM, and Optuna hyperparameter optimization.',
    techStack: ['Python', 'LightGBM', 'Prophet', 'statsmodels', 'DTW', 'Optuna', 'FastAPI'],
    githubUrl: 'https://github.com/sanchitchaudhary',
    liveUrl: '',
    image: '/projects/opex-studio.svg',
    problem: 'Pharmaceutical financial operational planning required accurate time-series forecasting across thousands of non-stationary spend categories.',
    approach: 'Built a dynamic model selection engine using Dynamic Time Warping to automatically pair cost categories with optimal forecasting algorithms.',
    features: [
      'Dynamic Time Warping (DTW) spent-curve pattern clustering',
      'Multi-model ensemble (ARIMA, SARIMA, Prophet, LightGBM)',
      'Automated hyperparameter tuning with Optuna',
      'Confidence interval calculation & anomaly detection',
      'Client executive dashboard for spend variance analysis'
    ],
    architectureStages: [
      {
        stage: '01',
        title: 'Spend Ingestion',
        description: 'Cleanses enterprise financial ledgers and categorizes operational expenditure streams.'
      },
      {
        stage: '02',
        title: 'DTW Routing',
        description: 'Computes Dynamic Time Warping distance metrics to match spend curves with structural model families.'
      },
      {
        stage: '03',
        title: 'Model Training',
        description: 'Parallelizes model fitting across ARIMA, Prophet, and LightGBM models for each expense stream.'
      },
      {
        stage: '04',
        title: 'Optuna Search',
        description: 'Performs automated parameter optimization to minimize Out-Of-Sample forecast error (MAPE).'
      },
      {
        stage: '05',
        title: 'Executive Output',
        description: 'Exports forecasts with confidence intervals directly into enterprise planning interfaces.'
      }
    ]
  },
  {
    id: 'ai-job-recommendation',
    number: '05',
    category: 'Full-Stack AI Semantic Recommendation Engine',
    title: 'AI JobMatch Recommendation System',
    description: 'A production-grade job recommendation platform featuring 384-dimensional Sentence Transformers embeddings, PostgreSQL pgvector semantic search, weighted hybrid scoring, and LLM-powered match explanations.',
    techStack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Sentence Transformers', 'PyTorch', 'React', 'Docker'],
    githubUrl: 'https://github.com/sanchiitchaudhary/AI-POWERED-JOB-RECOMMENDATION-SYSTEM',
    liveUrl: '',
    image: '/projects/ai-job-recommendation.svg',
    problem: 'Traditional job boards rely on rigid keyword searches that fail to understand semantic qualifications, ignore holistic candidate backgrounds, and offer zero explainability for recommendations.',
    approach: 'Engineered an end-to-end vector matching architecture combining dense Sentence Transformers (384-dim) stored in PostgreSQL with pgvector, a weighted 5-factor scoring engine, Pydantic V2 resume parsing with prompt injection defense, and cached LLM match justifications.',
    features: [
      '384-dimensional dense semantic vector representations with pgvector cosine similarity',
      'Weighted hybrid ranking algorithm: 40% Semantic + 30% Skills + 15% Experience + 10% Location + 5% Education',
      'Intelligent resume extraction for PDF/DOCX with Pydantic V2 validation & prompt injection sanitization',
      'LLM-powered match explanations and personalized candidate upskilling roadmaps',
      'Full-stack SaaS dashboard with candidate analytics, application tracking, and admin job management'
    ],
    architectureStages: [
      {
        stage: '01',
        title: 'Resume Ingestion',
        description: 'Sanitizes PDF/DOCX uploads, strips prompt injection attacks, and extracts structured entities (experience, skills, degrees) using Pydantic V2.'
      },
      {
        stage: '02',
        title: 'Dense Embeddings',
        description: 'Generates 384-dimensional dense vector embeddings via Sentence Transformers, with SHA-256 content hashing to avoid redundant computation.'
      },
      {
        stage: '03',
        title: 'pgvector Search',
        description: 'Performs indexed vector similarity lookups directly within PostgreSQL to efficiently retrieve candidate and job vector neighbors.'
      },
      {
        stage: '04',
        title: 'Hybrid Multi-Factor',
        description: 'Computes normalized 0–100 match scores balancing semantic similarity (40%), skills overlap (30%), experience (15%), location (10%), and education (5%).'
      },
      {
        stage: '05',
        title: 'LLM Explanations',
        description: 'Generates detailed, cached match explanations answering key hiring questions, highlighting candidate strengths, skill gaps, and custom upskilling paths.'
      }
    ]
  }
];
