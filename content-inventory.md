# Content inventory: old KLG site

Phase 1 of [PLAN.md](PLAN.md). This lists every piece of copy on the old site (git tag `legacy-site`), page by page, marked **KEEP**, **REWRITE** or **DROP**. It follows the Content section and the Decisions log of the plan.

Copy marked KEEP or REWRITE is quoted in full here, so this file is the source of truth once the old components are gone.

**Legend:** ⚠️ = wording that could be flagged under the NY attorney-advertising rules (7.1 / 7.4). Each one has a suggested replacement, and the attorneys approve the final wording.

---

## Old site at a glance

| | |
| --- | --- |
| Framework | SvelteKit 2, Svelte 4, Tailwind 3 + Flowbite |
| Routes | `/`, `/about`, `/services`, `/e2`, `/l1`, `/ira`, `/zila`, `/contact`, `/resources` (empty), `/credits`, `/disclaimer`, `/immigration` (unlinked duplicate of `/e2`) |
| Images | `logo-no-background.svg/.png`, `logo-white.svg`, `ik_gray.png` + `zk_gray.png` (small grey portraits, about 16–20 KB, too low-res for the new design), `earth.png`, `plane.png` (stock), plus Svelte starter images |
| Form | web3forms with the placeholder key `YOUR_ACCESS_KEY_HERE`: **the form never worked** |

### Redirects needed at launch (old URL → new URL)

| Old | New |
| --- | --- |
| `/e2` | `/services/e2-treaty-investor` |
| `/l1` | `/services/l1-intracompany-transfer` |
| `/ira` | `/attorneys/ira-katz` |
| `/zila` | `/attorneys/zila-katz` |
| `/immigration` | `/services` |
| `/credits` | (drop; move the photo credits to the footer or the privacy page if those photos are reused) |

---

## Firm facts (used site-wide)

| Item | Value | Status |
| --- | --- | --- |
| Firm name | The Katz Law Group, P.C. | KEEP |
| Address | 75 South Broadway, White Plains, NY 10601 | KEEP |
| Phone | (212) 537-6714 | KEEP (decision: revisit later) |
| Email | info@thekatzlawgroup.com | KEEP |
| Attorney emails | zila@thekatzlawgroup.com, ira@thekatzlawgroup.com | KEEP (bio pages only) |
| Languages | Hebrew (both attorneys); Spanish and Hebrew (staff, per the About page) | KEEP. Confirm Spanish with the firm |
| Admissions | Zila: New York. Ira: Connecticut, Israel. "Various federal courts" (About page) | KEEP. Ask the firm which federal courts |
| Memberships | Zila: AILA | KEEP |
| Copyright line | "©2024 The Katz Law Group P.C., All rights reserved" | REWRITE: use the current year automatically |

---

## Homepage `/`

| Copy | Mark | Notes / replacement |
| --- | --- | --- |
| "Your Immigration Law Firm." | REWRITE | Generic. New hero headline per the plan, e.g. **"Over 20 years guiding families and businesses through U.S. immigration."** |
| "We handle a full range of US immigration law services." | REWRITE | Supporting line: **"Two attorneys, decades of experience, and every case handled personally."** |
| "Learn More" button | DROP | Replaced by **Book a consultation** plus the phone link |
| "Highlights" + three cards (Business immigration, L1, E-2) | REWRITE | Becomes the Practice areas grid (variants A/B) |
| "Experience Matters" | REWRITE | Becomes the proof strip |
| "Over 25 Years" | REWRITE | Decision: from the bio, **"25+ years in law"** / **"20+ years in immigration"** |
| "2000 Approvals and counting" | DROP for now | ⚠️ An unverified result claim. Re-add as "X+ cases handled" only if the firm can back it up |
| "Clients from all over the world" | REWRITE | Specific is better: "Clients from N countries". Ask the firm for N |
| 5-star rating widget (no source) | DROP | ⚠️ A rating with no source shouldn't be shown. Replace with the real Google rating plus a link |
| Earth image | DROP | Stock |

### Card copy (home)

- **Business immigration**: "We counsel human resource professionals and foreign workers on the requirements and steps for filing nonimmigrant visa petitions and employment-based immigrant ("green card") applications." → **KEEP**, shortened to two lines for the card: *"We help employers and workers with work visas and employment-based green cards."*
- **L-1**: "The L-1A visa is a nonimmigrant visa that allows multinational companies to transfer qualified executives and managers from offices outside the United States to a U.S.-based office." → **KEEP** (card: *"Transfer managers and executives from your company abroad to a U.S. office."*)
- **E-2**: "This visa is designed to promote foreign investment and facilitate the movement of individuals who contribute to the American economy." → **REWRITE** (card: *"Invest in and run a U.S. business. Available to Israeli citizens since 2019."*)

---

## About `/about`

| Copy | Mark | Notes / replacement |
| --- | --- | --- |
| "The Katz Law Group provides legal services to a variety of U.S. and Global corporate and individual clients, representing clients in the area of U.S. Immigration law." | REWRITE | Plain-English version: *"The Katz Law Group helps companies and individuals from around the world with U.S. immigration."* Add the founding year (ask the firm) |
| "We pride ourselves on giving first rate service, combining a broad range of local and international experience, at competitive prices, and with an emphasis on personal attention from senior attorneys." | REWRITE | ⚠️ "first rate" is puffery. → *"You work with a senior attorney from your first call to the final decision. We bring experience in both U.S. and Israeli law, and we tell you the fee up front."* (Confirm the fee wording with the firm's pricing approach) |
| "Our office has staff that speaks Spanish and Hebrew and are admitted to practice in New York, and Israel as well as various federal courts." | REWRITE | Grammar (staff aren't admitted; attorneys are). → *"We speak English and Hebrew [and Spanish]. Our attorneys are admitted in New York, Connecticut and Israel."* |
| "The attorneys at The Katz Law Group make every effort to provide each client with personal service during every step of their case. Our approach focuses on each client's background, needs, and goals, and we are committed to responding promptly to telephone calls; reporting on cases regularly, and informing clients of significant changes in the law in real time." | KEEP (tighten) | A strong fit for "Why a two-attorney firm". → *"We return calls promptly, update you on your case regularly, and tell you when a change in the law affects you."* |
| "We use cutting edge technology and efficient methods to provide service in a timely, client-oriented manner and in an ethical, friendly, and professional environment." | DROP | Vague filler |
| "Whether your issue involves an employment based matter, a family based matter, removal, a waiver or other immigration issue; work on every case in our office is always performed by experienced attorneys and not paralegals or legal assistants." | **KEEP** | The firm's core differentiator. Use it in the hero area and the value columns: **"Your case is handled by an attorney, never handed off to a paralegal."** (The firm must confirm this is literally true) |
| "Check out our full range of services" | REWRITE | → "See our practice areas" |

---

## Services `/services` (accordion)

### Immigration Practice

> The immigration department of the Katz Law Group specializes in U.S. immigration law, including employment-based immigration, family-based immigration and most temporary and permanent-type work visas. We are a dynamic and growing department in the law firm that provides quality and efficient service. We offer legal services to a variety of corporate and individual clients. Our diverse client-base includes cutting edge hi-tech as well as traditional "bricks and mortar" entities; large NASDAQ listed companies as well as start-up ventures and individual entrepreneurs and artisans.

**REWRITE.** ⚠️ "specializes in" (NY 7.4) → "practices U.S. immigration law". Drop "dynamic and growing", which is filler. **Keep the client-mix sentence**: it's specific and good for /startups (*"Our clients range from NASDAQ-listed tech companies and start-ups to family businesses and individual entrepreneurs."*).

> The attorneys in the Katz Law Group immigration department have a unique understanding of the importance that immigration laws play in international commerce and transnational transactions. We pride ourselves on giving first rate service, combining a broad range of legal experience, at competitive rates, and with an emphasis on personal attention from senior attorneys with many years of expertise in the field. The attorneys at Katz Law Group take personal pride in the quality of their work and attention to detail. Some of our specialized immigration services include:

**REWRITE.** ⚠️ "unique understanding", "first rate", "expertise", "specialized". → *"Immigration often decides whether a cross-border deal or expansion works. We have advised on it for more than 20 years. Our immigration services include:"*

**Service list: KEEP** (this is the source for the practice-area set):
- Employment-based nonimmigrant and immigrant visas
- Permanent residence and naturalization
- Consular processing issues
- Extraordinary ability visas and green cards ~~for top rated specialists~~ ⚠️ → "for people with extraordinary ability (O-1, EB-1)"
- ~~Specialized knowledge of~~ ⚠️ Employee relocation visas in mergers and acquisitions
- Asylum and removal cases
- Family-based immigration

### Employment Based Cases

> U.S. immigration law is consciously designed to serve the interests of both employers and workers. There are many avenues through which employers can petition for foreign-born employees. Our immigration laws protect U.S. workers by restricting employment-based immigration to persons whose skills and expertise are otherwise unavailable in the domestic workforce.
>
> A person seeking to permanently enter the U.S. workforce through employer sponsorship is not admissible unless the Department of Labor certifies that he or she will not displace nor adversely affect the wages and working conditions of U.S. workers who are similarly employed. The employer must file an application with DOL establishing that both of these criteria have been met.

**KEEP (simplify)** → becomes the intro of the PERM / employment green card page. It's above an 8th-grade reading level, so split it into short sentences and define "labor certification".

### L-1 / E-2 accordion items

Short versions of the /l1 and /e2 pages. **DROP** (duplicates).

### H, L, E Visas

> Non-immigrant work visas (H, L, O, P, Q) require a CIS-approved petition from a U.S. sponsor. Treaty-trader or treaty-investor visas (E1/E2) can be applied for directly by the individual as long as he or she is from a country with which the United States has a treaty.
>
> The most common work-related visas are H-1B Visas and L1 Visas. The H-1B is a way to bring foreign-born professionals to the United States for a period of up to six years. A sponsor is required and the employment may only start up when the new employee is in the United States. The L1- Visa is for people working for an employer abroad for one year in a related business entity in a manager, executive or specialized knowledge staff capacity, and who will come to the United States to continue providing services for his or her employer. O visas may be available for those with extraordinary ability in the sciences, arts, business or athletics and P visas may be available for athletes or entertainers.

**KEEP (split)** → source text for the H-1B, O-1 and "Which visa fits?" pages. "CIS" → "USCIS". The attorneys should check that the H-1B details are current (the 2025 H-1B fee and lottery rule changes).

### Employment Visas / Labor Certification

> Companies that need qualified workers, but are unable to find enough U.S. workers to fill those positions, can use the labor certification process to sponsor workers from other countries. In most cases, these workers have specific medical skills, technical ability and bilingual experience and work in occupations like engineering, medicine, teaching, computer science or research.
>
> It is critical that each application is meticulously prepared, all deadlines are met, all references are verified, data is exact and everything documented is in accordance with all current laws. The types of immigration law work employees and employers may require can include, but is not limited to:

**KEEP (simplify)** → the PERM page.

Category list, **KEEP** (fix the labels):
- PERM labor certification
- E-1 / E-2 treaty trader and investor visas
- EB-1: extraordinary ability, outstanding professor or researcher, multinational executive or manager (*the old site lists "National Interest Waiver" under EB-1. NIW is **EB-2**. Fix this*)
- EB-2: advanced degree or exceptional ability, including the National Interest Waiver
- EB-3: skilled worker or professional
- EB-4: other worker ⚠️ (*EB-4 is special immigrants, not "any other worker"; "other workers" is EB-3. Fix or drop*)
- EB-5: immigrant investor
- H-2A: seasonal agricultural workers
- H-2B: seasonal non-agricultural workers
- L-1: intracompany transferees

### Closing

> The Katz Law Group has years of experience in guiding both the individual petitioner and companies. Understanding both the short-term and long-term goals of the individual and the company allows us to properly plan and file the appropriate petition at the appropriate time. Each situation is unique and our lawyers customize solutions for each case.

**KEEP (tighten)** → *"We look at your short-term and long-term goals, then plan which petition to file and when."*

"Contact us, we want to help" → **REWRITE** to the standard CTA: "Book a consultation".

---

## E-2 page `/e2` (and the duplicate `/immigration`)

**KEEP**, migrated to `/services/e2-treaty-investor` and featured on /startups.

> The E-2 visa is a non-immigrant visa that allows foreign nationals from certain treaty countries to enter the United States for the purpose of investing a substantial amount of capital into a U.S. business and obtaining a non-immigrant visa that is renewable. This visa is designed to promote foreign investment and facilitate the movement of individuals who contribute to the American economy.

Eligibility list: **KEEP** (simplify sentences; fix the typo "contact **or** office" → "our office"):
- **Nationality:** a citizen of a country with a qualifying treaty with the U.S. (Israel qualifies since May 1, 2019; add this)
- **Substantial investment:** enough capital to make the business likely to succeed; more than enough to just make a living; a real business
- **Active management:** the investor develops and directs the business, usually with 50%+ ownership or operational control
- **Real, non-marginal business:** able to earn more than a minimal living for the investor and family
- **Source of funds:** prove the money came from a lawful source

> The Katz Law Group P.C. has had an incredible track record with E-2 petitions. We have handled petitions from all areas of the globe, all fields from brick-and-mortar businesses to hi-tech to public companies and for businesses that have the most complicated ownership structures.

**REWRITE.** ⚠️ "incredible track record" → *"We have filed E-2 cases for investors from around the world, for everything from family businesses to tech start-ups and public companies, including businesses with complex ownership structures."*

"Contact Us / We will guide you through the process." → **REWRITE** to the standard CTA.

---

## L-1A page `/l1`

**KEEP**, migrated to `/services/l1-intracompany-transfer` and featured on /startups.

Headline: "Enabling international companies to transfer executives for business expansion in the U.S." → **KEEP** (simplify: *"Move a manager or executive from your company abroad to your U.S. office."*)

Main list: **KEEP** (all accurate; tighten):
- For intracompany transferees in a managerial or executive role
- One continuous year with the company abroad in the last three years
- A parent, subsidiary, affiliate or branch relationship between the U.S. and foreign companies
- Up to 3 years at first, extendable in 2-year steps to a maximum of 7
- Spouse and unmarried children under 21 come on L-2
- Can lead to a green card through employer sponsorship (EB-1C: add the term)
- Work only for the sponsoring employer

**L-1A New Office** section: **KEEP.** It's very relevant to Israeli start-ups opening a U.S. entity. The old copy is two run-on list items; split it into clean bullets:
- For a company with no U.S. office yet (or one open for one year or less)
- The same one-in-three-years rule
- First approval for 1 year; then 2-year extensions up to 7 years
- The office must be actively doing business within a year; USCIS checks this at extension
- Must show physical premises and the ability to pay the salary
- L-2 for spouse and children

---

## Attorney bios `/zila`, `/ira` (also shown in popovers on /about)

### Zila Katz: KEEP (with compliance edits) → `/attorneys/zila-katz`

> Zila Katz is an attorney who was born and raised in New York City to immigrant parents. As head of the immigration department she has a special understanding of immigrants' needs. Ms. Katz has over 25 years of legal experience in various areas of law with the last twenty years devoted exclusively to the practice of immigration law.

**KEEP.** Soften "special understanding" → *"…to immigrant parents, so she knows firsthand what families go through."* **This is the source of the site's experience numbers** (decision log).

> Ms. Katz has a high success rate in obtaining countless business immigration visas and she has special expertise in achieving immigration visas for foreign nationals of extraordinary ability: artists, entertainers, technology, computer, athletes, scientists, entrepreneurs and educators.

**REWRITE.** ⚠️ "high success rate", "countless", "special expertise". → *"She has obtained business visas for hundreds of clients* [confirm the number or drop it] *and handles extraordinary-ability cases for artists, entertainers, athletes, scientists, technologists, entrepreneurs and educators."*

> With extensive experience in employment based nonimmigrant and immigrant visas, Ms. Katz provides answers for effective relocation plans and providing creative solutions for the legal transfer of employees abroad. She handles complex and awkward immigration dilemmas and resolves these issues, providing opportunities for individuals to realize their dream of residing and working in the US legally.

**REWRITE** (keep the meaning, plainer): *"She plans relocations for companies moving employees to the U.S. and works through difficult cases that other firms turn away* [confirm] *."* Drop "awkward".

> Ms. Katz has counseled numerous multi-national companies in all phases of their relocation process, including many publicly traded companies and their key personnel. Including among them, are CEOs, high net worth individuals and those with extraordinary ability.

**KEEP (tighten).**

- Education: Touro Jacob D. Fuchsberg Law Center (Dean's List); City University of New York, Queens College. **KEEP**
- Admissions: New York. **KEEP**. Add the year of admission (ask)
- Associations: American Immigration Lawyers Association. **KEEP**
- Languages: Hebrew. **KEEP**
- Title: "head of the immigration department". **REWRITE**: in a two-attorney firm, "founding partner" or similar (ask)

### Ira S. Katz: KEEP (with compliance edits) → `/attorneys/ira-katz`

> Mr. Katz represents international business clients based in Israel and other countries with matters including, immigration consequences of mergers and acquisitions and EB-5 investment green cards and other commercial and corporate matters.

**KEEP.** The anchor for /startups.

> Formerly, Mr. Katz was general counsel to a global hi-tech company, and before that, a senior attorney at an Israeli law firm representing primarily hi-tech NASDAQ and OTCBB listed companies in Israel and the U.S. Mr. Katz has also served as international counsel to an aviation company and as chief legal officer and a member of the board of an OTC medical/dental device manufacturer. He has represented government's in commercial transactions and commercial disputes.

**KEEP.** Fix "government's" → "governments". Drop "OTCBB" (the OTC Bulletin Board no longer exists): "NASDAQ- and OTC-listed".

> Mr. Katz's unique understanding of corporate, securities and immigration law has been used in assisting NASDAQ companies in structuring mergers & acquisitions and relocations from both a business and an immigration law perspective.

**REWRITE.** ⚠️ "unique" → *"Because he works in corporate, securities and immigration law, he helps NASDAQ companies plan mergers, acquisitions and relocations with both the business and the immigration side in view."*

- Education: Benjamin N. Cardozo School of Law; City University of New York, Queens College. **KEEP**
- Admissions: Connecticut; Israel. **KEEP**. Add years (ask). Note: not admitted in NY. Federal immigration practice is fine, but his bio should state his admissions clearly
- Languages: Hebrew. **KEEP**

### Portraits

`zk_gray.png`, `ik_gray.png`: **DROP for production** (too small and low-res). Use them as placeholders until the photo shoot.

---

## Contact `/contact`

| Copy | Mark | Notes |
| --- | --- | --- |
| "Contact Us." | REWRITE | → "Book a consultation" |
| "Sign up for our newsletter, or / Ask a question, / We're here to help." | DROP | There's no newsletter. Per the plan's privacy rules, the form asks for name, contact, preferred language and case type, with a warning not to send sensitive details |
| Call / Email / Mail blocks | KEEP | Phone, email, address (see Firm facts). Add hours and a map link (ask for hours) |
| web3forms form | DROP | Replaced by a SvelteKit form action, email delivery and Turnstile (phase 6) |

---

## Disclaimer `/disclaimer`

> Disclaimer: The information contained herein is intended to be general and should not be relied upon for any specific situation. Transmission of this information is not intended to create, and receipt does not constitute, an attorney-client relationship. Nothing on this or associated pages, documents, comments, responses, email, articles or other communications should be taken as legal advice for any individual case or situation. For legal advice, please consult an experienced attorney.

**KEEP** (sound). Add: **"Attorney Advertising"**, **"Prior results do not guarantee a similar outcome"** (required by NY Rule 7.1 wherever testimonials or past results appear), and a pointer to the privacy policy. Add a plain-English summary line for the footer: *"This site is general information, not legal advice. Contacting us does not create an attorney-client relationship."*

---

## Credits `/credits`

Photo credits for Pexels, Pixabay and Vecteezy images. Most aren't even used on the site. **DROP the page.** If any stock photo is reused, credit it in the privacy or legal page. "Svelte / Flowbite / Tailwind" credits: DROP.

## Resources `/resources`

Empty. **DROP** the old page; rebuilt as the blog of immigration updates (phase 5).

## Navbar / Footer

- Nav: Home, About, Services, Resources, "Contact Us". **REWRITE** per the plan: Services, About, Resources, Contact, plus the language switch (EN / עברית), the phone number and **Book a consultation**
- Brand text "The Katz Law Group": **KEEP**
- Footer: address, phone, email, About, Credits, Disclaimer links. **REWRITE** per plan section 10

---

## Gaps for the firm (in addition to the PLAN.md checklist)

1. **Founding year** of The Katz Law Group
2. **Year of bar admission**: Zila (NY), Ira (CT, Israel)
3. **Case count** (to replace "2,000 approvals") and **number of client countries**
4. Is it literally true that **no work is done by paralegals**? It's the strongest line on the site, so it has to be accurate
5. Does staff speak **Spanish** today? (Spanish site is parked, but the "languages" proof number depends on it)
6. Which **federal courts** the attorneys are admitted to
7. **Office hours**
8. Zila's and Ira's **titles** (founding partner, of counsel, etc.)
9. Confirm the **H-1B** details reflect 2025–2026 rule and fee changes before publishing
10. Which variant, **A (business-led)** or **B (family-led)**, after seeing both previews
