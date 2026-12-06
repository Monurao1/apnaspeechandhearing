# Content spec: Apna Speech & Hearing (read fully before writing)

Every page is scored by `node src/audit.mjs` and must reach **100/100**. The site build reads these JSON files.

## Clinic facts you may use (the ONLY clinic facts allowed)
- Name: Apna Speech & Hearing Clinic, Narnaul. Audiologist: **Pankaj Choudhary**.
- Address: Opposite Krishna Dental Hospital, Gali No. 5, Keshav Nagar, Singhana Road, Canal Colony, Narnaul, Haryana 123001.
- Phone/WhatsApp: 91459 07500 (write it as "91459 07500").
- Services: hearing test (PTA, speech audiometry, impedance/tympanometry), hearing aids (BTE, RIC, ITE/ITC, CIC/IIC, rechargeable, Bluetooth), speech therapy, tinnitus management, child hearing test, hearing aid repair/service (all major brands).
- Approach: the audiologist tests personally; results explained in Hindi or English; hearing aid trial before buying; options across budgets; follow-up fine-tuning; WhatsApp support between visits; patients travelling from far get test + counselling + trial planned in one visit (call ahead). Medical problems (infection, sudden loss) are referred to an ENT doctor.
- Brands: "leading international brands such as Signia, Phonak, Oticon, ReSound, Widex, Starkey and Unitron" (availability varies).
- Timings: say "call or WhatsApp to confirm timings". Do not state hours.

## BANNED (any of these scores 0 on "facts")
- Years of experience, patient/customer counts ("trusted by 1000+", "hundreds of families"), ratings/stars/reviews/testimonials.
- "best", "#1", "number one", "top", "leading clinic" as a claim about this clinic.
- Any ₹/Rs/INR price. Free tests, discounts, home visits, insurance, ECHS/CGHS/ADIP empanelment, government schemes handled by the clinic.
- Invented local facts. Every town fact (roads, bus/train links, industries, landmarks, hospitals, demographics) must be something you **checked with WebSearch**. If you cannot verify a fact, leave it out. Do not give populations unless sourced, and do not give exact bus or train times.
- Medical promises such as "cure" or "restore hearing 100%".

## Uniqueness (most important)
Other writers are working on sibling pages at the same time. Your page must share **less than 30% of its 3-word phrases** with any sibling.
- Do not use stock sentences such as "A qualified audiologist tests you personally", "Hearing aids from leading brands" or "Call before you leave so we can reserve your slot" more than once, and reword them every time.
- Build each page around what is **specific to that town**: how people there travel to Narnaul (road, Haryana Roadways/RSRTC bus, train where one exists), local work and noise exposure (farming, industry, mining, army/ex-servicemen, trucking), the age profile, schools, the language mix (Haryanvi, Ahirwati, Shekhawati, Mewati), and nearby villages.
- Vary the H2 headings. Do not reuse the same H2 set across your cities.

## City JSON → `content/cities/<slug>.json`
```json
{
  "slug": "mahendragarh",
  "title": "45–58 chars. Must contain the town name + 'Hearing Aid'. Example: 'Hearing Aid Clinic near Mahendragarh | Hearing Test'",
  "description": "120–158 chars. Town name, the distance to Narnaul, 1 benefit, and '91459 07500'.",
  "h1": "Must contain the town name and 'Hearing'. Be honest: the clinic is in Narnaul, so say 'for <Town>' or 'near <Town>', not 'in <Town>'.",
  "answer": "40–65 words. A direct answer to: where can people from <Town> get a hearing test / hearing aid? Include km, travel time, audiologist name and the clinic location.",
  "hindiLine": "One natural Hindi line in Devanagari using words people search for (कान की मशीन, कान की जाँच, सुनने की मशीन).",
  "intro": ["2 paragraphs, 50–90 words each"],
  "sections": [
    { "h2": "...", "paras": ["..."], "bullets": ["optional"] }
  ],
  "travel": { "km": 25, "minutes": 35, "byRoad": "1–2 sentences, verified roads", "byBus": "verified or null", "byTrain": "verified or null", "tip": "a practical arrival tip" },
  "localAreas": ["6–12 real villages or localities around the town"],
  "faqs": [["question", "answer 30–70 words"]],
  "related": ["3 slugs from the city list below, nearest first"]
}
```
- 4–6 sections. Total words across all text fields: **750–1100**.
- 5–6 FAQs that are specific to the town. Do not use the same question wording across towns.
- Use the km/minutes given in your brief; you may say "about".

City slugs: mahendragarh, charkhi-dadri, rewari, ateli, nangal-chaudhary, kanina, nizampur, satnali, kosli, bawal, dharuhera, bhiwani, loharu, jhajjar, behror, kotputli, neemrana, mundawar, neem-ka-thana, singhana, khetri, buhana, chirawa, pilani, jhunjhunu.

## Service JSON → `content/services/<slug>.json`
Same shape as the city JSON, minus `travel`, `localAreas` and `hindiLine`, plus:
```json
{ "hi": "Hindi name", "short": "Menu label", "keywords": ["5–8 target phrases"], "steps": [["Step title", "1 sentence"]] }
```
- `title`: 45–60 chars and includes "Narnaul". `h1` includes "Narnaul".
- Total words: **1000–1500**. 6–8 FAQs. 5–7 sections that teach real, accurate audiology (degrees of hearing loss in dB HL, how a test works, how to adapt to hearing aids, and so on).
- `related`: 3 other service slugs (hearing-test, hearing-aids, speech-therapy, tinnitus-treatment, child-hearing-test, hearing-aid-repair).

## Validate before finishing
```
node -e "const j=require('./content/cities/<slug>.json');console.log(JSON.stringify(j).split(/\s+/).length)"
```
The file must be valid JSON, UTF-8, with no trailing commas.
