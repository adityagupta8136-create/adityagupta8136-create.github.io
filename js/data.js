/**
 * ============================================================================
 *  PORTFOLIO DATA — Aditya Gupta (IILM Gurugram)
 *  Synced from GitHub: https://github.com/adityagupta8136-create
 *
 *  Items marked "TODO" are not available on GitHub — share them or edit here!
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Aditya Gupta",
    monogram: "AG",
    headline: "First-year student building clean Python utilities & software.",
    intro:
      "I'm Aditya Gupta, a 1st-year B.Tech AI & ML student at IILM Gurugram learning software engineering fundamentals and building practical, well-documented Python projects on GitHub.",
    availability: "1st-year B.Tech AI & ML · Open to learning & collaboration",
    location: "Gurugram, India",
    focus: "Python · AI & ML",
    graduation: "B.Tech AI & ML · 1st Year",
    email: "adityagupta8136@gmail.com",
    resumeUrl: "./assets/resume.html",
    // TODO: Replace with "./assets/profile.jpg" after adding your photo in /assets
    avatarUrl: "./assets/avatar-placeholder.svg",
    avatarAlt: "Portrait placeholder for Aditya Gupta",
    contactDescription:
      "Always glad to connect with fellow students, developers, and mentors to discuss Python, projects, and learning opportunities.",
    socials: [
      {
        label: "GitHub",
        url: "https://github.com/adityagupta8136-create",
        icon: "github",
      },
      // TODO: Add your LinkedIn / X profile URLs if you have them
    ],
  },

  stats: [
    { value: "6", label: "Public Python projects on GitHub" },
    { value: "1st Year", label: "Student at IILM Gurugram" },
    { value: "Python 3", label: "Primary programming language" },
  ],

  categories: ["All", "CLI Tools", "Database", "Text Processing", "Automation"],

  projects: [
    {
      id: "employee-management-system",
      title: "Employee Management System",
      year: "2026",
      category: "Database",
      summary:
        "Menu-driven Python & MySQL CLI application for managing employee records with parameterized CRUD queries, duplicate-email handling, and input validation.",
      tech: ["Python 3", "MySQL", "PyMySQL", "SQL CRUD"],
      repoUrl: "https://github.com/adityagupta8136-create/employee-management-system",
      previewType: "database",
      caseStudy: {
        overview:
          "A command-line employee directory backed by MySQL and PyMySQL, supporting full Create, Read, Update, and Delete workflows from an interactive menu.",
        problem:
          "Managing structured employee records manually or in flat files leads to duplicate emails, invalid numeric entries, and brittle updates.",
        solution:
          "Built modular database operations using parameterized %s SQL queries, IntegrityError catching for unique email constraints, rowcount checks on updates/deletes, and environment-variable credentials.",
        outcomes: [
          "Implements all 4 CRUD operations (Add, View, Update Salary, Delete) with clean connection teardown.",
          "Protects against SQL injection via parameterized queries and validates numeric IDs and salaries.",
          "Includes a reproducible schema.sql and environment-variable config for safe GitHub hosting.",
        ],
      },
    },
    {
      id: "password-strength-checker",
      title: "Password Strength Checker",
      year: "2026",
      category: "CLI Tools",
      summary:
        "Type-annotated Python CLI utility that evaluates passwords as Weak, Moderate, or Strong based on length and character-class diversity.",
      tech: ["Python 3", "Type Hints", "CLI", "Stdlib"],
      repoUrl: "https://github.com/adityagupta8136-create/password-strength-checker",
      reportUrl:
        "https://github.com/adityagupta8136-create/password-strength-checker/blob/main/PROJECT_REPORT.pdf",
      previewType: "password",
      caseStudy: {
        overview:
          "A zero-dependency command-line utility built with clean Python type annotations to classify password strength across four character categories.",
        problem:
          "Users often rely on short or single-class passwords without immediate feedback on basic structural complexity.",
        solution:
          "Scores passwords from 0–4 across lowercase, uppercase, digits, and non-whitespace special characters, combining the score with length thresholds to output Strong (len ≥ 8, score 4), Moderate (len ≥ 6, score ≥ 2), or Weak.",
        outcomes: [
          "Uses zero third-party packages — runs directly with Python 3 standard library.",
          "Cleanly typed function signatures (str, None) with documented sample test cases.",
          "Includes a formatted PDF project report and thorough limitations notes (e.g., recommending getpass for hidden input).",
        ],
      },
    },
    {
      id: "emoji-to-text-converter",
      title: "Emoji to Text Converter",
      year: "2026",
      category: "Text Processing",
      summary:
        "Object-oriented Python utility that detects Unicode emojis inside text and maps each emoji to its descriptive name using demoji.",
      tech: ["Python 3", "OOP", "demoji", "Unicode"],
      repoUrl: "https://github.com/adityagupta8136-create/emoji-to-text-converter",
      reportUrl:
        "https://github.com/adityagupta8136-create/emoji-to-text-converter/blob/main/PROJECT_REPORT.pdf",
      previewType: "emoji",
      caseStudy: {
        overview:
          "Encapsulates Unicode emoji extraction and lookup inside a dedicated EmojiConverter class, returning a clean dictionary mapping emojis to readable descriptions.",
        problem:
          "Raw emojis inside text data are hard to inspect, log, or process in text-only workflows without human-readable labels.",
        solution:
          "Implemented an OOP wrapper around demoji with a defensive try/except AttributeError guard around demoji.download_codes() so it stays compatible across library versions.",
        outcomes: [
          "Clean class-based design separating conversion logic inside EmojiConverter.",
          "Handles both older and newer versions of the demoji package gracefully.",
          "Documented with requirements.txt, usage guide, and a formatted PROJECT_REPORT.pdf.",
        ],
      },
    },
    {
      id: "date-format-converter",
      title: "Date Format Converter",
      year: "2026",
      category: "Text Processing",
      summary:
        "Lightweight Python script that reads text files and converts DD-MM-YYYY dates to ISO YYYY-MM-DD format using regular expressions.",
      tech: ["Python 3", "Regex (re)", "File I/O", "Stdlib"],
      repoUrl: "https://github.com/adityagupta8136-create/date-format-converter",
      reportUrl:
        "https://github.com/adityagupta8136-create/date-format-converter/blob/main/PROJECT_REPORT.pdf",
      previewType: "date",
      caseStudy: {
        overview:
          "Reads structured or free-form text from an input file (B'day.txt) and normalizes every date token from DD-MM-YYYY to ISO 8601 YYYY-MM-DD format.",
        problem:
          "Inconsistent regional date strings inside text files make sorting, archiving, and parsing error-prone when done manually.",
        solution:
          "Uses Python's built-in re.sub() with word-boundary capture groups — r'\\b(\\d{2})-(\\d{2})-(\\d{4})\\b' replaced with r'\\3-\\2-\\1' — leaving all surrounding prose intact.",
        outcomes: [
          "Zero external dependencies — powered solely by Python's re module.",
          "Preserves all non-date text accurately while transforming complete date tokens.",
          "Ships with sample data (B'day.txt), Markdown report, and formatted PDF documentation.",
        ],
      },
    },
    {
      id: "desktop-notifier",
      title: "Desktop Notifier",
      year: "2026",
      category: "Automation",
      summary:
        "Python desktop notification script displaying a personalized native alert with the active OS username and timestamp via plyer.",
      tech: ["Python 3", "plyer", "getpass", "datetime"],
      repoUrl: "https://github.com/adityagupta8136-create/desktop-notifier",
      reportUrl:
        "https://github.com/adityagupta8136-create/desktop-notifier/blob/main/PROJECT_REPORT.pdf",
      previewType: "notifier",
      caseStudy: {
        overview:
          "A compact OS automation script that detects the signed-in user and triggers a cross-platform native desktop notification with the current date and time.",
        problem:
          "Scripts and local study reminders often run quietly in the terminal where important prompts are easy to miss.",
        solution:
          "Combines getpass.getuser() and formatted datetime timestamps (DD-MM-YYYY HH-MM-SS) with plyer.notification.notify() using a 10-second display timeout.",
        outcomes: [
          "Cross-platform notification interface built cleanly with plyer.",
          "Clearly documents OS notification backend requirements and macOS/GUI constraints.",
          "Packaged with requirements.txt, README, and formatted PROJECT_REPORT.pdf.",
        ],
      },
    },
    {
      id: "anagram-checker",
      title: "Anagram Checker",
      year: "2026",
      category: "CLI Tools",
      summary:
        "Interactive Python CLI program that determines whether two input strings are anagrams by comparing their sorted character sequences.",
      tech: ["Python 3", "Algorithms", "Strings", "CLI"],
      repoUrl: "https://github.com/adityagupta8136-create/anagram-checker",
      reportUrl:
        "https://github.com/adityagupta8136-create/anagram-checker/blob/main/PROJECT_REPORT.pdf",
      previewType: "anagram",
      caseStudy: {
        overview:
          "An interactive command-line exercise demonstrating string manipulation and sorting equivalence to test whether two inputs are anagrams.",
        problem:
          "Verifying character-frequency equality between two strings cleanly without verbose manual counting loops.",
        solution:
          "Implements CheckAnagram(str1, str2) comparing sorted(str1) == sorted(str2) using Python's built-in sorted() function.",
        outcomes: [
          "Zero external dependencies — concise and readable standard-library implementation.",
          "Verified with clear test cases including case-sensitivity edge cases.",
          "Includes structured README and formatted PROJECT_REPORT.pdf.",
        ],
      },
    },
  ],

  skills: [
    {
      title: "Programming & Core Python",
      description: "Languages and Python features actively used across my GitHub repositories.",
      items: ["Python 3", "Type Annotations", "Object-Oriented Programming", "File I/O", "Regular Expressions (re)"],
    },
    {
      title: "Libraries & Databases",
      description: "Database connectors, standard library modules, and packages used in my utilities.",
      items: ["MySQL", "PyMySQL", "SQL & CRUD", "plyer", "demoji", "datetime", "getpass"],
    },
    {
      title: "Developer Tools & Workflow",
      description: "Tools for version control, documentation, and publishing projects cleanly.",
      items: ["Git & GitHub", "CLI Development", "Technical Documentation", "Markdown", "PDF Project Reports"],
    },
    {
      title: "Foundations & Web",
      description: "Core problem-solving concepts and web fundamentals I'm building in 1st year.",
      items: ["Algorithms & Sorting", "String Manipulation", "HTML5 & CSS3", "JavaScript", "GitHub Pages"],
    },
  ],

  education: [
    {
      period: "2026 — Present",
      gpa: "1st Year",
      school: "IILM University, Gurugram",
      degree: "B.Tech in Artificial Intelligence & Machine Learning (AI & ML)",
      location: "Gurugram, Haryana, India",
      highlights: [
        "Building a strong foundation in Python programming, object-oriented design, and algorithmic problem solving.",
        "Documenting coursework utilities with clean READMEs, dependency manifests, and formatted PDF project reports on GitHub.",
      ],
      coursework: ["Python Programming", "Object-Oriented Programming", "Problem Solving", "Technical Documentation"],
    },
    {
      period: "Class XII",
      gpa: "74% · CBSE",
      school: "CBSE Board — Senior Secondary (12th)",
      degree: "All India Senior School Certificate Examination",
      location: "India",
      highlights: [
        "Completed Class 12 CBSE Board examinations with 74% aggregate.",
      ],
      coursework: [],
    },
  ],

  achievements: [
    {
      year: "2026",
      title: "6 Open-Source Python Projects",
      detail:
        "Published six documented repositories on GitHub covering MySQL CRUD systems, CLI utilities, OOP, regex text transformation, and desktop automation.",
    },
    {
      year: "2026",
      title: "Structured Project Reporting",
      detail:
        "Every GitHub repository includes setup documentation, test cases, honest limitations notes, and a formatted PROJECT_REPORT.pdf.",
    },
    {
      year: "2026",
      title: "Minimalist Portfolio on GitHub Pages",
      detail:
        "Designed and configured a clean, responsive static portfolio synced with GitHub repositories for free hosting via GitHub Actions.",
    },
  ],
};
