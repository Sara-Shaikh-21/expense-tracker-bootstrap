# Expense Tracker

A responsive expense tracker built with HTML, Bootstrap 5, and vanilla JavaScript.

## Features

- Add an expense with a name, amount, and category
- Display all added expenses
- Calculate the total expense amount automatically
- Edit an existing expense
- Delete an individual expense
- Clear all expenses after confirmation
- Validate required fields and positive amounts
- Update the list and total immediately
- Event delegation for edit/delete actions
- Responsive Bootstrap layout

## Important assignment requirement

Expenses are held in a JavaScript array while the page is open. This version intentionally does **not** read expenses from Local Storage when the page reloads, as requested. Local Storage persistence/reload restoration is reserved for a later assignment.

## Run locally

1. Extract the project folder.
2. Open the folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Add, edit, and delete expenses to test the app.

No npm installation or build step is required. Bootstrap 5 is loaded from its official CDN, so an internet connection is needed for Bootstrap styling.

## Files

- `index.html` — Bootstrap page structure and form
- `app.js` — expense state, validation, rendering, and event handling

## Tech stack

HTML5 · Bootstrap 5 · Vanilla JavaScript
