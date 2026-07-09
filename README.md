# Carniceria Zamora Website

Simple static multi-page website built for easy updates.

## Pages
- index.html (Home)
- menu.html (Menu)
- visit.html (Visit)

## How to run locally
1. Open terminal in this folder.
2. Run: python3 -m http.server 8000
3. Open: http://localhost:8000

Use a local server because the pages load content from text files.

## What to edit
Edit only files in the content folder for text updates.

- content/site.txt
  - Business name
  - Phone number
  - Address
  - Footer text
  - Google Maps URL

- content/home.txt
  - Hero text
  - Home page feature pills
  - Home quick hours
  - Home gallery image list
  - Home customer favorite items

- content/menu-sections.txt
  - Menu categories and items

- content/visit.txt
  - Full hours and visit notes

## Photos
- Main photos are in Photos/
- Easy gallery files are named Photos/gallery-1.png through Photos/gallery-9.png
- Update image references from content/home.txt

## Important note
Site-wide business info is controlled in content/site.txt.
Update these lines anytime needed:
- PHONE_RAW
- PHONE_DISPLAY
- ADDRESS
- MAP_URL
