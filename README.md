# CCDV-F Practice Exams

Three free, full-length practice exams for the **Claude Certified Developer – Foundations (CCDV-F)** exam.

**▶ Open the app: https://majid-ali-watto.github.io/ccdvf-practice-exams/**

| Exam | Level |
| --- | --- |
| [Practice Exam 1](https://majid-ali-watto.github.io/ccdvf-practice-exams/ccdv-f-paper-1.html) | Exam level |
| [Practice Exam 2](https://majid-ali-watto.github.io/ccdvf-practice-exams/ccdv-f-paper-2.html) | Exam level |
| [Practice Exam 3](https://majid-ali-watto.github.io/ccdvf-practice-exams/ccdv-f-paper-3.html) | Hard: calculations, logs, code and configuration |

## Features

- 70 scenario questions in 120 minutes, weighted by the official exam domains
- Questions and options in a new random order for each attempt
- Topic, hint and answer with a short explanation for each question
- Time per question, for information only
- 60 scored and 10 unscored questions, as in the real exam; the unscored ones are chosen at random and shown only after you submit
- Flags for review, estimated score and a result per domain
- Progress saved in your browser only: no account, no tracking

## Run it locally

Clone the repository and open `index.html` in a browser. No build or server is needed.

## Change a question

Each question is one line in its `ccdv-f-paper-*.html` file:

| Key | Meaning |
| --- | --- |
| `d`, `t` | Exam domain and topic |
| `q` | Question text (HTML) |
| `o` | Options, with the correct ones first (the page shuffles them) |
| `n` | Number of correct options (1 or 2) |
| `h`, `e` | Hint and explanation |

All papers share `exam.css` (look) and `exam.js` (timer, scoring, review).

## Disclaimer

Unofficial: not affiliated with or endorsed by Anthropic, and without questions from the real exam. The answers follow the official documentation as of December 2026, so details may change. The real score calculation is not published, so the estimated score is only a guide.

## License

[MIT](LICENSE)
