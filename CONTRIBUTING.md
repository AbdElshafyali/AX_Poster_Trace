# Contributing to AX_Poster_Trace

Thank you for your interest in contributing to **AX_Poster_Trace**!

## How to Contribute

1. **Fork the repository** and create a feature branch from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
2. **Install dependencies** and start the dev server:
   ```bash
   npm install
   npm run dev
   ```
3. **Keep changes modular and clean:**
   - Place pure canvas/image utilities inside `src/utils/`.
   - Place reusable React hooks inside `src/hooks/`.
   - Keep UI components focused and under 500 lines.
4. **Verify tests and production build** before pushing:
   ```bash
   npm test
   npm run build
   ```
5. **Open a Pull Request** with a clear description of the change and screenshots for UI updates.

## Reporting Bugs & Suggesting Features

Use the issue templates under `.github/ISSUE_TEMPLATE/` to report bugs or propose new capabilities.
