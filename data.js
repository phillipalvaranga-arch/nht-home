/* My NHT Home - facts, sources and checklists. Every number here has a source id (S..) listed in SOURCES.
   Researched December 4, 2026. NHT rules change with each budget - always confirm with NHT. */
(function (w) {
'use strict';
var CHECKED = 'December 4, 2026';

var SOURCES = {
 S1:{t:'NHT - Loan Limits',u:'https://www.nht.gov.jm/loan-limits',d:'Page says "Updated July 2025"'},
 S2:{t:'NHT - Loans (overview: up to 40 years, 100% financing, co-applicants, rate bands)',u:'https://www.nht.gov.jm/loans',d:'Checked '+CHECKED},
 S3:{t:'NHT - Home Buyer Loans (who can apply, Open Market, scheme loans)',u:'https://www.nht.gov.jm/buy-loans',d:'Checked '+CHECKED},
 S4:{t:'NHT - Home Builder Loans (Build on Own Land, Buy Land & Build)',u:'https://www.nht.gov.jm/build-loans',d:'Checked '+CHECKED},
 S5:{t:'NHT - Checklist for all loan types (PDF)',u:'https://www.nht.gov.jm/sites/default/files/2026-03/Checklist%20%28for%20all%20loan%20types%29%20-%20Revised%20March%202026.pdf',d:'Revised March 2026'},
 S6:{t:'NHT - Voluntary Contribution (for Jamaicans living abroad)',u:'https://www.nht.gov.jm/voluntary-contribution',d:'Checked '+CHECKED},
 S7:{t:'NHT - Contributions FAQ (voluntary contributors: 104 weeks, JMD-only mortgages)',u:'https://www.nht.gov.jm/faq/contributions',d:'Wording seen in NHT\'s search listing; the page showed "not found" when opened '+CHECKED},
 S8:{t:'NHT - Refunds',u:'https://www.nht.gov.jm/refunds',d:'Page says refunds for 2018 and earlier available from January 1, 2026'},
 S9:{t:'NHT - Special Refunds',u:'https://www.nht.gov.jm/special-refunds',d:'Checked '+CHECKED},
 S10:{t:'NHT - Loan Payments',u:'https://www.nht.gov.jm/loan-payments',d:'Checked '+CHECKED},
 S11:{t:'NHT - Online Credit Card Policy Statement (Visa, Mastercard, NCB KeyCard; no debit online)',u:'https://www.nht.gov.jm/credit-card-policy',d:'Wording seen in NHT\'s search listing; the page would not load for me '+CHECKED},
 S12:{t:'NHT - Contact (offices, hours, overseas customer care)',u:'https://www.nht.gov.jm/contact',d:'Checked '+CHECKED},
 S13:{t:'NHT - Eligibility Letter',u:'https://www.nht.gov.jm/eligibility-letter',d:'Checked '+CHECKED},
 S14:{t:'NHT - External Financing Mortgage Programme (EFMP)',u:'https://www.nht.gov.jm/efmp',d:'Checked '+CHECKED},
 S15:{t:'NHT - Links (current EFMP partner list)',u:'https://www.nht.gov.jm/links',d:'Checked '+CHECKED},
 S16:{t:'NHT - Housing Schemes',u:'https://www.nht.gov.jm/housing-schemes',d:'Checked '+CHECKED},
 S17:{t:'NHT press release - New Loan Limits Take Effect June 16',u:'https://www.nht.gov.jm/news-article/nht-new-loan-limits-take-effect-june-16',d:'June 16, 2025'},
 S18:{t:'Office of the Prime Minister - Government Expands NHT Benefits',u:'https://opm.gov.jm/government-expands-nht-benefits-to-increase-homeownership-and-financial-relief-for-jamaicans/',d:'March 24, 2025'},
 S19:{t:'JIS - NHT Reduces Deposit Requirement on Open Market Loans (also service charge)',u:'https://jis.gov.jm/nht-reduces-deposit-requirement-on-open-market-loans-for-contributors-earning-less-than-30000-weekly/',d:'March 21, 2025'},
 S20:{t:'JIS - NHT Reduces Service Charge for New Mortgagors',u:'https://jis.gov.jm/nht-reduces-service-charge-for-new-mortgagors/',d:'July 10, 2025'},
 S21:{t:'NHT press release - New NHT Policies Take Effect Today',u:'https://www.nht.gov.jm/news-article/new-nht-policies-take-effect-today-press-release',d:'July 1, 2026'},
 S22:{t:'NHT - FAQs on policies effective July 1, 2023 (income bands) (PDF)',u:'https://www.nht.gov.jm/sites/default/files/2023-07/FAQs%20New%20Policies%20July%202023%20Web.pdf',d:'July 6, 2023'},
 S23:{t:'NHT - Handy Hints on How to Find and Buy a House (PDF)',u:'https://www.nht.gov.jm/sites/default/files/documents/Home%20Buyers%20Guide%20Brochure%20September%202023.pdf',d:'September 2023 (older - some figures have since changed)'},
 S24:{t:'NHT - A Guide to Managing Your NHT Loan (PDF): "up to 40 years or age 70"',u:'https://www.nht.gov.jm/sites/default/files/documents/Managing%20your%20NHT%20Loan%20e-Brochure%20Nov%202022.pdf',d:'September 2022'},
 S25:{t:'Jamaica Gleaner - NHT to offer 40-year mortgages (up to age 70)',u:'https://old.jamaica-gleaner.com/gleaner/20090724/business/business1.html',d:'July 24, 2009'},
 S26:{t:'Jamaica Homes - The Real Cost of Buying Property in Jamaica in 2026',u:'https://news.jamaica-homes.com/article/cost-of-buying-property-jamaica-2026-fees-taxes-closing-costs/',d:'July 28, 2026 (private publisher, not a government source)'},
 S27:{t:'Tax Administration Jamaica - Stamp Duty and Transfer Tax (transfer tax is borne by the vendor)',u:'https://www.jamaicatax.gov.jm/stamp_duty_and_transfer_tax',d:'Checked '+CHECKED},
 S28:{t:'Jamaica Observer - "Forex: $159.12 to one US dollar"',u:'https://www.jamaicaobserver.com/2026/12/03/forex-159-12-one-us-dollar/',d:'December 3, 2026'},
 S29:{t:'Jamaica Observer - NHT refund hurdle cleared (refunds to overseas contributors)',u:'https://www.jamaicaobserver.com/2026/10/11/nht-refund-hurdle-cleared/',d:'October 11, 2026'},
 S30:{t:'Jamaica Gleaner - Oran Hall: Voluntary contributions to NHT and NIS',u:'https://past.jamaica-gleaner.com/article/business/20241103/oran-hall-voluntary-contributions-nht-and-nis',d:'November 3, 2024'},
 S31:{t:'Jamaica Observer - NHT replies to more FAQs (co-applicants, selection points, deferred mortgage)',u:'https://www.jamaicaobserver.com/2025/10/05/nht-replies-faqs/',d:'October 5, 2025'},
 S32:{t:'Jamaica Homes - Financing a Home in Jamaica 2026: NHT Loans & Mortgage Rates',u:'https://news.jamaica-homes.com/article/financing-a-home-in-jamaica-2026-nht-and-mortgages/',d:'July 31, 2026, updated September 6, 2026 (private publisher)'},
 S33:{t:'NHT - Home page (upcoming schemes, Hurricane Melissa relief)',u:'https://www.nht.gov.jm/',d:'Checked '+CHECKED},
 S34:{t:'JMMB Jamaica - Loans overview (NHT term: 40 years or to age 70)',u:'https://jm.jmmb.com/loans-overview',d:'Checked '+CHECKED},
 S35:{t:'NHT - Documents and Forms (official forms and checklists)',u:'https://www.nht.gov.jm/documents-and-forms',d:'Checked '+CHECKED}
};

/* Rate bands: weekly income in JMD, interest rate. Source S22 (effective July 1, 2023) + S2. */
var BANDS = [
 {min:0,max:30000.99,rate:0,label:'Minimum wage to J$30,000.99 a week'},
 {min:30001,max:42000.99,rate:2,label:'J$30,001 to J$42,000.99 a week'},
 {min:42001,max:100000.99,rate:4,label:'J$42,001 to J$100,000.99 a week'},
 {min:100001,max:1e12,rate:5,label:'J$100,001 and above a week'}
];

/* Loan limits in JMD (S1, S17). key: [one applicant, two co-applicants, three co-applicants] */
var LIMITS = {
 open:{name:'Open Market (buy a house or lot from a private seller)',lim:[9e6,17e6,23e6],special:{price:14e6,single:12e6},fin:95,src:['S1','S17']},
 lot:{name:'House Lot (buy land)',lim:[5e6,7e6,10.5e6],fin:95,src:['S1','S17']},
 bol:{name:'Build on Own Land',lim:[11e6,17e6,23e6],fin:100,src:['S1','S17','S4']},
 imp:{name:'Home Improvement',lim:[5e6,10e6,10e6],fin:100,src:['S1']},
 scheme:{name:'NHT Scheme house (buy from an NHT development)',lim:[17e6,17e6,17e6],fin:100,src:['S1','S3']}
};

var LOAN_TYPES = [
 {n:'Open Market Loan',w:'Buy a house or land from a private developer or an individual seller.',l:'J$9M one applicant; J$12M one applicant if the unit costs J$14M or less; J$17M two co-applicants; J$23M three co-applicants.',s:['S1','S3','S17']},
 {n:'House Lot Loan',w:'Buy a residential lot to build on later.',l:'J$5M one; J$7M two; J$10.5M three.',s:['S1','S17']},
 {n:'Build on Own Land (BOL)',w:'Build on land you own (not bought with an NHT loan) or have legal authority to build on.',l:'J$11M one; J$17M two; J$23M three.',s:['S1','S4']},
 {n:'Buy Land & Build',w:'Use up to J$5M of your entitlement to buy land, then borrow the rest to build.',l:'Total stays within the Build on Own Land limit.',s:['S4']},
 {n:'Construction Funds',w:'Money to build after a House Lot loan.',l:'The non-homeowner ceiling minus what you already took for the lot.',s:['S1']},
 {n:'Home Improvement Loan',w:'Repair or improve a home you own. NHT says you need no earlier NHT loan, or one at least 5 years ago.',l:'J$5M one; J$10M with a co-applicant.',s:['S1','S2']},
 {n:'Home Plus Loan',w:'Second home if you bought your first with NHT more than 5 years ago and are now a non-homeowner.',l:'J$5M one; J$10M with a co-applicant.',s:['S1','S3']},
 {n:'NHT Scheme House / Serviced Lot',w:'Units and lots in NHT developments. Online applications only, picked by points.',l:'100% financing, up to J$17M per property, subject to affordability.',s:['S1','S3','S16']},
 {n:'Joint (co-applicant) mortgage',w:'NHT does not sell this as a separate loan. It is how you apply: any two contributors may co-apply; three family members with established kinship ties may co-apply for a unit with at least two bedrooms. One interest rate is set from the average of everyone\'s income.',l:'Open Market J$17M for two.',s:['S2','S22','S31']},
 {n:'Family mortgage',w:'NHT has no separate "family mortgage". The three-family-member co-application above is the closest. Parent Assist lets a parent (up to age 70) help one child. Ask NHT if you want anything beyond that.',l:'See co-applicants.',s:['S3','S31']},
 {n:'Other',w:'Build 9 cluster land (up to J$5M each), Team Builder, Smart Energy Loan (J$2.5M), Solar Water Heater (J$250,000), Home Grant (up to J$3.5M, lowest income band only), Microfinance.',l:'See NHT Loan Limits page.',s:['S1','S2','S4']}
];

/* Eligibility questions. kind: 'all' or 'vol'. */
var ELIG = [
 {id:'age',q:'Are you between 18 and 70 years old?',h:'NHT says Home Buyer and Home Builder applicants must be 18 to 70. NHT\'s March 2026 checklist says 18 to 65, with conditions between 65 and 70.',s:['S3','S4','S5'],fix:'Ask NHT about conditions for ages 65 to 70.'},
 {id:'contrib',q:'Are you a current NHT contributor (employed or self-employed in Jamaica, or registered as an overseas voluntary contributor)?',h:'Living in the US, you would register as a voluntary contributor and pay 3% of gross earnings monthly. You need a Permanent Resident Card, passport or work permit from another country, plus a pay slip, employment letter or tax return.',s:['S6','S7'],fix:'Apply to become a voluntary contributor (NHT Voluntary Contributor\'s Application Form), then pay every month.'},
 {id:'weeks',q:'Do you meet the contribution history rule for your type?',h:'Employed or self-employed: at least 52 weekly contributions, 13 of them in the last 26 weeks. Overseas voluntary contributor: at least 104 weeks, 52 of them paid immediately before you apply.',s:['S3','S5','S7','S30'],fix:'Keep paying monthly until you reach the weeks NHT requires. Check your record on NHT Online or with NHT.'},
 {id:'uptodate',q:'Are your contributions up to date, with nothing owing?',h:'NHT\'s 2023 guide says you must satisfactorily account for contributions due in the last three years. Voluntary contributors with arrears have them taken out of mortgage payments.',s:['S23','S7'],fix:'Ask NHT\'s Compliance Department to confirm your contributions are current.'},
 {id:'noloan',q:'Have you never received an NHT loan before?',h:'Home Buyer and Home Builder loans are for people who never had an NHT loan (conditions apply). Other loans exist for earlier borrowers.',s:['S3','S4'],fix:'If you had an NHT loan before, ask NHT which loan (such as Home Plus) fits.'},
 {id:'nohome',q:'Are you a non-homeowner? (Think about every home you own, including any in the US.)',h:'NHT\'s published rule says "non-homeowner (conditions apply)". It does not say whether a home outside Jamaica counts. That is a gap: ask NHT directly.',s:['S3','S4'],fix:'Ask NHT in writing whether a home owned abroad affects your eligibility.'},
 {id:'wage',q:'Do you earn at least the Jamaican minimum wage?',h:'NHT requires earnings of at least the minimum wage set by Jamaican law. NHT says voluntary contributors state income in the currency they earn it in.',s:['S5','S6'],fix:'Ask NHT how your US income is converted for the minimum wage test.'},
 {id:'spouse',q:'Does Furna also meet the rules above (if she will co-apply)?',h:'Co-applicants each need to qualify. NHT sets one interest rate from the average of both incomes, and everyone on the title attends the interview.',s:['S2','S5','S22'],fix:'Check Furna\'s contribution record with NHT before you apply together.'}
];

/* Roadmap */
var ROADMAP = [
 {ph:'1. Get ready',steps:[
  {id:'r-vol',t:'Register as an overseas voluntary contributor if not already. Prepare proof of residency (Permanent Resident Card, passport or work permit) and proof of income (pay slip, employment letter or latest tax return).',s:['S6']},
  {id:'r-weeks',t:'Keep paying 3% of gross earnings every month. Voluntary contributors need 104 weeks, 52 of them paid just before applying. Payments are due by the last day of the month and must be in by the 15th of the next month.',s:['S6','S7']},
  {id:'r-furna',t:'Check Furna\'s contribution record and status. Decide if she will co-apply (one rate from the average of both incomes).',s:['S2','S22']},
  {id:'r-elig',t:'Request an eligibility letter. NHT says voluntary contributors and co-applicants should request it at the nearest NHT office. The letter shows your loan amount, term and interest rate.',s:['S13']},
  {id:'r-call',t:'Call NHT Customer Care Overseas (US 305-675-4284 or toll-free 1-800-858-3219) and ask: does a home I own abroad count, and how is my US income used for my rate band?',s:['S12']},
  {id:'r-debts',t:'Pay down debts so your income covers the payment more easily (use the debt tracker in Master Plan).',s:[]}
 ]},
 {ph:'2. Build the money',steps:[
  {id:'m-deposit',t:'Save the deposit: at least 5% of the price goes to the seller\'s attorney. NHT lends at most 95% on open market purchases.',s:['S5','S19']},
  {id:'m-closing',t:'Save closing costs: attorney, valuation, surveyor, registration, stamp duty and the NHT service charge. Ask a Jamaican attorney for a written estimate.',s:['S23','S26']},
  {id:'m-crtd',t:'Ask NHT if you can use contributions not yet due for refund toward the deposit (Contribution Refund Towards Deposit, up to 6 years of contributions) and if overseas voluntary contributors qualify.',s:['S3']},
  {id:'m-efmp',t:'Pick a lender. NHT says people earning more than J$30,000.99 a week must apply through an EFMP partner. JMMB Bank is on NHT\'s partner list. Ask about pre-qualification and their timelines.',s:['S14','S15']}
 ]},
 {ph:'3. Find the home',steps:[
  {id:'f-area',t:'Choose the parish and neighborhood. Visit at different times of day if you can.',s:['S23']},
  {id:'f-pros',t:'Hire your own attorney. Line up a commissioned land surveyor and a certified valuator (their reports must be less than 1 year old).',s:['S23','S5']},
  {id:'f-agree',t:'Negotiate and sign a sale agreement of at least 90 days, with at least 60 days left when you apply. Pay the deposit (at least 5%) to the seller\'s attorney.',s:['S5']},
  {id:'f-title',t:'Make sure the seller has a registered title and the legal right to sell.',s:['S23']}
 ]},
 {ph:'4. Apply and close',steps:[
  {id:'a-docs',t:'Gather every document on the Documents page for both of you.',s:['S5']},
  {id:'a-interview',t:'Attend the loan interview. Everyone on the title must attend. If an applicant living abroad cannot attend, NHT asks for a recorded Power of Attorney. Ask NHT how this works for you.',s:['S5']},
  {id:'a-commit',t:'Receive the letter of commitment (NHT says same day for loans it processes itself).',s:['S23']},
  {id:'a-legal',t:'Legal process. NHT\'s published timeline: letter of undertaking within 10 working days, seller\'s attorney sends documents (up to 120 days), NHT lodges transfer and mortgage registration (10 to 20 days), NHT pays the seller\'s attorney (5 days). Lender timelines may differ.',s:['S23']},
  {id:'a-pay',t:'Set up how you will pay NHT each month: payment is due on the 1st and late fees start after the 15th. Online accepts credit cards only; branches accept credit and debit.',s:['S10','S11']},
  {id:'a-insure',t:'Confirm life and peril insurance (included in the NHT payment). Keep your NHT contributions up to date after the loan.',s:['S10','S7']}
 ]}
];

/* Documents. who: 'both' = one checkbox per person, 'one' = shared. No ID numbers are ever stored. */
var DOCS = [
 {g:'For each of you',items:[
  {id:'d-nis',t:'NIS card'},
  {id:'d-trn',t:'TRN card, TAJ letter or Jamaican driver\'s licence (required even for people living overseas). Do not type the number into this app.'},
  {id:'d-age',t:'Proof of age: certified copy of the new birth certificate'},
  {id:'d-id',t:'National ID card, or two other valid IDs (one government-issued): driver\'s licence, passport, voter\'s card'},
  {id:'d-photo',t:'One current passport-sized photograph'},
  {id:'d-marr',t:'Certified marriage certificate (and any divorce or deed poll documents that apply)'},
  {id:'d-vol',t:'Overseas voluntary contributor: proof you registered (Permanent Resident Card, passport or work permit copy) and proof of income (latest pay slip, employment letter or tax return)'},
  {id:'d-comp',t:'Contact NHT Compliance Department to confirm voluntary contributions are current'},
  {id:'d-forms',t:'NHT forms signed (Loan Application, Statutory Declaration of Property, Electronic Banking Data Application), witnessed by a Justice of the Peace or Notary where required'}
 ],who:true},
 {g:'For the property (shared)',items:[
  {id:'p-sale',t:'Signed sale agreement (at least 90 days long, at least 60 days left)'},
  {id:'p-dep',t:'Deposit receipt (at least 5% paid to the seller\'s attorney)'},
  {id:'p-title',t:'Copy of the registered title'},
  {id:'p-tax',t:'Certificate of payment of property taxes'},
  {id:'p-water',t:'Water bill for the property'},
  {id:'p-peril',t:'Peril insurance certificate from strata or housing corporation (if applicable)'},
  {id:'p-survey',t:'Surveyor\'s ID report from a commissioned land surveyor (under 1 year old)'},
  {id:'p-val',t:'Valuation report from a certified valuator, with photo and replacement cost (under 1 year old)'},
  {id:'p-struct',t:'Structural engineer\'s report (if any part of the house is 50 years or older, or has cracks or termites)'},
  {id:'p-strata',t:'Letter from strata or housing cooperative about maintenance fees (if applicable)'},
  {id:'p-vend',t:'Statement of account from the seller\'s attorney'},
  {id:'p-commit',t:'Letter of commitment from your other lender (if borrowing more than NHT gives)'},
  {id:'p-hoa',t:'Letter from Housing Agency of Jamaica allowing sale (only if it holds a mortgage on the unit)'},
  {id:'p-poa',t:'Recorded Power of Attorney, if an applicant living abroad cannot attend the interview (ask NHT about the medical report wording on its checklist)'}
 ],who:false}
];

var SCHEMES = [
 {n:'The Villages of Colbeck Castle, Phases 3 and 4',p:'St. Catherine',d:'785 serviced lots and units. Completion date listed: May 2027.'},
 {n:'Non-such',p:'St. Mary',d:'40 two-bedroom units. Completion date listed: February 2027.'},
 {n:'Sevens',p:'Clarendon',d:'800 one- and two-bedroom units. Completion date listed: March 2029.'},
 {n:'Hellshire 5',p:'St. Catherine',d:'150 one- and two-bedroom units. Completion date listed: October 2029.'}
];

var SITES = [
 {n:'NHT private treaty and auction lists',u:'https://www.nht.gov.jm/nht-private-treaty',d:'Houses NHT is selling after loan defaults. Official list.'},
 {n:'Jamaica Homes',u:'https://www.jamaica-homes.com',d:'Property search site for homes in Jamaica.'},
 {n:'Realtor.com - Jamaica',u:'https://www.realtor.com/international/jm/',d:'International listings for Jamaica.'},
 {n:'Realtors Association of Jamaica',u:'https://www.rajonline.com',d:'Find member realtors and listings.'},
 {n:'Real Estate Board (Jamaica)',u:'https://www.reb.gov.jm',d:'Check that a dealer or salesperson is licensed.'},
 {n:'National Land Agency',u:'https://www.nla.gov.jm',d:'Titles and land records (your attorney does title searches).'},
 {n:'Tax Administration Jamaica',u:'https://www.jamaicatax.gov.jm',d:'Stamp duty, transfer tax and property tax information.'}
];

var PARISHES = ['Kingston','St. Andrew','St. Catherine','Clarendon','Manchester','St. Elizabeth','Westmoreland','Hanover','St. James','Trelawny','St. Ann','St. Mary','Portland','St. Thomas'];

var LAUNCH = [
 {n:'NHT website',u:'https://www.nht.gov.jm/',k:'primary'},
 {n:'NHT Online (sign in on NHT\'s site)',u:'https://online.nht.gov.jm/Account/Login?ReturnUrl=/',k:'primary'},
 {n:'Register for NHT Online',u:'https://online.nht.gov.jm/',k:''},
 {n:'Eligibility letter info',u:'https://www.nht.gov.jm/eligibility-letter',k:''},
 {n:'Loans',u:'https://www.nht.gov.jm/loans',k:''},
 {n:'Loan limits',u:'https://www.nht.gov.jm/loan-limits',k:''},
 {n:'Housing schemes',u:'https://www.nht.gov.jm/housing-schemes',k:''},
 {n:'Refunds / refund status',u:'https://www.nht.gov.jm/refunds',k:''},
 {n:'Voluntary contributors',u:'https://www.nht.gov.jm/voluntary-contribution',k:''},
 {n:'Documents and forms',u:'https://www.nht.gov.jm/documents-and-forms',k:''},
 {n:'Contact NHT',u:'https://www.nht.gov.jm/contact',k:''},
 {n:'JMMB Jamaica',u:'https://jm.jmmb.com',k:''}
];

/* Official overseas contact lines from NHT Contact page (S12). */
var CONTACTS = {
 overseas:[
  {l:'Customer Care Overseas - USA',v:'305-675-4284',tel:'+13056754284'},
  {l:'Customer Care Overseas - USA/Canada toll-free',v:'1-800-858-3219',tel:'+18008583219'},
  {l:'Customer Care Overseas - UK toll-free',v:'+44-203-514-8816',tel:'+442035148816'},
  {l:'Customer Care Overseas - Jamaica',v:'876-754-7086',tel:'+18767547086'}
 ],
 home:[
  {l:'Head office, 4 Park Boulevard, Kingston 5',v:'876-929-6500-9 or 876-960-4010-23',tel:'+18769296500'},
  {l:'Toll-free in Jamaica (1-888-CALL-NHT)',v:'1-888-225-5648',tel:'+18882255648'}
 ],
 hours:'Kingston & St. Andrew, St. Catherine, St. James: Mon-Thu 7:30am-4:00pm, Fri 7:30am-3:00pm. Other parishes: Mon-Thu 9:00am-4:00pm, Fri 9:00am-3:00pm. Customer Contact Centre: Mon-Fri 7:30am-4:00pm (Jamaica time).',
 email:'wecare@nht.gov.jm'
};

w.NHTData = {CHECKED:CHECKED,SOURCES:SOURCES,BANDS:BANDS,LIMITS:LIMITS,LOAN_TYPES:LOAN_TYPES,ELIG:ELIG,ROADMAP:ROADMAP,DOCS:DOCS,SCHEMES:SCHEMES,SITES:SITES,PARISHES:PARISHES,LAUNCH:LAUNCH,CONTACTS:CONTACTS};
})(window);
