# Product lens

Score: 6/10 | Vote: FUND IF

## What is strong

- The pitch fits in one sentence: upload a CSV, get every DC-3 for a course, and get the DC-4 file for the annual SIRCE bulk upload. There is one job and a clear start and end.
- The brief already cuts hard: no SIRCE integration, no free design editor, no expiry alerts at launch. Those are the right cuts for a 15-day MVP.
- The wedge is concrete. The brief says generic certificate tools do not ship the DC-3 model or the DC-4 file, so the product's craft is correctness against an official format, not visual polish.
- The student never creates an account. The person who receives the certificate has one step (open the link or scan the QR), which keeps the end of the experience simple.
- The buyer's moment is easy to picture: a course just ended, there are 20 names in a spreadsheet, and the constancias are due now. That is a short, repeatable, batch-shaped experience.

## What would kill it (the top 3, most dangerous first)

1. **The DC-4 file is the whole product, and the brief gives no proof it is accepted.** If SIRCE rejects the exported file, or the layout changes, the buyer loses the one thing they paid for and has no fallback inside the product. A subscription product whose core output is tested only against a spec is fragile. The brief does not say anyone has loaded a generated file into SIRCE.
2. **The experience is handed off at the seam that matters most.** The product stops at "export a file"; the buyer then logs into a government system and uploads it by hand. Any error there (rejection, a field the CSV did not capture, a name or CURP mismatch) shows up outside the product, and the buyer blames the product. The brief does not say how the app checks the CSV before export or how it explains a rejection.
3. **Free substitutes make the first five minutes decide everything.** The brief lists the official DC-3 PDF, Canva, PROCADIST and spreadsheets as free options. For a trainer with one course a month, the batch pain may be too small to justify a US$ 19 monthly subscription. The product has to feel clearly faster than filling a form and clearly safer than a spreadsheet on the first batch, or the buyer leaves after one use. The brief gives no evidence that the batch is large or frequent enough for the target buyer.

## The questions I would ask the founder

- Has a DC-4 file produced by this app, or by a hand-built prototype, been loaded into SIRCE and accepted? If not, who can you ask to try one before you build more?
- Walk me through the first five minutes: what does the buyer see after pasting a CSV with one bad row (missing field, wrong format)? What exactly does the app say and do?
- What fields does a DC-3 and a DC-4 need that a trainer will not have in a clean CSV, and how does the product collect them without turning into a long form?
- What is the one sentence on the landing page, and does it name the DC-4 file or only "certificates"? If it only says certificates, you look like the generic tools.
- What does the public QR validation page show, and who is its audience (the student, an inspector, an employer)? What would make it trusted rather than decorative?
- After the first batch, what brings the buyer back next month? Is it the second course, the annual DC-4 export, or a stored list of past trainings?
- What would you cut if the 15 days run to 25?

## If FUND IF: the conditions

- Before the build is finished, one real DC-4 file made by the product is accepted by SIRCE, confirmed by a real trainer or RH contact. Record the result.
- The CSV step validates every row before generating anything, and each error says which row and which field is wrong, in plain Spanish.
- The product tells the buyer, step by step, how to upload the DC-4 file to SIRCE (a short in-app guide), so the manual seam does not feel abandoned.
- Launch with the landing page and first screen built around the single outcome ("tus DC-3 y tu archivo DC-4 en minutos"), not around general certificates.
- A first-use test with at least a few real capacitadores or RH users on a real batch, watched end to end, with the time and the points where they got stuck written down before pricing is locked.
