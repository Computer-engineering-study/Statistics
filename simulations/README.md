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
  index.html                 story map for 12 topic-specific field missions
  shared/core.js             seeded RNG, distributions, sampling, summaries
  shared/story-template.html shared narrative shell for labs with dedicated story scenes
  shared/story-labs.js       topic-specific choices, animation, data, and explanations
  shared/story-lab.css       readable, responsive, reduced-motion-aware story system
  story-assets/              optimized illustrations for each real-world scenario
  02-probability/            illustrated clinic pilot with two prevalence case files
  false-positive/            randomized two-arm trial simulation logic
  <topic-slug>/              dedicated entry point and story for every lesson 01–12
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
| 01 Counting | Rescue coordinator builds a volunteer crew or assigns distinct roles | Exact enumeration; combinations vs permutations and why order matters |
| 02 Probability | Clinic data lead interprets routine-screening vs outbreak positives | Prevalence, sensitivity/specificity, confusion matrix and Bayes posterior |
| 03 Random & joint variables | Café owner investigates paired waits and order values | Joint observations, marginals, covariance/correlation and association vs cause |
| 04 Discrete distributions | Bakery manager investigates defects, arrivals, or wait-until-defect | Binomial, Poisson and geometric mechanisms through actual shifts |
| 05 Continuous distributions | Coastal station diagnoses calibration error, gust waits, or bounded readings | Normal, exponential and uniform continuous processes |
| 06 Descriptive statistics | Teacher prepares a fair class-score summary | Mean/median, outlier sensitivity, quartiles and spread |
| 07 Sampling & CLT | Call-centre analyst samples a moving customer queue | Population vs sample vs sampling distribution, standard error and CLT |
| 08 Estimation | Jam-factory engineer checks whether jars hit the target weight | Confidence interval, precision and long-run coverage |
| 09 Hypothesis testing | City health board evaluates a randomized treatment trial | Type I/II errors, α, power and p-value evidence |
| 10 Regression | Bike-courier planner predicts delivery times from routes | OLS, slope, residuals, prediction and influential storm outlier |
| 11 ANOVA | Principal compares three teaching programmes | Between/within variation, F, effect size and omnibus-test limits |
| 12 Chi-square | Museum curator tests whether exhibit interest is evenly split | Expected/observed counts, cell contributions and chi-square goodness-of-fit |
| 13 Formula sheet | No standalone simulator needed | Use as a reference alongside the topic labs |

The story redesign keeps these distinct statistical targets, but replaces parameter-only screens with scenes, learner decisions, actual stochastic processes, animated evidence, and a short explanation/teach-back. Story choices are selected topic by topic; a second case is used only where contrast teaches something (the clinic’s rare-condition and outbreak cases are one example). The twelve story directions live in `simulations/STORY-REDESIGN.md`. The formula sheet remains a reference rather than a thirteenth simulator.

## Story-driven implementation

The previous form-and-metrics screens are being replaced with narrative field missions. Each asks the learner to make a story-relevant choice before running the process; outcomes are generated from seeded random data and explained after the animated reveal. The Topic 02 clinic pilot uses 2,000 simulated patients and two prevalence contexts, with a true confusion table and Bayes calculation. The other story pages use distinct scenes such as crew assignment, bakery shifts, weather readings, customer trips, jar samples, randomized trials, teaching groups, and museum visitors. The local preview is ahead of the published site; do not call the redesign live until a new authenticated Pages deployment succeeds.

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
https://computer-engineering-study.github.io/Statistics/
https://computer-engineering-study.github.io/Statistics/sampling-clt/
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
