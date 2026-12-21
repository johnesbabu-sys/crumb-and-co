# Crumb & Co.

Crumb & Co. is a one-page website project for a bakery, intended to introduce the bakery and showcase its offerings and brand.

## Updating this week's specials

Edit `specials.json` to change the items shown in the “This week's specials” section. It contains an array of items, each with:

- `name`: the item's name
- `description`: a short description
- `soldOut`: `true` to show a “Sold out” badge, or `false` to show the item as available

Save the file and reload the page to see the changes. When viewing the site locally, use a local web server (such as VS Code Live Server); browsers do not allow the page to load `specials.json` when `index.html` is opened directly as a file.
