# Zixiang Xu

Source for [xzx34.github.io](https://xzx34.github.io/), built with Jekyll and published by GitHub Pages from `main`.

| Edit | Files |
| --- | --- |
| Homepage text, links, the papers it shows, what the small figures say | `_data/home.json` |
| Papers | `_data/publications.yml`, with one figure cut from each paper in `images/papers/` (1200 px wide) |
| Photo | `images/avatar.webp`, and `images/portrait.jpg` for link previews |
| Star counts | `_data/stars.json`. Browsers refresh the numbers from GitHub. |
| Email, CV, metadata | `_config.yml`, `_includes/seo.html`, `_includes/profile-jsonld.html` |
| Layouts | `_layouts/` and `_includes/` |
| Styles and interactions | `assets/site/`. All pages: `base.css`, `site.js`. Homepage: `home.css`, `home.js`, `scene.js` (opening picture), `theory.js` (Research and the lines down the page), `figure.js` (small figure), `way.js` (forest and aurora behind the lists). Other pages: `paper.css`, `paper.js`. |
| Project pages | `<slug>/index.html`: what is stated about a paper (title, authors, links, abstract, citation) in the front matter, the sections below it. `_layouts/paper.html` and `_includes/paper/` make the page and its metadata. Figures are in `<slug>/images/` (2000 px wide). [AlgoWorlds](https://github.com/xzx34/AlgoWorlds) is separate. |

## Preview

```sh
bundle install
bundle exec jekyll serve      # http://localhost:4000, restart it after changing _config.yml
```

The painted originals and the scripts that put them together are not in this repository. They are in `_design/` on the author's computer, with their own README.

## Credits

The design is a non-commercial homage to *Rewrite* (© VisualArts/Key). Its paintings are new pictures made with OpenAI's image model after the game's character designs and scenes. No picture of the game is used, as its [fan-work guideline](https://visual-arts.jp/guideline/) asks. The short lines quoted from the game have their sources in `_data/home.json`.

Icons use [Font Awesome Free](https://fontawesome.com/license/free). The site grew out of [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io) and [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes). The fonts are [Geist](https://github.com/vercel/geist-font), [Noto Serif JP and Noto Serif SC](https://github.com/notofonts/noto-cjk), under the [SIL Open Font License](https://openfontlicense.org). `serif-ja.woff2` holds only the characters of the two lines under the opening picture, `titles-ja.woff2` and `titles-zh.woff2` only those of the favorite works. When one of these texts changes, download its file again from Google Fonts (`css2?family=Noto+Serif+JP:wght@500&text=…`). See [LICENSE](LICENSE).
