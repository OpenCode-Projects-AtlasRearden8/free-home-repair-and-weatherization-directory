# Scam Warnings and Link Verification

The people who need home repair help are often the same people scammers target: older homeowners, veterans, and families under financial stress. The scam may arrive as a knock on the door after a storm, a phone call about a "government grant," a text offering to "update your deed," or a contractor who wants a large cash deposit and never returns.

This guide explains the warning signs, how to verify a contractor or program, what to do if you have already been contacted, and how to check that the links in this directory still point where they should.

## Why this need attracts fraud

Repair work is expensive, urgent, and hard to judge. A homeowner cannot easily tell whether a roof needs a full replacement or a patch, whether a furnace is safe, or whether a price is fair. Scammers use that uncertainty. They also know that government programs are confusing, so a confident stranger can sound official.

The best defense is simple: slow down, verify independently, and never sign or pay under pressure.

## Ten red flags

1. **They knock right after a storm.** A crew appears the day after wind or hail damage and offers a free inspection. Legitimate contractors rarely recruit door to door after a storm.
2. **They pressure you to sign today.** The price is only good for one day, or the crew is leaving town. Pressure is a sales tactic, not a discount.
3. **They want cash or a large deposit up front.** A common rule is no more than one-third down, with payments tied to completed stages. Cash, wire transfers, or most of the money before work starts is a serious warning.
4. **They offer to handle your insurance claim.** Only a licensed public adjuster or your own attorney should negotiate a claim for you. A roofer who asks you to sign a contingency contract or an assignment of benefits can take control of the claim and the payout.
5. **They are not licensed or insured.** Ask for the license number and a certificate of insurance, then verify both with the issuing office. A real contractor will not mind.
6. **They will not put it in writing.** You need a written scope of work, dates, payment schedule, warranty, and the contractor's legal name and address.
7. **They ask you to sign over your deed or a power of attorney.** No repair program or contractor needs your deed transferred to them. Never sign one for repair work.
8. **They charge a fee to apply for a government program.** LIHEAP, weatherization, Section 504, CDBG, VA grants, and 211 referrals do not require a paid application service.
9. **They promise a free roof and a lien you do not understand.** Some offers are high-interest loans secured by your home. Ask whether a lien will be recorded, who holds it, the interest rate, and what happens if you sell or miss a payment.
10. **They want your Social Security number by text or email.** Agencies may need an SSN, but they should collect it through a secure portal, a paper form, or a verified phone call. Do not text or email a full SSN.

## Verify a contractor

Before you sign:

- Ask for the contractor's legal business name, address, and license number.
- Verify the license with the state licensing board or local building department.
- Ask for a certificate of insurance and call the insurer to confirm the policy is active.
- Get two or three written estimates for any repair over a few hundred dollars.
- Read the contract for liens, cancellation rights, arbitration clauses, and the payment schedule.
- Ask whether the contractor will pull the required permits. A contractor who asks you to pull the permit as the homeowner may be avoiding inspection.
- Check reviews on more than one site, and look for complaints with the state attorney general and the Better Business Bureau.
- Ask for references from completed jobs similar to yours, and call them.
- Never pay the full price before the work is complete and inspected.

A written contract should include the scope of work, materials, start and finish dates, payment schedule, warranty, contractor contact information, and the process for changes. If a contractor will not sign a detailed contract, walk away.

## Verify a program

Government and nonprofit programs have official websites and phone numbers. Verify before you share documents.

- Look up the program on the agency's official website. For federal programs, prefer a `.gov` address.
- Call the state or local office using the number on the official site, not a number from a text or a flyer.
- Ask whether the program is open, what the current income limit is, and what documents are required.
- Ask whether the help is a grant, a loan, or a deferred loan, and whether a lien will be filed.
- Ask whether there is a fee. There should not be one to apply.
- Ask for the name of the person helping you and a direct phone number.
- Ask a HUD-approved housing counselor or legal aid office to review anything you do not understand.

## Protect your documents

- Keep originals in a folder at home. Send copies, not originals.
- Ask whether an agency can accept documents in person or through a secure portal.
- Redact information that is not needed, such as account numbers on a utility bill.
- Do not send a photo of your Social Security card to an unknown email address or text number.
- Do not give a contractor your bank account number, debit card, or online banking password.
- Keep a written log of who has your documents and when you sent them.

## If you have already been contacted or scammed

1. **Stop payments.** Call your bank or credit card company and ask to stop the payment or dispute the charge.
2. **Do not sign anything else.** Do not sign a release, a new contract, or a deed.
3. **Report the fraud.** File a report with the FTC at ReportFraud.ftc.gov and contact your state attorney general's consumer protection office.
4. **Call the police** if someone threatened you, took money by deception, or refuses to leave.
5. **Contact Adult Protective Services** if an older adult or a vulnerable adult is at risk.
6. **Tell your bank and a housing counselor.** A HUD-approved counselor can help you assess liens, foreclosure risks, and next steps.
7. **Keep every document.** Texts, voicemails, contracts, receipts, and photos are evidence.

If a contractor has already started work and the quality is unsafe, contact your local building department and code enforcement. Do not pay more money to get them to finish.

## Check the links in this directory

This directory is a static site with text and local files. It does not track you, require an account, or send your information anywhere. The program links point to official federal, state, or nonprofit websites. Those websites change, move pages, and retire programs.

Maintainers can run the link checker after any edit:

```bash
npm run verify:links
```

The offline check confirms that every local link in the generated site points to a real file and that every external address is a valid URL. It does not use the network, so it is safe to run on a plane or in an offline environment.

To check the external websites as well:

```bash
npm run verify:links:online
```

The online check sends a request to each external address and reports pages that return an error. Some sites block automated requests even when the page works in a browser. Treat an online failure as a prompt to check by hand, not as proof that the program is gone.

After a manual check, update the `lastVerified` date in `data/programs.mjs` and rebuild the site:

```bash
npm run build
npm test
```

## A ten-minute verification checklist

Before you sign a repair contract or share documents with a program:

- [ ] I found the program or contractor through an official website or a trusted local referral.
- [ ] I called the agency at a number from the official site, not from a text or flyer.
- [ ] The contractor's license number checks out with the state or local board.
- [ ] The contractor's insurance is active.
- [ ] I have a written scope of work and payment schedule.
- [ ] I know whether the help is a grant or a loan and whether a lien will be recorded.
- [ ] I did not pay a fee to apply for a government benefit.
- [ ] I did not sign over my deed or a power of attorney.
- [ ] I have copies of every document I submitted.
- [ ] I know how to appeal a denial or report a problem.

## A note on urgency

Scammers count on you being tired, cold, or frightened. If you are in immediate danger, call 911 first. If you are facing a shutoff or no heat, call 211 and ask for crisis assistance. If you are overwhelmed, ask a trusted family member, a librarian, a faith community, or a HUD-approved housing counselor to sit with you while you make the calls. You do not have to do this alone.

## Related guides

- [Start Here: Find the Right Home Repair or Energy Program](01-getting-started.md)
- [Weatherization and Energy Assistance in Plain English](02-weatherization-and-energy.md)
- [Repairs, Habitat, and Veteran Housing Aid](03-repairs-habitat-and-veterans.md)
- [Printable intake checklist](../site/checklist.html)
- [Quick scam warnings page](../site/scams.html)
