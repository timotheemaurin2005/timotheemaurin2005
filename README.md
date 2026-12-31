<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0d1117,50:161b22,100:1f6feb&height=180&section=header&text=Timothée%20Maurin&fontSize=42&fontColor=e6edf3&fontAlignY=38&desc=Analyst%20%40BlackRock%20Aladdin%20Wealth&descSize=18&descAlignY=58&animation=fadeIn" width="100%"/>

<a href="https://www.blackrock.com/aladdin"><img src="https://img.shields.io/badge/BlackRock-Analyst_·_Aladdin_Wealth-000000?style=for-the-badge"/></a>
<a href="https://www.ucl.ac.uk/"><img src="https://img.shields.io/badge/UCL-BSc_Data_Science_(First_Class)-1B2A4A?style=for-the-badge"/></a>
<img src="https://img.shields.io/badge/FIDE_Chess-1903-f0d000?style=for-the-badge&logo=lichess&logoColor=black"/>
<img src="https://img.shields.io/badge/UK_|_FR_|_US-Citizen-purple?style=for-the-badge"/>

</div>

---

## Who am I

Analyst at BlackRock on Aladdin Wealth, based in London. BSc Data Science graduate from UCL (First Class Honours, 79%, top 10% of cohort). I work on conformal prediction, quantitative risk and agentic AI systems. English and French (native).

## Education

**University College London** — BSc Data Science, First Class Honours (79%), top 10% of cohort *(Sep 2023 – Jun 2026)*

- **Dissertation:** *Asymmetric Conformal Prediction via Two-Piece Modal Regression*. A novel asymmetric nonconformity score with finite-sample coverage guarantees and 17% efficiency gains over OLS-based conformal prediction under distributional asymmetry. Supervised by Dr. F. Javier Rubio. Ranked 2nd in cohort for both dissertation mark and project.
- **Modules:** Applied Probability, Regression Modelling, Decision and Risk, Stochastic Systems, Forecasting, Statistical Machine Learning, Inference at Scale, Advanced Linear Algebra.

## Experience

**BlackRock** — Analyst, Aladdin Wealth *(London · Jul 2026 – Present)*

**TempThreads** — Founder & Product Engineer *(Oct 2025 – Jun 2026)*
- Secured a £15,000 first commercial contract with an enterprise client within 5 months of launch.
- A/B tested with 150+ users across 2,000+ experiments, improving comfort thresholds (12% accuracy gain) and layering algorithms (18% satisfaction increase).

**Government Statistical Service (Fast Stream), Department for Transport** — Data Analyst Intern *(Jun – Sep 2025)*
- Validated the DfT's official Bus Statistics and led the Annual Bus Operator Survey across 450 operators.

**Jane Street** — Insight Trading & Research Spring Week

**IMC Trading** — Launchpad Programme

**Bloomberg** — Spring Insight Programme
- Converted into a Quantitative Analyst Internship offer.

## Projects

<table>
<tr>
<td colspan="2" valign="top">

### Asymmetric Conformal Prediction Stat-Arb Engine

**Python · Kalman Filtering · Conformal Prediction · Multi-Agent Orchestration**

Market-neutral pairs-trading engine extending my dissertation into a custom two-piece asymmetric conformal predictor for calibrated entry bands, with an EM-calibrated Kalman filter for dynamic hedge-ratio estimation. Execution is fully deterministic, with zero LLM in the trading path. Placed **26th of 2,000+ entrants** in the Optiver-sponsored Algorithmic Trading Competition: **£73,000 P&L (7.3% return)** on a £1M book, **Sharpe 1.03** over 5 days. A layered multi-agent advisory system (Claude + Gemini, 5 subagents) handles macro risk debate and trade evaluation, with no automated write-path to execution: AI stays advisory-only and human-gated.

</td>
</tr>
<tr>
<td colspan="2" valign="top">

### Kronos — Algorithmic Trading Engine

**Python · Transformer Forecasting · Alpaca API · FastAPI**

Multi-asset trading system built on a transformer-based K-line foundation model, generating long signals from 5-minute candles over a 120-step horizon. Adds a news/macro sentiment veto gate, ATR-based tail-risk stops, and live paper execution via Alpaca across equities, metals and crypto. In active backtest validation: auditing for data leakage and correcting annualization before trusting the reported Sharpe.

</td>
</tr>
<tr>
<td colspan="2" valign="top">

### [Enhanced Skill Router for Claude Code](https://github.com/timotheemaurin2005/enhanced-skill-router)

**Python · Bash · Claude Code Plugins · Hooks · LLM Evals · GitHub Actions**

Claude Code picks skills by reading their names and descriptions, and often loads none. This open-source plugin adds a routing map at session start, a menu of 38 add-ons and a check of whether a setup fits how someone works. In a 152-session benchmark with a pass rule fixed in advance, a suitable skill loaded in **55% of tasks, against 26% by default** (+29 points, 95% interval +10 to +48). A three-sentence reminder did about as well (58%), so the map's main benefit is control over *which* skill loads: its first choice was used in 9 of 9 eval runs, against 4 of 9 without it. Raw results are public.

</td>
</tr>
<tr>
<td colspan="2" valign="top">

### [Chess Odds](https://github.com/timotheemaurin2005/chess-odds) · [Live App](https://timotheemaurin2005-chess-odds-app-ilyyic.streamlit.app/)

**Python · Streamlit · Factor Modelling · Conformal Prediction · Chrome Extension**

Win, draw and loss chances for a chess.com game before the first move, plus the rating points at stake. I built a 13-factor model of streaks, form, style and openings, the way a multi-asset model splits returns, then fixed the model and pass mark before testing it once on 4,738 games from new players. It did not reliably beat ratings alone, so the app and browser extension use ratings only.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### [S&P 500 Multi-Factor Equity Model](https://github.com/timotheemaurin2005/sp500-factor-model) · [Live App](https://sp500-factor-model-tm.streamlit.app)

**Python · pandas · yfinance · Streamlit · Plotly**

End-to-end factor pipeline (ingestion → z-scored signals → monthly quintile backtest) across 498 S&P 500 constituents, 2024–25. Momentum (Sharpe 0.83) and Quality (1.17) delivered; Value, Size and Low-Vol underperformed (composite Sharpe -1.89), consistent with the large-cap growth regime. Survivorship bias, fundamental lookahead and static market-cap limitations are documented.

</td>
<td width="50%" valign="top">

### [Conformal Prediction Playground](https://github.com/timotheemaurin2005/Conformal-Prediction-Playground) · [Live Demo](https://huggingface.co/spaces/TimotheeMaurin/Conformal-Prediction-Playground)

**Python · FastAPI · React · HuggingFace Spaces**

Interactive prediction intervals with finite-sample coverage guarantees, built on my dissertation method. 5-agent pipeline comparing Two-Piece Modal CP, OLS CP and CQR, with a 3.9% efficiency gain on Wage (n=3,000). Deployed live.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### [Agentic Financial RAG](https://github.com/timotheemaurin2005/Agentic-Financial-Compliance-and-Risk-RAG)

**LangGraph · Pinecone · GPT-4o · FastAPI · RAGAS**

Agentic RAG that analyses FOMC documents to detect monetary policy shifts and contradictions. 5-node LangGraph state machine with self-verification, dual embeddings and RAGAS evaluation.

</td>
<td width="50%" valign="top">

### [AI YouTube Shorts Generator](https://github.com/timotheemaurin2005/AI_Shorts_Generator)

**Multi-Agent · Python · Automation**

Automated pipeline that uses AI agents for scriptwriting, visual generation and video assembly of YouTube Shorts.

</td>
</tr>
</table>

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

## Contact

<div align="center">

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/timoth%C3%A9e-maurin-945653216/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/timotheemaurin2005)
[![Email](https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:timotheemaurin05@gmail.com)

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0d1117,50:161b22,100:1f6feb&height=80&section=footer" width="100%"/>

</div>
