# Invitation Tracker

This is a static invitation tracker that works in any modern browser, including mobile browsers.

## What you can do

- Mark a person as invited with a green tick
- See a live pending list by group
- Add new people from the page itself
- Remove people from the page itself
- Reset all invited marks without deleting the people list

## Local use

Open `index.html` in a browser.

For the best mobile behavior, host it instead of opening it as a raw local file.

## GitHub Pages setup

1. Create a new GitHub repository.
2. Upload these files to the repository root:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`
3. Push the repository to GitHub.
4. In GitHub, open `Settings`.
5. Open `Pages`.
6. Under `Build and deployment`, choose:
   - `Source`: `Deploy from a branch`
   - `Branch`: `main`
   - `Folder`: `/ (root)`
7. Save it.
8. Wait a minute for GitHub Pages to publish.
9. Your link will be:

   `https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY_NAME/`

## Important note about saved invite status

The invited and added/removed people data are saved in the browser using local storage.

That means:

- If you open the site on your phone, the phone keeps its own data
- If you open the site on your laptop, the laptop keeps its own data
- GitHub Pages gives you a permanent link, but it does not sync the data between devices by itself

If you want the same invite status to appear on both laptop and phone, the next step is adding a backend or a database service.