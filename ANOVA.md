
## Foundations & Conceptual Core

### 1.1 What ANOVA Really Is
- Purpose of ANOVA  
  → Comparing **more than two population means**
- Why **not** multiple t‑tests  
  - Familywise Type I error inflation
- Relationship between:
  - **t‑test** and **one‑way ANOVA**
  - Regression and ANOVA (same linear model)

---

### 1.2 Statistical Model (Very Important)
General ANOVA model:

$$
Y_{ij} = \mu + \tau_i + \varepsilon_{ij}
$$
Where:
- $ \mu $: grand mean  
- $ \tau_i $: treatment (factor level) effect  
- $ \varepsilon_{ij} \sim N(0, \sigma^2) $

👉 **Constraints**:
$$
\sum_{i=1}^{k} \tau_i = 0
$$
---

## Assumptions of ANOVA 

### 2.1 Core Assumptions
1. **Independence**
2. **Normality** of residuals
3. **Homogeneity of variances**

---

## One‑Way ANOVA (Single Factor)

### 3.1 Structure
- Factor
- Levels
- Treatments
- Balanced vs unbalanced designs

---

### 3.2 Sum of Squares Decomposition (VERY IMPORTANT)

$$
SS_T = SS_B + SS_W
$$
Where:
- **Total**:
$$
SS_T = \sum (Y_{ij} - \bar{Y}_{..})^2
$$
- **Between groups**:
$$
SS_B = \sum n_i(\bar{Y}_{i.} - \bar{Y}_{..})^2
$$
- **Within groups**:
$$
SS_W = \sum \sum (Y_{ij} - \bar{Y}_{i.})^2
$$
---

### 3.3 Degrees of Freedom
| Source | df |
|------|----|
| Between | $k - 1$ |
| Within | $N - k$ |
| Total | $N - 1$ |

---

### 3.4 Mean Squares & F‑Statistic

$$
MS_B = \frac{SS_B}{k-1}, \quad MS_W = \frac{SS_W}{N-k}
$$
$$
F = \frac{MS_B}{MS_W}
$$
---

### 3.5 Hypothesis Testing
- $H_0: \mu_1 = \mu_2 = \dots = \mu_k$
- $H_1:$ at least one mean differs

---

## ANOVA Table (Must Be Perfect in Exams)

| Source | SS | df | MS | F |
|------|----|----|----|---|
| Between | $SS_B$ | $k-1$ | $MS_B$ | $F$ |
| Within | $SS_W$ | $N-k$ | $MS_W$ | |
| Total | $SS_T$ | $N-1$ | | |

---

## Effect Size Measures (Often Forgotten, Very Exammy)

- Eta‑squared:
$$
\eta^2 = \frac{SS_B}{SS_T}
$$
- Partial eta‑squared
- Omega‑squared (less biased)

---
## Two‑Way ANOVA (Factorial Designs)

### 7.1 Model
$$
Y_{ijk} = \mu + \alpha_i + \beta_j + (\alpha\beta)_{ij} + \varepsilon_{ijk}
$$
---

### 7.2 Effects
- Main effect of factor A
- Main effect of factor B
- **Interaction effect** (very important)

---

### 7.3 SS Decomposition
$$
SS_T = SS_A + SS_B + SS_{AB} + SS_E
$$
---


### آنالیز واریانس دوطرفه (Two-Way ANOVA) چیست؟

**آنالیز واریانس دوطرفه** یک آزمون آماری است که برای بررسی تأثیر **دو متغیر مستقل** (که به آن‌ها "عامل" یا Factor می‌گوییم) بر روی **یک متغیر وابسته پیوسته** استفاده می‌شود. این روش، نسخه پیشرفته‌تر ANOVA یک‌طرفه است که تنها اثر یک عامل را بررسی می‌کند.

هدف اصلی از این آزمون، پاسخ دادن به سه سؤال کلیدی است:

**اثر اصلی عامل اول (Main Effect of Factor A):** آیا عامل اول به تنهایی تأثیر معناداری بر روی متغیر وابسته دارد؟ (بدون در نظر گرفتن عامل دوم).

**اثر اصلی عامل دوم (Main Effect of Factor B):** آیا عامل دوم به تنهایی تأثیر معناداری بر روی متغیر وابسته دارد؟ (بدون در نظر گرفتن عامل اول).

**اثر متقابل یا برهم‌کنش (Interaction Effect):** آیا تأثیر یکی از عامل‌ها به سطح (یا مقدار) عامل دیگر بستگی دارد؟ به عبارت دیگر، آیا این دو عامل با یکدیگر تعامل دارند تا یک اثر ترکیبی خاص ایجاد کنند؟

این سؤال سوم، مهم‌ترین و قدرتمندترین ویژگی ANOVA دوطرفه است.

### یک مثال ساده برای درک بهتر

فرض کنید می‌خواهیم تأثیر دو عامل را بر روی **سرعت دانلود یک فایل (متغیر وابسته)** بررسی کنیم:

**عامل A (نوع اتصال):** وای‌فای (Wi-Fi) یا کابل شبکه (Ethernet)

**عامل B (ارائه‌دهنده اینترنت):** شرکت X یا شرکت Y

با استفاده از ANOVA دوطرفه، می‌توانیم بفهمیم:

**اثر اصلی نوع اتصال:**
 آیا به طور کلی، اتصال با کابل شبکه سریع‌تر از وای‌فای است (صرف نظر از اینکه از کدام شرکت اینترنت می‌گیریم)؟

**اثر اصلی ارائه‌دهنده:** آیا به طور کلی، اینترنت شرکت X سریع‌تر از شرکت Y است (صرف نظر از نوع اتصال)؟

**اثر متقابل (Interaction):** اینجاست که موضوع جالب می‌شود. شاید اینترنت شرکت X روی اتصال کابلی فوق‌العاده سریع باشد، اما روی وای‌فای عملکرد ضعیفی داشته باشد. در مقابل، شاید اینترنت شرکت Y در هر دو حالت (وای‌فای و کابل) یک سرعت متوسط و پایدار ارائه دهد.
    *   در این حالت، نمی‌توان به سادگی گفت "شرکت X بهتر است". پاسخ صحیح این است: "بستگی دارد! برای اتصال کابلی، X بهتر است، اما برای وای‌فای، شاید Y انتخاب مطمئن‌تری باشد." این "بستگی داشتن" همان **اثر متقابل** است.

### چرا اثر متقابل مهم است؟

اگر یک اثر متقابل معنادار وجود داشته باشد، تفسیر اثرهای اصلی به تنهایی می‌تواند بسیار **گمراه‌کننده** باشد. همانطور که در مثال بالا دیدیم، نتیجه‌گیری کلی در مورد "بهتر بودن یک شرکت اینترنتی" بدون در نظر گرفتن نوع اتصال، یک نتیجه‌گیری ناقص و حتی اشتباه است.

اثر متقابل به ما دید عمیق‌تری می‌دهد و نشان می‌دهد که عوامل مختلف چگونه در دنیای واقعی با یکدیگر ترکیب می‌شوند و نتایج پیچیده‌تری را رقم می‌زنند. در مهندسی کامپیوتر، این تحلیل برای بهینه‌سازی سیستم‌ها بسیار حیاتی است، زیرا عملکرد یک قطعه سخت‌افزاری یا یک الگوریتم نرم‌افزاری تقریباً همیشه به شرایط و عوامل دیگر بستگی دارد.

---

## Repeated Measures ANOVA

### 8.1 When to Use
- Same subjects measured multiple times

---

### 8.2 Assumptions
- Sphericity
- Compound symmetry

---

### 8.3 Tests
- Mauchly’s test of sphericity
- Corrections:
  - Greenhouse–Geisser
  - Huynh–Feldt

---

##  Nonparametric Alternatives

| Parametric | Nonparametric |
|----------|---------------|
| One‑way ANOVA | Kruskal–Wallis |
| Repeated measures ANOVA | Friedman test |

---
