# Device Trust Studio

An independent interactive product project by Ruining Sun.

[Run the project](https://reneed.github.io/projects/device-trust/) · [Professional portfolio](https://reneed.github.io/)

## Experience

Device Trust Studio illustrates how phone assurance, device context and customer intent can inform a verification journey. A fictional mobile banking app and an assurance console run side by side. Select a preset scenario and use the mobile app to send a sample payment, set up a fictional wallet card, or sign in. Watch the console status, simulated evidence, route and event log update as you advance through the app.

- Trusted session: complete normal fictional verification.
- New device or unavailable phone context: complete an independent simulated verification.
- Conflicting evidence or unconfirmed intent: hold the request for review, with no completion path in that session.

The verification button is a fictional state transition only. It does not perform real authentication or authorize payment.

## Run locally

No dependencies, build step, login, paid API or network access are required. Open `index.html` in a modern browser, or run `python3 -m http.server 8000` and visit http://localhost:8000/.

## Source

- `index.html`: responsive product UI, embedded walkthrough and product notes
- `app.js`: interactive customer journey and event-console state transitions
- `engine.js`: separate fictional routing model
- `engine.test.js`: automated tests for the model; run `node --test engine.test.js`
- `walkthrough.mp4`: captioned walkthrough using captured screens from the running product
- `walkthrough.jpg`: video poster

## Product observations

A real program would track confirmed fraud loss, legitimate customer completion, incremental verification rate, false-positive reviews, recovery success, and resolution time. Missing or conflicting context cannot be interpreted as proof of fraud or customer intent. Production deployment would need validated sources, secure backend infrastructure, privacy and consent review, real authentication and fraud controls, accessible recovery, and operational governance.

All accounts, actions, money, signals, scenarios, and outcomes are fictional. The code is an educational simulation and does not contain employer data, production risk logic, SIM/network access, private security mechanisms, real payments or security credentials.
