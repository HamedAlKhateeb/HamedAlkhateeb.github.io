import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { FullSlug, resolveRelative } from "../util/path"
import { EXPERIENCE_AR, EDUCATION_AR, EXPERIENCE_EN, EDUCATION_EN } from "./profileData"

export default (() => {
  const ExperiencePage: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
    const slug = (fileData.slug ?? "").toLowerCase()
    const isArExp = slug === "ar/experience" || slug === "ar/experience/index"
    const isEnExp = slug === "en/experience" || slug === "en/experience/index"
    if (!isArExp && !isEnExp) return null

    const isEnglish = isEnExp
    const experienceList = isEnglish ? EXPERIENCE_EN : EXPERIENCE_AR
    const educationList = isEnglish ? EDUCATION_EN : EDUCATION_AR

    return (
      <div class="field-home field-experience-page" dir={isEnglish ? "ltr" : "rtl"}>
        {/* Dedicated Header Band */}
        <section class="field-band field-hero field-sub-hero">
          <div class="field-hero-eyebrow">
            <span class="field-swatch swatch-red" />
            <span class="field-swatch swatch-blue" />
            <span class="field-swatch swatch-yellow" />
            <span>{isEnglish ? "CURRICULUM VITAE" : "السيرة المهنية والأكاديمية"}</span>
          </div>
          <h1 class="field-hero-title">
            {isEnglish ? "Experience & Education" : "الخبرة والتعليم"}
            <span class="field-hero-sub">
              {isEnglish
                ? "Product Management, Digital Writing, Applied Mathematics & Civil Engineering"
                : "إدارة المنتجات الرقمية، الكتابة التحريرية، الرياضيات التطبيقية، والهندسة المدنية"}
            </span>
          </h1>
          <div class="field-strip-actions field-sub-hero-actions">
            <a
              href="https://www.linkedin.com/in/hamed-al-khateeb-756661302/"
              target="_blank"
              rel="noopener noreferrer"
              class="field-action"
            >
              <span>{isEnglish ? "LinkedIn Profile" : "الملف على LinkedIn"}</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href={resolveRelative(
                fileData.slug!,
                (isEnglish ? "ar/experience" : "en/experience") as FullSlug,
              )}
              class="field-link-underline"
            >
              {isEnglish ? "النسخة العربية" : "English Version"}
            </a>
          </div>
        </section>

        {/* Experience Band */}
        <section id="experience" class="field-band field-selection">
          <div class="field-col-start">
            <div class="field-label field-label-red">
              {isEnglish ? "CAREER" : "الخبرة العملية"}
            </div>
            <h2 class="field-section-title">{isEnglish ? "Experience" : "الخبرة"}</h2>
            <p class="field-section-note">
              {isEnglish
                ? "Combining product management, quality assurance, and user-centered technical writing."
                : "مسار يجمع بين إدارة المنتجات الرقمية، وضمان الجودة، والكتابة التحريرية الموجّهة للمستخدم."}
            </p>
          </div>

          <div class="field-col-main">
            {experienceList.map((item) => (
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
                      {item.current && (
                        <span class="field-badge badge-gold">
                          {isEnglish ? "Current" : "حاليًا"}
                        </span>
                      )}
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

        {/* Education Band */}
        <section id="education" class="field-band field-selection">
          <div class="field-col-start">
            <div class="field-label field-label-blue">
              {isEnglish ? "ACADEMIC" : "المسار الأكاديمي"}
            </div>
            <h2 class="field-section-title">{isEnglish ? "Education" : "التعليم"}</h2>
            <p class="field-section-note">
              {isEnglish
                ? "From Construction Engineering & sustainability to Applied Mathematics, PDEs, FEM, and Computational Mechanics."
                : "من الهندسة الإنشائية والتصميم البيئي إلى الرياضيات التطبيقية والتحليل العددي والميكانيكا الحسابية."}
            </p>
          </div>

          <div class="field-col-main">
            {educationList.map((item) => (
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
      </div>
    )
  }

  return ExperiencePage
}) satisfies QuartzComponentConstructor
