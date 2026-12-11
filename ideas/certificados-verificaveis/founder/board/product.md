# Product lens

Score: 5/10 | Vote: FUND IF

## What is strong

- The expiry reminder is a real product moment. The student gets a message weeks before the certificate lapses, with a link to the next recycling class. It turns a document nobody opens again into a recurring touchpoint, and it is tied to a concrete regulatory fact (NR training validity, DC-3 renewals).
- The student never creates an account. The recipient's experience is: receive a PDF, scan a QR code, land on a public validation page. That is the simplest possible path for the person who matters to the issuer's reputation.
- The scope cuts are honest: no course-platform integrations, no free-form design editor, no ICP-Brasil signature. Each cut removes a seam and keeps the three-week MVP plausible.
- The audience is concrete (training companies doing NR courses in Brazil, DC-3 in Mexico), and the format being right out of the box (NR-01, DC-3) is a visible craft detail, not a feature list item.

## What would kill it (the top 3, most dangerous first)

1. **The one thing is not one thing.** The pitch bundles batch PDF generation, a validation page, QR, an "Add to LinkedIn" button, and expiry reminders with a recycling link. The brief does not say which one the business must do brilliantly. If it is "certificates that are valid and renew", the LinkedIn button and the event-pack variant are noise. If it is "batch PDF from CSV", it is a commodity that Canva and Google Slides already cover for free. The pitch does not fit in one sentence yet.
2. **The first five minutes are unspecified, and the CSV is the seam.** The issuer uploads a CSV and gets a batch. Nothing in the brief says what happens when columns are wrong, names have accents, dates are in two formats, or the template does not match the issuer's course. With no free-form editor, the issuer cannot make the certificate look like theirs, and a training company that has used its own layout for years may reject the output on sight. Whether the template is good enough to replace what they have is the central taste question and it is open.
3. **The reminder loop depends on data the product does not own.** The student does not create an account, so the product knows an email address only because the issuer put it in the CSV. The "link to the next recycling class" requires the issuer to maintain class dates and links after the sale. If the issuer does not, the reminder goes out empty or never goes out, and the cunha (the differentiator) fails silently. The handoff between issuer, product, and student is where the experience breaks, and the brief does not describe who keeps the next-class data current.

## The questions I would ask the founder

- In one sentence, with no "and", what does the product do? Which of the five features would you delete first?
- Describe the issuer's first session from signup to a downloaded batch. How many minutes, and what is the first certificate they see?
- How does the issuer enter the next recycling class, and what happens to a reminder when no class exists?
- What does a validation page show when a certificate is revoked, expired, or mistyped? Is that page something an employer or auditor would trust?
- Has any training company looked at a sample output in the NR-01 or DC-3 format and said it could replace what they use today? How many were shown, and what did they say? (No number in the brief.)
- Is the "Add to LinkedIn" button used by NR or DC-3 students at all, or is it carried over from the course-creator use case?
- Where does the event-pack variant (one-off, above US$ 30) fit? It is a different buyer and a different experience from the recurring issuer.

## If FUND IF: the conditions

- Name the one thing in one sentence, and cut or defer everything outside it from the MVP. My suggestion is to keep the NR/DC-3 format, the validation page, and the expiry reminder, and push LinkedIn and event packs out of the first release.
- Show a real sample certificate in the NR-01 and DC-3 formats to at least a handful of target issuers before building, and record whether they would switch. The count is an open number, not something the brief gives.
- Specify the CSV import experience end to end, including error handling, before writing code. A bad import is the first thing every issuer will see.
- Define who owns the next-class data and what the reminder does when it is missing. If the answer is "the issuer, manually", say how the product nudges them to keep it current.
- Spell out the validation page states (valid, expired, revoked, not found) as a designed screen, since it is the public face of every issuer's credibility.
