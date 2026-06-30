export const legalDictionary = {
  version: "1.0",
  name: "legal-dictionary",
  category: "legal",
  description:
    "Plain English legal and legal-adjacent terms for UK contracts, housing, courts, debt, consumer issues, and employment.",
  terms: [
    {
      term: "T&Cs",
      aliases: ["terms and conditions", "terms & conditions"],
      tiny: "the rules of the agreement",
      short:
        "The written rules, conditions, and obligations that apply when you use a service or sign an agreement.",
      replaceWith: "rules of the agreement",
      tags: ["legal", "consumer", "contracts"],
      contexts: ["legal", "consumer", "contracts"],
      priority: 10,
      ambiguous: false
    },
    {
      term: "breach",
      aliases: ["breach of contract", "in breach"],
      tiny: "breaking a legal rule or agreement",
      short: "A failure to do what a law, duty, or contract requires.",
      replaceWith: "breaking the agreement",
      tags: ["legal", "contracts", "courts"],
      contexts: ["legal", "contracts", "courts"],
      priority: 10,
      ambiguous: true
    },
    {
      term: "liability",
      aliases: ["liable", "legal liability"],
      tiny: "legal responsibility",
      short: "Being legally responsible for something, especially harm, loss, or payment.",
      replaceWith: "legal responsibility",
      tags: ["legal", "contracts", "claims"],
      contexts: ["legal", "contracts", "claims"],
      priority: 10,
      ambiguous: false
    },
    {
      term: "indemnity",
      aliases: ["indemnify", "indemnities"],
      tiny: "a promise to cover someone's loss or legal cost",
      short: "A legal promise to protect someone against certain losses, claims, or costs.",
      replaceWith: "promise to cover losses",
      tags: ["legal", "contracts"],
      contexts: ["legal", "contracts"],
      priority: 9,
      ambiguous: false
    },
    {
      term: "jurisdiction",
      aliases: [],
      tiny: "which court or legal system has authority",
      short: "The place or legal system that has the power to deal with a case or dispute.",
      replaceWith: "which legal system applies",
      tags: ["legal", "courts"],
      contexts: ["legal", "courts"],
      priority: 9,
      ambiguous: false
    },
    {
      term: "clause",
      aliases: ["contract clause"],
      tiny: "a specific section of a legal document",
      short: "A numbered or separate section in a contract or legal document.",
      replaceWith: "section of the document",
      tags: ["legal", "contracts"],
      contexts: ["legal", "contracts"],
      priority: 9,
      ambiguous: true
    },
    {
      term: "waive",
      aliases: ["waiver", "waived"],
      tiny: "to give up a right",
      short: "To give up a legal right or choose not to insist on it.",
      replaceWith: "give up the right",
      tags: ["legal", "contracts"],
      contexts: ["legal", "contracts"],
      priority: 8,
      ambiguous: false
    },
    {
      term: "terminate",
      aliases: ["termination", "terminated"],
      tiny: "to formally end an agreement",
      short: "To formally end a contract, arrangement, tenancy, or employment relationship.",
      replaceWith: "formally end the agreement",
      tags: ["legal", "contracts", "employment", "housing"],
      contexts: ["legal", "contracts", "employment", "housing"],
      priority: 9,
      ambiguous: true
    },
    {
      term: "notice period",
      aliases: ["period of notice"],
      tiny: "the warning time required before something ends",
      short: "The minimum time that must be given before ending a contract, tenancy, or job.",
      replaceWith: "required warning time",
      tags: ["legal", "employment", "housing"],
      contexts: ["legal", "employment", "housing"],
      priority: 9,
      ambiguous: false
    },
    {
      term: "eviction",
      aliases: ["evicted", "evict"],
      tiny: "being legally forced to leave a property",
      short: "The legal process of making a tenant leave a property.",
      replaceWith: "forced removal from the property",
      tags: ["legal", "housing", "tenancy"],
      contexts: ["legal", "housing", "tenancy"],
      priority: 10,
      ambiguous: false
    },
    {
      term: "arrears",
      aliases: ["rent arrears", "payment arrears"],
      tiny: "money that should already have been paid but has not been paid",
      short: "Overdue money, such as unpaid rent, bills, or other required payments.",
      replaceWith: "overdue payment",
      tags: ["legal", "housing", "debt"],
      contexts: ["legal", "housing", "debt"],
      priority: 10,
      ambiguous: false
    },
    {
      term: "possession order",
      aliases: [],
      tiny: "a court order allowing a landlord to take back a property",
      short: "A court order saying a landlord can regain possession of a property.",
      replaceWith: "court order to take back the property",
      tags: ["legal", "housing", "courts"],
      contexts: ["legal", "housing", "courts"],
      priority: 10,
      ambiguous: false
    },
    {
      term: "possession proceedings",
      aliases: [],
      tiny: "the court process for trying to recover a property",
      short: "The legal process where a landlord asks the court for possession of a property.",
      replaceWith: "court process to recover the property",
      tags: ["legal", "housing", "courts"],
      contexts: ["legal", "housing", "courts"],
      priority: 8,
      ambiguous: false
    },
    {
      term: "claimant",
      aliases: [],
      tiny: "the person bringing the legal claim",
      short: "The person or organisation starting a legal case or making a legal claim.",
      replaceWith: "person making the claim",
      tags: ["legal", "courts"],
      contexts: ["legal", "courts"],
      priority: 10,
      ambiguous: false
    },
    {
      term: "defendant",
      aliases: [],
      tiny: "the person the case is against",
      short:
        "The person or organisation responding to a legal claim or criminal accusation.",
      replaceWith: "person the case is against",
      tags: ["legal", "courts"],
      contexts: ["legal", "courts"],
      priority: 10,
      ambiguous: false
    },
    {
      term: "witness statement",
      aliases: [],
      tiny: "a written account of what someone says happened",
      short: "A written document setting out a person's evidence about events in a case.",
      replaceWith: "written account of events",
      tags: ["legal", "courts"],
      contexts: ["legal", "courts"],
      priority: 8,
      ambiguous: false
    },
    {
      term: "injunction",
      aliases: [],
      tiny: "a court order telling someone to do or stop doing something",
      short: "A court order requiring a person to do something or stop doing something.",
      replaceWith: "court order to stop or do something",
      tags: ["legal", "courts"],
      contexts: ["legal", "courts"],
      priority: 9,
      ambiguous: false
    },
    {
      term: "settlement",
      aliases: ["settle", "settled"],
      tiny: "an agreement to resolve a dispute",
      short: "An agreement reached to end a legal dispute without continuing the case.",
      replaceWith: "agreement to end the dispute",
      tags: ["legal", "courts", "claims"],
      contexts: ["legal", "courts", "claims"],
      priority: 8,
      ambiguous: true
    },
    {
      term: "without prejudice",
      aliases: [],
      tiny: "a negotiation statement that usually cannot be used as evidence later",
      short:
        "A phrase used in settlement discussions to help keep those discussions from being used against someone in court later.",
      replaceWith: "off-the-record settlement discussion",
      tags: ["legal", "courts", "negotiation"],
      contexts: ["legal", "courts", "negotiation"],
      priority: 9,
      ambiguous: false
    },
    {
      term: "consent order",
      aliases: [],
      tiny: "a court order based on an agreement between both sides",
      short: "A formal court order recording an agreement reached by the parties.",
      replaceWith: "court-approved agreement",
      tags: ["legal", "courts"],
      contexts: ["legal", "courts"],
      priority: 8,
      ambiguous: false
    },
    {
      term: "affidavit",
      aliases: [],
      tiny: "a written statement sworn to be true",
      short: "A written statement confirmed by oath or formal declaration for legal use.",
      replaceWith: "sworn written statement",
      tags: ["legal", "courts"],
      contexts: ["legal", "courts"],
      priority: 6,
      ambiguous: false
    },
    {
      term: "statutory declaration",
      aliases: [],
      tiny: "a formal written statement declared to be true",
      short: "A formal written statement that a person signs to confirm something is true.",
      replaceWith: "formal declared statement",
      tags: ["legal", "documents"],
      contexts: ["legal", "documents"],
      priority: 7,
      ambiguous: false
    },
    {
      term: "tenancy",
      aliases: ["tenancy agreement"],
      tiny: "the legal arrangement for renting a property",
      short: "The legal agreement allowing someone to rent and live in a property.",
      replaceWith: "rental agreement",
      tags: ["legal", "housing", "tenancy"],
      contexts: ["legal", "housing"],
      priority: 10,
      ambiguous: false
    },
    {
      term: "tenant",
      aliases: ["tenants"],
      tiny: "the person renting the property",
      short: "The person who rents and lives in a property under a tenancy agreement.",
      replaceWith: "person renting the property",
      tags: ["legal", "housing", "tenancy"],
      contexts: ["legal", "housing"],
      priority: 10,
      ambiguous: false
    },
    {
      term: "landlord",
      aliases: ["landlady", "landlords"],
      tiny: "the owner or provider of the rented property",
      short: "The person or organisation renting out the property to the tenant.",
      replaceWith: "person or company renting out the property",
      tags: ["legal", "housing", "tenancy"],
      contexts: ["legal", "housing"],
      priority: 10,
      ambiguous: false
    },
    {
      term: "deposit",
      aliases: ["tenancy deposit", "security deposit"],
      tiny: "money held as protection against damage or unpaid rent",
      short:
        "Money paid at the start of a tenancy and held in case of damage, missing items, or unpaid rent.",
      replaceWith: "money held as security",
      tags: ["legal", "housing", "tenancy"],
      contexts: ["legal", "housing"],
      priority: 8,
      ambiguous: true
    },
    {
      term: "guarantor",
      aliases: [],
      tiny: "someone who agrees to pay if the tenant does not",
      short:
        "A person who promises to cover rent or other obligations if the tenant fails to pay.",
      replaceWith: "backup payer",
      tags: ["legal", "housing", "contracts"],
      contexts: ["legal", "housing", "contracts"],
      priority: 8,
      ambiguous: false
    },
    {
      term: "forfeiture",
      aliases: [],
      tiny: "a landlord's right to end a tenancy or lease because of a breach",
      short:
        "A legal process where a landlord may end a lease because the tenant has broken an important term.",
      replaceWith: "ending a lease because of a serious breach",
      tags: ["legal", "housing", "property"],
      contexts: ["legal", "housing", "property"],
      priority: 6,
      ambiguous: false
    },
    {
      term: "repair covenant",
      aliases: ["covenant to repair"],
      tiny: "a contract promise about who must do repairs",
      short: "A promise in a tenancy or lease that says who is responsible for repairs.",
      replaceWith: "promise about repair duties",
      tags: ["legal", "housing", "contracts"],
      contexts: ["legal", "housing", "contracts"],
      priority: 6,
      ambiguous: false
    },
    {
      term: "small claim",
      aliases: ["small claims", "small claims track"],
      tiny: "a lower-value court case handled in a simpler way",
      short:
        "A court claim for a lower-value dispute, usually handled using a simpler procedure.",
      replaceWith: "lower-value court claim",
      tags: ["legal", "courts", "debt"],
      contexts: ["legal", "courts", "debt"],
      priority: 8,
      ambiguous: false
    },
    {
      term: "default judgment",
      aliases: [],
      tiny: "a court decision because the other side did not reply in time",
      short:
        "A court judgment given because one side did not respond to the claim properly or on time.",
      replaceWith: "automatic court decision after no reply",
      tags: ["legal", "courts", "debt"],
      contexts: ["legal", "courts", "debt"],
      priority: 8,
      ambiguous: false
    },
    {
      term: "judgment debt",
      aliases: [],
      tiny: "money the court has decided must be paid",
      short: "A debt confirmed by a court judgment that the losing side must pay.",
      replaceWith: "court-confirmed debt",
      tags: ["legal", "courts", "debt"],
      contexts: ["legal", "courts", "debt"],
      priority: 7,
      ambiguous: false
    },
    {
      term: "CCJ",
      aliases: ["county court judgment", "County Court Judgment"],
      tiny: "a county court order saying someone owes money",
      short: "A County Court judgment, often in a debt case, saying money is legally owed.",
      replaceWith: "county court debt judgment",
      tags: ["legal", "courts", "debt"],
      contexts: ["legal", "courts", "debt"],
      priority: 10,
      ambiguous: false
    },
    {
      term: "enforcement",
      aliases: ["enforce", "enforced"],
      tiny: "taking steps to make someone obey a court order or pay",
      short:
        "The legal process of making someone comply with a judgment, order, or debt decision.",
      replaceWith: "forcing compliance through legal steps",
      tags: ["legal", "courts", "debt"],
      contexts: ["legal", "courts", "debt"],
      priority: 8,
      ambiguous: false
    },
    {
      term: "warrant",
      aliases: ["warrant of control", "warrant of possession"],
      tiny: "a formal court authority allowing enforcement action",
      short:
        "A formal court authority allowing an enforcement step, such as seizing goods or recovering possession.",
      replaceWith: "formal court authority for enforcement",
      tags: ["legal", "courts", "enforcement"],
      contexts: ["legal", "courts", "enforcement"],
      priority: 7,
      ambiguous: true
    },
    {
      term: "bailiff",
      aliases: ["county court bailiff", "enforcement agent"],
      tiny: "person who carries out certain court enforcement actions",
      short:
        "A person authorised to carry out certain court enforcement actions, such as recovering goods or attending an eviction.",
      replaceWith: "court enforcement officer",
      tags: ["legal", "courts", "enforcement"],
      contexts: ["legal", "courts", "enforcement"],
      priority: 8,
      ambiguous: true
    },
    {
      term: "costs",
      aliases: ["legal costs", "costs order"],
      tiny: "money spent on the legal case",
      short: "The legal expenses of a case, which may include court fees and solicitor costs.",
      replaceWith: "legal expenses",
      tags: ["legal", "courts"],
      contexts: ["legal", "courts"],
      priority: 9,
      ambiguous: true
    },
    {
      term: "damages",
      aliases: [],
      tiny: "money claimed or awarded for harm or loss",
      short: "Money claimed or awarded as compensation for harm, loss, or injury.",
      replaceWith: "compensation money",
      tags: ["legal", "claims", "courts"],
      contexts: ["legal", "claims", "courts"],
      priority: 9,
      ambiguous: false
    },
    {
      term: "remedy",
      aliases: ["remedies"],
      tiny: "the legal solution or outcome the court can give",
      short:
        "The legal answer to a problem, such as compensation, an order, or cancellation of a contract.",
      replaceWith: "legal solution",
      tags: ["legal", "courts", "contracts"],
      contexts: ["legal", "courts", "contracts"],
      priority: 7,
      ambiguous: false
    },
    {
      term: "dispute",
      aliases: ["legal dispute"],
      tiny: "a legal disagreement",
      short: "A disagreement that may need negotiation, mediation, or a court decision.",
      replaceWith: "legal disagreement",
      tags: ["legal", "courts", "consumer"],
      contexts: ["legal", "courts", "consumer"],
      priority: 7,
      ambiguous: false
    },
    {
      term: "mediation",
      aliases: ["mediate", "mediated"],
      tiny: "trying to settle a dispute with the help of a neutral person",
      short:
        "A way of resolving a dispute by using an independent person to help both sides reach agreement.",
      replaceWith: "settlement help from a neutral person",
      tags: ["legal", "courts", "negotiation"],
      contexts: ["legal", "courts", "negotiation"],
      priority: 8,
      ambiguous: false
    },
    {
      term: "consumer rights",
      aliases: [],
      tiny: "legal protections for people buying goods or services",
      short:
        "The legal protections that apply when someone buys goods, services, or digital content.",
      replaceWith: "buyer protections",
      tags: ["legal", "consumer"],
      contexts: ["legal", "consumer"],
      priority: 8,
      ambiguous: false
    },
    {
      term: "misrepresentation",
      aliases: ["misrepresented"],
      tiny: "false or misleading statement that affected the agreement",
      short:
        "A false or misleading statement that persuaded someone to enter into an agreement.",
      replaceWith: "misleading statement before the agreement",
      tags: ["legal", "contracts", "consumer"],
      contexts: ["legal", "contracts", "consumer"],
      priority: 8,
      ambiguous: false
    },
    {
      term: "void",
      aliases: ["void contract"],
      tiny: "not legally valid",
      short: "Having no legal effect from the start.",
      replaceWith: "not legally valid",
      tags: ["legal", "contracts"],
      contexts: ["legal", "contracts"],
      priority: 8,
      ambiguous: true
    },
    {
      term: "voidable",
      aliases: [],
      tiny: "legally valid unless one side chooses to cancel it",
      short:
        "Legally effective for now, but capable of being cancelled by one side in certain circumstances.",
      replaceWith: "can be cancelled legally",
      tags: ["legal", "contracts"],
      contexts: ["legal", "contracts"],
      priority: 7,
      ambiguous: false
    },
    {
      term: "executed",
      aliases: ["executed agreement", "duly executed"],
      tiny: "properly signed and completed",
      short:
        "In legal documents, this usually means properly signed and formally completed, not carried out in the everyday sense.",
      replaceWith: "properly signed and completed",
      tags: ["legal", "documents", "contracts"],
      contexts: ["legal", "documents", "contracts"],
      priority: 8,
      ambiguous: true
    },
    {
      term: "counterparty",
      aliases: ["counterparties"],
      tiny: "the other person or organisation in the agreement",
      short: "The other side in a contract or financial arrangement.",
      replaceWith: "the other side of the agreement",
      tags: ["legal", "contracts"],
      contexts: ["legal", "contracts"],
      priority: 7,
      ambiguous: false
    },
    {
      term: "undertaking",
      aliases: ["undertakings"],
      tiny: "a formal promise, often with legal weight",
      short:
        "A formal promise, often given by a person or lawyer, that is expected to be honoured seriously.",
      replaceWith: "formal promise",
      tags: ["legal", "courts", "contracts"],
      contexts: ["legal", "courts", "contracts"],
      priority: 7,
      ambiguous: false
    },
    {
      term: "pre-action protocol",
      aliases: ["pre action protocol"],
      tiny: "the steps parties are expected to take before starting court proceedings",
      short:
        "Rules and expected steps that parties should follow before taking a dispute to court.",
      replaceWith: "pre-court procedure rules",
      tags: ["legal", "courts"],
      contexts: ["legal", "courts"],
      priority: 8,
      ambiguous: false
    }
  ]
};
