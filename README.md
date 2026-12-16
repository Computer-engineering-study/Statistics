# Statistics — Probability & Statistics for Computer Engineering

> **A complete, one-read, image-rich exam guide** — every probability and statistics topic for a computer-engineering course, in one place.
>
> 📄 **Printable single-file versions** (open → **Print / Save as PDF** → Margins *Minimum* → Background graphics *on*; every figure and font is embedded, so they work offline):
>
> - 🇬🇧 **[Statistics-Exam-OneRead.html](Statistics-Exam-OneRead.html)** — English edition
> - 🇮🇷 **[Statistics-Persian-OneRead.html](Statistics-Persian-OneRead.html)** — Persian edition (RTL, Vazirmatn font embedded)

---

## 📚 درس‌نامهٔ کامل — هر موضوع، یک صفحه

هر موضوع یک **صفحهٔ مستقل** دارد با این ساختار:

| بخش | چه چیزی می‌گیری |
| --- | --- |
| 🎯 این فصل، در یک نگاه | کل فصل در دو سه خط ساده |
| 💡 با یک مثال روزمره | تشبیه روزمره، قبل از فرمول |
| 📖 درس کامل | قدم‌به‌قدم، هر نماد معرفی می‌شود |
| ✍️ مثال‌های حل‌شده | با تمام حساب‌وکتاب |
| ❓ سؤال‌های ذهنی | پاسخ «چرا این‌طور است؟» |
| ⚠️ دام‌های امتحانی | اشتباه‌های رایج با دلیل |

👉 **[فهرست کامل درس‌ها و مسیرهای مطالعه →](topics/README.md)**

🧪 **[Interactive Statistics Playground →](https://computer-engineering-study.github.io/Statistics/simulations/)** — start with the sampling & CLT lab.

| # | موضوع | درس | ⏱ |
| --- | --- | --- | --- |
| ۰۱ | شمارش | [Counting](topics/01-counting.md) | ۱۲′ |
| ۰۲ | احتمال | [Probability](topics/02-probability.md) | ۱۸′ |
| ۰۳ | متغیر تصادفی و توأم | [Random & Joint](topics/03-joint-variables.md) | ۱۶′ |
| ۰۴ | توزیع گسسته | [Discrete](topics/04-discrete-distributions.md) | ۲۰′ |
| ۰۵ | توزیع پیوسته | [Continuous](topics/05-continuous-distributions.md) | ۲۰′ |
| ۰۶ | آمار توصیفی | [Descriptive](topics/06-descriptive.md) | ۱۴′ |
| ۰۷ | نمونه‌گیری و CLT | [Sampling](topics/07-sampling-clt.md) | ۱۵′ |
| ۰۸ | برآورد | [Estimation](topics/08-estimation.md) | ۲۰′ |
| ۰۹ | آزمون فرض | [Testing](topics/09-hypothesis-testing.md) | ۲۲′ |
| ۱۰ | رگرسیون | [Regression](topics/10-regression.md) | ۱۸′ |
| ۱۱ | ANOVA | [ANOVA](topics/11-anova.md) | ۱۶′ |
| ۱۲ | کای‌دو | [Chi-Square](topics/12-chi-square.md) | ۱۴′ |
| ۱۳ | برگهٔ فرمول | [Formulas](topics/13-formula-sheet.md) | ۱۰′ |

---

## Contents

Each entry links to the **full lesson page** (worked examples + traps). The summary below stays on this page.

1. [Quick reading map & distribution identification key](#0-quick-reading-map)
2. [Counting](topics/01-counting.md) — permutations, combinations, identical objects
3. [Probability](topics/02-probability.md) — complement, conditional, total probability, Bayes
4. [Random & joint variables](topics/03-joint-variables.md) — expectation, variance, covariance
5. [Discrete distributions](topics/04-discrete-distributions.md) — Bernoulli, binomial, Poisson, geometric, hypergeometric
6. [Continuous distributions](topics/05-continuous-distributions.md) — uniform, exponential, normal, normal approximation
7. [Descriptive statistics](topics/06-descriptive.md) — centre, spread, shape, plots
8. [Sampling & CLT](topics/07-sampling-clt.md) — standard error, law of large numbers, proportions
9. [Estimation](topics/08-estimation.md) — unbiasedness, method of moments, MLE
10. [Hypothesis testing](topics/09-hypothesis-testing.md) — errors, critical region, p-value, confidence intervals
11. [Regression](topics/10-regression.md) — OLS, R², diagnostics, multiple regression
12. [ANOVA](topics/11-anova.md) — F test, SS decomposition, post-hoc, effect size
13. [Chi-square](topics/12-chi-square.md) — goodness of fit, independence
14. [Formula sheet](topics/13-formula-sheet.md) — critical values, traps, 60-second checklist

---

## 0) Quick reading map

> 📖 **[درس کامل با مثال‌های حل‌شده →](topics/01-counting.md)**


A plan for **one deep read** before the exam:

| Time | Read | Then do |
|---|---|---|
| 0–10 min | Probability + expectation/variance (§2, §3) | Write Bayes, total probability and Var from memory |
| 10–25 min | Distributions (§5, §6) | Drill the identification key below |
| 25–40 min | Estimation + testing (§9, §10) | Write the 7 steps of a test once, completely |
| 40–50 min | Descriptive + regression (§7, §11) | Rewrite the OLS and $R^2$ formulas |
| 50–60 min | Formula sheet + traps (§13) | Solve the quick drills without looking |

### Distribution identification key

| What the question says | Distribution |
| --- | --- |
| One trial, success/failure only | Bernoulli: $\mathrm{Bernoulli}(p)$ |
| $n$ fixed trials, count the successes | Binomial: $\mathrm{Binomial}(n,p)$ |
| Count events in an interval, constant rate, $n$ not fixed | Poisson: $\mathrm{Poisson}(\lambda)$ |
| Waiting time until the next event, memoryless | Exponential: $\mathrm{Exponential}(\lambda)$ |
| Continuous data, bell shaped, around a mean | Normal: $\mathcal{N}(\mu,\sigma^{2})$ |
| Compare means of several groups | ANOVA / $F$ |
| Compare observed vs expected frequencies | Chi-square: $\chi^{2}$ |

![Overview of the five main distributions](img/all%20dist.png)

---

## 1) Counting

> 📖 **[درس کامل با مثال‌های حل‌شده →](topics/01-counting.md)**


**Permutation** — order matters:

$$P(n,k)=\frac{n!}{(n-k)!}\qquad P(n)=n!$$

**Combination** — order does not matter:

$$\binom{n}{k}=\frac{n!}{k!\,(n-k)!}\qquad \binom{n}{k}=\binom{n}{n-k}$$

**Dividing similar objects (stars and bars)** — $k$ identical objects into $n$ distinct boxes, boxes may be empty:

$$\text{number of ways}=\binom{n+k-1}{k}$$

Example: 3 identical candies among 4 children gives $\binom{6}{3}=20$.

> **Exam trap:** if the objects are *distinct* and the boxes are distinct, the answer is $n^{k}$, not stars and bars. Always ask first: identical or distinct objects? May boxes be empty?

---

## 2) Probability

> 📖 **[درس کامل با مثال‌های حل‌شده →](topics/02-probability.md)**


**Complement** — every "at least one" question starts here:

$$P(A^{c})=1-P(A)$$

Example: at least one head in 4 tosses is $1-\left(\tfrac12\right)^{4}=\tfrac{15}{16}$.

**Conditional probability:**

$$P(A\mid B)=\frac{P(A\cap B)}{P(B)},\qquad P(B)>0$$

**Rules you actually use:**

| Rule | Formula |
| --- | --- |
| Union | $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ |
| De Morgan | $(A\cup B)^{c}=A^{c}\cap B^{c}$, $(A\cap B)^{c}=A^{c}\cup B^{c}$ |
| Independence | $P(A\cap B)=P(A)P(B)\iff P(A\mid B)=P(A)$ |
| Union bound | $P(A\cup B)\le P(A)+P(B)$ |

**Law of total probability** — for a partition $B_1,\dots,B_n$:

$$P(A)=\sum_{i=1}^{n}P(A\mid B_i)\,P(B_i)$$

**Bayes' theorem:**

$$P(B_i\mid A)=\frac{P(A\mid B_i)\,P(B_i)}{P(A)}$$

**Worked example (medical test):** prevalence $1\%$, sensitivity $99\%$, specificity $95\%$ (so $5\%$ false positives). Given a positive test:

$$P(D\mid +)=\frac{0.99(0.01)}{0.99(0.01)+0.05(0.99)}=\frac{0.0099}{0.0594}\approx0.167$$

Only $16.7\%$ — because the disease is rare, most positives are false. This is the base-rate effect.

> **Exam trap:** $P(A\mid B)\neq P(B\mid A)$. The question usually gives one and asks for the other — draw the tree.

---

## 3) Random variables

> 📖 **[درس کامل با مثال‌های حل‌شده →](topics/03-joint-variables.md)**


| | Discrete | Continuous |
| --- | --- | --- |
| Function | $p(x)=P(X=x)$, $\sum_x p(x)=1$ | $f(x)$, $\int f(x)\,dx=1$ |
| Probability of a point | $P(X=x)=p(x)$ | zero — only intervals count |
| CDF | $F(x)=\sum_{t\le x}p(t)$ | $F(x)=\int_{-\infty}^{x}f(t)\,dt$ |

$$\mathrm{E}[X]=\sum_x x\,p(x)\qquad \mathrm{E}[X]=\int_{-\infty}^{\infty}x\,f(x)\,dx$$

$$\mathrm{E}[aX+b]=a\,\mathrm{E}[X]+b\qquad \mathrm{E}[X+Y]=\mathrm{E}[X]+\mathrm{E}[Y]$$

$$\mathrm{Var}(X)=\mathrm{E}\left[X^{2}\right]-\left(\mathrm{E}[X]\right)^{2}\qquad \mathrm{Var}(aX+b)=a^{2}\mathrm{Var}(X)$$

$$\mathrm{Var}(X+Y)=\mathrm{Var}(X)+\mathrm{Var}(Y)+2\,\mathrm{Cov}(X,Y)$$

$$\mathrm{Cov}(X,Y)=\mathrm{E}[XY]-\mathrm{E}[X]\mathrm{E}[Y]\qquad \rho=\frac{\mathrm{Cov}(X,Y)}{\sigma_X\sigma_Y},\quad -1\le\rho\le1$$

If $X,Y$ are independent then $\mathrm{Cov}(X,Y)=0$; the converse is **not** true.

> **Exam trap:** $\mathrm{Var}(aX+b)=a^{2}\mathrm{Var}(X)$ — the sign of $a$ disappears and $b$ is irrelevant, but $\mathrm{E}[aX+b]=a\mathrm{E}[X]+b$.

---

## 4) Joint random variables

> 📖 **[درس کامل با مثال‌های حل‌شده →](topics/03-joint-variables.md)**


$$\text{discrete: } p(x,y)=P(X=x,Y=y),\ \sum_x\sum_y p(x,y)=1$$

$$\text{continuous: } f(x,y),\ \iint f(x,y)\,dx\,dy=1$$

**Marginal:**

$$p_X(x)=\sum_y p(x,y)\qquad f_X(x)=\int_{-\infty}^{\infty}f(x,y)\,dy$$

**Conditional:**

$$f_{X\mid Y}(x\mid y)=\frac{f(x,y)}{f_Y(y)}$$

**Independence:**

$$X\perp Y\iff p(x,y)=p_X(x)\,p_Y(y)\iff \mathrm{Cov}(X,Y)=0\ \text{(necessary, not sufficient)}$$

If $X\sim\mathcal{N}(\mu_1,\sigma_1^{2})$ and $Y\sim\mathcal{N}(\mu_2,\sigma_2^{2})$ are independent:

$$X+Y\sim\mathcal{N}\left(\mu_1+\mu_2,\ \sigma_1^{2}+\sigma_2^{2}\right)$$

**Sample mean properties** for i.i.d. $X_1,\dots,X_n$:

$$\mathrm{E}[\bar{X}]=\mu\qquad \mathrm{Var}(\bar{X})=\frac{\sigma^{2}}{n}\qquad \mathrm{Var}\left(\sum_{i=1}^{n}X_i\right)=n\sigma^{2}$$

---

## 5) Discrete distributions

> 📖 **[درس کامل با مثال‌های حل‌شده →](topics/04-discrete-distributions.md)**


### Bernoulli($p$)

$$P(X=1)=p,\quad P(X=0)=1-p\qquad \mathrm{E}[X]=p,\quad \mathrm{Var}(X)=p(1-p)$$

![Bernoulli distribution](img/Bernoulli%20Distribution.png)

### Binomial($n,p$)

$$P(X=k)=\binom{n}{k}p^{k}(1-p)^{n-k},\quad k=0,\dots,n$$

$$\mathrm{E}[X]=np,\quad \mathrm{Var}(X)=np(1-p)$$

![Binomial distribution](img/Binomial%20Distribution.png)

Example: exactly 4 heads in 10 tosses is $\binom{10}{4}\left(\tfrac12\right)^{10}\approx0.205$.

### Poisson($\lambda$)

$$P(X=k)=\frac{e^{-\lambda}\lambda^{k}}{k!},\quad k=0,1,2,\dots\qquad \mathrm{E}[X]=\mathrm{Var}(X)=\lambda$$

![Poisson distribution](img/Poisson%20Distribution.png)

**Approximation:** when $n$ is large, $p$ small and $np$ moderate, $\mathrm{Binomial}(n,p)\approx\mathrm{Poisson}(\lambda=np)$; usual rule $n\ge20$, $p\le0.05$.

### Other discrete distributions

| Distribution | Formula | Use |
| --- | --- | --- |
| Geometric($p$) | $P(X=k)=(1-p)^{k-1}p$, $\mathrm{E}[X]=\frac{1}{p}$ | trials until the first success |
| Hypergeometric | sampling without replacement | lottery-type problems |
| Negative binomial | trials until the $r$-th success | generalises the geometric |

---

## 6) Continuous distributions

> 📖 **[درس کامل با مثال‌های حل‌شده →](topics/05-continuous-distributions.md)**


### Uniform($a,b$)

$$f(x)=\frac{1}{b-a}\qquad \mathrm{E}[X]=\frac{a+b}{2},\quad \mathrm{Var}(X)=\frac{(b-a)^{2}}{12}$$

### Exponential($\lambda$)

$$f(x)=\lambda e^{-\lambda x},\ x\ge0\qquad \mathrm{E}[X]=\frac{1}{\lambda},\quad \mathrm{Var}(X)=\frac{1}{\lambda^{2}}\qquad P(X>t)=e^{-\lambda t}$$

![Exponential distribution](img/Exponential%20Distribution.png)

**Memorylessness:** $P(X>s+t\mid X>s)=P(X>t)$.

### Normal $\mathcal{N}(\mu,\sigma^{2})$

$$f(x)=\frac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac{(x-\mu)^{2}}{2\sigma^{2}}}\qquad \mathrm{E}[X]=\mu,\quad \mathrm{Var}(X)=\sigma^{2}\qquad Z=\frac{X-\mu}{\sigma}\sim\mathcal{N}(0,1)$$

![Normal distribution](img/Normal%20Distribution.png)

**68–95–99.7 rule:** $\pm1\sigma\approx68\%$, $\pm2\sigma\approx95\%$, $\pm3\sigma\approx99.7\%$.

**Normal approximation to the binomial** with continuity correction:

$$P(X\le k)\approx\Phi\!\left(\frac{k+0.5-np}{\sqrt{np(1-p)}}\right)$$

### Other continuous distributions

| Distribution | Mean & variance | Use |
| --- | --- | --- |
| Gamma$(\alpha,\beta)$ | $\alpha\beta$, $\alpha\beta^{2}$ | sum of exponentials, time to the $r$-th event |
| Beta$(\alpha,\beta)$ | $\frac{\alpha}{\alpha+\beta}$ | proportions on $[0,1]$ |
| $\chi^{2}(df)$ | $df$, $2\,df$ | variance, goodness of fit, independence |
| Student $t(\nu)$ | heavier tails | $\sigma$ unknown, small $n$ |
| $F(d_1,d_2)$ | ratio of two $\chi^{2}$ | ANOVA, comparing variances |

![Chi-square distribution](img/chi-square-Distribution.png)

![Common probability distributions infographic](Common%20Probability%20Distributions%20Infographic.png)

---

## 7) Descriptive statistics

> 📖 **[درس کامل با مثال‌های حل‌شده →](topics/06-descriptive.md)**


$$\bar{x}=\frac{1}{n}\sum_{i=1}^{n}x_i\qquad s^{2}=\frac{1}{n-1}\sum_{i=1}^{n}(x_i-\bar{x})^{2}\qquad \mathrm{IQR}=Q_3-Q_1$$

| Measure | Note |
| --- | --- |
| Median | robust to outliers |
| Quartiles / IQR | outlier outside $[Q_1-1.5\,\mathrm{IQR},\ Q_3+1.5\,\mathrm{IQR}]$ |
| Skewness | positive = right tail |
| Kurtosis | normal $\approx3$ (excess $\approx0$) |
| Plots | histogram, box plot, Q–Q, scatter |

> **Exam trap:** the sample variance divides by $n-1$; the population variance divides by $n$.

---

## 8) Sampling

> 📖 **[درس کامل با مثال‌های حل‌شده →](topics/07-sampling-clt.md)**


$$\mathrm{E}[\bar{X}]=\mu\qquad \mathrm{Var}(\bar{X})=\frac{\sigma^{2}}{n}\qquad \mathrm{SE}(\bar{X})=\frac{\sigma}{\sqrt{n}}\ \text{or}\ \frac{s}{\sqrt{n}}$$

$$\frac{\bar{X}-\mu}{\sigma/\sqrt{n}}\ \xrightarrow{\ d\ }\ \mathcal{N}(0,1)\ \text{(CLT, usually } n\ge30)\qquad \bar{X}\to\mu\ \text{(LLN)}$$

For a sample proportion: mean $p$, variance $\frac{p(1-p)}{n}$, valid when $np\ge5$ and $n(1-p)\ge5$.

---

## 9) Estimation

> 📖 **[درس کامل با مثال‌های حل‌شده →](topics/08-estimation.md)**


**Bias, unbiasedness and MSE:**

$$\mathrm{Bias}(\hat{\theta})=\mathrm{E}[\hat{\theta}]-\theta\qquad \text{unbiased}\iff \mathrm{E}[\hat{\theta}]=\theta$$

$$\mathrm{MSE}(\hat{\theta})=\mathrm{Var}(\hat{\theta})+\left[\mathrm{Bias}(\hat{\theta})\right]^{2}$$

The variance estimator with denominator $n$ is biased:

$$\mathrm{E}\left[\frac{1}{n}\sum_{i=1}^{n}(X_i-\bar{X})^{2}\right]=\frac{n-1}{n}\sigma^{2}$$

**Method of moments:** equate sample and population moments — Poisson gives $\hat{\lambda}=\bar{X}$, exponential gives $\hat{\lambda}=1/\bar{X}$.

**Maximum likelihood:**

$$L(\theta)=\prod_{i=1}^{n}f(x_i\mid\theta)\qquad \ell(\theta)=\sum_{i=1}^{n}\ln f(x_i\mid\theta)\qquad \left.\frac{d\ell}{d\theta}\right|_{\hat{\theta}}=0$$

| Distribution | MLE |
| --- | --- |
| Bernoulli | $\hat{p}=\frac{1}{n}\sum_{i=1}^{n}X_i$ |
| Poisson | $\hat{\lambda}=\bar{X}$ |
| Normal | $\hat{\mu}=\bar{X}$, $\hat{\sigma}^{2}=\frac{1}{n}\sum (X_i-\bar{X})^{2}$ (divide by $n$) |

![Poisson parameter estimation](img/estimating_poisson.png)

> **Exam trap:** the normal MLE divides by $n$, the unbiased estimator by $n-1$. And always check the second derivative after setting $\frac{d\ell}{d\theta}=0$.

---

## 10) Hypothesis testing

> 📖 **[درس کامل با مثال‌های حل‌شده →](topics/09-hypothesis-testing.md)**


| Reality | Reject $H_0$ | Do not reject $H_0$ |
| --- | --- | --- |
| $H_0$ true | Type I error ($\alpha$) | correct |
| $H_0$ false | correct | Type II error ($\beta$) |

$$\alpha=P(\text{reject }H_0\mid H_0\text{ true})\qquad \beta=P(\text{fail to reject }H_0\mid H_0\text{ false})\qquad \text{Power}=1-\beta$$

**Test statistic:**

$$\sigma\ \text{known: } Z=\frac{\bar{X}-\mu_0}{\sigma/\sqrt{n}}\qquad \sigma\ \text{unknown: } t=\frac{\bar{X}-\mu_0}{s/\sqrt{n}},\quad df=n-1$$

**Critical region:** two-tailed with $\alpha=0.05$ rejects when $|Z|>1.96$; right-tailed rejects when $Z>1.645$.

**P-value:**

$$\text{p-value}=P(\text{data at least this extreme}\mid H_0\text{ true})\qquad p\le\alpha\Rightarrow\text{reject }H_0$$

![Critical region and p-value](img/hypo1.png)
![Interpreting the outcome](img/hypo2.png)

**The 7 steps:** $H_0/H_1$ → choose $\alpha$ → choose the statistic → compute it → critical value or p-value → decide → interpret in the words of the question.

> **Exam trap:** never write "we accept $H_0$" — write "there is not enough evidence to reject $H_0$". The p-value is not the probability that $H_0$ is true.

![Hypothesis testing infographic](Hypothesis%20Testing.png)

---

## 11) Regression

> 📖 **[درس کامل با مثال‌های حل‌شده →](topics/10-regression.md)**


$$Y=\beta_0+\beta_1X+\varepsilon\qquad \hat{\beta}_1=\frac{\sum_{i=1}^{n}(x_i-\bar{x})(y_i-\bar{y})}{\sum_{i=1}^{n}(x_i-\bar{x})^{2}}\qquad \hat{\beta}_0=\bar{y}-\hat{\beta}_1\bar{x}$$

$$\mathrm{SST}=\mathrm{SSR}+\mathrm{SSE}\qquad R^{2}=\frac{\mathrm{SSR}}{\mathrm{SST}}=1-\frac{\mathrm{SSE}}{\mathrm{SST}}\qquad \hat{\sigma}^{2}=\frac{\mathrm{SSE}}{n-2}$$

$$\mathrm{Var}(\hat{\beta}_1)=\frac{\sigma^{2}}{\sum (x_i-\bar{x})^{2}}\qquad t=\frac{\hat{\beta}_j}{\mathrm{SE}(\hat{\beta}_j)}\qquad \hat{\boldsymbol{\beta}}=(\mathbf{X}^{\top}\mathbf{X})^{-1}\mathbf{X}^{\top}\mathbf{Y}$$

Diagnostics: residual plots (linearity, constant variance), Durbin–Watson (autocorrelation), VIF (multicollinearity).

> **Exam trap:** correlation is not causation; a high $R^2$ means a good explanation, not a causal claim.

---

## 12) ANOVA and chi-square

> 📖 **[درس کامل با مثال‌های حل‌شده →](topics/11-anova.md)**


$$\mathrm{SST}=\mathrm{SSB}+\mathrm{SSW}\qquad F=\frac{\mathrm{MSB}}{\mathrm{MSW}}=\frac{\mathrm{SSB}/(k-1)}{\mathrm{SSW}/(N-k)}\qquad H_0:\ \mu_1=\dots=\mu_k$$

| Source | SS | df | MS | $F$ |
| --- | --- | --- | --- | --- |
| Between groups | SSB | $k-1$ | MSB | $\mathrm{MSB}/\mathrm{MSW}$ |
| Within groups | SSW | $N-k$ | MSW | |
| Total | SST | $N-1$ | | |

Assumptions: independence, normality of residuals, equal variances. Why not several t-tests? The family-wise Type I error inflates. Effect size $\eta^{2}=\mathrm{SSB}/\mathrm{SST}$. Two-way ANOVA decomposes $\mathrm{SST}=\mathrm{SSA}+\mathrm{SSB}+\mathrm{SSAB}+\mathrm{SSE}$.

**Chi-square:**

$$\chi^{2}=\sum_{i}\frac{(O_i-E_i)^{2}}{E_i}\qquad E_{ij}=\frac{(\text{row total})(\text{column total})}{N},\quad df=(r-1)(c-1)$$

Goodness of fit uses $df=k-1-(\text{estimated parameters})$; expected counts should be $\ge5$. Also $Z^{2}\sim\chi^{2}(1)$.

More ANOVA detail in [ANOVA.md](ANOVA.md).

---

## 13) Formula sheet

> 📖 **[درس کامل با مثال‌های حل‌شده →](topics/13-formula-sheet.md)**


| Topic | Golden formula |
| --- | --- |
| Complement | $P(A^{c})=1-P(A)$ |
| Conditional | $P(A\mid B)=\frac{P(A\cap B)}{P(B)}$ |
| Union | $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ |
| Total probability | $P(A)=\sum_i P(A\mid B_i)P(B_i)$ |
| Bayes | $P(B_i\mid A)=\frac{P(A\mid B_i)P(B_i)}{P(A)}$ |
| Expectation / variance | $\mathrm{E}[X]=\sum_x x\,p(x)$, $\mathrm{Var}(X)=\mathrm{E}[X^{2}]-(\mathrm{E}[X])^{2}$ |
| Bernoulli | $\mathrm{E}=p$, $\mathrm{Var}=p(1-p)$ |
| Binomial | $\mathrm{E}=np$, $\mathrm{Var}=np(1-p)$ |
| Poisson | $\mathrm{E}=\mathrm{Var}=\lambda$ |
| Exponential | $\mathrm{E}=\frac{1}{\lambda}$, $\mathrm{Var}=\frac{1}{\lambda^{2}}$ |
| Normal | $Z=\frac{X-\mu}{\sigma}$ |
| Chi-square | mean $=df$, variance $=2\,df$ |
| Sample mean | $\mathrm{E}[\bar{X}]=\mu$, $\mathrm{Var}(\bar{X})=\frac{\sigma^{2}}{n}$ |
| Tests | $Z=\frac{\bar{X}-\mu_0}{\sigma/\sqrt{n}}$, $t=\frac{\bar{X}-\mu_0}{s/\sqrt{n}}$ |
| Regression | $\hat{\beta}_1=\frac{\sum(x-\bar{x})(y-\bar{y})}{\sum(x-\bar{x})^{2}}$, $R^{2}=\frac{\mathrm{SSR}}{\mathrm{SST}}$ |
| ANOVA | $F=\frac{\mathrm{MSB}}{\mathrm{MSW}}$ |

**Critical $Z$ values:**

| $\alpha$ | Two-tailed | One-tailed |
| --- | --- | --- |
| 0.10 | 1.645 | 1.282 |
| 0.05 | 1.960 | 1.645 |
| 0.01 | 2.576 | 2.326 |

### Ten exam traps

1. "At least one" → complement. "Exactly $k$" → PMF. "At most $k$" → CDF.
2. $P(A\mid B)\neq P(B\mid A)$ — draw the tree.
3. $\mathrm{Var}(aX+b)=a^{2}\mathrm{Var}(X)$.
4. Sample variance uses $n-1$; the normal MLE uses $n$.
5. Poisson when $n$ is not fixed; binomial when $n$ is fixed.
6. Exponential = waiting time; Poisson = counting in an interval.
7. $\sigma$ known → $Z$; $\sigma$ unknown → $t$.
8. A small p-value means reject $H_0$ — not "probability that $H_0$ is true".
9. A high $R^2$ is not causation.
10. In ANOVA check the overall $F$ first, then individual comparisons.

### Quick drills

| Question | Answer |
| --- | --- |
| At least one head in 3 tosses | $1-\left(\tfrac12\right)^{3}=0.875$ |
| $\mathrm{Binomial}(20,0.3)$ mean and variance | $6$ and $4.2$ |
| $\mathrm{Poisson}(5)$, zero events | $e^{-5}\approx0.0067$ |
| $\mathrm{Exponential}(0.5)$, wait $>2$ | $e^{-1}\approx0.368$ |
| $\mathcal{N}(50,10^{2})$, $P(X>70)$ | $1-\Phi(2)\approx0.0228$ |
| $n=36$, $s=12$, standard error | $12/\sqrt{36}=2$ |
| Two-tailed, $\alpha=0.05$, $Z=2.5$ | reject $H_0$ ($p\approx0.012$) |
| $\mathrm{SSR}=80$, $\mathrm{SSE}=20$, $R^{2}$ | $0.8$ |

---

## Repository files

| File | Content |
| --- | --- |
| [Statistics-Exam-OneRead.html](Statistics-Exam-OneRead.html) | **Complete single-file guide (English)** — embedded figures, typeset math, print/PDF ready |
| [Statistics-Persian-OneRead.html](Statistics-Persian-OneRead.html) | **نسخهٔ فارسی تک‌فایلی** — راست‌به‌چپ، فونت وزیرمتن داخل فایل، آمادهٔ چاپ و PDF |
| [statistic.ipynb](statistic.ipynb) | Main notes: probability prerequisites, descriptive statistics, sampling, estimation, testing, regression, chi-square, nonparametrics |
| [statistic Distribution.ipynb](statistic%20Distribution.ipynb) | Bernoulli, binomial, Poisson, exponential, normal, chi-square with plots |
| [Hypothesis Testing.ipynb](Hypothesis%20Testing.ipynb) | Testing, errors, power, Z/t tests, critical region, p-value |
| [formulas.ipynb](formulas.ipynb) | Expectation, variance, covariance, correlation, marginal PDF, distribution table |
| [ANOVA.md](ANOVA.md) | One-way/two-way ANOVA, SS decomposition, F, assumptions, effect sizes |
| [topics/](topics/) | **One complete lesson per topic** — 13 pages, each with worked examples and traps |
| [img/](img/) | Distribution and hypothesis-testing figures |

---

*Good luck with the exam!* 🍀
