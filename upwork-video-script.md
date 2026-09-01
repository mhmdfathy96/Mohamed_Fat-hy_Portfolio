# Upwork Video Introduction — Script, Rig & Recording Plan

**Goal:** let a client hear you explain your own work, so they judge you on delivery
rather than on a profile label. Target **50–60 seconds**. Check Upwork's current max
length before you record — it has changed before.

> **Rewritten 2026-08-28.** The previous script's numbers were pulled from memory and
> several were wrong or overstated. This version is reconciled against the Agentech
> vault (`~/obsidian/agentech`), `src/data/profile.json`, and the reposition decision
> record (`docs/05_reposition_decision_record.md`). See §2 for what changed and why.

---

## 0. Start here — the whole thing in six steps

Everything below this section is reference. This is the to-do list.

1. ~~Verify the 80%.~~ **Done 2026-08-29 — it's unverified, and it's out of the script.** See §2.
2. **Set up the rig (10 min, once).** iPhone on top of the MacBook, rear camera facing you.
   In VEED: camera = **Fathy Camera**, mic = **MacBook Pro Microphone** (*never BlackHole —
   you'd record silence*). Control Centre → Mic Mode → **Voice Isolation**. Centre Stage
   and Studio Light **off**. Sit facing a window.
3. **Rehearse out loud, 5–6 times (15 min).** From `upwork-video-teleprompter.txt`. Not to
   memorise — to stop being surprised by your own sentences.
4. **Record 4 practice takes in VEED (15 min).** Watermark and all. Watch back on
   headphones. Check two things only: can you hear yourself clearly, and are your eyes
   tracking across the prompter.
5. **Shoot the keeper on the iPhone (15 min).** Landscape, rear camera, tap-and-hold to
   lock exposure, Do Not Disturb on. Ten quick takes beat one careful one.
6. **Trim and upload.** Into VEED only to cut the head and tail.

≈90 minutes, and step 2 never has to be done again.
**Short on time? Do steps 1 and 3 only** — rehearsal is where most of the quality comes from.

---

## 1. The script (~80 seconds)

Plain paragraphs. Read it like you'd say it to one person. Numbers are written the way you *say* them.

> **Hook**
>
> "Hi, I'm Mohamed. I'm a software engineer based in Cairo. I've been building products for over five years — and for the last few, AI has been the part I can't stop thinking about."

> **Story**
>
> "Let me give you one example. Picture a support inbox that never sleeps. I built an assistant that answers only from a company's own documents — every reply carries a citation you can open and check. It runs on their website, WhatsApp, Instagram and Messenger, all in one inbox, and a human can take over at any moment."

> **Right now**
>
> "And right now I'm building an AI mentor platform for a client — it remembers each user, and it answers from the client's own knowledge, with safety built in."

> **Existing apps**
>
> "Here's what most people miss: you don't need to start from scratch. Most of my work is adding AI to software you already have."

> **Ownership**
>
> "Most AI projects stop at the demo. Mine don't. I build the whole product around the model — backend, dashboard, all of it — and I own delivery end to end. Nothing falls through the cracks."

> **Credibility**
>
> "My clients come back. I've held Upwork's Top Rated badge — and I'll earn it again very soon. (wink) A hundred percent job success, and every client relationship I've had has run past three months. My work runs in ten markets, across four continents."

> **Close**
>
> "Your code and your IP are yours from day one. So if you're wondering what AI could actually do for your business — book a consultation with me. We'll look at your product together, and I'll tell you honestly where AI will pay off — and where it won't."

### Short version (~45 seconds)

Use this if the longer one keeps breaking on a sentence.

> **Hook**
>
> "Hi, I'm Mohamed — a software engineer in Cairo, and AI is the part of the job I can't stop thinking about."

> **Story**
>
> "One example: I built a support assistant that answers only from a company's own documents, with a citation on every reply — on their website, WhatsApp, Instagram and Messenger."

> **Existing apps**
>
> "You don't need to start from scratch. Most of my work is adding AI to software you already have."

> **Ownership**
>
> "Most AI projects stop at the demo. Mine don't — I build the whole product, and I own delivery end to end."

> **Credibility**
>
> "My clients come back. I've held Top Rated — and I'll earn it again very soon. (wink) A hundred percent job success, work running in ten markets. Code and IP yours from day one."

> **Close**
>
> "If you're wondering what AI could do for your business — book a consultation with me. I'll tell you honestly where it'll pay off, and where it won't."

---

## 2. What changed from the old script, and why

Every line below was a real defect, not a style preference.

| Old line | Problem | Source |
|---|---|---|
| "a client's own documents… **their** support tickets" | Agentech Assistant is **your own multi-tenant product**, not a client engagement. "Their tickets" implies a named live deployment you'd have to produce. | `Products/Agentech Assistant.md` |
| "about eighty percent of their support tickets" | Real claim is **80% of _tier-one_ tickets**. Dropping "tier-one" inflates it. | `src/data/highlights.json:33` |
| "Sixteen projects on Upwork" | True (16 jobs) — but you explicitly decided **not to lead with project volume**: "volume is a vanity axis." | `docs/05_reposition_decision_record.md` §6a |
| "one of them past fifty thousand downloads" | True for 3arabawy, but same rule — you asked that downloads not open the pitch. Also your site says 70K+ total, so the two disagree. | §6a |
| "Europe, the Gulf, and the US" | Vague, and undersells. Approved phrasing is **"10 markets, 4 continents"** — never "10 countries" (the EU is a bloc, not a country). | `profile.json._markets` |
| "Spring Boot on the server. Flutter on the phone." | **This is the exact problem the repositioning exists to fix.** A stack list reads "Flutter developer" — a lower-priced category. Your catalog data proves the market already moved: the OpenAI-integration listing pulls 22 of 45 views; Flutter pulls 2. | §6b, `Sales/Upwork Daily Metrics.md` |

**What's now doing the work instead:** repeat business. Two of your four testimonial
clients hired you twice, and 100% of your Upwork relationships have run past 90 days.
It answers the buyer's real question — *"will this go wrong for me?"* — and it's the
one claim a competitor can't copy.

### ⚠️ Verify before you record

- **The 80% figure — CUT, settled 2026-08-29.** It is a *sales angle*, not a
  measurement. It appears only in `Agentech-Product-Handbook.md:58` ("three sales
  angles") and `Agentech-Business-Overview.md:53` (pitch copy). There are **zero**
  deflection/resolution/containment metrics in the repo, and the only tenant is
  **tenant 13**, a seeded Meta App Review test tenant — `META-PLATFORM-AND-ENTITY.md:261`
  still names the founder's own number as the natural first tenant. No customer's tickets
  have been deflected. Do not say it on camera. The result beat now describes what the
  product *does* (multi-channel, cited, human takeover) — all verifiable.
- **Job Success is 100%, but your badge is now _Rising Talent_, not Top Rated** (it
  dropped during the repositioning). Say the score. Top Rated only in the **past
  tense** — "I've held" — never "I am".
- **Never say "zero hallucinations."** House rule. Say "answers strictly from your
  documents, with citations."

---

## 3. The rig — Mac (recommended)

Your `Fathy Camera` (iPhone 13 Pro) is already paired to this MacBook Pro M4 as a
**Continuity Camera**. That's the whole answer: you get the iPhone's rear camera —
the good one — as a webcam feeding straight into VEED's teleprompter. No two-device
juggling, no file transfer, no AirDrop step.

### Setup

1. **Mount the iPhone** on top of the MacBook display, rear camera facing you. A
   proper Continuity mount is ideal; a stack of books behind the laptop works.
2. **Wake it up:** the iPhone must be locked, nearby, same Apple ID, Wi-Fi + Bluetooth
   on. In Chrome, choose **Fathy Camera** as the camera source — it appears in VEED's
   camera dropdown alongside "MacBook Pro Camera".
3. **Set the mic — carefully.** You have **BlackHole 2ch** installed (a virtual
   loopback device). If VEED picks it, **you will record complete silence.** Explicitly
   select `MacBook Pro Microphone`, your iPhone, or wired earbuds.
4. **Turn on Voice Isolation.** Control Centre → **Mic Mode → Voice Isolation** while
   Chrome is using the mic. On the M4's three-mic array this is a genuinely large win —
   it kills room echo and street noise.
5. **Video Effects** live in the same Control Centre panel. **Centre Stage: OFF**
   (it drifts and looks like a video call). **Studio Light: OFF** unless your lighting
   is bad — fix the window instead. **Portrait/background blur: OFF**, per the doc rule.
6. In VEED, **Settings → Quality → High Quality 1080p** (already set for you; it
   defaults to 720p).
7. **Mirror camera** is on by default in VEED. It only flips your *preview* — but check
   your first take isn't actually mirrored before you shoot ten more.

### Why this beats the plain webcam

The MacBook Pro camera is fine. The iPhone 13 Pro's rear camera is meaningfully better —
larger sensor, real depth of field, far better in imperfect light. Same screen, same
prompter, better glass.

---

## 4. The rig — iPhone standalone

Use this if Continuity Camera misbehaves, or if you'd rather not have a laptop in the shot.

- **Rear camera, horizontal (landscape).** Never the selfie camera — it's softer.
- **Lock focus and exposure:** tap and hold on your face until `AE/AF LOCK` appears.
  Otherwise the phone will re-expose mid-sentence and it looks like a glitch.
- **4K 30fps** is plenty. 60fps buys you nothing for a talking head and doubles the file.
- **Lens at eye level.** Stack it on books. Shooting up your nose reads amateur;
  shooting down reads timid.
- **Distance:** arm's length plus a little. Frame mid-chest to just above your head,
  eyes about one-third down the frame.
- **Turn on Do Not Disturb.** A notification chime mid-take kills it.
- **Audio:** wired earbuds with a mic, or a cheap lav clipped under your chin. Do not
  trust the built-in mic from arm's length in a room with bare walls.

---

## 5. Light, sound, background, wardrobe

These didn't change — they're still the highest-leverage things you control.

- **Face a window.** Daylight, no direct sun. This one choice does more than any gear.
  Never sit with the window *behind* you or you'll be a silhouette.
- Shoot mid-morning or late afternoon. Midday sun is harsh; evening lamps go orange.
- **Small room with soft things in it** (bed, curtains, sofa). Bare walls echo.
  Kill the fan and the AC for 60 seconds. Phone on silent, not vibrate.
- **Background:** simple and tidy. No virtual backgrounds or blur filters — they look
  like a video call, not a portfolio. Nothing growing out of your head.
- **Wardrobe:** solid colour, mid-tone. Avoid pure white (blows out), pure black
  (crushes), and fine stripes/checks (they shimmer).

---

## 6. Using VEED

**VEED free exports are watermarked** — "No watermark" is a Creator ($10/mo) feature.
A watermark on an Upwork intro violates your own "no logos" rule and reads amateur.

So: **VEED is your rehearsal room, not your final camera.**

1. Record 3–4 takes in VEED with the teleprompter. Watch them back. This is where you
   find out which sentences break on you.
2. Then either **(a)** shoot the keeper on the iPhone standalone and upload it to VEED
   only to trim, or **(b)** pay one month of Creator if you want the whole loop in one
   tab with a clean export.
3. `upwork-video-teleprompter.txt` holds the script broken into one-breath lines, with
   paragraph gaps as your pause beats. Paste that into the prompter, not the markdown.

**Teleprompter caveat.** The rule "don't read off a script on screen" still applies — a
prompter doesn't cancel it, it just makes it survivable. Keep the text directly under the
lens so you're glancing, not tracking. If you catch your eyes sweeping left-to-right in
playback, drop to the short version and speak it.

---

## 7. Delivery notes

Your profile lists English as **Conversational**, so the video is doing real work:
it lets a client hear that you communicate clearly instead of reading a label and
guessing. The script is built short-sentenced on purpose.

- **Every sentence is short.** Short sentences survive an accent; long ones don't.
  Don't stitch them together.
- **Slower than feels natural** — about 20% slower than your instinct. Nerves speed you up.
- **Full stop = real pause.** Breathe at each one. The pauses read as confidence.
- **Accent is fine. Mumbling is not.** Nobody is grading your accent — they're checking
  whether they can follow you. Open your mouth more than feels normal.
- Rehearse out loud **five or six times** — not to memorise, but to stop being surprised
  by your own sentences.
- Smile on the first line and the last line. Neutral in the middle is fine.
- **One take, several times.** Ten mediocre takes beat one over-edited take. Don't stop
  the camera between them — pause, breathe, restart the line. If you fluff a word, keep
  going; you'll fix it in a later take.
- **Look at the lens**, not at yourself. Put a sticker or an arrow next to it if it helps.

---

## 8. Do not

- ❌ Read visibly off a script. The eye movement is obvious and it kills trust instantly.
- ❌ List your tech stack. It re-anchors you to the category you're climbing out of.
- ❌ Say "I am passionate about coding" or "I deliver high quality work on time."
  Every other video says this.
- ❌ Open with "My name is Mohamed and I am a software engineer with X years of
  experience." Dead on arrival. Lead with what you build.
- ❌ Add music, captions, logos, transitions — or a VEED watermark. Just you, talking.

---

## 9. Before you upload — checklist

- [ ] Landscape, not portrait
- [ ] Recorded on the iPhone rear camera (direct, or via Continuity Camera)
- [ ] Mic is **not** BlackHole — check you can hear yourself in the take
- [ ] Face lit from the front, no window behind you
- [ ] Audio clean — listen back **on headphones** before you commit
- [ ] Not mirrored
- [ ] No watermark
- [ ] Under Upwork's max length
- [ ] You looked at the lens, not the screen
- [ ] You did **not** say the 80% number (see §2 — it's unverified)
- [ ] You said "I've **held** Top Rated" — past tense, never present. No "zero hallucinations"
- [ ] Nothing in the background you'd be embarrassed by

---

## 10. Source of every claim

| Claim in script | Verified against |
|---|---|
| Answers only from company documents, cited | `Products/Agentech Assistant.md` — house phrasing |
| ~~80% of tier-one tickets deflected~~ | **CUT** — sales angle only, no measured data. See §2 |
| Runs on site + WhatsApp/Instagram/Messenger, one inbox, human takeover | `Products/Agentech Assistant.md` — live channels since 2026-07-23 |
| Held Top Rated (past tense) | `Sales/Upwork Daily Metrics.md` — "was Top Rated before the repositioning"; badge now Rising Talent |
| 100% Job Success | `Sales/Upwork Daily Metrics.md` (2026-08-26) |
| Every relationship > 3 months | Upwork: "100% of relationships >90 days" |
| Clients come back | `testimonials.json` — 2 of 4 clients rehired you |
| 10 markets, 4 continents | `profile.json.markets` — never "10 countries" |
| Owns delivery end to end | `profile.json.about` — "ownership-driven… manages feature delivery end-to-end"; former Tech Lead |
| Code & IP yours from day 1 | `profile.json.trustSignals` |
| Based in Cairo · 5+ years | Upwork profile; `docs/05_reposition_decision_record.md` hero proof |
| AI mentor platform for a client (unnamed) | `Projects/NovaMinda.md` — contracted, in progress. **Client is anonymous** per `Marketing/LinkedIn — NovaMind Series.md` ground rules — never say the name |
| Adding AI to existing software | `Sales/Upwork Daily Metrics.md` — your top listing: "AI features into your existing app/site" |
| Book a consultation | `Sales/Upwork Daily Metrics.md` — "Development & IT Consultation" listing exists |
