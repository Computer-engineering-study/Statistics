# Interactive Statistics Playground

## Repository audit

- The repository is a static teaching repository: 12 Persian Markdown topic lessons in `topics/`, a formula-sheet lesson, two standalone one-read HTML editions, notebooks, and a small image folder.
- There is no package manager, front-end framework, bundler, test harness, or existing website build.
- The lessons use GitHub-flavored Markdown and cross-link from one lesson to the next. The root editions are self-contained HTML documents.
- GitHub's Markdown renderer does **not** execute lesson-embedded JavaScript. A script or iframe written into Markdown would not provide a dependable interactive lesson.
- The lesson content is Persian; existing topic pages are the canonical source and should remain intact. The first playground prototype is English to match the repository's English one-read edition and the requested technical brief.

## Architecture decision

Use **static, dependency-free playground pages published from `simulations/` with GitHub Pages**. Each lesson links to its own playground URL at the relevant point in the lesson. Pages are not embedded as raw iframes in Markdown: a direct link works on GitHub, in local clones, and on mobile, while avoiding GitHub's iframe/script restrictions.

```text
simulations/
  index.html                 accessible catalogue of all 12 topic experiments
  shared/core.js             seeded RNG, distributions, sampling, summaries
  shared/labs.css            readable responsive system for compact topic labs
  shared/learning-labs.js    topic-specific simulations and renderers for labs 01–06, 08, 10–12
  sampling-clt/              full sampling-distribution laboratory
  false-positive/            repeated hypothesis-test / power laboratory
  01-counting/ … 12-chi-square/  dedicated pages for the other 10 topics
```

Why this fits the repository:

- Pages are served as static files; no build system or server-side code is needed.
- ES modules and relative URLs work at the project GitHub Pages subpath.
- Canvas is used for responsive charts, with no charting dependency.
- Simulation logic lives separately from rendering in `shared/core.js`.
- A seeded PRNG makes runs reproducible; actual samples, not theoretical curves, make the empirical histogram. The normal curve is explicitly only a reference.
- The Pages workflow uploads only `simulations/`, keeping notebooks and unrelated assets out of the published site.

## Phase 1 — mapping the lessons to experiments

| Lesson | Appropriate interactive experience | Statistical behavior made visible |
| --- | --- | --- |
| 01 Counting | Seat/role assignment explorer; enumerate small cases | Ordered arrangements vs unordered teams; identical objects and stars-and-bars growth |
| 02 Probability | Medical-screening population and diagnostic pipeline | Prevalence, sensitivity/specificity, confusion matrix and empirical Bayes posterior |
| 03 Random & joint variables | Shop baskets / customer-behavior scatter | Joint outcomes, marginals, covariance/correlation as relationship changes |
| 04 Discrete distributions | Factory inspection station with scenario tabs | Bernoulli/binomial, Poisson arrivals, geometric waiting, hypergeometric sampling without replacement |
| 05 Continuous distributions | Waiting-time and measurement generator | Real observations from uniform, exponential and normal populations; binomial/normal comparison |
| 06 Descriptive statistics | Editable classroom-score dataset | Mean/median, quartiles, spread, skew, and outlier effects across histogram/box plot |
| 07 Sampling & CLT | **Prototype built:** queue waiting-time sampling laboratory | Individual population vs actual sample means, LLN, CLT, SE, replacement, sample size |
| 08 Estimation | Repeated product-weight sampling | Distribution of method-of-moments and MLE estimates; bias and variance vs truth |
| 09 Hypothesis testing | Repeated medicine/process trials | Null/alternative, α, β, power, p-values, confidence intervals and practical effect |
| 10 Regression | House-price generator with editable features | OLS fit, residuals, leverage/outliers and multicollinearity |
| 11 ANOVA | Teaching-method groups | Within/between variation, F, group comparisons and effect size |
| 12 Chi-square | Customer-preference experiments | Goodness-of-fit and independence tables; expected counts and cell contributions |
| 13 Formula sheet | No standalone simulator needed | Use as a reference alongside the topic labs |

The mapping is a plan, not a claim that all 12 labs are already implemented. All 12 topic pages are now available in the local build: **01 counting** enumerates ordered roles versus committees; **02 probability** simulates a diagnostic confusion matrix and Bayes predictive value; **03 joint variables** generates paired data and correlation; **04 discrete distributions** samples binomial, Poisson, geometric, and hypergeometric processes; **05 continuous distributions** generates normal, exponential, and uniform observations; **06 descriptive statistics** summarizes an editable dataset; **07 Sampling & CLT** builds an empirical distribution of sample means; **08 estimation** tests confidence-interval coverage; **09 hypothesis testing** measures false alarms and power; **10 regression** fits OLS to generated data with an optional influential outlier; **11 ANOVA** decomposes between/within variation; **12 chi-square** compares observed and expected category counts and cell contributions. These use different representations and interactions rather than one chart copied across topics. The formula sheet remains a reference, not an additional experiment.

## Phase 2–3 — current prototype

**Sampling & CLT** is the first end-to-end lab. The scenario is a service queue with customer waiting times. It provides four population shapes (exponential, uniform, normal, bimodal), a generated finite population of 24,000 observations, sample-size and replication controls, replacement choice, and a seed.

- `Draw one sample` displays actual sampled observations and their mean.
- `Run experiment` performs repeated random sampling and accumulates those actual sample means.
- The histogram displays the empirical sampling distribution; a normal reference is overlaid only for comparison.
- Metrics show the generated population's μ and σ, theoretical SE (with finite-population correction when appropriate), empirical SD of the simulated means, and observed coverage within ±2 SE.
- Saved runs preserve their settings and empirical results for side-by-side comparison.
- Resetting with the same seed/settings reproduces the same population and sequence of draws.

## Local development

No dependencies or build step are required. From the repository root:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000/simulations/` (ES modules require HTTP; opening the HTML as `file://` is not supported).

Core logic checks use Node's built-in test runner; no dependency install is needed:

```bash
node --experimental-default-type=module --test simulations/tests/*.test.mjs
```

## GitHub Pages

`.github/workflows/main.yml` publishes `simulations/` on pushes to `main` and on manual dispatch. It uses the current Node 24-compatible Pages actions. GitHub Pages must be initialized once for this repository (Settings → Pages → Source: GitHub Actions); after that, routine deployments use only the workflow's scoped `GITHUB_TOKEN`. The public URL pattern is:

```text
https://computer-engineering-study.github.io/Statistics/simulations/
https://computer-engineering-study.github.io/Statistics/simulations/sampling-clt/
```

The first Pages site creation is a repository-level setup operation; the workflow itself deploys the already-initialized site. Lesson links point to the playground URL; do not place executable scripts in GitHub Markdown.

**Credential safety:** never commit a PAT or paste it into workflow YAML. Any PAT shared in chat should be revoked after use.

## Adding the next lab

1. Create `simulations/<topic-slug>/index.html`, `style.css`, and `app.js`.
2. Put deterministic generators, sampling, and statistical calculations in `simulations/shared/` (or a topic-local logic module); keep Canvas/DOM code in the app entry point.
3. Define the experiment in three layers: real-world question, actual random process, and an interpretation of the resulting statistics.
4. Validate at least one hand-checkable case, seeded repeatability, empty state, low/high sample size, resize, and reduced-motion preference.
5. Add a catalogue card to `simulations/index.html` and a direct playground link in the corresponding Markdown lesson. Preserve all existing lesson sections and explanations.
6. Re-run the local link check and open the page on mobile and desktop before merging.
