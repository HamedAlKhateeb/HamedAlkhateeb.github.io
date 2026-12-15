import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import style from "./styles/footer.scss"

interface Options {
  links: Record<string, string>
}

export default ((opts?: Options) => {
  const Footer: QuartzComponent = ({ displayClass, fileData }: QuartzComponentProps) => {
    const year = new Date().getFullYear()
    const links = opts?.links ?? {}
    const slug = (fileData.slug ?? "").toLowerCase()
    const isEnglish =
      slug.startsWith("en/") ||
      slug === "en" ||
      slug.includes("/en/") ||
      fileData.frontmatter?.lang === "en" ||
      (!slug.startsWith("ar/") &&
        slug !== "index" &&
        slug !== "" &&
        fileData.frontmatter?.lang !== "ar" &&
        (slug.startsWith("experiences") ||
          slug.startsWith("engineering") ||
          slug.startsWith("math") ||
          slug.startsWith("culture") ||
          slug.startsWith("about") ||
          slug.startsWith("personal")))

    return (
      <footer class={`field-footer ${displayClass ?? ""}`} dir={isEnglish ? "ltr" : "rtl"}>
        <div class="field-footer-top">
          <span class="field-footer-author">
            {isEnglish
              ? `© ${year} Hamed Alkhateeb — Product Management, Applied Mathematics & Writing.`
              : `© ${year} حامد الخطيب — إدارة المنتجات، الرياضيات التطبيقية، والكتابة.`}
          </span>
        </div>
        <ul class="field-footer-links">
          <li>
            <a href="mailto:hsmefh@gmail.com">
              {isEnglish ? "Email ↗" : "البريد ↗"}
            </a>
          </li>
          {Object.entries(links).map(([text, link]) => {
            const isExternal = link.startsWith("http://") || link.startsWith("https://")
            return (
              <li key={text}>
                <a
                  href={link}
                  aria-label={text}
                  title={text}
                  {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {text}
                </a>
              </li>
            )
          })}
        </ul>
      </footer>
    )
  }

  Footer.css = style
  return Footer
}) satisfies QuartzComponentConstructor
