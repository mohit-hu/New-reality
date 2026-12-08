# Run and deploy your APP

This contains everything you need to run your app locally.

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Firebase Authentication

If sign-in reports `auth/unauthorized-domain`, add the hostname shown in the error to the Firebase project's authorized domains:

1. Open the Firebase Console for `named-archway-396913`.
2. Go to **Authentication > Settings > Authorized domains**.
3. Add the hostname only (no protocol, path, or port), then retry sign-in.
