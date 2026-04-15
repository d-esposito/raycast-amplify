# Raycast Amplify

Raycast Amplify is a minimal Raycast extension that converts text into your Slack `:alphabet-white-*:` emoji format locally and copies the result to the clipboard.

## How It Works

When you run the `Amplify` command in Raycast:

1. Raycast asks for a text argument.
2. The command converts each supported character locally:
   - letters become `:alphabet-white-a:` through `:alphabet-white-z:`
   - `!` becomes `:alphabet-white-exclamation:`
   - `?` becomes `:alphabet-white-question:`
   - `.` also becomes `:alphabet-white-exclamation:`
3. Unsupported characters stay unchanged.
4. The command copies the transformed text to the clipboard.

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start development mode:

   ```bash
   npm run dev
   ```

3. Open Raycast and run the `Amplify` command.
4. Type the text you want to amplify and press `Enter`.

## Notes

- This extension does not call an external API.
- The transformation logic now lives directly in `src/amplify.ts`.
