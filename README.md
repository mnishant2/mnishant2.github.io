# mnishant2.github.io

Source for my personal site, [mnishant2.github.io](https://mnishant2.github.io). Built with Jekyll on the [al-folio](https://github.com/alshedivat/al-folio) theme, restyled.

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and publishes it to the `gh-pages` branch.

## Where things live

| What | File |
| --- | --- |
| Home page text, roles, "currently" line, interests | `_pages/about.md` |
| News items (one file each; `date_label` overrides the shown date) | `_news/` |
| Publications (`selected={true}` puts a paper on the home page) | `_bibliography/papers.bib` |
| Under-review papers | `_pages/publications.md` |
| Research page | `_pages/research.md` |
| CV page / PDF | `_pages/cv.md`, `assets/pdf/Nishant_Mishra_CV.pdf` |
| Blog posts written here (template in `_drafts/`) | `_posts/` |
| Medium / Substack posts: list feeds in `_data/blog_feeds.yml`, run `python3 bin/sync_posts.py`, commit | `_posts/` |
| Social links | `_data/socials.yml` |
| Colours, fonts, layout tweaks | `_sass/_custom.scss` |

## Build locally

```bash
bundle install
bundle exec jekyll serve   # http://localhost:4000
```

Needs Ruby 3.x and ImageMagick. Or use Docker: `docker compose up`.
