# Jiazheng Li - Personal Academic Homepage

Personal academic homepage for Jiazheng Li, built with Jekyll and adapted from [Academic Pages](https://github.com/academicpages/academicpages.github.io).

**Live site:** https://jiazhenglithu.github.io

## Project Structure

```
├── _config.yml          # Site configuration
├── _data/               # Navigation and UI text data
├── _includes/           # Shared paper lists, musings and icons
├── _layouts/            # Page layout templates
├── _pages/              # Homepage, paper archive, musings and 404
├── _musings/            # Research notes
├── _publications/       # Publication entries
├── _sass/               # SCSS stylesheets
├── assets/              # CSS, JS, fonts
├── files/               # Downloadable files (CV PDF)
├── images/              # Avatar and favicon images
├── Gemfile              # Ruby dependencies
└── package.json         # Legacy theme tooling
```

Edit the homepage in `_pages/about.md` and its navigation in `_data/navigation.yml`. The homepage and paper archive use `_includes/papers.html`. Entries with `preprint` in the `venue` field appear under Preprints. All other entries appear under Publications. The First author filter in each section checks whether the first author has `highlight: true`.

To link a blog post about a paper, add its URL as a quoted `blog` field in the paper’s front matter. The Blog link appears on the homepage, in the archive and on the paper’s detail page.

Edit `_sass/_folio.scss` for the layout and typography. Jekyll compiles it through `assets/css/folio.scss`. The site loads `assets/js/folio.js` directly.

## Local Development

```bash
# Install dependencies
bundle install

# Start dev server (auto-reload on changes)
bundle exec jekyll serve -l -H localhost

# Build the production site
JEKYLL_ENV=production bundle exec jekyll build --safe
```

Restart the server after changing `_config.yml`.

## Deployment

GitHub Pages builds and deploys the site from the `master` branch.
