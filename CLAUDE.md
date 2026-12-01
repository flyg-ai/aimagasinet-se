# aimagasinet.se — projektinstruktioner

## Kvalitetscheck INNAN publicering/push (obligatoriskt, varje gång)

Innan `published_at` sätts live eller något pushas: gå igenom nedan explicit, inte "det såg bra ut i förbifarten".
Standarden ska vara hög varje gång — inte bara när något känns riskabelt.

1. **Ordräkning**: features/listor/guider ≥1500 ord (strippa HTML, räkna ord). Vanliga nyhetsposter (`type='post'`,
   dagsaktuellt) kan vara kortare — jämför mot etablerad praxis, inte floor-regeln.
2. **Ingen källhedging** i brödtext: "enligt guider", "flera källor", "ej bekräftat", "inte bekräftat" etc. Skriv
   fakta rakt, släpp det som inte går att verifiera istället för att hedga.
3. **Inga templaterade avslut**: ingen rubrik typ "Vår bedömning", "Sammanfattning", "Slutsats". Variera hur
   artiklar avslutas.
4. **Featured image satt** (`featured_image` + `og_image`), rätt bild för rätt artikel — kolla visuellt, lita
   inte på filnamn.
5. **Interna länkar**: max 1 länk per målsida per artikel. Två länkar bredvid varandra i samma mening/stycke är
   dålig UX — bryt isär till separata korta stycken, naturligt i flödet.
6. **Källänkar till externa sajter** (t.ex. crithit.se): ska vara en riktig käll-hänvisning till vad källan
   faktiskt skriver/skrev — inte en generisk CTA-mening typ "kolla in X för mer". Om osäker på vad källan säger,
   verifiera (webfetch) innan citering. Varje gång en källa nämns med namn i brödtexten ("enligt TechCrunch",
   "Google beskriver i ett blogginlägg") ska det vara en riktig länk (nofollow är ok), aldrig bara ren text.
   Grepa `<a href="http` i content_mdx innan publicering — 0 träffar trots namngivna källor är en bugg.
7. **SEO-fält**: `seo_title` eget kort fält (~50 tecken), aldrig bara satt till hela artikel-titeln.
8. **Faktakoll**: aldrig fabricera. Verifiera mot primärkälla/leverantörens egen sajt innan publicering.
9. **Ton**: läs igenom hela texten och fråga — låter det här som aimagasinet, eller som generisk
   AI-floskeltext? Stryk floskler, variera meningsbyggnad, undvik att varje artikel följer exakt samma mall.
   Behåll den rösten vi redan etablerat i tidigare publicerade artiklar — inte en generisk "AI-assistant-ton".
10. **Revalidate** efter varje DB-ändring av publicerat innehåll: `POST /api/revalidate/?key=<token>&path=<path>`.

Review-steg (från tidigare regel, gäller fortfarande): visa alltid en sammanfattning för godkännande innan
`published_at` sätts live för en batch, även om allt ovan är grönt.

## GitHub-konto vid push

`flyg-ai` (se globala CLAUDE.md för övriga projekt-konton).
