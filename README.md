# Zixiang Xu

Source for [xzx34.github.io](https://xzx34.github.io/), built with Jekyll and published by GitHub Pages from `main`.

| Edit | Files |
| --- | --- |
| Homepage and publication index | `_pages/about.md`, `_pages/publications.md` |
| Papers and software | `_data/publications.yml`, `_data/projects.yml` |
| Profile, links, navigation | `_config.yml`, `_includes/author-profile.html`, `_data/navigation.yml` |
| Layout and metadata | `_layouts/default.html`, `_includes/` |
| Styles and interactions | `assets/css/main.scss` imports `_sass/`. Scripts live in `assets/js/`. |
| Research project pages | Each project has its own `<slug>/index.html`. [AlgoWorlds](https://github.com/xzx34/AlgoWorlds) is separate. |

## Local preview

With Ruby and Bundler installed, run these commands from the repository root.

```sh
bundle install
bundle exec jekyll serve --livereload
```

Open [localhost:4000](http://localhost:4000/). Restart the server after changing `_config.yml`.

## Checks

```sh
JEKYLL_ENV=production bundle exec jekyll build
bundle exec ruby docs/check-paper-links.rb
bundle exec ruby docs/check-sitemap.rb _site/sitemap.xml _site/sitemap-main.xml
```

Adapted from [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io) and [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes). Icons use [Font Awesome Free](https://fontawesome.com/license/free). See [LICENSE](LICENSE).
