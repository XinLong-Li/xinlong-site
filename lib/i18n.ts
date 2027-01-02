export const LANGS = ["zh", "en"] as const;
export type Lang = (typeof LANGS)[number];

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

export const DEFAULT_LANG: Lang = "en";

/** <html lang> 用的 BCP-47 标签 */
export function htmlLang(lang: Lang): string {
  return lang === "zh" ? "zh-CN" : "en";
}

export type ResumeEntry = {
  period: string;
  org: string;
  dept?: string;
  role: string;
};

type Dictionary = {
  siteName: string;
  siteDescription: string;
  nav: {
    blog: string;
    moments: string;
    ideas: string;
    projects: string;
    resume: string;
    contact: string;
    /** 仅对已登录的站主显示（见 lib/admin-hint.ts），访客看不到。 */
    admin: string;
  };
  theme: { light: string; dark: string; toggle: string };
  langSwitch: string;
  common: {
    backToProjects: string;
    backToBlog: string;
    backToIdeas: string;
    viewAll: string;
    emptyPosts: string;
    emptyProjects: string;
    emptyIdeas: string;
  };
  /** 代码块复制按钮的三种文案，由 lib/rehype-code-blocks.ts 烤进正文 HTML。 */
  code: { copy: string; copied: string; failed: string };
  home: {
    greeting: string;
    name: string;
    role: string;
    direction: string;
    bio: string;
    skills: string[];
    featuredBlog: string;
    featuredIdeas: string;
    featuredProjects: string;
  };
  /** 统一博客流里的类型徽章与筛选条。 */
  kinds: { all: string; post: string; moment: string; idea: string };
  blog: { title: string; subtitle: string };
  moments: { title: string; subtitle: string; empty: string };
  ideas: { title: string; subtitle: string };
  projects: { title: string; subtitle: string };
  admin: {
    login: string;
    password: string;
    signIn: string;
    signOut: string;
    wrongPassword: string;
    lockedOut: string;
    title: string;
    subtitle: string;
    kindPost: string;
    kindMoment: string;
    fieldTitle: string;
    fieldTags: string;
    fieldBody: string;
    fieldBodyMoment: string;
    publish: string;
    save: string;
    cancel: string;
    edit: string;
    remove: string;
    confirmRemove: string;
    published: string;
    repoManaged: string;
    repoManagedHint: string;
    empty: string;
    tagsHint: string;
    saved: string;
    errEmpty: string;
    errSlug: string;
    errNotFound: string;
    stateLive: string;
    statePending: string;
    stateDraft: string;
    statePendingDelete: string;
    tokenMissing: string;
    loading: string;
    publishedHint: string;
    viewCommit: string;
    allPosts: string;
    draftRestored: string;
    discardDraft: string;
    insertImage: string;
    uploading: string;
    uploadFailed: string;
  };
  resume: {
    title: string;
    subtitle: string;
    experience: string;
    skills: string;
    skillGroups: { label: string; items: string }[];
    entries: ResumeEntry[];
  };
  contact: {
    title: string;
    subtitle: string;
    emailLabel: string;
    githubLabel: string;
    linkedinLabel: string;
    email: string;
    github: string;
    linkedin: string;
  };
  notFound: { title: string; back: string };
  /** {name} 与 {year} 由 formatFooter 替换。刻意用字符串模板而非函数：
     字典会被传给客户端组件，函数无法跨 server/client 边界序列化。 */
  footerTemplate: string;
};

export function formatFooter(
  template: string,
  name: string,
  year: number,
): string {
  return template.replace("{name}", name).replace("{year}", String(year));
}

export const dictionaries: Record<Lang, Dictionary> = {
  zh: {
    siteName: "李新龙",
    siteDescription: "专注于运动控制（机器人与工业控制）与嵌入式系统开发",
    nav: {
      blog: "博客",
      moments: "瞬间",
      ideas: "点子",
      projects: "项目",
      resume: "简历",
      contact: "联系",
      admin: "后台",
    },
    theme: { light: "浅色", dark: "深色", toggle: "切换主题" },
    langSwitch: "Switch to English",
    common: {
      backToProjects: "← 返回项目",
      backToBlog: "← 返回博客",
      backToIdeas: "← 返回点子",
      viewAll: "查看全部",
      emptyPosts: "还没有文章。",
      emptyProjects: "还没有项目。",
      emptyIdeas: "还没有点子。",
    },
    code: { copy: "复制", copied: "已复制", failed: "复制失败" },
    home: {
      greeting: "你好，我是",
      name: "李新龙",
      role: "嵌入式软件工程师",
      direction: "方向：运动控制（机器人 · 工业控制）",
      bio: "专注于运动控制方向，面向机器人与工业控制场景，同时深耕实时嵌入式系统开发。致力于将控制算法与硬件紧密结合，实现高精度、高可靠性的运动控制解决方案。",
      skills: [
        "C/C++",
        "ROS/ROS2",
        "运动学/动力学",
        "STM32/ARM",
        "实时系统",
        "PID/MPC 控制",
      ],
      featuredBlog: "精选博客",
      featuredIdeas: "精选点子",
      featuredProjects: "精选项目",
    },
    kinds: { all: "全部", post: "文章", moment: "瞬间", idea: "点子" },
    blog: { title: "博客", subtitle: "技术、瞬间与点子，按时间排列" },
    moments: {
      title: "瞬间",
      subtitle: "随手记录的想法与进展",
      empty: "还没有瞬间。",
    },
    ideas: {
      title: "点子",
      subtitle: "收集那些把旧东西重新做一遍的产品，拆解它们为什么成立",
    },
    projects: {
      title: "项目",
      subtitle: "机器人运动控制与嵌入式系统开发项目",
    },
    admin: {
      login: "登录",
      password: "密码",
      signIn: "登录",
      signOut: "退出登录",
      wrongPassword: "密码不正确。",
      lockedOut: "尝试次数过多，请 {minutes} 分钟后再试。",
      title: "发布",
      subtitle:
        "在本地或在这里改，都是同一批文章。保存会提交到 GitHub 仓库，约 1–2 分钟后自动上线。",
      kindPost: "长文",
      kindMoment: "瞬间",
      fieldTitle: "标题",
      fieldTags: "标签",
      fieldBody: "正文（支持 Markdown）",
      fieldBodyMoment: "写点什么…",
      publish: "发布",
      save: "保存",
      cancel: "取消",
      edit: "编辑",
      remove: "删除",
      confirmRemove: "确定删除？此操作无法撤销。",
      published: "本站发布",
      repoManaged: "仓库收录",
      repoManagedHint: "这些文章由 git 管理，请在仓库里修改。",
      empty: "还没有发布过内容。",
      tagsHint: "用逗号分隔，例如：瞬间, 控制",
      saved: "已保存：",
      errEmpty: "标题和正文都不能为空。",
      errSlug: "地址标识不合法，操作已取消。",
      errNotFound: "找不到这篇内容，可能已被删除。",
      stateLive: "已上线",
      statePending: "待部署",
      stateDraft: "服务器草稿",
      statePendingDelete: "已删除，待部署生效",
      tokenMissing:
        "服务端没有配置 SITE_SYNC_TOKEN，暂时无法保存。在仓库 Secrets 里加上它再重新部署一次。",
      loading: "加载中…",
      publishedHint: "已提交到 GitHub，约 1–2 分钟后自动部署上线。",
      viewCommit: "查看提交",
      allPosts: "全部文章",
      draftRestored: "已恢复上次未保存的草稿",
      discardDraft: "丢弃草稿",
      insertImage: "插入图片",
      uploading: "上传中…",
      uploadFailed: "图片上传失败",
    },
    resume: {
      title: "简历",
      subtitle: "个人经历与技能",
      experience: "个人经历",
      skills: "技能",
      skillGroups: [
        { label: "语言", items: "C / C++、Python、MATLAB" },
        { label: "机器人", items: "ROS / ROS2、运动学与动力学、轨迹规划" },
        { label: "控制", items: "PID、MPC、伺服与力矩控制" },
        { label: "嵌入式", items: "STM32 / ARM、RTOS、EtherCAT / CAN 总线" },
      ],
      entries: [
        {
          period: "2025/09 - 至今",
          org: "智慧星空（上海）工程技术有限公司",
          dept: "运动工程部",
          role: "运动控制固件工程师",
        },
        {
          period: "2022/09 - 2025/08",
          org: "上海科技大学",
          dept: "电子科学与技术",
          role: "工学硕士",
        },
        {
          period: "2019/07 - 2021/06",
          org: "深圳市鼎阳科技股份有限公司",
          dept: "硬件部",
          role: "硬件工程师",
        },
        {
          period: "2015/09 - 2019/06",
          org: "桂林电子科技大学",
          dept: "测控技术与仪器",
          role: "工学学士",
        },
      ],
    },
    contact: {
      title: "联系我",
      subtitle: "欢迎联系我，讨论合作或任何想法",
      emailLabel: "邮箱",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      email: "li_xin_long@foxmail.com",
      github: "github.com/XinLong-Li",
      linkedin: "linkedin.com/in/xin-long-li",
    },
    notFound: { title: "页面不存在", back: "返回首页" },
    footerTemplate: "由 {name} 设计与开发 © {year}",
  },

  en: {
    siteName: "Xinlong Li",
    siteDescription:
      "Embedded software engineer specializing in robot motion control",
    nav: {
      blog: "Blog",
      moments: "Moments",
      ideas: "Ideas",
      projects: "Projects",
      resume: "Resume",
      contact: "Contact",
      admin: "Admin",
    },
    theme: { light: "Light", dark: "Dark", toggle: "Toggle theme" },
    langSwitch: "切换到中文",
    common: {
      backToProjects: "← Back to Projects",
      backToBlog: "← Back to Blog",
      backToIdeas: "← Back to Ideas",
      viewAll: "View All",
      emptyPosts: "No posts yet.",
      emptyProjects: "No projects yet.",
      emptyIdeas: "No ideas yet.",
    },
    code: { copy: "Copy", copied: "Copied", failed: "Copy failed" },
    home: {
      greeting: "Hi, I am",
      name: "Xinlong Li",
      role: "Embedded Software Engineer",
      direction: "Focus: Motion Control (Robotics · Industrial Control)",
      bio: "Focused on motion control for robotics and industrial control, alongside real-time embedded systems. Dedicated to tightly integrating control algorithms with hardware to deliver high-precision, highly reliable motion control solutions.",
      skills: [
        "C/C++",
        "ROS/ROS2",
        "Kinematics/Dynamics",
        "STM32/ARM",
        "RTOS",
        "PID/MPC Control",
      ],
      featuredBlog: "Featured Blog",
      featuredIdeas: "Featured Ideas",
      featuredProjects: "Featured Projects",
    },
    kinds: { all: "All", post: "Articles", moment: "Moments", idea: "Ideas" },
    blog: {
      title: "Blog",
      subtitle: "Essays, moments and ideas, in chronological order",
    },
    moments: {
      title: "Moments",
      subtitle: "Short notes and progress, posted as they happen",
      empty: "No moments yet.",
    },
    ideas: {
      title: "Ideas",
      subtitle:
        "Products that take something familiar and make it new — and why they work",
    },
    projects: {
      title: "Projects",
      subtitle: "Robot motion control and embedded systems development projects",
    },
    admin: {
      login: "Sign in",
      password: "Password",
      signIn: "Sign in",
      signOut: "Sign out",
      wrongPassword: "Incorrect password.",
      lockedOut: "Too many attempts. Try again in {minutes} minutes.",
      title: "Publish",
      subtitle:
        "Edit here or locally — it is the same set of posts. Saving commits to the GitHub repository and goes live in about 1–2 minutes.",
      kindPost: "Article",
      kindMoment: "Moment",
      fieldTitle: "Title",
      fieldTags: "Tags",
      fieldBody: "Body (Markdown supported)",
      fieldBodyMoment: "What's on your mind…",
      publish: "Publish",
      save: "Save",
      cancel: "Cancel",
      edit: "Edit",
      remove: "Delete",
      confirmRemove: "Delete? This cannot be undone.",
      published: "Published here",
      repoManaged: "In repository",
      repoManagedHint: "These are managed by git. Edit them in the repository.",
      empty: "Nothing published yet.",
      tagsHint: "Comma separated, e.g. notes, control",
      saved: "Saved:",
      errEmpty: "Title and body cannot be empty.",
      errSlug: "Invalid slug, nothing was changed.",
      errNotFound: "That item no longer exists.",
      stateLive: "Live",
      statePending: "Pending deploy",
      stateDraft: "Server draft",
      statePendingDelete: "Deleted, pending deploy",
      tokenMissing:
        "SITE_SYNC_TOKEN is not configured on the server, so saving is disabled. Add it to the repository secrets and redeploy.",
      loading: "Loading…",
      publishedHint: "Committed to GitHub — live in about 1–2 minutes.",
      viewCommit: "View commit",
      allPosts: "All posts",
      draftRestored: "Unsaved draft restored",
      discardDraft: "Discard draft",
      insertImage: "Insert image",
      uploading: "Uploading…",
      uploadFailed: "Image upload failed",
    },
    resume: {
      title: "Resume",
      subtitle: "Experience and skills",
      experience: "Experience",
      skills: "Skills",
      skillGroups: [
        { label: "Languages", items: "C / C++, Python, MATLAB" },
        {
          label: "Robotics",
          items: "ROS / ROS2, kinematics & dynamics, trajectory planning",
        },
        { label: "Control", items: "PID, MPC, servo & torque control" },
        {
          label: "Embedded",
          items: "STM32 / ARM, RTOS, EtherCAT / CAN bus",
        },
      ],
      entries: [
        {
          period: "2025/09 - Present",
          org: "iStar (Shanghai) Engineering Technology Co., Ltd.",
          dept: "Motion Engineering Department",
          role: "Motion Control Firmware Engineer",
        },
        {
          period: "2022/09 - 2025/08",
          org: "ShanghaiTech University",
          dept: "Electronic Science and Technology",
          role: "M.Eng.",
        },
        {
          period: "2019/07 - 2021/06",
          org: "SIGLENT Technologies Co., Ltd.",
          dept: "Hardware Department",
          role: "Hardware Engineer",
        },
        {
          period: "2015/09 - 2019/06",
          org: "Guilin University of Electronic Technology",
          dept: "Measurement and Control Technology and Instrumentation",
          role: "B.Eng.",
        },
      ],
    },
    contact: {
      title: "Contact Me",
      subtitle: "Feel free to reach out for collaboration or any ideas",
      emailLabel: "Email",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      email: "li_xin_long@foxmail.com",
      github: "github.com/XinLong-Li",
      linkedin: "linkedin.com/in/xin-long-li",
    },
    notFound: { title: "Page not found", back: "Back home" },
    footerTemplate: "Designed & Built by {name} © {year}",
  },
};

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang];
}

/** 联系方式的外部链接，两语言共用 */
export const CONTACT_LINKS = {
  email: "mailto:li_xin_long@foxmail.com",
  github: "https://github.com/XinLong-Li",
  linkedin: "https://www.linkedin.com/in/xin-long-li/",
} as const;
