export interface ExperienceItem {
  index: string
  role: string
  org: string
  type: string
  period: string
  location: string
  current?: boolean
  summary: string
  skills: string[]
}

export interface EducationItem {
  index: string
  degree: string
  institution: string
  period: string
  note?: string
  summary: string
  skills: string[]
}

export const EXPERIENCE_AR: ExperienceItem[] = [
  {
    index: "01",
    role: "مدير منتجات (Product Manager)",
    org: "Replexity Solutions",
    type: "دوام كامل",
    period: "أغسطس 2026 – حتى الآن",
    location: "مصر · عمل عن بُعد",
    current: true,
    summary:
      "خبرة في إدارة المنتجات الرقمية وتطويرها مع التركيز على سهولة الاستخدام، وجودة المحتوى، والجاهزية الشاملة للمنتج. أعمل على مراجعة مخرجات المنتج، واكتشاف المشكلات ومعالجتها، وتحسين المحتوى والعناصر المواجهة للمستخدم، وضمان أن تكون المنتجات دقيقة ومتسقة وصالحة للاستخدام الفعلي. يجمع دوري بين إدارة المحتوى، وضمان الجودة، وتحسين المنتج المرتكز على المستخدم.",
    skills: ["تطوير المنتجات", "الذكاء الاصطناعي", "ضمان الجودة", "إدارة المحتوى"],
  },
  {
    index: "02",
    role: "كاتب محتوى (Content Writer)",
    org: "Khamsat.com | خمسات",
    type: "عمل مستقل",
    period: "أغسطس 2020 – فبراير 2025 · 4 سنوات و7 أشهر",
    location: "مصر · عمل عن بُعد",
    summary:
      "خبرة في كتابة المحتوى وتحريره وتطويره، مع التركيز على إنتاج محتوى واضح ودقيق وموجّه للمستخدم. مهارة في تكييف المحتوى لمختلف الجماهير، ومراجعة المواد المكتوبة وتنقيحها، والحفاظ على الاتساق في الأسلوب والبنية والجودة.",
    skills: ["الكتابة", "محتوى الويب", "التحرير", "تطوير المحتوى"],
  },
  {
    index: "03",
    role: "كاتب محتوى (Content Writer)",
    org: "Mostaql | مستقل",
    type: "عمل مستقل",
    period: "أغسطس 2020 – أغسطس 2024 · 4 سنوات وشهر",
    location: "مصر · عمل عن بُعد",
    summary:
      "خبرة في كتابة المحتوى وتحريره وتطويره، مع التركيز على إنتاج محتوى واضح ودقيق وموجّه للمستخدم. مهارة في تكييف المحتوى لمختلف الجماهير، ومراجعة المواد المكتوبة وتنقيحها، والحفاظ على الاتساق في الأسلوب والبنية والجودة.",
    skills: ["كتابة المحتوى", "محتوى الويب", "التحرير"],
  },
]

export const EDUCATION_AR: EducationItem[] = [
  {
    index: "01",
    degree: "تمهيدي ماجستير العلوم — الرياضيات التطبيقية",
    institution: "جامعة المنصورة (Mansoura University)",
    period: "فبراير 2025 – أكتوبر 2026",
    note: "توقفت عند مرحلة تمهيدي الماجستير",
    summary:
      "تمثّل دراساتي العليا في الرياضيات التطبيقية امتدادًا وتطويرًا أكاديميًا لأساسٍ متين بنيتُه عبر الدراسة الذاتية للرياضيات. وإلى جانب المقررات النظامية، تعمّقتُ بشكل مستقل في مجالات مثل التحليل الحقيقي والدالي، والمعادلات التفاضلية، والتحليل العددي، وطرق فورييه، والنمذجة الرياضية. وتتركّز اهتماماتي الحالية على توظيف الأساليب الرياضية والحسابية لدراسة الأنظمة الهندسية والفيزيائية المعقدة، ولا سيما عبر التحليل العددي، والمعادلات التفاضلية الجزئية، وطرق العناصر المحدودة، والميكانيكا الحسابية.",
    skills: ["التحليل الدالي", "التحليل العددي", "المعادلات التفاضلية الجزئية", "الميكانيكا الحسابية"],
  },
  {
    index: "02",
    degree: "بكالوريوس هندسة التشييد والبناء",
    institution: "جامعة الدلتا للعلوم والتكنولوجيا",
    period: "سبتمبر 2018 – فبراير 2024",
    summary:
      "منحتني خلفيتي في الهندسة المدنية أساسًا راسخًا في الهندسة الإنشائية، والميكانيكا، والتصميم الهندسي، وحل المشكلات. وفي مشروع التخرج، عملتُ على تصميم محطة معالجة مياه صرف صحي صديقة للبيئة، جامعًا بين مبادئ التصميم الهندسي واعتبارات الاستدامة والأثر البيئي. وقد نمّت هذه التجربة اهتمامي بتطبيق المعرفة الهندسية على مشكلات واقعية معقدة، ومهّدت لانتقالي اللاحق نحو المناهج الرياضية والحسابية في الهندسة.",
    skills: ["الهندسة الإنشائية", "الميكانيكا الهندسية", "الاستدامة البيئية"],
  },
]

export const EXPERIENCE_EN: ExperienceItem[] = [
  {
    index: "01",
    role: "Product Manager",
    org: "Replexity Solutions",
    type: "Full-time",
    period: "Aug 2026 – Present",
    location: "Egypt · Remote",
    current: true,
    summary:
      "Experienced in managing and improving digital products with a focus on usability, content quality, and overall product readiness. I work on reviewing product outputs, identifying and resolving issues, refining content and user-facing elements, and ensuring that products are accurate, consistent, and suitable for real-world use. My role combines content management, quality assurance, and user-focused product improvement.",
    skills: ["Product Development", "Artificial Intelligence", "Quality Assurance", "Content Management"],
  },
  {
    index: "02",
    role: "Content Writer",
    org: "Khamsat.com | خمسات",
    type: "Freelance",
    period: "Aug 2020 – Feb 2025 · 4 yrs 7 mos",
    location: "Egypt · Remote",
    summary:
      "Experienced in content writing, editing, and content development, with a focus on producing clear, accurate, and user-oriented content. Skilled in adapting content to different audiences, reviewing and refining written materials, and maintaining consistency in tone, structure, and quality.",
    skills: ["Content Writing", "Web Content", "Editing", "Content Development"],
  },
  {
    index: "03",
    role: "Content Writer",
    org: "Mostaql",
    type: "Freelance",
    period: "Aug 2020 – Aug 2024 · 4 yrs 1 mo",
    location: "Egypt · Remote",
    summary:
      "Experienced in content writing, editing, and content development, with a focus on producing clear, accurate, and user-oriented content. Skilled in adapting content to different audiences, reviewing and refining written materials, and maintaining consistency in tone, structure, and quality.",
    skills: ["Content Writing", "Web Content", "Editing"],
  },
]

export const EDUCATION_EN: EducationItem[] = [
  {
    index: "01",
    degree: "Pre-Master of Science, Applied Mathematics",
    institution: "Mansoura University",
    period: "Feb 2025 – Oct 2026",
    note: "Stopped at Pre-Master stage",
    summary:
      "My graduate studies in Applied Mathematics represent a continuation and formal development of a strong foundation I had built through self-directed mathematical study. Alongside my formal coursework, I have independently explored areas including real and functional analysis, differential equations, numerical analysis, Fourier methods, and mathematical modeling. My current interests are centered on using mathematical and computational methods to study complex engineering and physical systems, particularly through numerical analysis, partial differential equations, finite element methods, and Computational Mechanics.",
    skills: ["Functional Analysis", "Numerical Analysis", "Partial Differential Equations", "Computational Mechanics"],
  },
  {
    index: "02",
    degree: "Bachelor's degree, Construction Engineering",
    institution: "Delta University for Science and Technology",
    period: "Sep 2018 – Feb 2024",
    summary:
      "My background in Civil Engineering provided me with a foundation in structural engineering, mechanics, engineering design, and problem-solving. For my graduation project, I worked on the design of an environmentally friendly wastewater treatment plant, integrating engineering design principles with considerations of sustainability and environmental impact. This experience developed my interest in applying engineering knowledge to complex real-world problems and provided the foundation for my later transition toward mathematical and computational approaches to engineering.",
    skills: ["Structural Engineering", "Engineering Mechanics", "Environmental Sustainability"],
  },
]
