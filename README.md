# Wake Up, Nobita! 😼

A study buddy that catches you sleeping or scrolling, roasts you out loud and keeps the evidence.

**Live demo:** https://wakeupnobita.vercel.app/ 

## The problem

Students studying alone often doze off or drift to their phones, while an ordinary timer keeps running. This app counts down only while you're focused.

## Features

- Detects closed eyes, a phone in view and an empty desk
- Pip the cat roasts you aloud with AI-written sarcasm
- Pomodoro timer that pauses when you're not focused
- Wall of Shame with snapshots of each time you're caught
- Rain and ocean background sounds
- Session report card

## How it works

1. MediaPipe analyses the webcam feed in your browser.
2. If you're caught, the app calls `api/roast.js`, a Vercel serverless function.
3. The function asks `openai/gpt-oss-20b` on Groq for a one-line roast.
4. The roast is read aloud. If the request fails, a built-in roast is used.

## Built with

HTML, CSS, JavaScript, MediaPipe, Web Audio and speech APIs, Groq and Vercel.

## Run it yourself

1. Fork this repo and import it into Vercel.
2. Add an environment variable called `GROQ_API_KEY` with your key from console.groq.com.
3. Deploy, open the link and allow the camera.

Never commit your API key.

## Privacy

Video and photos are never uploaded or saved by the app. Only what you were caught doing and your focus minutes are used to request a roast.

## Limitations

- Glasses, dim light or looking far down can confuse detection.
- Keep the page visible, as browsers slow down hidden tabs.
- The free Groq tier has usage limits.
