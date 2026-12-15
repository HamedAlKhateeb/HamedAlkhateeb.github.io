import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { resolveRelative } from "../util/path"
import { getDate } from "./Date"
import { sortPoemsNewestFirst } from "./DiwanViews"
import { EXPERIENCE_AR, EDUCATION_AR } from "./profileData"

/* Geometric architectural blueprint centerpiece in Crimson Red, Blueprint Blue & Warm Gold */
const HeroGeometricPlate = ({ isEnglish = false }: { isEnglish?: boolean }) => (
  <div class="field-hero-plate" aria-hidden="true">
    <svg viewBox="0 0 760 156" fill="none" xmlns="http://www.w3.org/2000/svg" class="field-hero-svg">
      <defs>
        <linearGradient id="tri-stroke-ar" x1="0" y1="78" x2="760" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--ed-red)" stop-opacity="0.7" />
          <stop offset="50%" stop-color="var(--ed-blue)" stop-opacity="0.75" />
          <stop offset="100%" stop-color="var(--ed-yellow)" stop-opacity="0.85" />
        </linearGradient>
      </defs>

      {/* Baseline dashed axis */}
      <line x1="20" y1="78" x2="740" y2="78" stroke="var(--ed-line)" stroke-width="1" stroke-dasharray="4 4" />

      {/* Left Geometric Rosette */}
      <g transform="translate(110, 78)">
        <circle r="54" stroke="var(--ed-line)" stroke-width="1" stroke-dasharray="3 3" />
        <circle r="40" stroke="var(--ed-blue)" stroke-width="1.2" stroke-opacity="0.65" />
        <rect x="-28" y="-28" width="56" height="56" stroke="var(--ed-red)" stroke-width="1.3" fill="var(--ed-yellow-soft)" />
        <rect x="-28" y="-28" width="56" height="56" transform="rotate(45)" stroke="var(--ed-blue)" stroke-width="1.3" fill="none" />
        <polygon points="0,-18 18,0 0,18 -18,0" fill="var(--ed-yellow)" fill-opacity="0.35" stroke="var(--ed-yellow-deep)" stroke-width="1.1" />
        <circle r="5" fill="var(--ed-red)" />
        <line x1="-66" y1="0" x2="-46" y2="0" stroke="var(--ed-tick)" stroke-width="1" />
        <line x1="46" y1="0" x2="66" y2="0" stroke="var(--ed-tick)" stroke-width="1" />
        <line x1="0" y1="-66" x2="0" y2="-46" stroke="var(--ed-tick)" stroke-width="1" />
        <line x1="0" y1="46" x2="0" y2="66" stroke="var(--ed-tick)" stroke-width="1" />
      </g>

      {/* Center Harmonic Fourier / Mathematical Wave + Blueprint Box */}
      <g transform="translate(215, 22)">
        <rect x="0" y="0" width="330" height="112" stroke="var(--ed-line)" stroke-width="1" stroke-dasharray="4 4" fill="var(--ed-yellow-soft)" fill-opacity="0.45" />
        {/* Subtle vertical gridlines */}
        <line x1="82.5" y1="0" x2="82.5" y2="112" stroke="var(--ed-line)" stroke-width="0.75" stroke-dasharray="2 3" />
        <line x1="165" y1="0" x2="165" y2="112" stroke="var(--ed-line)" stroke-width="0.75" stroke-dasharray="2 3" />
        <line x1="247.5" y1="0" x2="247.5" y2="112" stroke="var(--ed-line)" stroke-width="0.75" stroke-dasharray="2 3" />
        {/* Harmonic wave in tri-color gradient */}
        <path
          d="M 12 56 C 46 12, 84 12, 118 56 C 152 100, 190 100, 224 56 C 258 12, 294 12, 318 56"
          stroke="url(#tri-stroke-ar)"
          stroke-width="2.4"
          fill="none"
        />
        {/* Secondary phase wave in blue */}
        <path
          d="M 12 56 C 50 92, 92 92, 132 56 C 172 20, 214 20, 254 56 C 280 80, 302 80, 318 56"
          stroke="var(--ed-blue)"
          stroke-width="1.2"
          stroke-opacity="0.55"
          stroke-dasharray="4 3"
          fill="none"
        />
        {/* Sampling nodes */}
        <circle cx="65" cy="23" r="3.5" fill="var(--ed-red)" />
        <circle cx="165" cy="56" r="4" fill="var(--ed-yellow)" stroke="var(--ed-ink)" stroke-width="1" />
        <circle cx="271" cy="23" r="3.5" fill="var(--ed-blue)" />
        {/* Technical label */}
        <text
          x="165"
          y="102"
          text-anchor="middle"
          fill="var(--ed-muted)"
          font-family={isEnglish ? "var(--font-code)" : "var(--font-arabic-ui)"}
          font-size={isEnglish ? "10" : "11"}
          letter-spacing={isEnglish ? "1.2" : "0"}
        >
          {isEnglish ? "PDE · NUMERICAL ANALYSIS · PRODUCT" : "رياضيات تطبيقية · إدارة منتجات · كتابة"}
        </text>
      </g>

      {/* Right Geometric Rosette */}
      <g transform="translate(650, 78)">
        <circle r="54" stroke="var(--ed-line)" stroke-width="1" stroke-dasharray="3 3" />
        <circle r="40" stroke="var(--ed-red)" stroke-width="1.2" stroke-opacity="0.65" />
        <rect x="-28" y="-28" width="56" height="56" stroke="var(--ed-blue)" stroke-width="1.3" fill="var(--ed-yellow-soft)" />
        <rect x="-28" y="-28" width="56" height="56" transform="rotate(45)" stroke="var(--ed-red)" stroke-width="1.3" fill="none" />
        <polygon points="0,-18 18,0 0,18 -18,0" fill="var(--ed-yellow)" fill-opacity="0.35" stroke="var(--ed-yellow-deep)" stroke-width="1.1" />
        <circle r="5" fill="var(--ed-blue)" />
        <line x1="-66" y1="0" x2="-46" y2="0" stroke="var(--ed-tick)" stroke-width="1" />
        <line x1="46" y1="0" x2="66" y2="0" stroke="var(--ed-tick)" stroke-width="1" />
        <line x1="0" y1="-66" x2="0" y2="-46" stroke="var(--ed-tick)" stroke-width="1" />
        <line x1="0" y1="46" x2="0" y2="66" stroke="var(--ed-tick)" stroke-width="1" />
      </g>
    </svg>
  </div>
)

export default (() => {
  const HomeArticlesAr: QuartzComponent = (props: QuartzComponentProps) => {
    const { fileData, allFiles, cfg } = props
    const slug = (fileData.slug ?? "").toLowerCase()
    const isRootOrAr =
      slug === "index" ||
      slug === "" ||
      slug === "ar/index" ||
      slug === "ar" ||
      slug === "ar/"
    if (!isRootOrAr) return null

    // 1. Articles (تدوينات)
    const arabicArticles = allFiles
      .filter(
        (page) =>
          page.slug &&
          (page.slug.startsWith("ar/articles/") || page.slug.startsWith("articles/")) &&
          !page.slug.endsWith("/index"),
      )
      .sort((a, b) => {
        const aDate =
          getDate(cfg, a) ?? a.dates?.created ?? a.dates?.published ?? new globalThis.Date("1970-01-01")
        const bDate =
          getDate(cfg, b) ?? b.dates?.created ?? b.dates?.published ?? new globalThis.Date("1970-01-01")
        return bDate.getTime() - aDate.getTime()
      })

    // 2. Micro posts (شذرات)
    const arabicMicro = allFiles
      .filter(
        (page) =>
          page.slug &&
          (page.slug.startsWith("ar/micro/") || page.slug.startsWith("micro/")) &&
          !page.slug.endsWith("/index"),
      )
      .sort((a, b) => {
        const aDate =
          getDate(cfg, a) ?? a.dates?.created ?? a.dates?.published ?? new globalThis.Date("1970-01-01")
        const bDate =
          getDate(cfg, b) ?? b.dates?.created ?? b.dates?.published ?? new globalThis.Date("1970-01-01")
        return bDate.getTime() - aDate.getTime()
      })

    // 3. Poems (شعر)
    const arabicPoems = sortPoemsNewestFirst(
      allFiles.filter(
        (page) =>
          page.slug && page.slug.startsWith("ar/poetry/") && !page.slug.endsWith("/index"),
      ),
    )

    const latestArticles = arabicArticles.slice(0, 8)
    const latestMicro = arabicMicro.slice(0, 6)
    const latestPoems = arabicPoems.slice(0, 6)

    // 4. Arabic tags
    const tagCounts = new Map<string, number>()
    for (const page of allFiles) {
      if (
        !page.slug ||
        (!page.slug.startsWith("ar/articles/") && !page.slug.startsWith("ar/micro/"))
      )
        continue
      const tags = page.frontmatter?.tags ?? []
      for (const t of tags) {
        if (!t) continue
        tagCounts.set(t, (tagCounts.get(t) ?? 0) + 1)
      }
    }
    const topTags = Array.from(tagCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 14)

    return (
      <div class="field-home alfarhan-home-container" dir="rtl">
        {/* 1. Hero Section */}
        <section class="field-band field-hero">
          <div class="field-hero-eyebrow">
            <span class="field-swatch swatch-red" />
            <span class="field-swatch swatch-blue" />
            <span class="field-swatch swatch-yellow" />
            <span>دفتر أفكار وهندسة ورياضيات</span>
          </div>
          <h1 class="field-hero-title">
            حامد الخطيب
            <span class="field-hero-sub">بين الرياضيات التطبيقية وإدارة المنتجات والكتابة</span>
          </h1>
          <HeroGeometricPlate />
        </section>

        {/* 2. Intro & Action Strip */}
        <section class="field-band field-strip">
          <p class="field-strip-bio">
            أنا حامد الخطيب؛ مدير منتجات رقمية، وباحث في الرياضيات التطبيقية، ومهندس مدني الخلفية.
            أكتب هنا في التكنولوجيا والرياضيات والفكر والشعر، وأوثّق تجاربي المهنية والمعرفية.
          </p>
          <div class="field-strip-actions">
            <a href="mailto:hsmefh@gmail.com" class="field-action">
              <span>راسلني</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a href="#experience" class="field-link-underline">
              الخبرة والتعليم ↓
            </a>
          </div>
        </section>

        {/* 3. Experience Section (الخبرة) */}
        <section id="experience" class="field-band field-selection">
          <div class="field-col-start">
            <div class="field-label field-label-red">الخبرة العملية</div>
            <h2 class="field-section-title">الخبرة</h2>
            <p class="field-section-note">
              مسار يجمع بين إدارة المنتجات الرقمية، وضمان الجودة، والكتابة التحريرية الموجّهة للمستخدم.
            </p>
            <div class="field-resources">
              <a
                href="https://www.linkedin.com/in/hamed-al-khateeb-756661302/"
                target="_blank"
                rel="noopener noreferrer"
                class="field-link-underline"
              >
                الملف على LinkedIn ↗
              </a>
            </div>
          </div>

          <div class="field-col-main">
            {EXPERIENCE_AR.map((item) => (
              <article class="field-entry-row" key={item.index}>
                <span class="field-row-index">{item.index}</span>
                <div class="field-entry-body">
                  <div class="field-entry-head">
                    <h3 class="field-entry-title">
                      {item.role}
                      <span class="field-entry-org"> — {item.org}</span>
                    </h3>
                    <div class="field-entry-badges">
                      <span class="field-badge badge-blue">{item.type}</span>
                      {item.current && <span class="field-badge badge-gold">حاليًا</span>}
                    </div>
                  </div>
                  <div class="field-entry-meta">
                    <time>{item.period}</time>
                    <span class="meta-dot">·</span>
                    <span>{item.location}</span>
                  </div>
                  <p class="field-entry-summary">{item.summary}</p>
                  <div class="field-skill-row">
                    {item.skills.map((skill) => (
                      <span class="field-skill-tag" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Education Section (التعليم) */}
        <section id="education" class="field-band field-selection">
          <div class="field-col-start">
            <div class="field-label field-label-blue">المسار الأكاديمي</div>
            <h2 class="field-section-title">التعليم</h2>
            <p class="field-section-note">
              من الهندسة الإنشائية والتصميم البيئي إلى الرياضيات التطبيقية والتحليل العددي والميكانيكا الحسابية.
            </p>
          </div>

          <div class="field-col-main">
            {EDUCATION_AR.map((item) => (
              <article class="field-entry-row" key={item.index}>
                <span class="field-row-index">{item.index}</span>
                <div class="field-entry-body">
                  <div class="field-entry-head">
                    <h3 class="field-entry-title">{item.institution}</h3>
                    {item.note && <span class="field-badge badge-gold">{item.note}</span>}
                  </div>
                  <div class="field-entry-degree">{item.degree}</div>
                  <div class="field-entry-meta">
                    <time>{item.period}</time>
                  </div>
                  <p class="field-entry-summary">{item.summary}</p>
                  <div class="field-skill-row">
                    {item.skills.map((skill) => (
                      <span class="field-skill-tag skill-blue" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 5. Metrics / Overview Strip */}
        <div class="field-band field-evidence">
          <div class="field-metric">
            <strong class="metric-num metric-red">{arabicArticles.length}</strong>
            <span class="metric-label">تدوينة ومقال</span>
          </div>
          <div class="field-metric">
            <strong class="metric-num metric-blue">{arabicMicro.length}</strong>
            <span class="metric-label">شذرة وملاحظة</span>
          </div>
          <div class="field-metric">
            <strong class="metric-num metric-yellow">{arabicPoems.length}</strong>
            <span class="metric-label">قصيدة في الديوان</span>
          </div>
        </div>

        {/* 6. Latest Writings (أحدث التدوينات) */}
        {latestArticles.length > 0 && (
          <section class="field-band field-selection">
            <div class="field-col-start">
              <div class="field-label field-label-red">الكتابات</div>
              <h2 class="field-section-title">أحدث التدوينات</h2>
              <p class="field-section-note">
                مقالات مطوّلة في الذكاء الاصطناعي، والرياضيات، والكتابة، وتجارب التعلم.
              </p>
              <div class="field-resources">
                <a
                  href={resolveRelative(fileData.slug!, "ar/articles/index" as any)}
                  class="field-link-underline"
                >
                  كل التدوينات ←
                </a>
              </div>
            </div>

            <div class="field-col-main">
              <ul class="field-post-list">
                {latestArticles.map((article, idx) => {
                  const title = article.frontmatter?.title ?? "بدون عنوان"
                  const dateObj = getDate(cfg, article)
                  const dateFormatted = dateObj
                    ? `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, "0")}-${String(dateObj.getDate()).padStart(2, "0")}`
                    : ""
                  return (
                    <li class="field-post-row" key={article.slug}>
                      <span class="field-row-index">{String(idx + 1).padStart(2, "0")}</span>
                      <a
                        href={resolveRelative(fileData.slug!, article.slug!)}
                        class="field-post-link"
                      >
                        {title}
                      </a>
                      <time class="field-post-date">{dateFormatted}</time>
                    </li>
                  )
                })}
              </ul>
            </div>
          </section>
        )}

        {/* 7. Shatharat / Micro-posts (شذرات) */}
        {latestMicro.length > 0 && (
          <section class="field-band field-selection">
            <div class="field-col-start">
              <div class="field-label field-label-gold">ملاحظات قصيرة</div>
              <h2 class="field-section-title">شذرات</h2>
              <p class="field-section-note">
                خواطر سريعة، اقتباسات من كتب، وروابط تستحق التوقف عندها.
              </p>
              <div class="field-resources">
                <a
                  href={resolveRelative(fileData.slug!, "ar/micro/index" as any)}
                  class="field-link-underline"
                >
                  كل الشذرات ←
                </a>
              </div>
            </div>

            <div class="field-col-main">
              <div class="field-micro-list">
                {latestMicro.map((item) => {
                  const kind = (item.frontmatter?.kind as string) || "خاطرة"
                  const dateObj = getDate(cfg, item)
                  const dateStr = dateObj
                    ? `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, "0")}-${String(dateObj.getDate()).padStart(2, "0")}`
                    : ""
                  const text = item.text ?? item.description ?? ""
                  const cleanText = text.replace(/^[#>\s-]+/gm, "").trim().slice(0, 200)
                  return (
                    <article class="field-micro-item" key={item.slug}>
                      <div class="field-micro-meta">
                        <span class="field-badge badge-gold">{kind}</span>
                        <time class="field-post-date">{dateStr}</time>
                      </div>
                      <a
                        href={resolveRelative(fileData.slug!, item.slug!)}
                        class="field-micro-link"
                      >
                        <p class="field-micro-excerpt">{cleanText}…</p>
                      </a>
                    </article>
                  )
                })}
              </div>
            </div>
          </section>
        )}

        {/* 8. Diwan / Poetry (ديوان الشعر) */}
        {latestPoems.length > 0 && (
          <section class="field-band field-selection">
            <div class="field-col-start">
              <div class="field-label field-label-blue">أدب وشعر</div>
              <h2 class="field-section-title">ديوان الشعر</h2>
              <p class="field-section-note">
                مختارات من القصائد والأبيات الشعرية.
              </p>
              <div class="field-resources">
                <a
                  href={resolveRelative(fileData.slug!, "ar/poetry/index" as any)}
                  class="field-link-underline"
                >
                  تصفّح الديوان كاملًا ←
                </a>
              </div>
            </div>

            <div class="field-col-main">
              <ul class="field-post-list">
                {latestPoems.map((poem, idx) => {
                  const title = poem.frontmatter?.title ?? "قصيدة"
                  return (
                    <li class="field-post-row" key={poem.slug}>
                      <span class="field-row-index">{String(idx + 1).padStart(2, "0")}</span>
                      <a
                        href={resolveRelative(fileData.slug!, poem.slug!)}
                        class="field-post-link field-poem-title"
                      >
                        {title}
                      </a>
                      <span class="field-badge badge-red">شعر</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </section>
        )}

        {/* 9. Tags Strip (وسوم) */}
        {topTags.length > 0 && (
          <section class="field-band field-tags-band">
            <div class="field-tags-head">
              <div class="field-label field-label-gold">فهرس الموضوعات</div>
              <a
                href={resolveRelative(fileData.slug!, "tags/index" as any)}
                class="field-link-underline"
              >
                كل الوسوم ←
              </a>
            </div>
            <div class="editorial-tags-wrap">
              {topTags.map(([tag, count]) => (
                <a
                  href={resolveRelative(fileData.slug!, `tags/${tag}` as any)}
                  key={tag}
                  class="editorial-tag-chip"
                >
                  <span>#{tag.replace(/_/g, " ")}</span>
                  <span class="editorial-tag-count">{count}</span>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    )
  }

  return HomeArticlesAr
}) satisfies QuartzComponentConstructor
