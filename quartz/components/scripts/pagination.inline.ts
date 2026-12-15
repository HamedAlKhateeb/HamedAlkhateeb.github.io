function buildPaginationBar(
  container: HTMLElement,
  cur: number,
  total: number,
  isRTL: boolean,
  onSelect: (page: number) => void,
) {
  container.innerHTML = ""
  if (total <= 1) {
    container.style.display = "none"
    return
  }
  container.style.display = "flex"

  const mkBtn = (
    lbl: string,
    tip: string,
    dis: boolean,
    act: boolean,
    fn: (() => void) | null,
    extraClass = "",
  ) => {
    const b = document.createElement("button")
    b.type = "button"
    b.className = `field-page-btn${act ? " active" : ""}${extraClass ? " " + extraClass : ""}`
    b.textContent = lbl
    b.title = tip
    b.disabled = !!dis
    if (act) b.setAttribute("aria-current", "page")
    if (!dis && fn) {
      b.addEventListener("click", fn)
    }
    return b
  }

  container.appendChild(
    mkBtn(
      isRTL ? "السابقة" : "Previous",
      isRTL ? "الصفحة السابقة" : "Previous page",
      cur === 1,
      false,
      () => onSelect(cur - 1),
      "field-page-nav",
    ),
  )

  const maxVisible = 5
  let sp = Math.max(1, cur - 2)
  let ep = Math.min(total, sp + maxVisible - 1)
  if (ep - sp < maxVisible - 1) {
    sp = Math.max(1, ep - maxVisible + 1)
  }

  if (sp > 1) {
    container.appendChild(mkBtn("1", isRTL ? "صفحة 1" : "Page 1", false, false, () => onSelect(1)))
    if (sp > 2) {
      const dots = document.createElement("span")
      dots.className = "field-page-dots"
      dots.textContent = "…"
      container.appendChild(dots)
    }
  }

  for (let i = sp; i <= ep; i++) {
    const pageNum = i
    container.appendChild(
      mkBtn(
        String(pageNum),
        (isRTL ? "صفحة " : "Page ") + pageNum,
        false,
        pageNum === cur,
        () => onSelect(pageNum),
      ),
    )
  }

  if (ep < total) {
    if (ep < total - 1) {
      const dots = document.createElement("span")
      dots.className = "field-page-dots"
      dots.textContent = "…"
      container.appendChild(dots)
    }
    container.appendChild(
      mkBtn(
        String(total),
        (isRTL ? "صفحة " : "Page ") + total,
        false,
        false,
        () => onSelect(total),
      ),
    )
  }

  container.appendChild(
    mkBtn(
      isRTL ? "التالية" : "Next",
      isRTL ? "الصفحة التالية" : "Next page",
      cur === total,
      false,
      () => onSelect(cur + 1),
      "field-page-nav",
    ),
  )

  const info = document.createElement("span")
  info.className = "field-page-info"
  info.textContent = isRTL ? `صفحة ${cur} من ${total}` : `Page ${cur} of ${total}`
  container.appendChild(info)
}

function initAllPagination() {
  const ITEMS = 10
  const isRTL = document.documentElement.dir === "rtl"

  // 1. Legacy / Standard Folder Lists
  const legacyGrid =
    document.getElementById("article-magazine-grid") ||
    document.getElementById("article-list") ||
    document.getElementById("article-cards-grid")
  const legacyPg = document.getElementById("article-pagination-controls")
  if (legacyGrid && legacyPg) {
    const cards = Array.from(
      legacyGrid.querySelectorAll("li.magazine-card, li.page-item, li.page-card"),
    ) as HTMLElement[]
    const total = Math.ceil(cards.length / ITEMS)
    const go = (page: number, shouldScroll = false) => {
      const s = (page - 1) * ITEMS
      const e = s + ITEMS
      cards.forEach((c, i) => {
        c.style.display = i >= s && i < e ? "" : "none"
      })
      buildPaginationBar(legacyPg, page, total, isRTL, (n) => go(n, true))
      if (shouldScroll) {
        const target = legacyGrid.closest(".page-container") || legacyGrid
        target.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }
    go(1, false)
  }

  // 2. Articles Timeline Archive (/ar/articles, /Experiences, /Math, etc.)
  const articlesPg = document.getElementById("articles-pagination-controls")
  const articlesTree = document.querySelector(
    ".post-timeline-page:not(.shadhra-timeline-page) .timeline-tree-container",
  ) as HTMLElement | null
  if (articlesTree && articlesPg) {
    const rows = Array.from(articlesTree.querySelectorAll(".timeline-article-row")) as HTMLElement[]
    const blocks = Array.from(articlesTree.querySelectorAll(".timeline-month-block")) as HTMLElement[]
    const pageDir = articlesTree.closest("[dir]")?.getAttribute("dir") === "rtl"
    const total = Math.ceil(rows.length / ITEMS)

    const go = (page: number, shouldScroll = false) => {
      const s = (page - 1) * ITEMS
      const e = s + ITEMS
      rows.forEach((r, i) => {
        r.style.display = i >= s && i < e ? "" : "none"
      })
      blocks.forEach((b) => {
        const hasVisible = Array.from(b.querySelectorAll(".timeline-article-row")).some(
          (r) => (r as HTMLElement).style.display !== "none",
        )
        b.style.display = hasVisible ? "" : "none"
      })
      buildPaginationBar(articlesPg, page, total, pageDir, (n) => go(n, true))
      if (shouldScroll) {
        ;(articlesTree.closest(".post-timeline-page") || articlesTree).scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    }
    go(1, false)
  }

  // 3. Shatharat / Snippets Timeline Archive (/ar/micro, /en/micro) with Topic Chips
  const microPg = document.getElementById("micro-pagination-controls")
  const microTree = document.querySelector(".shadhra-timeline-tree") as HTMLElement | null
  if (microTree && microPg) {
    const allItems = Array.from(
      microTree.querySelectorAll(".timeline-shadhra-block, .micro-tl-item"),
    ) as HTMLElement[]
    const pageDir = microTree.closest("[dir]")?.getAttribute("dir") === "rtl"
    let activeKind = "all"

    const getMatching = () =>
      activeKind === "all"
        ? allItems
        : allItems.filter((item) => item.getAttribute("data-kind") === activeKind)

    const go = (page: number, shouldScroll = false) => {
      const matching = getMatching()
      const total = Math.ceil(matching.length / ITEMS)
      const safePage = Math.min(Math.max(1, page), Math.max(1, total))
      const s = (safePage - 1) * ITEMS
      const e = s + ITEMS
      const visibleSet = new Set(matching.slice(s, e))

      allItems.forEach((item) => {
        item.style.display = visibleSet.has(item) ? "flex" : "none"
      })
      buildPaginationBar(microPg, safePage, total, pageDir, (n) => go(n, true))
      if (shouldScroll) {
        ;(microTree.closest(".shadhra-timeline-page") || microTree).scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    }

    const chips = document.querySelectorAll(".shadhra-timeline-page .topic-chip")
    chips.forEach((chip) => {
      if ((chip as HTMLElement).dataset.pgBound === "1") return
      ;(chip as HTMLElement).dataset.pgBound = "1"
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("active", "is-active"))
        chip.classList.add("active")
        activeKind = chip.getAttribute("data-kind") || "all"
        go(1, false)
      })
    })

    go(1, false)
  }

  // 4. Poetry Diwan Archive (/ar/poetry) with Topic Filter & Sort Toggle
  const diwanPg = document.getElementById("diwan-pagination-controls")
  const diwanFeed = document.querySelector(".aldiwan-poems-feed") as HTMLElement | null
  if (diwanFeed && diwanPg) {
    let activeTopic = "all"

    const getRows = () =>
      Array.from(diwanFeed.querySelectorAll(".aldiwan-poem-row")) as HTMLElement[]

    const go = (page: number, shouldScroll = false) => {
      const allRows = getRows()
      const matching =
        activeTopic === "all"
          ? allRows
          : allRows.filter((row) => row.getAttribute("data-diwan-topic") === activeTopic)
      const total = Math.ceil(matching.length / ITEMS)
      const safePage = Math.min(Math.max(1, page), Math.max(1, total))
      const s = (safePage - 1) * ITEMS
      const e = s + ITEMS
      const visibleSet = new Set(matching.slice(s, e))

      allRows.forEach((row) => {
        row.style.display = visibleSet.has(row) ? "" : "none"
      })
      buildPaginationBar(diwanPg, safePage, total, true, (n) => go(n, true))
      if (shouldScroll) {
        ;(diwanFeed.closest(".aldiwan-index-page") || diwanFeed).scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    }

    const topicChips = document.querySelectorAll(".aldiwan-filter-chip[data-diwan-topic]")
    topicChips.forEach((chip) => {
      if ((chip as HTMLElement).dataset.pgBound === "1") return
      ;(chip as HTMLElement).dataset.pgBound = "1"
      chip.addEventListener("click", () => {
        topicChips.forEach((c) => c.classList.remove("active"))
        chip.classList.add("active")
        activeTopic = chip.getAttribute("data-diwan-topic") || "all"
        go(1, false)
      })
    })

    const sortBtn = document.querySelector(".aldiwan-sort-toggle") as HTMLElement | null
    if (sortBtn && sortBtn.dataset.pgBound !== "1") {
      sortBtn.dataset.pgBound = "1"
      sortBtn.addEventListener("click", () => {
        const currentDir = sortBtn.getAttribute("data-diwan-sort") || "desc"
        const nextDir = currentDir === "desc" ? "asc" : "desc"
        sortBtn.setAttribute("data-diwan-sort", nextDir)
        const label = sortBtn.querySelector(".aldiwan-sort-label")
        if (label) {
          label.textContent = nextDir === "desc" ? "الأحدث أولاً ↓" : "الأقدم أولاً ↑"
        }
        const rows = getRows()
        rows.reverse().forEach((row) => diwanFeed.appendChild(row))
        go(1, false)
      })
    }

    go(1, false)
  }
}

document.addEventListener("nav", initAllPagination)
if (document.readyState !== "loading") {
  initAllPagination()
}
