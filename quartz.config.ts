import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"
import { AutoRTL } from "./quartz/plugins/transformers/autoRTL"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "حامد الخطيب",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "plausible",
    },
    locale: "en-US",
    baseUrl: "hamedalkhateeb.pages.dev",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "created",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "IBM Plex Sans Arabic",
        body: "IBM Plex Sans Arabic",
        code: "JetBrains Mono",
      },
      colors: {
        lightMode: {
          light: "#FAF7EE",
          lightgray: "#CFC9B8",
          gray: "#605D52",
          darkgray: "#2F302C",
          dark: "#1B1C19",
          secondary: "#B83227",
          tertiary: "#1E4E8C",
          highlight: "rgba(184, 50, 39, 0.08)",
          textHighlight: "rgba(212, 154, 42, 0.28)",
        },
        darkMode: {
          light: "#17181B",
          lightgray: "#3C3F46",
          gray: "#A8A294",
          darkgray: "#DFD9C9",
          dark: "#F5F1E6",
          secondary: "#F07167",
          tertiary: "#6CA6E8",
          highlight: "rgba(240, 113, 103, 0.14)",
          textHighlight: "rgba(232, 184, 75, 0.28)",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest", openLinksInNewTab: true }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
      AutoRTL(),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
        rssLimit: 25,
      }),
      // فيد عربي مستقل (ar.xml) وفيد إنجليزي مستقل (en.xml) — sitemap يبقى كاملًا
      Plugin.ContentIndex({
        enableSiteMap: false,
        enableRSS: true,
        rssLimit: 25,
        rssSlug: "ar",
        rssFilter: (slug) => slug === "ar" || slug.startsWith("ar/"),
      }),
      Plugin.ContentIndex({
        enableSiteMap: false,
        enableRSS: true,
        rssLimit: 25,
        rssSlug: "en",
        rssFilter: (slug) => !(slug === "ar" || slug.startsWith("ar/")),
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      // Plugin.CustomOgImages(),
    ],
  },
}

export default config
