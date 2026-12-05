/* Basalt Criminal Defense · EXAMPLE data (team and articles).
   Names, bar numbers and education are fictitious. Articles are general information and do not replace advice on a specific case.
   Area keys match the practice-area file names (e.g. 'jury-trials' -> jury-trials.html). */
window.BASALTO = {
  areas: {
    'arrest-first-appearance': 'Arrest & first appearance',
    'investigations': 'Investigations & grand jury',
    'search-and-seizure': 'Search & seizure',
    'jury-trials': 'Jury trials',
    'sentencing-post-conviction': 'Sentencing & post-conviction',
    'white-collar': 'White-collar crime'
  },

  equipe: [
    { id: 'daniel-hayes', nome: 'Daniel R. Hayes', ini: 'DH', cargo: 'Partner', oab: 'State Bar #000101 (example)',
      areas: ['jury-trials', 'arrest-first-appearance', 'investigations'],
      formacao: ['J.D. (example law school)', 'B.A. in Political Science (example university)'],
      idiomas: 'English, Spanish', foto: 'https://images.unsplash.com/photo-1585821065139-0b7e243489ad?auto=format&fit=crop&w=1600&q=75',
      bio: ['Has practiced criminal defense since law school, with a focus on jury trials and representation during investigations.', 'Leads the firm’s on-call team and the review of its most complex filings.'] },
    { id: 'claire-whitman', nome: 'Claire M. Whitman', ini: 'CW', cargo: 'Partner', oab: 'State Bar #000102 (example)',
      areas: ['white-collar', 'investigations', 'search-and-seizure'],
      formacao: ['J.D. (example law school)', 'LL.M. in Corporate and Financial Crime (example)'],
      idiomas: 'English, French', foto: 'https://images.unsplash.com/photo-1787001251133-adef19b741bc?auto=format&fit=crop&w=1100&q=75',
      bio: ['Heads the white-collar practice and preventive counsel for companies, boards and executives.', 'Handles investigations involving accounting, tax and corporate records, working alongside forensic experts.'] },
    { id: 'marcus-bell', nome: 'Marcus T. Bell', ini: 'MB', cargo: 'Attorney', oab: 'State Bar #000103 (example)',
      areas: ['sentencing-post-conviction', 'arrest-first-appearance'],
      formacao: ['J.D. (example law school)', 'Certificate in Sentencing and Corrections Law (example)'],
      idiomas: 'English', foto: 'https://images.unsplash.com/photo-1772920908209-9429cbc4d96a?auto=format&fit=crop&w=1600&q=75',
      bio: ['Handles sentencing, post-conviction requests and communication with families while a sentence is being served.', 'Is part of the on-call rotation for arrests and first appearances.'] },
    { id: 'nora-ellison', nome: 'Nora J. Ellison', ini: 'NE', cargo: 'Attorney', oab: 'State Bar #000104 (example)',
      areas: ['jury-trials', 'investigations'],
      formacao: ['J.D. (example law school)', 'Certificate in Trial Advocacy (example)'],
      idiomas: 'English, Portuguese', foto: 'https://images.unsplash.com/photo-1600856506316-db98a9808c8f?auto=format&fit=crop&w=1600&q=75',
      bio: ['Prepares jury trial cases, from analysis of the evidence to proposed jury instructions.', 'Attends witness interviews and client interviews during investigations.'] },
    { id: 'owen-pryor', nome: 'Owen K. Pryor', ini: 'OP', cargo: 'Associate', oab: 'State Bar #000105 (example)',
      areas: ['search-and-seizure', 'white-collar'],
      formacao: ['J.D. (example law school)', 'Certificate in Digital Evidence and Privacy Law (example)'],
      idiomas: 'English, German', foto: 'https://images.unsplash.com/photo-1732408078193-e6a38af7ecca?auto=format&fit=crop&w=1600&q=75',
      bio: ['Focuses on chain-of-custody issues, forensic analysis of electronic devices and the limits of search warrants.', 'Supports the white-collar practice in reviewing seized documents.'] }
  ],

  artigos: [
    { id: 'first-appearance', cat: 'Arrest', area: 'arrest-first-appearance',
      titulo: 'The first appearance: what happens after an arrest',
      resumo: 'What the law provides for bringing an arrested person before a judge, and what decisions can be made at that hearing.',
      autor: 'daniel-hayes', data: '2026-10-21', min: 6, img: 'https://images.unsplash.com/photo-1531591022136-eb8b0da1e6d0?auto=format&fit=crop&w=1600&q=75',
      corpo: [
        ['p', 'When someone is arrested, the case enters a short and important stage. After booking, the person must be brought before a judge or magistrate without unnecessary delay. This first court hearing goes by different names depending on the jurisdiction: initial appearance, arraignment or bail hearing.'],
        ['h2', 'What the first appearance is'],
        ['p', 'It is the moment the person in custody first comes before a court. After a warrantless arrest, the Supreme Court has held that a judicial determination of probable cause should generally happen within 48 hours, and many states set their own deadlines for bringing the person before a judge.'],
        ['p', 'At this hearing the judge does not decide whether the person is guilty. The court informs the person of the charges and of their rights, addresses appointment of counsel and decides whether, and on what terms, the person will be released while the case proceeds.'],
        ['h2', 'What decisions are possible'],
        ['p', 'Depending on the jurisdiction, the court may release the person on their own recognizance, set bail, impose conditions such as reporting, travel limits or no-contact orders, or, in limited circumstances and after the required findings, order detention until trial.'],
        ['p', 'Which of these decisions is made depends on the specific circumstances, the information presented and the judge’s assessment. There is no predictable outcome in advance.'],
        ['h2', 'The role of the defense at this stage'],
        ['p', 'The defense speaks privately with the person in custody before the hearing, checks whether there were any irregularities in the arrest and gathers information that helps the court understand the person’s situation, such as residence, employment and family ties.'],
        ['p', 'Counsel also advises on the right to remain silent about the facts and makes sure nothing said at the hearing harms the defense.']
      ],
      refs: [['U.S. Constitution', 'Fourth, Fifth, Sixth and Eighth Amendments'], ['County of Riverside v. McLaughlin', '500 U.S. 44 (1991)'], ['Federal Rules of Criminal Procedure', 'Rule 5 (initial appearance)'], ['18 U.S.C. § 3142', 'release or detention pending trial (federal cases)']] },

    { id: 'right-to-remain-silent', cat: 'Rights', area: 'arrest-first-appearance',
      titulo: 'The right to remain silent: what the Fifth Amendment protects',
      resumo: 'Staying silent is a right, not a confession. Understand the scope of this protection at the police station and in court.',
      autor: 'nora-ellison', data: '2026-10-08', min: 5, img: 'https://images.unsplash.com/photo-1758520145147-c30bc656f314?auto=format&fit=crop&w=1600&q=75',
      corpo: [
        ['p', 'The Fifth Amendment provides that no person shall be compelled in any criminal case to be a witness against himself. That protection applies to anyone who is questioned by the government about facts that could incriminate them, whether or not they are under arrest.'],
        ['h2', 'Silence is not a confession'],
        ['p', 'A defendant’s decision not to testify at trial cannot be used as evidence of guilt, and prosecutors may not comment on it to the jury. Before custodial interrogation, police must give the warnings established in Miranda v. Arizona, including the right to remain silent and the right to a lawyer.'],
        ['h2', 'In practice'],
        ['p', 'The right is not always automatic: courts have held that, in some situations, a person must clearly say they are invoking it. Exercising the right does not mean refusing to give basic identifying information where the law requires it. It also does not prevent the person from speaking later, after talking to a lawyer and learning what the evidence shows.'],
        ['p', 'The decision whether to speak, and about what, is made case by case, with legal advice.'],
        ['h2', 'The right to a lawyer'],
        ['p', 'Once a person in custody asks for a lawyer, questioning must stop until counsel is present. Communications with that lawyer are protected by attorney-client privilege.']
      ],
      refs: [['U.S. Constitution', 'Fifth Amendment'], ['Miranda v. Arizona', '384 U.S. 436 (1966)'], ['Griffin v. California', '380 U.S. 609 (1965)'], ['Edwards v. Arizona', '451 U.S. 477 (1981)']] },

    { id: 'target-letters', cat: 'Investigations', area: 'investigations',
      titulo: 'Target letters and grand jury subpoenas: what they mean',
      resumo: 'What it means to be a witness, subject or target of an investigation, and why the response should be planned with counsel.',
      autor: 'claire-whitman', data: '2026-09-24', min: 7, img: 'https://images.unsplash.com/photo-1765969934461-2f945e5aacb8?auto=format&fit=crop&w=1600&q=75',
      corpo: [
        ['p', 'Receiving a subpoena or a letter from a prosecutor, or finding out that an investigation is under way, usually raises the same question: is it possible to know what is being examined?'],
        ['h2', 'Witness, subject or target'],
        ['p', 'Federal prosecutors commonly distinguish between a witness, a subject, whose conduct is within the scope of the investigation, and a target, a person they believe there is substantial evidence against. A target letter informs someone that they are in that last category. States use different practices.'],
        ['h2', 'What a grand jury does'],
        ['p', 'A grand jury hears evidence presented by prosecutors and decides whether there is probable cause to return an indictment. Its proceedings are secret, and it can issue subpoenas for documents and testimony. A witness cannot bring a lawyer into the grand jury room in most jurisdictions, but may step out to consult counsel.'],
        ['h2', 'Limits on what is disclosed'],
        ['p', 'Unlike a trial, an investigation does not give the defense a right to see the evidence. Counsel can, however, communicate with prosecutors, learn more about the scope of the inquiry and, in some cases, present information before a charging decision is made.'],
        ['h2', 'Why this matters'],
        ['p', 'Understanding your status helps you decide responsibly whether to give an interview, produce documents, assert the Fifth Amendment or negotiate the terms of any cooperation.']
      ],
      refs: [['U.S. Constitution', 'Fifth Amendment (grand jury clause)'], ['Federal Rules of Criminal Procedure', 'Rules 6 and 17'], ['Justice Manual', '§ 9-11.151 (advice of rights to targets and subjects, federal practice)']] },

    { id: 'search-warrants', cat: 'Search & seizure', area: 'search-and-seizure',
      titulo: 'Search warrants: requirements and limits',
      resumo: 'What a warrant must contain, what officers may search, and what happens to the property they seize.',
      autor: 'owen-pryor', data: '2026-09-10', min: 6, img: 'https://images.unsplash.com/photo-1787815992747-f2c8fc5a7fc6?auto=format&fit=crop&w=1600&q=75',
      corpo: [
        ['p', 'The Fourth Amendment protects the right of the people to be secure in their persons, houses, papers and effects against unreasonable searches and seizures. A warrant issued by a judge is the general rule for searching a home.'],
        ['h2', 'What the warrant must contain'],
        ['p', 'A warrant must be supported by probable cause, sworn to in an affidavit, and must particularly describe the place to be searched and the persons or things to be seized. General, open-ended warrants are not allowed.'],
        ['h2', 'How it must be executed'],
        ['p', 'Officers are generally expected to knock and announce their presence, to search only the places where the listed items could be found and, under many rules, to leave a copy of the warrant and a receipt for property taken. Some jurisdictions limit nighttime execution.'],
        ['h2', 'Seized property and data'],
        ['p', 'Documents, devices and other items taken must be listed in an inventory. For phones and computers, the Supreme Court has held that a warrant is generally required to search their contents, and how data is extracted and preserved matters for the reliability of the evidence.'],
        ['h2', 'After the search'],
        ['p', 'The defense can request the warrant and supporting affidavit, examine whether the search stayed within its scope and, where appropriate, move to suppress evidence or ask for the return of property. Each step depends on the facts of the case.']
      ],
      refs: [['U.S. Constitution', 'Fourth Amendment'], ['Federal Rules of Criminal Procedure', 'Rule 41'], ['Riley v. California', '573 U.S. 373 (2014)'], ['Mapp v. Ohio', '367 U.S. 643 (1961)']] },

    { id: 'jury-trial-stages', cat: 'Jury trials', area: 'jury-trials',
      titulo: 'Jury trials: the stages of a criminal trial',
      resumo: 'From charging to verdict, how a criminal case moves toward a trial by jury.',
      autor: 'daniel-hayes', data: '2026-08-27', min: 8, img: 'https://images.unsplash.com/photo-1684059830314-2ab744bff90e?auto=format&fit=crop&w=1600&q=75',
      corpo: [
        ['p', 'The Sixth Amendment guarantees the accused in serious criminal cases the right to a speedy and public trial by an impartial jury, and the Supreme Court has held that a jury verdict of guilt for a serious offense must be unanimous.'],
        ['h2', 'Before trial'],
        ['p', 'After charges are filed by indictment or information, the defense receives discovery, investigates independently and files pretrial motions, which may seek to suppress evidence, dismiss charges or limit what the jury hears. Many cases are resolved at this stage; others proceed to trial.'],
        ['h2', 'The trial'],
        ['p', 'Jurors are selected from the community, with both sides able to question them and challenge some of them. At trial the jury hears opening statements, the testimony of witnesses and their cross-examination, and closing arguments. The judge then instructs the jury on the law, and the jurors deliberate in private.'],
        ['h2', 'Preparation'],
        ['p', 'Preparation involves a full study of the record, analysis of forensic reports, the choice of witnesses and careful attention to the jury instructions. It is months of work, done with the client and, when they authorize it, with the family.']
      ],
      refs: [['U.S. Constitution', 'Sixth Amendment'], ['Ramos v. Louisiana', '590 U.S. 83 (2020)'], ['Federal Rules of Criminal Procedure', 'Rules 12, 16 and 23 to 31']] },

    { id: 'sentence-credits', cat: 'Sentencing', area: 'sentencing-post-conviction',
      titulo: 'Sentence credits and early release: how they generally work',
      resumo: 'Credit for time served, good-conduct and program credits, and why the calculation should be checked.',
      autor: 'marcus-bell', data: '2026-08-12', min: 7, img: 'https://images.unsplash.com/photo-1666118885048-4de397a7d196?auto=format&fit=crop&w=1600&q=75',
      corpo: [
        ['p', 'A prison sentence is rarely served exactly as pronounced. Depending on the jurisdiction, credits and supervised release can change when a person actually leaves custody.'],
        ['h2', 'Credit for time served'],
        ['p', 'Time spent in custody before sentencing is generally credited toward the sentence. Errors in start dates or in the time counted are not unusual, so the calculation should be checked against the records.'],
        ['h2', 'Good-conduct credits'],
        ['p', 'Many systems reduce time served for good behavior in custody. In the federal system, for example, up to 54 days per year of the sentence imposed can be earned, subject to the rules of the Bureau of Prisons.'],
        ['h2', 'Program and earned-time credits'],
        ['p', 'Some jurisdictions award additional credits for completing work, education or treatment programs. Eligibility often depends on the offense and on risk assessments, and the rules change over time.'],
        ['h2', 'Follow-up'],
        ['p', 'Checking the sentence calculation, gathering certificates and filing requests at the right moment are part of post-conviction work. Each request is decided by the competent authority according to the specific case.']
      ],
      refs: [['18 U.S.C. § 3585', 'calculation of a term of imprisonment and credit for prior custody'], ['18 U.S.C. § 3624(b)', 'credit toward service of sentence for satisfactory behavior'], ['18 U.S.C. § 3632', 'earned time credits (First Step Act)']] },

    { id: 'deferred-prosecution', cat: 'White-collar', area: 'white-collar',
      titulo: 'Deferred prosecution and non-prosecution agreements: the basics',
      resumo: 'What these agreements are, when prosecutors may offer them, and which conditions are commonly negotiated.',
      autor: 'claire-whitman', data: '2026-07-29', min: 6, img: 'https://images.unsplash.com/photo-1681676991412-0d3b062ac792?auto=format&fit=crop&w=1600&q=75',
      corpo: [
        ['p', 'In corporate and white-collar cases, prosecutors sometimes resolve investigations without a conviction through a deferred prosecution agreement (DPA) or a non-prosecution agreement (NPA).'],
        ['h2', 'How they differ'],
        ['p', 'Under a DPA, charges are filed but prosecution is deferred, and the charges are dismissed if the company meets its obligations over a set period. Under an NPA, no charges are filed at all, as long as the conditions are honored.'],
        ['h2', 'Common conditions'],
        ['p', 'Typical terms include an agreed statement of facts, payment of penalties or restitution, cooperation with the investigation, improvements to compliance programs and, in some cases, an independent monitor. Individuals may be prosecuted separately.'],
        ['h2', 'Careful evaluation'],
        ['p', 'Because these agreements usually involve admitting facts, the decision to accept one should only be made after understanding the investigation and the alternatives. For companies, the analysis also covers tax, regulatory and civil consequences.']
      ],
      refs: [['Justice Manual', '§ 9-28.000 (principles of federal prosecution of business organizations)'], ['18 U.S.C. § 3161(h)(2)', 'speedy trial exclusion for deferred prosecution'], ['State pretrial diversion statutes', 'vary by jurisdiction']] }
  ]
};
