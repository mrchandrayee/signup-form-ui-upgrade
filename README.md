# Signup Form UI Upgrade

A responsive, runnable recreation of the supplied video titled **SIGNUP FORM UI UPGRADE**.

## Screens reproduced
- **Basic Signup UI:** illustration panel and compact Create Account form.
- **Premium Signup UI:** purple promotional sidebar with feature highlights and rocket artwork, plus a full signup form.
- Fields: Full Name, Email Address, Password and Confirm Password.
- Premium form includes Terms & Privacy Policy checkbox and Google / Apple buttons.

## Working interactions
- Native required-field and email validation.
- Password and confirm-password matching.
- Show / hide password controls.
- Terms checkbox validation in the premium form.
- Submit feedback and social sign-in demo feedback.
- Responsive mobile and desktop layout.

## Run
No dependencies or build step required. Open `index.html`, or start a local server:

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000.

## Structure
```text
signup-form-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Important production notes
This is a front-end UI demo. It does not create a real account, store passwords, send email, or perform Google / Apple OAuth. Connect a secure backend, password hashing, CSRF protection, rate limiting, email verification and real OAuth providers before production use. Replace the Terms and Privacy Policy placeholder link with actual policy URLs.

## Source fidelity
The video's HTML/CSS/JS source panels are visible but too small for reliable verbatim transcription. This project is a complete runnable reconstruction of the visible basic and premium signup layouts and their interactions, not a claim of exact original source-code extraction.
