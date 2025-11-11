# Ground News

## Project Description
🧭 Project Vision

A transparent news discovery platform that helps readers see every side of the story.

In today’s world, algorithms and engagement-driven media isolate audiences into echo chambers. People are constantly exposed to news that reinforces their existing beliefs — rarely seeing how the other side frames the same event.
This platform aims to break that cycle by providing balanced, multi-perspective coverage and exposing the subtle bias hidden in language, tone, and emphasis.

🎯 Mission Statement

“See the story, not the spin.”

The platform brings together news articles and viewpoints from across the political spectrum, highlighting bias, emotional framing, and selective reporting.
It empowers readers to form their own judgments rather than absorbing narratives designed to manipulate emotions or reinforce divisions.

💡 Core Features
1. Multi-Spectrum News Comparison

Aggregates articles from outlets across the political spectrum (Left ↔ Right).

Displays multiple versions of the same story side-by-side with clear bias indicators.

Offers sorting and filtering by topic, region, and political orientation.

Includes concise AI-generated summaries comparing how different outlets frame the issue.

Example:
Topic: “Healthcare Reform” → Compare CNN, Fox News, The Guardian, and Breitbart coverage in one view.

2. Bias & Language Detection

An AI-powered system highlights:

Emotionally charged words (e.g., “reckless,” “outraged,” “slammed”).

Vague or manipulative phrases (e.g., “many experts claim,” “critics argue”).

Political framing or yellow journalism techniques.

Hovering or tapping on a highlighted phrase reveals tooltips explaining why that word or sentence may carry bias.
This feature teaches users how to read critically, not just what to read.

3. Bias Distribution Dashboard

Visual insights showing which outlets cover which issues — and how they lean.

Heat maps or bar charts showing political coverage distribution per topic.

Interactive tools to explore:

Which side of the spectrum is focusing on a certain issue?

How does coverage shift over time?

Example:
“Immigration” → 65% Right-leaning, 25% Center, 10% Left-leaning coverage.

4. Trending Issues Across the Spectrum

AI-driven clustering of trending topics to show what each side is amplifying.

Example: Left-leaning outlets emphasize “Healthcare Access”; right-leaning outlets focus on “Cost Burden.”

Gives readers a bird’s-eye view of the current narrative landscape.

5. Clean, Insight-Driven UI/UX

This project’s key differentiator from existing platforms is design and usability.

Design principles:

Neutral, minimal, and emotionally calm interface.

Avoid politically charged colors (red/blue); use balanced, muted tones.

Simple, distraction-free typography and spacing.

“Bias Lens” Toggle: instantly switch between neutral summaries, left framing, and right framing.

Optimized for mobile-first reading.

| Category            | Feature                    | Description                                                                                 |
| ------------------- | -------------------------- | ------------------------------------------------------------------------------------------- |
| **Personalization** | Algorithmic Transparency   | Show how user reading patterns shape their feed.                                            |
| **Education**       | Media Literacy Mode        | Interactive tutorials to teach users how to detect bias and framing.                        |
| **Community**       | Cross-Spectrum Discussions | Moderated spaces for balanced, civil conversation.                                          |
| **Localization**    | Regional Bias Index        | For the Korean version: identify local leanings (e.g., conservative vs. progressive press). |
| **Research**        | Bias Dataset Integration   | Partner with institutions studying bias and media literacy.                                 |


⚙️ Technical Foundation

Frontend: React / Next.js with TailwindCSS (for flexibility and speed).

Backend: Python (FastAPI / Django) for APIs and AI integration.

Database: PostgreSQL or MongoDB for scalable news storage.

AI Modules:

NLP models for sentiment and tone detection (BERT, RoBERTa, GPT-based).

Fine-tuned bias classification model trained on datasets like AllSides and Media Bias Fact Check.

Custom pipeline for identifying vague or manipulative phrasing.

🌏 Future: Korean Localization

Once the English version is stable:

Replace news sources with major Korean outlets (e.g., 조선일보, 한겨레, 경향신문, JTBC, 동아일보).

Retrain NLP models on Korean text to detect tone, bias, and implied sentiment.

Adjust typography and layout for Korean reading preferences and mobile culture.

Localize the “Bias Dashboard” to reflect South Korea’s unique media spectrum.

💬 Brand Essence

Empowering readers to rise above the algorithm.
Encouraging thought, not outrage.
Helping people understand — not just react.

## Product Requirements Document
PRODUCT REQUIREMENTS DOCUMENT (PRD)

PROJECT: Ground News - Multi-Perspective News Discovery Platform

DOCUMENT VERSION: 1.0
DATE: October 26, 2023

1. INTRODUCTION AND GOALS

1.1 Project Vision and Mission

Project Vision: A transparent news discovery platform that helps readers see every side of the story, breaking the cycle of algorithmic echo chambers.
Mission Statement: “See the story, not the spin.”

1.2 Business Objectives

1.2.1 Primary Goal: Provide users with a comprehensive, multi-perspective view of current events, empowering critical media consumption.
1.2.2 Secondary Goal: Establish a highly intuitive, neutral UI/UX that visually represents complex bias data clearly.
1.2.3 Future Goal: Successfully launch and validate the English MVP, followed by a localized, fully functional Korean version.

1.3 Target Audience (English MVP)

Educated, globally aware news consumers aged 20–45 (US, CA, UK). Users seek balance, are aware of echo chambers, value digital sophistication, and prioritize clarity, neutrality, and time-saving multi-perspective summaries.

2. CORE FEATURES AND REQUIREMENTS

2.1 Feature 1: Multi-Spectrum News Comparison

Requirement 2.1.1: System must aggregate articles covering the same event from sources categorized across the political spectrum (Left, Center, Right).
Requirement 2.1.2: A unified comparison view must display selected articles side-by-side.
Requirement 2.1.3: Users must be able to sort and filter displayed comparisons by topic, region, and political orientation.
Requirement 2.1.4: AI-generated summaries must provide a concise comparison of how different sources frame the core issue within the comparison view.

2.2 Feature 2: Bias & Language Detection (The Bias Lens)

Requirement 2.2.1: Implement an NLP pipeline to automatically scan article text and highlight emotionally charged words (e.g., “reckless,” “outraged”).
Requirement 2.2.2: The system must detect and highlight vague or manipulative phrases (e.g., “many experts claim,” “critics argue”).
Requirement 2.2.3: A tooltip must appear on hover/tap for any highlighted phrase, explaining the specific nature of the potential bias or framing technique.
Requirement 2.2.4: Bias detection methodology will be hybrid: Lexicon-based detection (LIWC, Media Bias Lexicon) supplemented by fine-tuned transformer models (BERT/RoBERTa).

2.3 Feature 3: Bias Distribution Dashboard

Requirement 2.3.1: The dashboard must visualize the political coverage distribution for specific topics using visual aids (heat maps, bar charts).
Requirement 2.3.2: The system must numerically quantify coverage leaning using a 5-point scale (1=Far Left to 5=Far Right).
Requirement 2.3.3: Interactive tools must allow exploration of coverage shift over time and the relative attention given to an issue by different political alignments.

2.4 Feature 4: Trending Issues Across the Spectrum

Requirement 2.4.1: AI-driven clustering mechanism (semantic similarity using sentence embeddings) must group disparate articles into coherent issue clusters dynamically.
Requirement 2.4.2: The system must identify and display the dominant framing or emphasis applied to a cluster by Left-leaning vs. Right-leaning sources.

2.5 Feature 5: Clean, Insight-Driven UI/UX

Requirement 2.5.1: Design aesthetic must be minimal, neutral, and emotionally calm, avoiding partisan colors (red/blue) in favor of muted tones.
Requirement 2.5.2: Typography must prioritize readability (e.g., Inter, Noto Sans).
Requirement 2.5.3: A prominent “Bias Lens” toggle must allow instant switching between aggregated neutral summaries and individual left/right framings.
Requirement 2.5.4: The interface must be mobile-first responsive.

3. TECHNICAL SPECIFICATIONS

3.1 Technology Stack (MVP)

Frontend: React / Next.js with TailwindCSS.
Backend: Python (FastAPI/Django) for API management and AI orchestration.
Database: PostgreSQL or MongoDB (for scalable news article storage).
AI Integration: Hugging Face transformers for NLP tasks (sentiment, tone, bias classification).

3.2 Data Aggregation Strategy

Sources will be curated initially based on data from AllSides, Media Bias Fact Check, and Ad Fontes Media. Initial dataset requires 4–6 balanced outlets per Left/Center/Right category. Data acquisition via RSS, public APIs (NewsAPI, GDELT). Schema must normalize: title, url, published_at, source_name, bias_rating, and NLP analysis fields.

3.3 AI Model Requirements

Bias classification models must be fine-tuned on annotated data to detect subtle framing. Emphasis on explainable AI outputs for bias tooltips. Latency target for bias analysis rendering: < 1.5 seconds.

4. FUTURE SCOPE & LOCALIZATION (KOREAN)

4.1 Korean Localization Constraints

The system must be architecturally prepared for multilingual support (UTF-8 schema fields).
NLP modules must be swappable to support Korean language morphology analyzers (KoNLPy/Khaiii).
Bias mapping must accommodate the South Korean political spectrum, necessitating dynamic UI label changes.

4.2 Expected Korean Sources (Post-MVP)

Inclusion of major South Korean outlets (e.g., 조선일보, 한겨레, 경향신문, JTBC, 동아일보).

5. DESIGN AND USABILITY REQUIREMENTS

5.1 Core Differentiation

The UX must feel like an analysis tool, not a consumption feed. Design must emphasize data visualization over sensationalism.

5.2 Neutral Aesthetic Mandates

Use grayscale or pastel-neutral palettes.
Design must adhere to accessibility standards (WCAG compliance).
User interaction flow must empower exploration (sliders, interactive charts) rather than passive scrolling.

6. PERFORMANCE AND SCALABILITY

6.1 Performance Targets

Initial Page Load: < 2 seconds (via CDN/static generation).
API Response Time (News Clusters): < 500 ms average latency.

6.2 Scalability Considerations

Architecture must be serverless-first (Vercel/AWS Lambda) to manage variable loads efficiently during early growth (estimated 10k MAU initially). Background ingestion pipelines must process new data and run model inference at least every 5 minutes.

7. EXTENDED FEATURE ROADMAP (BEYOND MVP)

7.1 Personalization

Algorithmic Transparency: Feature to display a visual summary of how a user's historical reading patterns are shaping their current content weighting/feed display.

7.2 Education

Media Literacy Mode: Interactive tutorials explaining specific logical fallacies or linguistic tactics detected by Feature 2.

7.3 Community

Moderated Cross-Spectrum Discussions: Civil, topic-specific forums integrated into issue cluster views.

7.4 Research

Bias Dataset Integration: API integration points for external academic research partnerships studying media bias.

## Technology Stack
# Technology Stack Documentation: Ground News

## 1. Overview and Guiding Principles

The technology stack for Ground News is chosen based on the core project requirements: high performance for data processing, sophisticated AI/NLP capabilities, and a clean, neutral user interface that prioritizes readability and data visualization. The architecture emphasizes modularity to facilitate future expansion, particularly the Korean localization efforts.

**Guiding Principles:**

*   **Efficiency and Speed:** Utilize modern frameworks (Next.js) for rapid frontend development and performance.
*   **AI-Centric Backend:** Python ecosystem for its dominance in NLP and ML development.
*   **Scalable Data Storage:** Reliable relational or document storage for complex news article metadata.
*   **Multilingual Readiness:** Architectural decisions accommodate easy swapping of NLP models and locale-specific configurations.

## 2. Frontend Stack

The frontend is designed to deliver a clean, data-driven, and responsive user experience, adhering strictly to the neutral, emotionally calm design principles.

| Technology | Purpose | Justification |
| :--- | :--- | :--- |
| **Next.js (React)** | Primary Web Framework | Offers server-side rendering (SSR) and static site generation (SSG) for optimal performance and SEO. Ideal for the mobile-first requirement. |
| **TypeScript** | Language | Adds strong typing for robust development, crucial when dealing with complex data structures from AI analysis. |
| **Tailwind CSS** | Styling Framework | Enables utility-first, highly customizable styling, perfect for enforcing the specific neutral color palette and minimalist design language. |
| **ShadCN/UI** | Component Library | Provides highly accessible, unopinionated, and customizable React components that align with the data-centric, modern aesthetic. |
| **Chart.js / Recharts** | Data Visualization | Used for rendering the Bias Distribution Dashboard (heatmaps, spectrum charts) efficiently within the React environment. |

## 3. Backend and API Stack

The backend is responsible for data ingestion, processing, clustering, and serving the analyzed data to the frontend via robust APIs.

| Technology | Purpose | Justification |
| :--- | :--- | :--- |
| **Python** | Core Backend Language | The industry standard for AI/ML, providing unparalleled access to NLP libraries and data science tooling. |
| **FastAPI** | API Framework | Chosen over Django/Flask for its extremely high performance, asynchronous capabilities (ASGI), and built-in data validation (Pydantic), essential for serving real-time analysis results. |
| **PostgreSQL** | Primary Database (Structured Data) | Highly reliable, transactional database capable of handling structured metadata, source ratings, and user data. Supports advanced indexing for quick lookups. |
| **MongoDB (Alternative/Auxiliary)** | Article Content Storage | Could be used for storing the raw, semi-structured article texts and rapidly evolving ingestion logs. |
| **Redis / RabbitMQ** | Caching & Job Queuing | Used for caching frequently requested bias summaries and managing asynchronous background tasks like news ingestion and model inference. |

## 4. AI and Data Processing Modules

This layer is the core differentiator, requiring specialized NLP tools to perform bias detection and issue clustering.

| Technology | Purpose | Justification |
| :--- | :--- | :--- |
| **Hugging Face Transformers** | Core NLP Models | Provides access to pre-trained models (e.g., BERT, RoBERTa, DeBERTa) for fine-tuning on bias classification tasks. |
| **Sentence-Transformers** | Semantic Clustering | Used for generating vector embeddings of article text to perform highly accurate, scalable issue clustering via cosine similarity ($\gt 0.80$ threshold). |
| **Custom Linguistic Lexicons** | Phase 1 Bias Detection | Incorporation of established lists (e.g., LIWC, Media Bias Lexicon Project) to create a transparent, rule-based baseline for identifying sensationalist or vague terms. |
| **PyTorch / TensorFlow** | ML Framework | Underpins the custom fine-tuning and deployment of the specialized bias detection models. |
| **KoNLPy / Khaiii (Future)** | Korean NLP Preprocessing | Necessary for future Korean localization, handling morphological analysis, tokenization, and part-of-speech tagging for Hangul. |
| **XLM-RoBERTa / LaBSE (Future)** | Multilingual Embeddings | Used for comparing semantic similarity across English and Korean documents, ensuring cross-lingual clustering is feasible post-localization. |

## 5. Infrastructure and DevOps

The infrastructure prioritizes speed of iteration and cost-efficiency for the MVP phase, while allowing for seamless scaling.

| Technology | Purpose | Justification |
| :--- | :--- | :--- |
| **Vercel** | Frontend Hosting & Serverless Functions | Excellent performance for Next.js deployments, automatic CDN integration, and simple CI/CD via Git integration. |
| **AWS Lambda / Railway** | Backend Microservices / Ingestion | Serverless or containerized deployment for cost-effective execution of Python ingestion pipelines and model inference jobs. |
| **GitHub / Git-SCN** | Version Control & Collaboration | Essential for managing checkpoints and transparent iteration between project contributors. |
| **NewsAPI / GDELT** | Data Aggregation | Primary sources for initial article ingestion; supplemented by targeted RSS/web scraping for specific sources. |

## 6. Bias Distribution & Data Modeling

The data structure must inherently support the multi-point political spectrum required for bias mapping.

**Bias Numerical Mapping (5-Point Scale):**

| Numerical Value | Text Label | Color Mapping (Neutral UI) |
| :--- | :--- | :--- |
| 1 | Far Left | Deep Blue (Conceptual) |
| 2 | Left | Light Blue (Conceptual) |
| 3 | Center | Neutral Gray |
| 4 | Right | Light Red (Conceptual) |
| 5 | Far Right | Deep Red (Conceptual) |

**Data Schema Considerations:**

*   **Article Metadata:** Must include `source_id`, `published_at`, `language`, `topic_cluster_id`.
*   **Bias Layer:** Dedicated fields for `third_party_bias_score` (from external sources), `calculated_bias_score` (AI inference), and `user_adjustment_count` (for crowdsourced refinement).
*   **Linguistic Analysis Output:** A JSON object detailing findings from the NLP pipeline, including keyword highlights, emotional scores, and identified framing techniques.

This stack is lean, focused on rapid iteration (MVP), and deeply integrated with Python's strengths in advanced linguistic analysis, providing the foundation necessary to deliver the core promise of "See the story, not the spin."

## Project Structure
# Project Structure Document: Ground News Platform

## 1. Project Overview

**Project Name:** Ground News
**Purpose:** A transparent news discovery platform focused on multi-perspective aggregation and bias detection to combat echo chambers.
**Technology Stack:** Next.js/React (Frontend), FastAPI/Python (Backend/AI), PostgreSQL/MongoDB (Database).

## 2. Directory Structure

```
/ground-news
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   └── feature_request.md
│   └── workflows/
│       └── ci_cd.yml
├── .vscode/
│   └── settings.json
├── .husky/
├── .prettierrc.json
├── README.md
├── next.config.js
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── /api/
│   ├── __init__.py
│   ├── main.py (FastAPI application entry point)
│   └── dependencies.py
├── /data_pipelines/
│   ├── ingestion/
│   │   ├── __init__.py
│   │   └── aggregator.py (Handles RSS/API fetching)
│   ├── processing/
│   │   ├── __init__.py
│   │   └── normalization.py (Data cleaning and structuring)
│   └── bias_calibration/
│       └── calibration_scripts.py (Scripts for reference data integration)
├── /db/
│   ├── models/
│   │   ├── __init__.py
│   │   ├── user_model.py
│   │   └── article_model.py (Schema definitions: title, url, source_id, bias_score, tone_analysis)
│   └── migrations/
├── /frontend/
│   ├── public/
│   │   ├── images/
│   │   └── favicon.ico
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx (Main dashboard/landing page)
│   │   ├── components/
│   │   │   ├── common/ (Buttons, Typography, Layout components)
│   │   │   ├── bias/ (BiasLensToggle, SpectrumChart, BiasIndicator)
│   │   │   └── news/ (ArticleCard, ComparisonView)
│   │   ├── lib/
│   │   │   ├── api.ts (Client-side data fetching)
│   │   │   └── utils.ts (General utility functions)
│   │   ├── styles/
│   │   │   └── globals.css (Tailwind directives and custom styles)
│   │   └── hooks/
│       └── useBiasLens.ts (State management for bias toggles)
├── /nlp_services/
│   ├── __init__.py
│   ├── models/
│   │   ├── embeddings_model.py (Sentence-transformer setup)
│   │   └── classifier_model.py (Fine-tuned BERT/RoBERTa instances)
│   ├── pipelines/
│   │   ├── bias_detection.py (Handles lexicon matching and ML inference)
│   │   └── topic_clustering.py (Implementation of Semantic Similarity/BERTopic)
│   └── services/
│       └── inference_service.py (Wrapper for model serving)
├── /source_management/
│   ├── initial_sources.json (Seed list of English bias-rated outlets)
│   └── spectrum_mapping.py (Defines 5-point bias scale mapping: 1=Far Left, 5=Far Right)
└── .gitignore
```

## 3. Detailed Directory Explanations

### `/api` (Backend Core - FastAPI)
Houses the primary entry point for backend services, handling routing, request validation, and connecting the frontend requests to data retrieval and NLP analysis layers. `main.py` initializes the FastAPI application and defines core endpoints (e.g., `/articles`, `/cluster/{topic_id}`).

### `/data_pipelines`
Responsible for the continuous flow of news content from external sources into the database and preparing it for analysis.
*   `ingestion/`: Manages external API calls (NewsAPI, GDELT) and scheduled scraping jobs. Uses compliant methods per Source Aggregation Strategy.
*   `processing/`: Cleans, standardizes, and structures raw incoming data into the database schema defined in `/db/models`.
*   `bias_calibration/`: Scripts used for initial loading of reference data (AllSides scores) and periodic retraining/validation of NLP models against established baselines.

### `/db`
Data layer definition.
*   `models/`: Defines the PostgreSQL or MongoDB schemas. Critical model is `article_model.py`, which must include fields for `bias_score` (1-5 numerical scale) and `tone_analysis` (JSON object detailing detected emotional words/phrases).
*   `migrations/`: Stores database schema change scripts.

### `/frontend` (Next.js/React)
The user-facing application, prioritizing clean, neutral design and rapid interaction.
*   `src/app/`: Standard Next.js routing structure. `page.tsx` serves the core interactive dashboard.
*   `src/components/bias/`: Contains components central to the platform's differentiation, such as the `BiasLensToggle` and interactive visualization elements based on TailwindCSS and ShadCN components, ensuring a minimal aesthetic.
*   `src/lib/`: Shared client-side utilities, especially API interaction logic which must efficiently query pre-computed bias data.

### `/nlp_services`
The dedicated home for all Artificial Intelligence and Natural Language Processing modules. This separation ensures backend stability and allows for independent scaling of high-computation tasks.
*   `models/`: Contains saved weights and configurations for fine-tuned transformer models used for bias detection and framing analysis.
*   `pipelines/`: Implements the core logic for turning text into actionable data points:
    *   `bias_detection.py`: Executes the hybrid methodology (Lexicon + ML Model) to score text.
    *   `topic_clustering.py`: Executes semantic similarity matching (cosine similarity on embeddings) to group related articles into Issue Clusters.
*   `services/inference_service.py`: A lightweight wrapper designed to be easily swapped out later for Korean-language model endpoints (per Korean Localization Constraint).

### `/source_management`
Configuration files defining the curated set of news outlets.
*   `initial_sources.json`: Contains the initial 4-6 sources per Left/Center/Right category, including their reference bias ratings from third-party sources.
*   `spectrum_mapping.py`: Defines the fixed 5-point numerical mapping (1 to 5) used internally for filtering and display, aligning with the Bias Distribution Definition.

## 4. Configuration Files

*   `.github/workflows/ci_cd.yml`: Defines automated checks for linting, testing, and deployment staging upon Git push events.
*   `.prettierrc.json`: Ensures consistent code formatting across the multidisciplinary team (Python, TypeScript/JavaScript).
*   `next.config.js`: Configures environment variables, image optimization, and potential redirects for the Next.js application.
*   `tailwind.config.js`: Crucially defines the neutral color palette, explicitly avoiding high-contrast primary reds and blues to support the core UI/UX differentiation principle. Custom utilities for muted, analysis-focused presentation will be defined here.
*   `package.json`: Lists all dependencies for the Node.js/Frontend ecosystem (React, Next, Tailwind, data fetching libraries).
*   `tsconfig.json`: TypeScript configuration for strong typing across the frontend layer.

## Database Schema Design
# SCHEMADESIGN: Ground News Data Models

## 1. Overview & Rationale

This schema design prioritizes scalability for handling large volumes of unstructured news data, efficient retrieval for side-by-side comparison, and robust data fields necessary for advanced AI-driven bias analysis. We opt for a relational database (PostgreSQL) as the core, leveraging its JSONB capabilities to store complex, semi-structured bias analysis outputs without sacrificing transactional integrity for core article metadata.

The design supports the core functionality:
1.  **Source Aggregation:** Tracking and rating news publishers.
2.  **Article Storage:** Normalized storage of raw and processed article data.
3.  **Bias Analysis Storage:** Dedicated fields for NLP outputs, supporting both lexicon and ML detection methods.
4.  **Topic Clustering:** Metadata to group semantically similar articles across publishers.
5.  **Multilingual Support:** Design constraints anticipating future Korean localization.

## 2. Core Entities & Schema Tables

### Table: `Publishers` (Source Aggregation & Bias Calibration)

Stores metadata for every news outlet aggregated by the platform.

| Field Name | Data Type | Constraints/Description | Relation |
| :--- | :--- | :--- | :--- |
| `publisher_id` | SERIAL / UUID | PRIMARY KEY | |
| `name` | VARCHAR(255) | NOT NULL, Unique name of the outlet (e.g., \"The Guardian\") | |
| `url_base` | VARCHAR(512) | Root domain for source tracking. | |
| `language_code` | VARCHAR(10) | ISO 639-1 code (e.g., \"en\", \"ko\"). Critical for localization. | |
| `initial_bias_score` | SMALLINT | Numerical bias score (1-5, following the 5-point spectrum defined in documentation). | |
| `initial_reliability_rating` | VARCHAR(50) | Based on external sources (e.g., \"High\", \"Mixed\"). | |
| `is_active` | BOOLEAN | Default TRUE. Flag for content ingestion. | |
| `last_ingested_at` | TIMESTAMP WITH TIME ZONE | Timestamp of the last successful article pull. | |
| `spectrum_metadata` | JSONB | Stores metadata from third parties (e.g., AllSides category, Ad Fontes quadrants). | |
| `created_at` | TIMESTAMP WITH TIME ZONE | DEFAULT NOW() | |

### Table: `Articles` (Primary Data Store)

Stores individual news items, normalized for easy comparison.

| Field Name | Data Type | Constraints/Description | Relation |
| :--- | :--- | :--- | :--- |
| `article_id` | SERIAL / UUID | PRIMARY KEY | |
| `publisher_id` | INTEGER | NOT NULL | FK to `Publishers` |
| `external_url` | VARCHAR(1024) | NOT NULL, Original source URL. | |
| `title` | VARCHAR(512) | NOT NULL, Normalized article title. | |
| `summary_original` | TEXT | AI-generated neutral summary of the article body. | |
| `content_hash` | VARCHAR(64) | SHA-256 hash of the main article body for duplication checking. | |
| `published_at` | TIMESTAMP WITH TIME ZONE | NOT NULL, Original publication time. | |
| `ingested_at` | TIMESTAMP WITH TIME ZONE | Time the article was added to the database. | |
| `language_code` | VARCHAR(10) | Reflects the primary language of the content. | |

### Table: `BiasAnalysis` (NLP Output Storage)

Stores the detailed results from the AI bias detection pipeline. Stored separately for performance isolation from core article data.

| Field Name | Data Type | Constraints/Description | Relation |
| :--- | :--- | :--- | :--- |
| `analysis_id` | SERIAL / UUID | PRIMARY KEY | |
| `article_id` | INTEGER | NOT NULL, UNIQUE | FK to `Articles` |
| `bias_inference_score` | SMALLINT | The calculated final bias score (1-5) determined by the model for this specific article. | |
| `emotional_intensity_score` | NUMERIC(4, 3) | Score 0.000 to 1.000 for overall emotional charge. | |
| `lexicon_hit_count` | INTEGER | Total count of terms identified via the predefined lexicon (Phase 1). | |
| `manipulative_phrases` | JSONB | Array of identified manipulative phrases and their locations/reasons. | |
| `sentiment_analysis` | JSONB | Detailed output from sentiment models (e.g., polarity, subjectivity). | |
| `bias_markers` | JSONB | Detailed array of identified emotionally charged words and their associated tags (e.g., {\"word\": \"slammed\", \"type\": \"emotion\", \"severity\": 0.8}). | |
| `analysis_version` | VARCHAR(20) | Tracks which NLP model version generated this analysis. | |
| `analyzed_at` | TIMESTAMP WITH TIME ZONE | Timestamp of the last successful analysis run. | |

### Table: `IssueClusters` (Topic Clustering)

Defines the automatically generated or curated topics that group articles for comparison views.

| Field Name | Data Type | Constraints/Description | Relation |
| :--- | :--- | :--- | :--- |
| `cluster_id` | SERIAL / UUID | PRIMARY KEY | |
| `cluster_name_primary` | VARCHAR(255) | NOT NULL, e.g., \"Healthcare Reform Bill Vote\". | |
| `cluster_label_ai` | VARCHAR(255) | The label suggested by the Topic Modeling NLP output (e.g., \"policy\"). | |
| `representative_article_id` | INTEGER | Optional link to one article that best represents the cluster for display. | FK to `Articles` |
| `created_at` | TIMESTAMP WITH TIME ZONE | | |
| `updated_at` | TIMESTAMP WITH TIME ZONE | | |
| `spectrum_distribution` | JSONB | Stores the aggregated bias distribution data for the cluster (e.g., {\"Left\": 40, \"Center\": 30, \"Right\": 30}). | |

### Table: `ArticleClusterMap` (Many-to-Many Mapping)

Links articles to the topics they belong to. Handles articles that cover multiple issues.

| Field Name | Data Type | Constraints/Description | Relation |
| :--- | :--- | :--- | :--- |
| `article_id` | INTEGER | PRIMARY KEY (Composite) | FK to `Articles` |
| `cluster_id` | INTEGER | PRIMARY KEY (Composite) | FK to `IssueClusters` |
| `similarity_score` | NUMERIC(4, 3) | Cosine similarity score leading to assignment into this cluster (> 0.80 threshold). | |
| `is_primary_topic` | BOOLEAN | Flag if this article is primarily about this cluster. | |

## 3. Relationships & Data Flow

### A. Ingestion Pipeline Flow:

1.  **Ingestion:** New article data hits the system and is validated against `publisher_id`. If the article content is novel (based on `content_hash`), it is stored in `Articles`.
2.  **Clustering:** The `title` and initial paragraphs are used to generate embeddings. The similarity engine checks `IssueClusters` and populates `ArticleClusterMap`.
3.  **Analysis (Asynchronous):** A background job queues the article for NLP processing.
4.  **Bias Writeback:** Once NLP models complete sentiment, tone, and lexicon checks, the results are written to the `BiasAnalysis` table, linked via `article_id`.
5.  **Distribution Update (Asynchronous):** The system recalculates the `spectrum_distribution` in the relevant `IssueClusters` table based on the newly added `BiasAnalysis` scores.

### B. Read/Comparison Flow:

1.  A user requests a comparison for Topic X (Cluster ID `C1`).
2.  The system retrieves the `spectrum_distribution` from `IssueClusters` for display on the Bias Dashboard.
3.  The system queries `ArticleClusterMap` to find all associated `article_id`s for `C1`.
4.  The system joins `Articles` and `BiasAnalysis` tables on `article_id` to retrieve the required text, summaries, and specific bias markers needed for the side-by-side comparison UI.

## 4. Localization Considerations (Korean Adaptation)

The schema is designed with placeholders and data types to support future Korean localization (`ko`):

*   **`Publishers.language_code`:** Essential for filtering source sets. Korean sources will have `language_code = 'ko'`.
*   **`Articles.language_code`:** Ensures NLP pipelines know which language model (English vs. Korean BERT) to run against the content.
*   **JSONB Flexibility:** Fields like `spectrum_metadata` and `bias_markers` use JSONB, allowing the South Korean political spectrum labels (which may differ from US Left/Right definitions) to be stored without altering the core relational structure. For Korean localization, the `initial_bias_score` mapping may need to be redefined or dynamically mapped via a look-up table not detailed here, but the 1-5 integer remains stable for visual representation.
*   **NLP Microservices:** The separation between `Articles` and `BiasAnalysis` is crucial, as the NLP layer will operate as a separate service, allowing easy swapping of the underlying language model (e.g., moving from standard BERT to a Korean-specific model like KoBERT).

## User Flow
USERFLOW DOCUMENTATION: Ground News

1. CORE USER JOURNEYS AND FLOWS

This section outlines the primary pathways a user will take through the Ground News platform, focusing on achieving the core mission: seeing multi-perspective news coverage.

1.1. Flow 1: Discovering a Multi-Perspective Comparison (The Main Use Case)

Goal: User finds a major trending topic and compares how different sources cover it.

| Step | User Action | System Response / Screen View | Key Features Engaged |
| :--- | :--- | :--- | :--- |
| 1.1.1 | **Landing Page Visit (Home Screen)** | Displays a neutral, calm feed prioritized by trending issues across the spectrum (Core Feature 4). | Trending Issues Cluster, Clean UI/UX (Principle 5) |
| 1.1.2 | User taps on a high-priority issue cluster, e.g., "Federal Reserve Rate Hike." | System navigates to the **Issue Comparison View**. | Issue Clustering Mechanism (Phase 2) |
| 1.1.3 | **Issue Comparison View** | Displays aggregated articles related to the "Rate Hike." Articles are grouped by source political leaning (Left, Center, Right). | Multi-Spectrum News Comparison (Core Feature 1) |
| 1.1.4 | User taps on an article headline from a specific source (e.g., The Wall Street Journal). | Article View loads, displaying the full text (or initial paragraphs) alongside the **Bias Lens Toggle** (Core Feature 5). | Bias Lens Toggle, Clean UI/UX |
| 1.1.5 | User engages with the **Bias Detection System** on a paragraph. | Highlights emotionally charged or vague phrases. A tooltip appears upon hover/tap explaining the detected bias type (e.g., "Emotional Amplification: uses 'devastating' to describe market reaction"). | Bias & Language Detection (Core Feature 2), Lexicon-Based Detection (Phase 1) |
| 1.1.6 | User utilizes the **Bias Lens Toggle** to switch from "Neutral Summary" to "Right Framing." | The UI dynamically re-renders the article content, potentially using AI summaries or highlighting linguistic differences to emphasize the Right-leaning perspective on the same facts. | Bias Lens Toggle (Core Feature 5) |
| 1.1.7 | User returns to the Issue Comparison View and taps the "Bias Distribution Dashboard" card for this topic. | Navigates to the **Dashboard View** filtered by the current topic. | Bias Distribution Dashboard (Core Feature 3) |
| 1.1.8 | **Dashboard View** | Visualizes a stacked bar chart showing the source distribution for this specific topic (e.g., 50% Right, 35% Center, 15% Left coverage). | Bias Distribution Definition (Numerical Scale 4/5) |

1.2. Flow 2: Exploring Source Reliability and Bias Landscape

Goal: User wants to understand the overall bias rating of a source they are unfamiliar with.

| Step | User Action | System Response / Screen View | Key Features Engaged |
| :--- | :--- | :--- | :--- |
| 2.1.1 | User navigates to the **Source Directory/Index Page** (accessible via main navigation). | Displays a sortable, filterable list of all aggregated news outlets. | Source Aggregation Strategy (Step 2) |
| 2.1.2 | User filters the list by "Center" bias rating. | The list dynamically updates to show only sources rated 3 on the 5-point scale. | Bias Distribution Definition (Numerical Scale 3) |
| 2.1.3 | User taps on a specific source (e.g., "AP News"). | Navigates to the **Source Profile Page**. | Source Aggregation Strategy |
| 2.1.4 | **Source Profile Page** | Displays the source's overall bias score (e.g., 3.1), reliability rating, example coverage headlines, and a breakdown of recent coverage distribution across topics. | Bias Distribution Dashboard |
| 2.1.5 | User sees a note: "Bias Score derived from 70% MBFC data, 30% User Feedback." | Tooltip explaining the hybrid methodology used for source classification. | Bias Determination Methodology (User Feedback Integration) |

1.3. Flow 3: Learning Media Literacy (Educational Path)

Goal: User wants to actively improve their critical reading skills.

| Step | User Action | System Response / Screen View | Key Features Engaged |
| :--- | :--- | :--- | :--- |
| 3.1.1 | User accesses the "Media Literacy Hub" via the main menu. | Landing page for educational resources. | Education Category Feature |
| 3.1.2 | User selects the "Detecting Emotional Language" module. | Loads the **Media Literacy Mode** (an interactive tutorial). | Media Literacy Mode |
| 3.1.3 | **Interactive Tutorial Screen** | Presents a neutral sentence, then presents three variations, one with high emotional charge. User must identify the biased sentence. | Bias & Language Detection (Core Feature 2) |
| 3.1.4 | User incorrectly selects the least biased option. | System highlights the emotionally charged words (identified via Lexicon-Based Detection) and provides an explanation for why they contribute to bias. | Bias Detection Methodology (Phase 1) |
| 3.1.5 | User successfully identifies the manipulative phrase. | System confirms and moves to the next concept (e.g., Vague Attribution). | User Empowerment Flow |

2. WIREFRAME DESCRIPTION AND INTERACTION PATTERNS

The UI/UX emphasizes neutrality, data visualization, and minimal cognitive load, adhering to the Data-Centric Minimalism principle.

2.1. Home Screen / Dashboard View

*   **Layout:** Single, vertically scrolling feed. Dominated by neutral backgrounds (Ivory/Soft Gray).
*   **Primary Element:** "Trending Issues Clusters." Each cluster is represented by a card featuring:
    *   Topic Title (e.g., "Supreme Court Ruling on EPA").
    *   A small, embedded **Bias Distribution Bar** (showing Left/Center/Right mix for that topic).
    *   Number of active articles.
*   **Interaction:** Swiping left/right on a Cluster Card reveals quick filter options (Region, Timeframe). Tapping the card navigates to the Multi-Perspective Comparison View (Flow 1).
*   **Navigation Bar (Bottom Mobile-First):** Home, Search (for specific topics/sources), Dashboard, Settings.

2.2. Issue Comparison View (The Core Comparison Screen)

*   **Layout:** Split vertically or horizontally depending on screen size, prioritizing side-by-side reading.
*   **Top Section:** Topic Header, with a prominent, clickable **"Bias Distribution Dashboard"** link.
*   **Article Cards:** Articles are presented in columns or tabs labeled by source leaning (Left, Center, Right).
*   **Interaction - Bias Lens:** A fixed toggle bar usually sits above the article text. Default state is "Neutral Summary/AI Synopsis." Switching the toggle instantly changes the primary view to showcase the selected political framing (e.g., clicking "Right" ensures the Right-leaning article text is dominant).
*   **Interaction - Highlighting:** Bias detection highlights appear inline. Interaction is based on touch/hover for tooltips, maintaining reading flow.

2.3. Bias & Language Detection Tooltips

*   **Trigger:** Hovering over or tapping highlighted text (e.g., a word identified by the lexicon or ML model).
*   **Appearance:** A small, context-sensitive modal or tooltip appears adjacent to the word.
*   **Content:** Must be factual and neutral, e.g., "Bias Detected: Emotional Word. Rationale: 'Explosion' suggests heightened conflict where 'increase' might be factually accurate."
*   **UX Principle:** Tooltips must disappear instantly upon cursor movement or screen tap to prevent distraction.

2.4. Bias Distribution Dashboard

*   **Visuals:** Heavy reliance on clean geometric visualization (bar charts, radial heatmaps). No bright primary colors are used for the spectrum; muted, progressive shades of blue/red against a neutral background are employed (e.g., the 5-point numerical scale visualization).
*   **Interactivity:** Filters allow users to adjust the time frame (Last 24h, Last Week) or region, updating the chart data dynamically (latency target < 1.5s).

3. DATA AND AI INTERACTION PATTERNS

3.1. Content Ingestion & Clustering

*   **Pattern:** Background Service (Non-User Facing). Ingests articles -> Runs NLP embedding model -> Calculates Cosine Similarity against existing clusters -> Assigns new article to the highest-similarity cluster (Threshold > 0.80) -> Updates Topic Modeling (LDA/BERTopic).
*   **User Feedback Loop:** If a user manually refines a cluster label, this action is logged and fed back into the ML retraining pipeline (Human-in-the-Loop Feedback).

3.2. Bias Analysis Execution

*   **Trigger Points:**
    1.  Upon initial article ingestion.
    2.  When a user specifically requests the "Bias Lens" to switch to a specific framing (triggering context-aware analysis).
*   **Mechanism:** API call to the localized NLP microservice (BERT/RoBERTa). The service scans for lexicon matches AND runs the fine-tuned bias classification model.
*   **Output:** A structured JSON object containing word-level annotations (start index, end index, bias type, explanation key). This structure is cached to minimize repeated analysis for the same article unless the source material changes significantly.

3.3. Algorithmic Transparency

*   **Feature Location:** Within the main user settings panel.
*   **Interaction:** A section titled "Your Filtered View." Shows a simple visual representation of how the user's previous interactions (sources read, topics favored) have skewed their algorithmic weighting.
*   **Control:** Users can reset this profile or manually adjust sliders to de-emphasize certain political leanings they wish to avoid seeing in future aggregate views, directly addressing the Personalized Algorithmic Transparency goal.

## Styling Guidelines
# Ground News: Styling Guidelines Document

## 1. Introduction & Vision

This document outlines the styling guidelines and design system principles for the Ground News platform. Our styling choices are driven directly by our mission: “See the story, not the spin.”

The core design mandate is to create a **neutral, calm, and analytical environment** that actively counteracts the emotional volatility of partisan news consumption. The interface must feel trustworthy, data-driven, and objective.

**Target Audience Implication:** Our educated, digitally native audience values clarity, sophistication, and transparency. The design must reflect modern usability standards while eschewing visual clutter and political signaling.

## 2. Color Palette: Neutrality and Data Representation

The color palette is deliberately subdued to prevent visual fatigue and avoid emotional priming often associated with political news.

### 2.1 Primary Palette (Base & UI)

These colors form the backbone of the interface—backgrounds, text, and primary interactive elements.

| Name | Hex Code | Usage | Rationale |
| :--- | :--- | :--- | :--- |
| **Background / Canvas** | `#F9F9F9` (Near White/Ivory) | Primary background, reading surfaces. | Softer than stark white; reduces eye strain during long reading sessions. |
| **Surface / Card** | `#FFFFFF` (Pure White) | Article cards, modal backgrounds, primary comparison windows. | Provides necessary contrast for structure while maintaining minimalism. |
| **Primary Text** | `#1A1A1A` (Near Black) | Body copy, main headlines. | High contrast for maximum readability (WCAG AA compliance). |
| **Secondary Text / UI Accent** | `#666666` (Medium Gray) | Metadata, tooltips, disabled states, subtle dividers. | Used for non-essential, analytical information. |
| **Borders / Dividers** | `#E0E0E0` (Light Gray) | Card borders, subtle separation lines. | Minimalist structuring; avoids heavy framing. |
| **Interactive / Focus** | `#007AFF` (Standard System Blue) | Primary buttons, active states, focus rings (used sparingly). | Standard accessibility focus color; chosen over partisan colors. |

### 2.2 Bias Spectrum Palette (Data Visualization)

Colors must clearly represent the political spectrum without being overly aggressive (i.e., avoiding pure, saturated Red and Blue). This palette is used primarily in the Bias Distribution Dashboard and comparison views.

| Scale Point | Label | Hex Code | Rationale |
| :--- | :--- | :--- | :--- |
| 1 (Far Left) | Far Left | `#2D5D82` (Deep Slate Blue) | Deep, authoritative, but muted. |
| 2 (Left) | Left | `#5E9AD1` (Lighter Blue) | Standard Left-leaning representation. |
| 3 (Center) | Center / Neutral | `#CCCCCC` (Soft Neutral Gray) | True neutrality; used for unbiased content or the center axis. |
| 4 (Right) | Right | `#C95959` (Muted Salmon/Red) | Indicates leaning without pure aggressive red. |
| 5 (Far Right) | Far Right | `#A62A2A` (Deep Burgundy/Maroon) | Deep, authoritative tone for the far edge. |

**Note on Bias Highlighting:** When highlighting emotionally charged words in articles, use a subtle, persistent yellow (`#FFF7B7`) for general emotional charge, reserving spectrum colors only for overall source categorization.

## 3. Typography: Clarity and Authority

Typography is critical for embodying the "analysis, not consumption" UX. Readability and a clean, modern appearance are paramount.

**Font Family:** **Inter** (or close alternative like DM Sans or Noto Sans for broader multilingual support, particularly crucial for future Korean localization).

Inter provides excellent clarity on digital screens across various weights and sizes, aligning with our data-centric, modern aesthetic.

### 3.1 Type Scale (Mobile-First)

All sizing is based on a fluid, responsive scale (using REMs or scaled pixels).

| Element | Font Weight | Size (Mobile Base) | Usage Context |
| :--- | :--- | :--- | :--- |
| **H1 (Page Title)** | Bold (700) | 28px | Primary Dashboard Titles (e.g., Bias Distribution Dashboard) |
| **H2 (Section Header)** | Semi-Bold (600) | 22px | Major feature sections, comparison view titles. |
| **H3 (Article Headline)** | Medium (500) | 18px | Headlines within the multi-spectrum comparison view. |
| **Body Text (Lg)** | Regular (400) | 16px | Main article reading text (when viewing extracted content). |
| **Body Text (Base)** | Regular (400) | 14px | Tooltips, list items, metadata. |
| **Caption / Metadata** | Regular (400) | 12px | Timestamps, source attribution, numerical data labels. |
| **Bias Highlight** | Medium (500) | 14px / 15px | Emotionally charged words within highlighted text. |

**Line Height:** Generous line height (1.5x font size) must be maintained in body text to improve reading flow and reduce density.

## 4. UI/UX Principles: Analysis Over Outrage

The core interaction design reinforces the platform's goal: empowering critical reading.

### 4.1 Neutral Aesthetic & Minimalism

*   **Whitespace:** Liberal use of whitespace is non-negotiable. Content should breathe, facilitating focused analysis rather than overwhelming the user.
*   **Borders and Shadows:** Use thin, light borders (`#E0E0E0`) instead of heavy drop shadows. Components should feel light and layered, not heavy or opaque.
*   **Iconography:** Icons must be clean, outline-based (stroke weight 1.5–2px), and functionally driven. Avoid complex, stylized, or aggressively colored icons.

### 4.2 Interaction & Control

#### A. The Bias Lens Toggle
This is the signature UI feature. It must be instantly accessible (e.g., a persistent bottom tab or top navigation toggle).

*   **Function:** Allows users to switch the article content view between:
    1.  **Neutral Summary:** AI-generated, de-biased summary (default).
    2.  **Left Frame:** Highlights language and framing consistent with Left-leaning sources.
    3.  **Right Frame:** Highlights language and framing consistent with Right-leaning sources.
*   **Visual State:** The selected mode must be clearly indicated via high contrast against the Primary Text color, perhaps using a subtle underline or background fill in the **Interactive Blue (`#007AFF`)**.

#### B. Bias Indicators and Tooltips
When bias detection highlights text:

*   **Highlighting:** The detected phrase uses the **Bias Highlight Yellow (`#FFF7B7`)**.
*   **Interaction:** A click or hover triggers a highly structured tooltip.
*   **Tooltip Content:** Must clearly state *why* the term was flagged, linking back to the bias methodology (e.g., "Flagged: Emotionally Charged Verb," "Flagged: Vague Attribution"). This reinforces media literacy.

### 4.3 Data Visualization

Data visualizations (Bias Distribution Dashboard, Spectrum Charts) must adhere strictly to the **Bias Spectrum Palette**.

*   **Simplicity:** Visuals should prioritize conveying the political distribution clearly. Heat maps should use subtle intensity changes rather than color saturation shifts where possible.
*   **Interactivity:** All charts must be interactive, allowing users to drill down from a high-level distribution into specific underlying data points (sources).

## 5. Component Library Foundations (TailwindCSS/ShadCN Mapping)

The implementation relies on TailwindCSS utility classes, structured around high-quality, accessible components (mirrored by ShadCN UI patterns).

*   **Buttons:** Primary actions use the **Interactive Blue** on a white/light background. Secondary actions use ghost or light gray styling. **Crucially, no button should use Red or Blue hues as background colors unless explicitly representing the bias spectrum (e.g., a data legend).**
*   **Cards:** Use `bg-white` with a subtle border or shadow for elevation. Padding should be generous (e.g., `p-4` or `p-6`).
*   **Forms/Inputs:** Input fields should adopt the **Background/Canvas** color (`#F9F9F9`) for the field area, with a **Borders/Dividers** (`#E0E0E0`) focus ring when active.

## 6. Future Localization Considerations (Korean Adaptation)

While the initial build uses English-centric fonts and structures, the following must be maintained to ease Korean localization:

1.  **Font Fallbacks:** Ensure the primary font stack includes Noto Sans KR or similar CJK-compatible fonts to gracefully handle Hangul characters when they are introduced.
2.  **Schema Agnostic Design:** Color and spectrum definitions (Section 2.2) must be configurable variables mapped via locale files. The visualization logic should accept a dynamic spectrum definition (e.g., for the Korean spectrum, the center point might shift slightly based on local cultural context).
3.  **Spacing Metrics:** UI spacing should remain fluid enough to accommodate the visual density differences between English and Korean text blocks.
