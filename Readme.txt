
# Flavour IQ

Learn it. Taste it. Master it.

Flavour IQ is a food and beverage knowledge website with guides, industry trends and a quiz. It is a static website (plain HTML, CSS and JavaScript) hosted free on GitHub Pages.

Created by Kamal Kant Gautam.

## Features

- Landing page with a frosted-glass navigation bar, curtain scroll effect and day/night mode
- Food and Beverage guide menus (Pasta, Cheese, Pastry, Cooking Methods, Tea, Coffee, Beverages, Non-Alcoholic, Water, Alcohol, Cocktails, Cocktail Recipes)
- Search across all guides
- Quiz: 30 random questions per attempt from a growing question bank, with badges, explanations and feedback
- Trending in Industry section with the latest posts from trade websites
- About and Contact pages, with a visitor counter in the footer

## Folder structure

index.html                  Main website (landing, trending, about, contact)
quiz.html                   The quiz
guides/                     one HTML file per guide (pasta, cheese, pastry, cooking-methods, tea, coffee, beverage, non-alcoholic,
                            water, alcohol, cocktails, cocktail-recipes)
assets/                     fiq-guide.css and fiq-guide.js (shared by the alcohol, cocktail and recipe pages),
                            fiq-common.css/js, fiq-popup.css/js, logo.png, favicon.png, apple-touch-icon.png, bosch.otf,
                            kamal.png, bg-night.jpg
data/site-config.js         Optional settings (starting number for the page view counters)
data/questions.js           Quiz question bank
data/search-index.js        Search index built from the guides
data/trending.json          Latest trending posts (updated automatically)
scripts/fetch_trending.py   Script that fetches the latest posts
.github/workflows/static.yml     Deploys the site to GitHub Pages (the only deploy workflow)
.github/workflows/trending.yml   Runs the script every 6 hours, then redeploys

## How to publish on GitHub Pages

1. Create a new repository on GitHub.
2. Upload all files and folders, with index.html at the top level.
3. Go to Settings > Pages.
4. Under Build and deployment, set Source to "GitHub Actions" (the static.yml workflow then deploys on every push).
5. After a minute or two, your website link appears on that page.

To use a custom domain (for example flavouriq.in), buy the domain, then add it under Settings > Pages > Custom domain and follow GitHub's DNS instructions.

## How to update things

Logo: replace assets/logo.png, assets/favicon.png and assets/apple-touch-icon.png with your new files (keep the same file names).

Quiz: add new questions at the end of data/questions.js, in the same format as the existing rows.

NEW GUIDE POSTS
- Home page popup: edit data/latest.js (id, title, text, url) whenever a new guide is published.
- Water guide: guides/water.html. Optional brand logos go in assets/brands/ (see README.txt there).

- Alcohol series: guides/alcohol.html, guides/cocktails.html, guides/cocktail-recipes.html. Their view counters are real counts from today; to start from an earlier real figure, edit data/site-config.js.
