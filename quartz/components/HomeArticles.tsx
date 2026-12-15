import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { resolveRelative } from "../util/path"
import { getDate } from "./Date"
import { EXPERIENCE_EN, EDUCATION_EN } from "./profileData"

const HeroGeometricPlateEn = () => (
  <div class="field-hero-plate" aria-hidden="true">
    <svg viewBox="0 0 760 156" fill="none" xmlns="http://www.w3.org/2000/svg" class="field-hero-svg">
      <defs>
        <linearGradient id="tri-stroke-en" x1="0" y1="78" x2="760" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--ed-red)" stop-opacity="0.7" />
          <stop offset="50%" stop-color="var(--ed-blue)" stop-opacity="0.75" />
          <stop offset="100%" stop-color="var(--ed-yellow)" stop-opacity="0.85" />
        </linearGradient>
      </defs>

      <line x1="20" y1="78" x2="740" y2="78" stroke="var(--ed-line)" stroke-width="1" stroke-dasharray="4 4" />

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

      <g transform="translate(215, 22)">
        <rect x="0" y="0" width="330" height="112" stroke="var(--ed-line)" stroke-width="1" stroke-dasharray="4 4" fill="var(--ed-yellow-soft)" fill-opacity="0.45" />
        <line x1="82.5" y1="0" x2="82.5" y2="112" stroke="var(--ed-line)" stroke-width="0.75" stroke-dasharray="2 3" />
        <line x1="165" y1="0" x2="165" y2="112" stroke="var(--ed-line)" stroke-width="0.75" stroke-dasharray="2 3" />
        <line x1="247.5" y1="0" x2="247.5" y2="112" stroke="var(--ed-line)" stroke-width="0.75" stroke-dasharray="2 3" />
        <path
          d="M 12 56 C 46 12, 84 12, 118 56 C 152 100, 190 100, 224 56 C 258 12, 294 12, 318 56"
          stroke="url(#tri-stroke-en)"
          stroke-width="2.4"
          fill="none"
        />
        <path
          d="M 12 56 C 50 92, 92 92, 132 56 C 172 20, 214 20, 254 56 C 280 80, 302 80, 318 56"
          stroke="var(--ed-blue)"
          stroke-width="1.2"
          stroke-opacity="0.55"
          stroke-dasharray="4 3"
          fill="none"
        />
        <circle cx="65" cy="23" r="3.5" fill="var(--ed-red)" />
        <circle cx="165" cy="56" r="4" fill="var(--ed-yellow)" stroke="var(--ed-ink)" stroke-width="1" />
        <circle cx="271" cy="23" r="3.5" fill="var(--ed-blue)" />
        <text
          x="165"
          y="102"
          text-anchor="middle"
          fill="var(--ed-muted)"
          font-family="var(--font-code)"
          font-size="10"
          letter-spacing="1.2"
        >
          PDE · NUMERICAL ANALYSIS · PRODUCT
        </text>
      </g>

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
  const HomeArticles: QuartzComponent = (props: QuartzComponentProps) => {
    const { fileData, allFiles, cfg } = props
    const slug = (fileData.slug ?? "").toLowerCase()
    if (slug !== "en" && slug !== "en/index") return null

    const englishPages = allFiles
      .filter(
        (page) =>
          page.slug &&
          page.slug !== "index" &&
          page.slug !== "en" &&
          !page.slug.endsWith("/index") &&
          !page.slug.startsWith("tags/") &&
          !page.slug.toLowerCase().startsWith("ar/"),
      )
      .sort((a, b) => {
        const aDate = a.dates?.published ?? new globalThis.Date("1970-01-01")
        const bDate = b.dates?.published ?? new globalThis.Date("1970-01-01")
        return bDate.getTime() - aDate.getTime()
      })

    const latestWritings = englishPages.slice(0, 8)

    const englishMicro = allFiles
      .filter(
        (page) => page.slug && page.slug.startsWith("en/micro/") && !page.slug.endsWith("/index"),
      )
      .sort((a, b) => {
        const aDate = a.dates?.published ?? new globalThis.Date("1970-01-01")
        const bDate = b.dates?.published ?? new globalThis.Date("1970-01-01")
        return bDate.getTime() - aDate.getTime()
      })
    const latestMicro = englishMicro.slice(0, 6)

    const tagCounts = new Map<string, number>()
    for (const page of englishPages) {
      const tags = page.frontmatter?.tags ?? []
      for (const t of tags) {
        if (!t) continue
        tagCounts.set(t, (tagCounts.get(t) ?? 0) + 1)
      }
    }
    const topTags = Array.from(tagCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)

    const categories = [
      {
        index: "01",
        name: "Experiences",
        desc: "Reflections on software, building tools, and workflows.",
        slug: "Experiences/index",
      },
      {
        index: "02",
        name: "Engineering",
        desc: "Engineering problem solving, systems, and structures.",
        slug: "Engineering/index",
      },
      {
        index: "03",
        name: "Math",
        desc: "Applied mathematics, numerical methods, and foundations.",
        slug: "Math/index",
      },
      {
        index: "04",
        name: "Culture",
        desc: "Books, reading, and intellectual notes.",
        slug: "Culture/index",
      },
    ]

    return (
      <div class="field-home alfarhan-home-container" dir="ltr">
        {/* 1. Hero Section */}
        <section class="field-band field-hero">
          <div class="field-hero-eyebrow">
            <span class="field-swatch swatch-red" />
            <span class="field-swatch swatch-blue" />
            <span class="field-swatch swatch-yellow" />
            <span>APPLIED MATH · PRODUCT · WRITING</span>
          </div>
          <h1 class="field-hero-title">
            Hamed Alkhateeb
            <span class="field-hero-sub">
              Product Management, Applied Mathematics &amp; Digital Writing
            </span>
          </h1>
          <HeroGeometricPlateEn />
        </section>

        {/* 2. Intro & Action Strip */}
        <section class="field-band field-strip">
          <p class="field-strip-bio">
            Product Manager &amp; Applied Mathematics researcher based in Egypt. I work at the
            intersection of digital products, computational mechanics, engineering, and clear
            technical writing.
          </p>
          <div class="field-strip-actions">
            <a href="mailto:hsmefh@gmail.com" class="field-action">
              <span>Get in touch</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a href="#experience" class="field-link-underline">
              Experience &amp; Education ↓
            </a>
          </div>
        </section>

        {/* 3. Experience Section */}
        <section id="experience" class="field-band field-selection">
          <div class="field-col-start">
            <div class="field-label field-label-red">CAREER</div>
            <h2 class="field-section-title">Experience</h2>
            <p class="field-section-note">
              Combining product management, quality assurance, and user-centered technical writing.
            </p>
            <div class="field-resources">
              <a
                href="https://www.linkedin.com/in/hamed-al-khateeb-756661302/"
                target="_blank"
                rel="noopener noreferrer"
                class="field-link-underline"
              >
                LinkedIn Profile ↗
              </a>
            </div>
          </div>

          <div class="field-col-main">
            {EXPERIENCE_EN.map((item) => (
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
                      {item.current && <span class="field-badge badge-gold">Current</span>}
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

        {/* 4. Education Section */}
        <section id="education" class="field-band field-selection">
          <div class="field-col-start">
            <div class="field-label field-label-blue">ACADEMIC</div>
            <h2 class="field-section-title">Education</h2>
            <p class="field-section-note">
              From Construction Engineering &amp; sustainability to Applied Mathematics, PDEs, FEM,
              and Computational Mechanics.
            </p>
          </div>

          <div class="field-col-main">
            {EDUCATION_EN.map((item) => (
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

        {/* 5. Latest Writings */}
        {latestWritings.length > 0 && (
          <section class="field-band field-selection">
            <div class="field-col-start">
              <div class="field-label field-label-red">ESSAYS</div>
              <h2 class="field-section-title">Writings</h2>
              <p class="field-section-note">
                Essays, experiments, and technical notes in English.
              </p>
              <div class="field-resources">
                <a
                  href={resolveRelative(fileData.slug!, "Experiences/index" as any)}
                  class="field-link-underline"
                >
                  All Writings →
                </a>
              </div>
            </div>

            <div class="field-col-main">
              <ul class="field-post-list">
                {latestWritings.map((article, idx) => {
                  const title = article.frontmatter?.title ?? "Untitled"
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

        {/* 6. Snippets */}
        {latestMicro.length > 0 && (
          <section class="field-band field-selection">
            <div class="field-col-start">
              <div class="field-label field-label-gold">NOTES</div>
              <h2 class="field-section-title">Snippets</h2>
              <div class="field-resources">
                <a
                  href={resolveRelative(fileData.slug!, "en/micro/index" as any)}
                  class="field-link-underline"
                >
                  All Snippets →
                </a>
              </div>
            </div>

            <div class="field-col-main">
              <ul class="field-post-list">
                {latestMicro.map((article, idx) => {
                  const title = article.frontmatter?.title ?? "Untitled"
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

        {/* 7. Topics & Areas */}
        <section class="field-band field-selection">
          <div class="field-col-start">
            <div class="field-label field-label-blue">FIELDS</div>
            <h2 class="field-section-title">Topics &amp; Areas</h2>
            <p class="field-section-note">Core areas of study, writing, and exploration.</p>
          </div>

          <div class="field-col-main">
            <div class="field-topics-grid">
              {categories.map((cat) => (
                <a
                  href={resolveRelative(fileData.slug!, cat.slug as any)}
                  key={cat.slug}
                  class="field-topic-cell"
                >
                  <span class="field-row-index">{cat.index}</span>
                  <strong class="field-topic-name">{cat.name}</strong>
                  <span class="field-topic-desc">{cat.desc}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Tags */}
        {topTags.length > 0 && (
          <section class="field-band field-tags-band">
            <div class="field-tags-head">
              <div class="field-label field-label-gold">INDEX</div>
              <a
                href={resolveRelative(fileData.slug!, "tags/index" as any)}
                class="field-link-underline"
              >
                All Tags →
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

  return HomeArticles
}) satisfies QuartzComponentConstructor
