# CCDV-F Practice Exams

Eight free, full-length practice exams for the **Claude Certified Developer – Foundations (CCDV-F)** exam.

**▶ Open the app: https://majid-ali-watto.github.io/ccdvf-practice-exams/**

| Exam | Level |
| --- | --- |
| [Practice Exam 1](https://majid-ali-watto.github.io/ccdvf-practice-exams/ccdv-f-paper-1.html) | Exam level |
| [Practice Exam 2](https://majid-ali-watto.github.io/ccdvf-practice-exams/ccdv-f-paper-2.html) | Exam level |
| [Practice Exam 3](https://majid-ali-watto.github.io/ccdvf-practice-exams/ccdv-f-paper-3.html) | Hard: calculations, logs, code and configuration |
| [Practice Exam 4](https://majid-ali-watto.github.io/ccdvf-practice-exams/ccdv-f-paper-4.html) | Easy: basic terms and features |
| [Practice Exam 5](https://majid-ali-watto.github.io/ccdvf-practice-exams/ccdv-f-paper-5.html) | Medium: short scenarios with one main problem |
| [Practice Exam 6](https://majid-ali-watto.github.io/ccdvf-practice-exams/ccdv-f-paper-6.html) | Expert: several interacting rules, calculations and code review |
| [Practice Exam 7](https://majid-ali-watto.github.io/ccdvf-practice-exams/ccdv-f-paper-7.html) | Exam level: concepts from the official exam guide that exams 1 to 6 cover only briefly |
| [Practice Exam 8](https://majid-ali-watto.github.io/ccdvf-practice-exams/ccdv-f-paper-8.html) | Exam level: more of these concepts, best as a last check |
| [Topic Drill](https://majid-ali-watto.github.io/ccdvf-practice-exams/ccdv-f-drill.html) | 30 questions on topics that the exams cover only briefly: MCP resources and prompts, auto mode, jailbreaks, rules files, Claude Code surfaces |
| [Topic Drill 2](https://majid-ali-watto.github.io/ccdvf-practice-exams/ccdv-f-drill-2.html) | 30 questions: SDKs and the REST API, async calls, SSE and WebSocket, Google Cloud (Vertex AI), agent frameworks, testable specs, CLAUDE.md hierarchy, plugin dependencies, sampling |
| [Topic Drill 3](https://majid-ali-watto.github.io/ccdvf-practice-exams/ccdv-f-drill-3.html) | 30 questions: checking an eval before you trust it, context editing and compaction, citations, schemas, cache lifetime, cost per task |

Suggested order: 4, 7, 5, 1, 2, the three Topic Drills, 3, 6, 8. You are ready with 85% or more on papers that you see for the first time, and at least 80% in each domain.

## Study guide

- [Study guide](ccdv-f-topics.md): all 24 exam skills, a self-test, a [hands-on project](ccdv-f-topics.md#hands-on-project) and a [list of facts to check again](ccdv-f-topics.md#check-again-before-the-exam) before the exam
- [Official exam guide, version 1.1](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf) (PDF): domains, skills, sample questions and rules

## Official documentation

The answers are based on these pages. Read them for each domain in which your result is weak:

| Exam domain | Documentation |
| --- | --- |
| Agents and Workflows | [Building effective agents](https://www.anthropic.com/research/building-effective-agents), [Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview), [Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview) |
| Applications and Integration | [Working with the Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages) |
| Claude Code | [Claude Code docs](https://code.claude.com/docs/en/overview) |
| Eval, Testing, and Debugging | [Develop tests](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests), [Evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) |
| Model Selection and Optimization | [Choosing a model](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model), [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), [Pricing](https://platform.claude.com/docs/en/about-claude/pricing) |
| Prompt and Context Engineering | [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) |
| Security and Safety | [Jailbreaks and prompt injection](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks), [Claude Code permissions](https://code.claude.com/docs/en/permissions) |
| Tools and MCP | [Tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview), [MCP specification](https://modelcontextprotocol.io/specification/2026-07-28) |

All pages: [Claude Platform](https://platform.claude.com/docs/en/home), [Claude Code](https://code.claude.com/docs/en/overview), [MCP](https://modelcontextprotocol.io/docs/getting-started/intro), [Anthropic Engineering](https://www.anthropic.com/engineering).

## Features

- 70 scenario questions per exam in 120 minutes, weighted by the official exam domains
- Practice by domain: select one or more domains on the start page of an exam, with fewer questions and less time; the default is all domains
- Questions and options in a new random order for each attempt
- Hint, topic and answer with a short explanation for each question, shown only on request
- Time per question, for information only
- 60 scored and 10 unscored questions, as in the real exam; the unscored ones are chosen at random and shown only after you submit
- Flags for review, estimated score and a result per domain
- Progress saved in your browser only: no account, no tracking

## Run it locally

Clone the repository and open `index.html` in a browser. No build or server is needed.

## Change a question

Each question is one line in its `ccdv-f-paper-*.html` file or in a `ccdv-f-drill*.html` file:

| Key | Meaning |
| --- | --- |
| `d`, `t` | Exam domain and topic |
| `q` | Question text (HTML) |
| `o` | Options, with the correct ones first (the page shuffles them) |
| `n` | Number of correct options (1 or 2) |
| `h`, `e` | Hint and explanation |

All pages share `exam.css` (look) and `exam.js` (timer, scoring, review).

## Author

Made by **Majid Ali**: [Website](https://majidev.netlify.app) · [GitHub](https://github.com/Majid-Ali-Watto) · [LinkedIn](https://www.linkedin.com/in/majid-ali-074b97245/)

## Disclaimer

Unofficial: not affiliated with or endorsed by Anthropic, and without questions from the real exam. The answers follow the official documentation as of December 2026, so details may change. The real score calculation is not published, so the estimated score is only a guide.

## License

[MIT](LICENSE)
