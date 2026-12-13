# ۰۸ — برآورد: نااریبی، روش گشتاوری و حداکثر درست‌نمایی

> **Estimation** · زمان مطالعه: حدود 20 دقیقه · [فهرست درس‌ها](../README.md)

---

## این فصل چه می‌گوید؟

برآورد یعنی حدس زدن پارامتر جامعه از روی داده. سه سؤال: چه برآوردگری خوب است؟ چطور بسازیمش؟ چطور بهترش کنیم؟

**چرا مهم است:** سؤال MLE و روش گشتاوری تقریباً همیشه می‌آید و محاسباتش هم قابل تمرین است. نااریبی هم مفهوم سؤال‌ساز است.

---

## ۸.۱ برآوردگر و برآورد

برآوردگر $\hat{\theta}$ آماره‌ای است که پارامتر $\theta$ را تخمین می‌زند. برآورد، مقدار عددی آن روی یک نمونهٔ مشخص است.

## ۸.۲ سه معیار کیفیت

**نااریبی** — برآوردگر به‌طور متوسط درست باشد:

$$\mathrm{Bias}(\hat{\theta})=\mathrm{E}[\hat{\theta}]-\theta \qquad \text{نااریب}\iff\mathrm{E}[\hat{\theta}]=\theta$$

**کارایی** — بین برآوردگرهای نااریب، آن که کمترین واریانس را دارد:

$$\text{اگر } \mathrm{Var}(\hat{\theta}_1)<\mathrm{Var}(\hat{\theta}_2) \text{ هر دو نااریب، } \hat{\theta}_1 \text{ کاراتر است}$$

**سازگاری** — با $n\to\infty$ به پارامتر برسد:

$$\hat{\theta}_n \xrightarrow{P}\theta$$

**معیار جامع** — خطای مربع میانگین (MSE) هم اریبی و هم واریانس را جمع می‌کند:

$$\mathrm{MSE}(\hat{\theta})=\mathrm{Var}(\hat{\theta})+\big[\mathrm{Bias}(\hat{\theta})\big]^2$$

گاهی یک برآوردگر کمی اریب ولی با واریانس خیلی کم، از یک برآوردگر نااریب پرپراکنده بهتر است (مقایسهٔ MSE).

## ۸.۳ اثبات اریب بودن واریانس نمونه

این اثبات، کلاسیک‌ترین سؤال نااریبی است:

$$\mathrm{E}\left[\frac1n\sum(X_i-\bar{X})^2\right]=\frac{n-1}{n}\sigma^2$$

چون $\frac{n-1}{n}<1$، برآوردگر کم‌برآورد است. با ضرب در $\frac{n}{n-1}$ درست می‌شود:

$$s^2=\frac{1}{n-1}\sum(X_i-\bar{X})^2 \qquad \mathrm{E}[s^2]=\sigma^2$$

**ایدهٔ اثبات:** $\sum(X_i-\bar{X})^2=\sum(X_i-\mu)^2-n(\bar{X}-\mu)^2$. امید جملهٔ اول $n\sigma^2$ است و امید جملهٔ دوم $n\cdot\frac{\sigma^2}{n}=\sigma^2$. پس امید $n\sigma^2-\sigma^2=(n-1)\sigma^2$ و تقسیم بر $n$ می‌دهد $\frac{n-1}{n}\sigma^2$.

## ۸.۴ روش گشتاورها (MoM)

**دستور:** گشتاور اول نمونه را برابر گشتاور اول جامعه بگذار، و اگر لازم بود گشتاور دوم را برابر گشتاور دوم:

$$\bar{X}=\mu(\theta) \qquad \frac1n\sum X_i^2 = \mu_2(\theta)$$

| توزیع | معادله | برآورد |
| --- | --- | --- |
| پواسون$(\lambda)$ | $\bar{X}=\lambda$ | $\hat{\lambda}=\bar{X}$ |
| نمایی$(\lambda)$ | $\bar{X}=1/\lambda$ | $\hat{\lambda}=1/\bar{X}$ |
| برنولی$(p)$ | $\bar{X}=p$ | $\hat{p}=\bar{X}$ |
| نرمال$(\mu,\sigma^2)$ | $\bar{X}=\mu$، $S^2=\sigma^2$ | $\hat{\mu}=\bar{X}$، $\hat{\sigma}^2=\frac1n\sum(X_i-\bar{X})^2$ |

## ۸.۵ حداکثر درست‌نمایی (MLE)

**ایده:** آن مقدار از پارامتر را انتخاب کن که دادهٔ مشاهده‌شده را «محتمل‌ترین» کند.

$$L(\theta)=\prod_{i=1}^n f(x_i\mid\theta) \qquad \ell(\theta)=\ln L(\theta)=\sum_{i=1}^n \ln f(x_i\mid\theta)$$

**مراحل MLE:**

1. تابع درست‌نمایی را بنویس
2. لگاریتم بگیر (ضرب می‌شود جمع)
3. مشتق بگیر و صفر بگذار
4. حل کن، $\hat{\theta}$
5. مشتق دوم را چک کن (باید منفی باشد) یا مرزها را نگاه کن

$$\left.\frac{d\ell}{d\theta}\right|_{\hat{\theta}}=0 \qquad \left.\frac{d^2\ell}{d\theta^2}\right|_{\hat{\theta}}<0$$

**خاصیت مهم:** اگر $\hat{\theta}$ برآوردگر MLE باشد، برای تابع یک‌به‌یک $g$، برآوردگر MLE برای $g(\theta)$ می‌شود $g(\hat{\theta})$. این «ناوردایی» در امتحان کاربرد دارد.

---

## مثال‌های حل‌شده

### مثال ۱ — نااریبی برنولی

$X_1,\dots,X_n\sim\mathrm{Bernoulli}(p)$. آیا $\hat{p}=\bar{X}$ نااریب است؟

$$\mathrm{E}[\hat{p}]=\mathrm{E}\left[\frac1n\sum X_i\right]=\frac1n\sum\mathrm{E}[X_i]=\frac1n(np)=p \quad ✓$$

و $\mathrm{Var}(\hat{p})=\dfrac{p(1-p)}{n}$ که با $n\to\infty$ صفر می‌شود ← سازگار هم هست.

### مثال ۲ — دو برآوردگر، کدام بهتر؟

برای $\mu$: برآوردگر الف $=\bar{X}_{n}$ با واریانس $\sigma^2/n$، برآوردگر ب $=X_1$ با واریانس $\sigma^2$.

هر دو نااریب‌اند، ولی الف برای $n>1$ واریانس کمتری دارد ← کاراتر.

### مثال ۳ — روش گشتاوری برای نمایی

نمونه: $[2, 4, 3, 5, 6]$.

$$\bar{X}=\frac{20}{5}=4 \qquad \hat{\lambda}_{MoM}=\frac14=0.25$$

### مثال ۴ — MLE پواسون، کامل

$$L(\lambda)=\prod_{i=1}^n\frac{e^{-\lambda}\lambda^{x_i}}{x_i!}=e^{-n\lambda}\lambda^{\sum x_i}\prod\frac{1}{x_i!}$$

$$\ell(\lambda)=-n\lambda+\left(\sum x_i\right)\ln\lambda-\sum\ln(x_i!)$$

$$\frac{d\ell}{d\lambda}=-n+\frac{\sum x_i}{\lambda}=0 \qquad\Rightarrow\qquad \hat{\lambda}=\frac{\sum x_i}{n}=\bar{X}$$

مشتق دوم: $-\frac{\sum x_i}{\lambda^2}<0$ ✓ (ماکسیمم است)

### مثال ۵ — MLE نمایی

$$L(\lambda)=\prod\lambda e^{-\lambda x_i}=\lambda^n e^{-\lambda\sum x_i} \qquad \ell(\lambda)=n\ln\lambda-\lambda\sum x_i$$

$$\frac{d\ell}{d\lambda}=\frac{n}{\lambda}-\sum x_i=0 \qquad\Rightarrow\qquad \hat{\lambda}=\frac{n}{\sum x_i}=\frac{1}{\bar{X}}$$

این همان روش گشتاوری است — برای نمایی دو روش یکی می‌شوند.

### مثال ۶ — MLE نرمال (سخت‌ترین حالت رایج)

$$\ell(\mu,\sigma^2)=-\frac n2\ln(2\pi)-\frac n2\ln\sigma^2-\frac{1}{2\sigma^2}\sum(x_i-\mu)^2$$

مشتق نسبت به $\mu$:

$$\frac{\partial\ell}{\partial\mu}=\frac{1}{\sigma^2}\sum(x_i-\mu)=0 \qquad\Rightarrow\qquad \hat{\mu}=\bar{X}$$

مشتق نسبت به $\sigma^2$:

$$\frac{\partial\ell}{\partial\sigma^2}=-\frac{n}{2\sigma^2}+\frac{1}{2\sigma^4}\sum(x_i-\bar{X})^2=0 \qquad\Rightarrow\qquad \hat{\sigma}^2=\frac1n\sum(X_i-\bar{X})^2$$

**توجه:** مخرج $n$ است، نه $n-1$. پس MLE واریانس **اریب** است ولی سازگار. برآوردگر نااریب همان $s^2$ با $n-1$ است.

### مثال ۷ — ناوردایی MLE

اگر $\hat{\sigma}^2$ برآوردگر MLE واریانس باشد، برآوردگر MLE برای انحراف معیار $\sigma$ می‌شود:

$$\hat{\sigma}=\sqrt{\hat{\sigma}^2}=\sqrt{\frac1n\sum(X_i-\bar{X})^2}$$

---

## دام‌های امتحانی

- **دام ۱:** فکر اینکه MLE همیشه نااریب است. MLE واریانس نرمال اریب است (مخرج $n$).
- **دام ۲:** استفاده از $n$ به‌جای $n-1$ در $s^2$ وقتی سؤال دربارهٔ **برآورد نااریب** است.
- **دام ۳:** نچک کردن مشتق دوم در MLE. ممکن است نقطهٔ بحرانی، مینیمم باشد.
- **دام ۴:** در لگاریتم درست‌نمایی، اشتباه علامت. $\ln(1/\lambda)=-\ln\lambda$، این منفی را جا نینداز.
- **دام ۵:** در روش گشتاورهای دوپارامتری (مثل گاما)، حل نکردن دستگاه دو معادله. گشتاور اول و دوم هر دو لازم‌اند.
- **دام ۶:** گفتن «نامعلوم بودن $\hat{\theta}$ روی نمونهٔ واقعی خیلی مهم است». برآورد یعنی عدد؛ برآوردگر یعنی متغیر تصادفی.

---

## چک‌لیست یادگیری

بعد از خواندن این فصل، باید بتوانی:

- [ ] بایاس و MSE را می‌نویسم و رابطهٔ‌شان را می‌گویم.
- [ ] اثبات $\mathrm{E}[s^2]=\sigma^2$ را در سه خط بازگو می‌کنم.
- [ ] برای پواسون، نمایی و نرمال MLE را از صفر درمی‌آورم.
- [ ] دو برآوردگر را با نااریبی و کارایی مقایسه می‌کنم.
- [ ] ناوردایی MLE را با یک مثال نشان می‌دهم.

---

<div align="center">

**[← درس قبلی: نمونه‌گیری، قضیهٔ حد مرکزی و قانون اعداد بزرگ](07-sampling-clt.md)** &nbsp;&nbsp;|&nbsp;&nbsp; [فهرست](../README.md) &nbsp;&nbsp;|&nbsp;&nbsp; **[درس بعدی: آزمون فرض: خطاها، ناحیهٔ بحرانی و P-value →](09-hypothesis-testing.md)**

</div>
