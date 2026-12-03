# Registration Form with Regex Validation

A single-page registration form built with plain HTML, CSS and JavaScript. It
validates every field in the browser using regular expressions and simple
rules, and shows clear, accessible error messages. It is a front-end
validation exercise: submitted data is **not** sent or stored anywhere.

## Features

- Fields: name, email, password, date of birth, gender, address, phone number, country.
- Validation rules:
  - **Name** – required; letters, spaces, dots, apostrophes and hyphens only.
  - **Email** – required; must look like `name@example.com` (top-level domain required).
  - **Password** – at least 8 characters with a letter, a number and one of `@ $ ! % * # ? &`.
  - **Date of birth** – required; cannot be in the future.
  - **Phone number** – 7–15 digits, optional leading `+`, spaces/dashes allowed.
  - **Gender, address, country** – required.
- All errors are shown at once on submit, and focus moves to the first invalid field.
- Errors clear as soon as a field is corrected.
- Success message and form reset when everything is valid.
- Accessibility: every input has a `<label>`, errors are linked with
  `aria-describedby` and `aria-invalid`, the result message uses `aria-live`,
  and keyboard focus is clearly visible.
- Responsive layout.

## Tech used

- HTML5
- CSS3 (custom properties, grid, flexbox)
- JavaScript (ES2020+, no libraries)

## Project structure

```
form-validation/
├── index.html          # The form
├── style.css           # Styles
└── formValidation.js   # Validation rules and form handling
```

## How to run

Open `index.html` in a modern browser, or serve the folder locally:

```bash
npx serve .
```

## Known limitations

- Client-side validation only. A real application must validate again on the
  server, because browser checks can be bypassed.
- Nothing is submitted or saved; the success message is for demonstration.
- The email and phone rules are intentionally simple and will not match every
  valid international format.

## Next steps

- Send the data to a backend API and handle server-side errors.
- Add a "show password" toggle and a password-strength indicator.
- Add automated tests for the validation rules.
