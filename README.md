<picture><source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg"><img src="assets/banner-light.svg" alt="Timothée Maurin, beside a line drawing of a skewed distribution with its uneven 90% prediction interval marked" width="100%"></picture>

Analyst at BlackRock on Aladdin Wealth, based in London. BSc Data Science graduate from UCL (First Class Honours, 79%, top 10% of cohort). I work on conformal prediction, quantitative risk and agentic AI systems. English and French (native).

[LinkedIn](https://www.linkedin.com/in/timoth%C3%A9e-maurin-945653216/) · [Email](mailto:timotheemaurin05@gmail.com)

## Projects

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/router-dark.svg"><img src="assets/router-light.svg" alt="Line drawing: a prompt block with a path to one raised skill plate" align="right" width="30%"></picture>

### [Enhanced Skill Router for Claude Code](https://github.com/timotheemaurin2005/enhanced-skill-router)

An open-source plugin that tells Claude Code which skill fits each job. In a 152-session benchmark with a pass rule fixed in advance, a suitable skill loaded in **55% of tasks, against 26% by default**. A three-sentence reminder did about as well (58%), so the main benefit is control over *which* skill loads.

`Python` `Bash` `Claude Code plugins` `LLM evals`

<br clear="both">

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/pairs-dark.svg"><img src="assets/pairs-light.svg" alt="Line drawing: two rows of price bars, with one bar out of line" align="right" width="30%"></picture>

### [Asymmetric Conformal Stat-Arb Engine](https://github.com/timotheemaurin2005/model-to-market-quant-hack)

A market-neutral pairs-trading engine that takes its entry bands from my dissertation method, with a Kalman filter for the hedge ratio. **26th of 2,000+ entrants** in the Optiver-sponsored Algorithmic Trading Competition: **£73,000 P&L (7.3%)** on a £1M book, Sharpe 1.03 over 5 days. AI agents advise on risk but never place a trade.

`Python` `Kalman filtering` `Conformal prediction` `Multi-agent`

<br clear="both">

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/intervals-dark.svg"><img src="assets/intervals-light.svg" alt="Line drawing: three interval bars, the narrowest one bright" align="right" width="30%"></picture>

### [Conformal Prediction Playground](https://github.com/timotheemaurin2005/Conformal-Prediction-Playground)

Prediction intervals with guaranteed coverage, built on my [dissertation](https://github.com/timotheemaurin2005/Asymmetric-Conformal-Prediction). It compares my two-piece modal method with OLS and CQR, and gives **3.9% narrower intervals** than OLS on the Wage dataset (n=3,000).

**[Try the live demo](https://huggingface.co/spaces/TimotheeMaurin/Conformal-Prediction-Playground)**

`Python` `FastAPI` `React`

<br clear="both">

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/chess-dark.svg"><img src="assets/chess-light.svg" alt="Line drawing: two pawns on the corner of a chess board" align="right" width="30%"></picture>

### [Chess Odds](https://github.com/timotheemaurin2005/chess-odds)

Win, draw and loss chances for a chess.com game before the first move. I built a 13-factor model of streaks, form and style, fixed the pass mark, then tested it once on **4,738 games from new players**. It did not reliably beat ratings alone, so the app uses ratings only.

**[Open the app](https://timotheemaurin2005-chess-odds-app-ilyyic.streamlit.app/)**

`Python` `Factor modelling` `Streamlit` `Chrome extension`

<br clear="both">

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/rag-dark.svg"><img src="assets/rag-light.svg" alt="Line drawing: a stack of filings with one page drawn out" align="right" width="30%"></picture>

### [Agentic Financial RAG](https://github.com/timotheemaurin2005/Agentic-Financial-Compliance-and-Risk-RAG)

Answers questions about Federal Reserve meetings with cited sources, and flags policy shifts and contradictions between documents. A five-step LangGraph pipeline that checks its own answers.

`LangGraph` `Pinecone` `GPT-4o` `FastAPI` `RAGAS`

<br clear="both">

## Experience

**BlackRock** — Analyst, Aladdin Wealth *(London · Jul 2026 – Present)*

**TempThreads** — Founder & Product Engineer *(Oct 2025 – Jun 2026)*
- Grew a quantitative weather-predicting API and UI from idea to **£60k annual revenue**, including a £15k enterprise contract within 3 months of launch. Pitched to VCs and exited via a secondary sale of my founder stake for £60,000.
- Built the app end to end in Flutter and Firebase (Auth, Firestore, Cloud Functions). It calls the Claude API and Gemini (Vertex AI) through a secured Cloud Function proxy for personalised outfit recommendations, and Nano Banana for outfit images, with a Bayesian calibration engine that learns from user feedback.
- Ran development as an agentic workflow: wrote Claude Code Skills (design system, data model, recommender logic with test personas) as the canonical spec for sequenced build prompts, backed by tested Firestore security rules.
- Ran A/B tests with 150+ users across 2,000+ experiments, improving comfort thresholds (12% accuracy gain), layering algorithms (18% satisfaction increase) and the UI, with statistical validation.

**Government Statistical Service (Fast Stream), Department for Transport** — Data Analyst Intern *(Jun – Sep 2025)*
- Validated the DfT's official Bus Statistics and led the Annual Bus Operator Survey across 450 operators.

**Jane Street** — Insight Trading & Research Spring Week

**IMC Trading** — Launchpad Programme

**Bloomberg** — Spring Insight Programme
- Converted into a Quantitative Analyst Internship offer.

## Education

**University College London** — BSc Data Science, First Class Honours (79%), top 10% of cohort *(Sep 2023 – Jun 2026)*

- **Dissertation:** *Asymmetric Conformal Prediction via Two-Piece Modal Regression*. A novel asymmetric nonconformity score with finite-sample coverage guarantees and 17% efficiency gains over OLS-based conformal prediction under distributional asymmetry. Supervised by Dr. F. Javier Rubio. Ranked 2nd in cohort for both dissertation mark and project.
- **Modules:** Applied Probability, Regression Modelling, Decision and Risk, Stochastic Systems, Forecasting, Statistical Machine Learning, Inference at Scale, Advanced Linear Algebra.

## Extracurricular

- **UCL High Performance Athlete, Basketball** — Vice-President (Committee), 1st Team player, previously captained the 2nd Team *(Oct 2023 – May 2026)*
- **Chess** — FIDE rated 1903. Head Coach, Wallace Chess, London *(Oct 2023 – Jan 2026)*
- **Bloomberg BPuzzled (UCL, 2026)** — 2nd place, multi-stage quantitative puzzle competition
- **G-Research GRiddles (2026)** — solved Rounds 1–4
- **Citadel** Sector Data Analyst — advanced to the final round

## Skills

**Programming:** Python, R, SQL (high proficiency) · C++, Java (intermediate)
**Languages:** English, French (native)
**Interests:** Chess, basketball, guitar (Grade 8), poker, trading, AI

<sub>Drawings made with [Hairline](https://github.com/lucasmarkes/hairline). The banner is the skewed distribution from my dissertation: the bright bar is its peak, and the line below marks the 90% interval, longer on one side.</sub>
