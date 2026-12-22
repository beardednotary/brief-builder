# BriefBuilder store listing

Lengths were counted by Applyra's `check_metadata` on 2026-11-16 and every
field passed for its store. Keyword scores are Applyra `inspect_keyword`,
App Store, US, en-US, 2026-11-16.

## App Store (iOS)

| Field | Value | Length |
|---|---|---|
| App name | `Air Force EPB Brief Builder` (the name the App Store Connect record was created with; kept because "brief" and "builder" index as separate words, matching "epb builder") | 27 / 30 |
| Subtitle | `USAF Eval & EPR Bullet Writer` | 29 / 30 |
| Keywords | `myeval,airman,enlisted,performance,statement,review,brag,sheet,waps,afsc,nco,log,military,evals,alq` | 99 / 100 |
| Primary category | Productivity | |
| Secondary category | Business | |
| Age rating | 4+ | |
| Price | Free, with in-app purchases | |
| Support URL | https://dahvio.com/epb-builder-support | |
| Marketing URL | https://dahvio.com/epb-builder | |
| Privacy Policy URL | https://dahvio.com/epb-builder-privacy | |
| Licence agreement | Apple's standard EULA (linked in the description and on the paywall) | |

### Why these words

| Keyword | Difficulty | Traffic | Where it is covered |
|---|---|---|---|
| epb | 34 | 92 | Name. Mostly people looking for the EPB utility company, but it is the word Airmen type. |
| usaf | 24 | 84 | Subtitle |
| epr | 18 | 96 | Subtitle. Mostly off-intent, but low difficulty, and "EPR Writer" ranks #5 on it. |
| myeval | 16 | 59 | Keywords |
| evals | 12 | 48 | Keywords |
| air force waps | 21 | 25 | Name + keywords. Same audience as WAPS Study. |
| air force epb | 17 | 15 | Name. The exact-intent phrase. No app with "EPB" in an Air Force sense ranks in its top 20 today. |
| epr bullets, epb bullets, air force eval, bullet writer | 14-15 | 8 | Name + subtitle. 8 looks like Applyra's floor value, so read it as "too small to measure". |

Left out on purpose: `promotion` (Applyra flagged it as reading like a price
promotion under App Review 2.3.7), `ncoer` (Army), `1206` (Chinese rail apps
own it).

### Promotional text (170 max, editable without a new build)

```
Stop rebuilding your year from memory. Log wins in 30 seconds, then let AI write EPB performance statements that fit the 350-character block.
```

### Description

```
Most EPBs get written in one stressful week, from a year you can barely remember. BriefBuilder fixes that.

Log what you did in 30 seconds, the day it happens. When your close-out date gets close, BriefBuilder turns each entry into a performance statement the way AFI 36-2406 asks for it: action first, then impact, in plain language, inside the 350-character limit for each block.

LOG IT WHILE YOU REMEMBER IT
• Quick entries: what you did, who it helped, and the numbers
• No time to type? Tap the mic on your keyboard and talk it through. Rough notes are fine
• Tag each entry to a Major Performance Area and an Airman Leadership Quality
• Reminders that ask about the wins that slip away: certifications, volunteer hours, additional duties
• A countdown to your static close-out date, set by your rank
• Share your whole log when your supervisor asks what you have been working on

WRITE PERFORMANCE STATEMENTS, NOT OLD EPR BULLETS
• AI writes two statement options from each log entry
• Action plus impact, with your numbers, dollars, percentages and time saved kept in
• Plain language. No "consummate professional", no "go-to Airman"
• A live character count on every statement and every block
• Not quite right? Ask for another version

BUILD ALL FOUR BLOCKS
• Executing the Mission
• Leading People
• Managing Resources
• Improving the Unit
See which blocks are done and which still need a statement, then copy a finished block and paste it into myEval, or share all four at once.

MADE FOR ENLISTED AIRMEN
• Every rank from AB to CMSgt
• Regular Air Force, Air Force Reserve and Air National Guard
• All 10 Airman Leadership Qualities, sorted under the block each belongs to
• Links to AFI 36-2406, AF Form 716 and the approved acronym list

YOUR NOTES STAY ON YOUR PHONE
There is no account and no sign-up. Your profile, log entries and EPB blocks are stored on your device, and leave it only when you share them. When you ask for a statement, that one entry is sent to an AI service to write it, and BriefBuilder does not keep it. Never enter classified or controlled information.

FREE AND PRO
Free: unlimited logging, the full EPB builder, reminders, sharing, and 5 AI-written statements.
Pro: unlimited AI writing, plus statements tuned to your AFSC. Choose monthly, annual, or a one-time lifetime purchase.
Have a friend who is behind on their EPB? Share your code. They get a free month of Pro, and you get one when they write their first statement.

BriefBuilder is an independent app. It is not affiliated with, endorsed by, or sponsored by the U.S. Air Force or the Department of Defense. Evaluation rules come from AFI 36-2406, published at e-publishing.af.mil. You are responsible for the accuracy of your own evaluation.

Terms of Use: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
Privacy Policy: https://dahvio.com/epb-builder-privacy
```

2,880 / 4,000 (2026-12-21, for 1.0.2: added keyboard dictation, memory-jog
reminders and sharing. Earlier, 2026-11-17: removed two claims the app does
not back up, editing a statement's text and ALQ definitions).

### What's New (version 1.0.2)

```
Short on time? Tap the mic on your keyboard and talk through what you did. Rough notes are fine: the AI turns them into statements.

Share your log or your EPB statements with your supervisor, or send them to yourself, from the Log and Builder tabs.

Reminders and a new "Need an idea?" card now ask about the wins that are easy to forget: certifications, volunteer hours, additional duties and more.
```

### What's New (version 1.0.0)

```
First release. Log accomplishments all year and let AI write your EPB performance statements.
```

## Spanish (Mexico) localization

Why: the US App Store indexes Spanish (Mexico) metadata alongside English
(U.S.), so this localization adds a second name, subtitle and 100-character
keyword field for US search. Those fields only use words the English listing
does not already cover. Sources: AppTweak's cross-localization table and
Sonar's guide (see store/aso-research.md); Apple publishes no list.

The app itself stays in English (so do EPB statements in myEval); the
description says so.

| Field (es-MX) | Value | Length |
|---|---|---|
| App name | `EPB & EPR Writer: Air Force` | 27 / 30 |
| Subtitle | `AI Accomplishment Tracker` | 25 / 30 |
| Keywords | `guard,reserve,national,ssgt,tsgt,msgt,smsgt,cmsgt,sra,a1c,achievement,journal,generator,evaluation` | 98 / 100 |

These stay in English on purpose: Airmen search the store in English, and
the point of this locale is more English search terms. The App Store combines
words within one localization, so these three fields are built to pair up on
their own: "epr writer", "epb writer", "air force epb", "air national guard",
"air force reserve", "ai accomplishment tracker", "epb generator", "air force
evaluation". Why each word: "es-MX keyword fields" in aso-research.md.

### Promotional text (es-MX)

```
Deja de reconstruir tu año de memoria. Registra tus logros en 30 segundos y deja que la IA escriba declaraciones de EPB que caben en el bloque de 350 caracteres.
```

### Description (es-MX)

```
La mayoría de las EPB se escriben en una semana de estrés, a partir de un año que apenas recuerdas. BriefBuilder lo resuelve.

Registra lo que hiciste en 30 segundos, el mismo día que pasa. Cuando se acerque tu fecha de cierre, BriefBuilder convierte cada registro en una declaración de desempeño como lo pide la AFI 36-2406: primero la acción, luego el impacto, en lenguaje claro y dentro del límite de 350 caracteres de cada bloque.

La app y las declaraciones están en inglés, igual que tu EPB en myEval.

REGÍSTRALO MIENTRAS LO RECUERDAS
• Registros rápidos: qué hiciste, a quién ayudó y los números
• ¿Sin tiempo para escribir? Toca el micrófono de tu teclado y dicta. No tiene que quedar perfecto
• Asigna cada registro a un Major Performance Area y a un Airman Leadership Quality
• Recordatorios que te preguntan por lo que se olvida: certificaciones, horas de voluntariado, funciones adicionales
• Cuenta regresiva a tu fecha de cierre (SCOD), según tu rango
• Comparte todo tu registro cuando tu supervisor te pregunte en qué has trabajado

DECLARACIONES DE DESEMPEÑO, NO LOS VIEJOS EPR BULLETS
• La IA escribe dos opciones de declaración por cada registro
• Acción más impacto, con tus números, dólares, porcentajes y tiempo ahorrado
• Lenguaje claro, sin clichés como "consummate professional" o "go-to Airman"
• Conteo de caracteres en vivo en cada declaración y cada bloque
• ¿No quedó bien? Pide otra versión

ARMA LOS CUATRO BLOQUES
• Executing the Mission
• Leading People
• Managing Resources
• Improving the Unit
Ve qué bloques están listos y cuáles todavía necesitan una declaración, luego copia un bloque terminado y pégalo en myEval, o comparte los cuatro de una vez.

HECHA PARA AIRMEN ENLISTADOS
• Todos los rangos, de AB a CMSgt
• Regular Air Force, Air Force Reserve y Air National Guard
• Los 10 Airman Leadership Qualities, ordenados bajo el bloque que les corresponde
• Enlaces a la AFI 36-2406, al AF Form 716 y a la lista oficial de acrónimos

TUS NOTAS SE QUEDAN EN TU TELÉFONO
No hay cuenta ni registro. Tu perfil, tus registros y tus bloques de EPB se guardan en tu dispositivo y solo salen de él cuando los compartes. Cuando pides una declaración, ese registro se envía a un servicio de IA para escribirla, y BriefBuilder no lo guarda. Nunca ingreses información clasificada o controlada.

GRATIS Y PRO
Gratis: registros ilimitados, el constructor completo de EPB, recordatorios, la opción de compartir y 5 declaraciones escritas por IA.
Pro: escritura con IA ilimitada, con declaraciones adaptadas a tu AFSC. Elige mensual, anual o un pago único de por vida.
¿Tienes un amigo atrasado con su EPB? Comparte tu código. Tu amigo recibe un mes gratis de Pro, y tú recibes uno cuando escriba su primera declaración.

BriefBuilder es una app independiente. No está afiliada, respaldada ni patrocinada por la U.S. Air Force ni por el Department of Defense. Las reglas de evaluación vienen de la AFI 36-2406, publicada en e-publishing.af.mil. Eres responsable de la exactitud de tu propia evaluación.

Términos de uso: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
Política de privacidad: https://dahvio.com/epb-builder-privacy
```

3,174 / 4,000 (2026-12-21, for 1.0.2; was 2,841 by Applyra `check_metadata`, 2026-11-18).

### What's New (es-MX, version 1.0.2)

```
¿Sin tiempo? Toca el micrófono de tu teclado y cuenta lo que hiciste. No tiene que quedar perfecto: la IA lo convierte en declaraciones.

Comparte tu registro o tus declaraciones de EPB con tu supervisor, o envíatelos a ti mismo, desde las pestañas Log y Builder.

Los recordatorios y la nueva tarjeta "Need an idea?" ahora te preguntan por los logros que se olvidan fácilmente: certificaciones, horas de voluntariado, funciones adicionales y más.
```

Support URL, marketing URL and screenshots: same as English (U.S.).

## In-app purchases

Product IDs must match `services/revenueCat.ts` exactly.

| Product ID | Type | Price | Display name | Description (45 max) |
|---|---|---|---|---|
| `briefbuilder_pro_monthly` | Auto-renewable, 1 month | $3.99 | Pro Monthly | Unlimited AI statement writing |
| `briefbuilder_pro_annual` | Auto-renewable, 1 year | $14.99 | Pro Annual | Unlimited AI statement writing, billed yearly |
| `briefbuilder_lifetime1` | Non-consumable | $24.99 | Pro Lifetime | Unlimited AI statement writing, pay once |

- Subscription group: `BriefBuilder Pro`, with Annual ranked above Monthly so
  a switch from monthly to annual counts as an upgrade.
- Each product needs a review screenshot: use the paywall.
- Google Play: one subscription per ID with a single base plan each (the app
  matches `product_id:base_plan_id`), and `briefbuilder_lifetime1` as a one-time
  product.

RevenueCat: entitlement `pro` with all three products attached, and one
current offering holding the three packages.

## App privacy answers (App Store Connect)

Tracking: **No**.

| Data type | Collected | Purpose | Linked to the user |
|---|---|---|---|
| Purchases → Purchase History | Yes (RevenueCat) | App Functionality | No |
| Identifiers → User ID | Yes (RevenueCat anonymous ID, also kept in the referral ledger) | App Functionality | No |
| User Content → Other User Content | Yes (the log entry, rank, AFSC and component sent to Anthropic to write a statement) | App Functionality | No |

The Worker does not store entry text, but the AI provider keeps API inputs
for a limited time, so declaring User Content is the safe answer. The privacy
page on dahvio.com says the same three things and names Anthropic and
RevenueCat (updated 2026-11-17).

Google Play Data safety: same three items, "collected", not "shared" for
advertising, encrypted in transit. Data deletion: there is no account; data on
the device goes when the app is removed, and the referral record is deleted on
request by emailing the referral code (as the privacy page says).

## Notes for App Review

```
BriefBuilder needs no account or sign-in.

To reach the AI feature: finish the four onboarding screens (any rank, any AFSC). The paywall appears once after onboarding; tap "Start with 5 free writes" or the close button to continue. Then tap Log, add an entry, and tap Write. The app asks permission before the entry is sent to Anthropic's Claude API, which writes the statements. Five AI writes are free; the sixth opens the paywall.

The paywall is also reachable from the Profile tab. Purchases use RevenueCat. Terms of Use and Privacy Policy links are at the bottom of the paywall.

The app is independent and is not affiliated with the U.S. Air Force or the Department of Defense; this is stated in the app on the Profile tab and in the description. The regulations it references (AFI 36-2406, AF Form 716) are public documents linked from the Profile tab.
```

## Google Play

| Field | Value | Length |
|---|---|---|
| App name | `BriefBuilder: Air Force EPB` | 27 / 30 |
| Short description | `Log accomplishments all year. AI writes your Air Force EPB statements.` | 70 / 80 |
| Category | Productivity | |

Full description: the App Store description above, minus the "Terms of Use"
line (that link is Apple's EULA). Play indexes the description, so keep the
"EPR bullets", "myEval" and "Air Force" wording. Play also requires the
"not affiliated with the government" statement and the source link for
government information, both of which the description already has.

## Screenshots

Six, in this order. Apple's required iPhone size (checked 2026-11-17) is the
"iPhone with Dynamic Island, medium display" slot: 1206 x 2622 or 1179 x 2556.
The large display (1320 x 2868) is optional. The app supports iPad
(decided 2026-11-17), so a 13-inch iPad set (2064 x 2752), captured on an
iPad, is required too.

Capture steps, demo data and the renderer are in
[screenshots/README.md](screenshots/README.md).

| # | Screen | Caption |
|---|---|---|
| 1 | Statement Writer showing two options with character counts | AI writes your EPB statements |
| 2 | New log entry form | Log it in 30 seconds |
| 3 | EPB Builder with the four blocks and 350 counters | All four blocks, 350 characters each |
| 4 | Dashboard with progress and the close-out countdown | Know where your EPB stands |
| 5 | Statement saved, block progress, "Write the next one" | Action and impact, no fluff |
| 6 | Profile tab referral card | Give a friend a free month |

## Entered in App Store Connect (2026-11-17)

App record "Air Force EPB Brief Builder", Apple ID 6835032478, version 1.0.

- [x] App Information: subtitle, categories (Productivity / Business), saved
- [x] Age rating questionnaire: every answer None or No, calculated 4+, saved
- [ ] Content Rights: left for the owner (a legal declaration)
- [x] 1.0 page: promotional text, description, keywords, support and marketing URLs, copyright "2026 DahVio Studios", review notes, "Sign-in required" unticked; saved and confirmed after a reload
- [ ] 1.0 page: App Review contact name, phone and email (owner's personal details)
- [x] App Privacy: privacy policy URL; Other User Content, User ID and Purchase History, each for App Functionality, not linked, not tracking; saved
- [ ] App Privacy: Publish (asks the owner to attest the answers are accurate)
- [x] Pricing: Free, base country United States
- [x] Spanish (Mexico) localization (2026-11-18): name, subtitle, promotional text, description, keywords, support and marketing URLs, privacy policy URL; each confirmed after a reload. Screenshots fall back to English (U.S.)
- [x] Content Rights answered (by the owner)
- [ ] Availability: countries not chosen yet
- [ ] Screenshots, build, and the three in-app purchases attached to the version

## Before submitting

- [x] In-app purchases created in App Store Connect, all three Ready to Submit (2026-11-17)
- [ ] In-app purchases created in Play Console
- [x] RevenueCat (iOS): entitlement `pro`, three products, `default` offering; iOS SDK key in `.env` and `eas.json`
- [ ] RevenueCat (Android): Google Play app, products, Android SDK key
- [x] `REVENUECAT_SECRET_KEY` set on the Worker, Worker deployed (2026-11-17)
- [x] dahvio.com privacy page updated (Anthropic, RevenueCat, anonymous install ID, referral counts): live 2026-11-17
- [x] dahvio.com/epb-builder, /epb-builder-support and /epb-builder-privacy respond (checked 2026-11-16)
- [x] Sandbox purchase: Annual (2026-11-17)
- [ ] Sandbox purchase: Monthly and Lifetime, plus a restore
- [ ] Referral redeem between two installs
- [ ] Sandbox check that a second referral grant extends the first
- [ ] Screenshots captured from a real build
