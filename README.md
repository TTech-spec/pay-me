# Paychain (pay-me)

Fintech mobile app built with Expo (React Native + TypeScript). The UI is based on the free
"Paychain – Finance & Bank App UI Kit" from the Figma Community.

![Screens](docs/screens.png)

## Screens
- Splash
- Onboarding (3 slides) and Onboarding / Alt (card-stack variant)
- Login: empty, filled, error states
- Sign up: email + phone (+1) + password with live strength rules, terms toggle
- Password reset: email, 4-digit code, new password, success
- Verification: OTP with keypad, resend timer, error and success states (demo code: `1234`)
- Complete profile: photo, name, gender dropdown, date of birth
- Card & delivery: card design picker, delivery method, address with map, country search, confirm sheet

Images (logo, cards, map, avatar) are placeholders until the real Figma assets are exported.

## Run
```bash
npm install
npx expo start
```
Press `i` / `a` for a simulator, or scan the QR code with Expo Go.
On web (`w`), open `/#gallery` to see every screen state side by side.
