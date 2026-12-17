export const CONTACT_EMAIL = 'help@idh-index.org'

export const LEGAL_LAST_UPDATED = 'December 16, 2026'

export type LegalSection = {
  id?: string
  heading?: string
  blocks: (string | string[])[]
}

export const privacyPolicySections: LegalSection[] = [
  {
    blocks: [
      'Tel Aviv University (lead institution), together with The Hebrew University of Jerusalem, Bar-Ilan University, University of Haifa, Ben-Gurion University of the Negev, The Open University of Israel, and the National Library of Israel (collectively, “DARIAH-IL”, the “Operators” or “we”) operate the website https://idh-index.org/ (“IDHI”).',
      'IDHI serves as the Israeli Digital Humanities Index, providing a shared gateway to digital humanities research, resources, and expertise across Israel. The platform documents projects, publications, datasets, digital tools, repositories, research centers, events, educational programs, people, organizations, and other digital humanities resources in a single searchable repository (the “Index”).',
      'We respect individuals’ privacy and are committed to protecting the Personal Information that we collect and hold in connection with IDHI.',
      'This Privacy Policy explains what information we collect, how we collect and use it, with whom we may share it, how long we retain it, and the rights available to individuals in relation to their Personal Information.',
      'In connection with your visit to IDHI and/or as part of your contact with DARIAH-IL in connection with IDHI, including as an approved contributor, you agree that we will collect, store, and use information about you in the manner described in this Privacy Policy. If you do not agree to the terms of this Privacy Policy, you are not authorized to access and/or use IDHI and/or the information, content, or services offered therein.',
      'Terms that are not defined in this Privacy Policy will have the meanings attributed to them in the Protection of Privacy Law, 1981 (the “Protection of Privacy Law”).',
      'The Operators are the joint Data Controllers of the database and the Personal Information included in it. Contact details are provided in the section “Data Subject Rights” below.',
    ],
  },
  {
    heading: 'What Personal Information do we collect?',
    blocks: [
      'Depending on how you use IDHI, we process the following Personal Information:',
      [
        'Public records: We collect professional records about individuals, from publicly available sources, such as names, affiliations, research interests, public identifiers and links to public profiles. Such records are uploaded to the Index by the Operators’ approved contributors.',
        'Contributor accounts: If you are an approved contributor to IDHI, we store your email address, your account permissions and, if you choose to use them, passkey credentials, so that you can sign in and edit IDHI.',
      ],
      'We also record and store edit history of records together with the account that made them and the time they were made, to maintain the quality and accountability of the Index.',
      [
        'Technical data: our hosting infrastructure receives technical information such as IP addresses and request details when pages are loaded. This information is used only to deliver the service and protect it against abuse and is not used to identify or track visitors to IDHI.',
        'Contact details and communications: When you use IDHI, we may collect and process Personal Information about you or third parties that you provide to us as part of contacting or reaching out to DARIAH-IL, including your name, phone number, email, and any identifying information or other Personal Information you choose to share with DARIAH-IL.',
      ],
      'No Personal Information is required by law to be provided to DARIAH-IL and any personal information provided is made at the person’s own free will and consent, however, without providing the Personal Information, DARIAH-IL may not be able to offer its services and/or may not be able to respond as required to a request and/or to contact an individual, and/or to approve a person as a contributor to the Index.',
      'Without prejudice to the foregoing, if anyone provides Personal Information about any third parties, they agree that they have all the consents required from those third parties to provide their details and Personal Information about them to DARIAH-IL for the purposes and uses as detailed in this Privacy Policy, if and as required by applicable law, and they will be solely responsible in this regard.',
    ],
  },
  {
    heading: 'How we use Personal Information',
    blocks: [
      'We use Personal Information for the following purposes:',
      [
        'To make digital humanities work in Israel discoverable and to connect people, institutions and resources. Public records are openly available through the Index and the API, and may be shared with partner research infrastructures, such as the SSH Open Marketplace.',
        'To allow the use of IDHI, including for management, operational and other purposes required for the operation of IDHI and/or services offered therein.',
        'To contact persons in follow-up to their contact with us.',
        'To provide support and handle requests or complaints.',
        'In order to comply with any law, regulation, or other legislation and to assist authorized authorities and any third party, in the event that we reasonably believe that we should do so.',
      ],
      'Without prejudice to the foregoing, we will be entitled to use aggregated or anonymized information that does not identify anyone personally for various legitimate purposes, such as, for the purpose of improving services, adapting content, statistical research, and so on.',
      'We note that in any event we do not sell, rent or share Personal Information for marketing purposes.',
    ],
  },
  {
    heading: 'Transfer of Personal Information to third parties',
    blocks: [
      'We will transfer Personal Information to third parties, vendors, service providers and business partners, in the following cases:',
      [
        'As required for the operation of IDHI or for contacting you, including the transfer of information to data hosting companies, IT consultants, etc.',
        'If we are required to do so by court order, a request from an authorized authority, or by law.',
        'In case of any dispute, claim, lawsuit, demand, or legal proceedings, if any.',
        'Public records may be shared as part of a cooperation with DARIAH (Digital Research Infrastructure for the Arts and Humanities), a distributed European research infrastructure that supports digitally enabled research and teaching across the arts and humanities.',
      ],
      'We will be entitled, at our discretion, to transfer Personal Information outside the borders of Israel, even if the law of the country to which the personal information is transferred and/or stored guarantees a different level of protection than the level of protection for information set forth in Israeli law, provided that such transfer is in accordance with any applicable law.',
    ],
  },
  {
    id: 'cookies',
    heading: 'Cookies',
    blocks: [
      'IDHI does not use cookies. It does not use analytics, advertising, tracking pixels, fingerprinting or any other tracking technology, and it does not build profiles of visitors.',
      'IDHI uses your browser’s local storage and session storage only to remember choices made in the interface, such as your language preference and your most recent search, and to keep registered editors signed in. This information stays in your browser and can be removed at any time by clearing your browser’s site data.',
    ],
  },
  {
    heading: 'Data Subject Rights',
    blocks: [
      'According to the Protection of Privacy Law, every person is entitled to access Personal Information held about them. A person who has inspected such personal information and found it to be inaccurate, incomplete, unclear, or not up-to-date is entitled to request to correct or delete Personal Information.',
      `For any requests, questions or concerns, including with respect to the fulfillment of the above data subject rights, please write to ${CONTACT_EMAIL}.`,
    ],
  },
  {
    heading: 'Retention of Personal Information',
    blocks: [
      'We retain Personal Information for the period required in order to fulfill the above purposes.',
    ],
  },
  {
    heading: 'Privacy Policy Changes',
    blocks: [
      'We may change the terms of this Privacy Policy from time to time. If the Policy is changed in a material way, a notice will be posted on the home page of IDHI 7 days before the change takes effect, unless the change originates from any legal or regulatory requirement, in which case, the change shall enter into force in accordance with such requirement.',
      'Your continued use of IDHI and the services offered on it after such a change will constitute evidence of your acceptance of the change. It is recommended to review the provisions of the Privacy Policy each time you revisit IDHI to stay informed of any change made to this Privacy Policy.',
    ],
  },
]

export const termsOfUseSections: LegalSection[] = [
  {
    blocks: [
      'The website https://idh-index.org/ (“IDHI”), is operated by Tel Aviv University (lead institution), together with The Hebrew University of Jerusalem, Bar-Ilan University, University of Haifa, Ben-Gurion University of the Negev, The Open University of Israel, and the National Library of Israel (collectively, “DARIAH-IL” or the “Operators”). Access to IDHI is provided subject to the terms and conditions set forth below (“Terms of Use”).',
      'Please read these Terms of Use carefully, as your use of IDHI constitutes your agreement to these Terms of Use without any limitation or reservation. The Terms of Use govern the relationship between DARIAH-IL and any person accessing, browsing, viewing, or using IDHI or the information contained therein (the “User”) and any approved contributor to IDHI acting on behalf of the Operators.',
    ],
  },
  {
    heading: 'General',
    blocks: [
      'IDHI serves as the Israeli Digital Humanities Index, providing a shared gateway to digital humanities research, resources, and expertise across Israel. The platform documents projects, publications, datasets, digital tools, repositories, research centers, events, educational programs, people, organizations, and other digital humanities resources in a single searchable repository (the “Index”).',
      'In the future, the Index is expected to serve as Israel’s contribution to DARIAH (Digital Research Infrastructure for the Arts and Humanities), a distributed European research infrastructure that supports digitally enabled research and teaching across the arts and humanities.',
      'The information in the Index is collected from publicly available sources and is contributed and curated by the Operators’ representatives. The information is provided for general informational purposes and research purposes only. Records do not necessarily reflect the views of DARIAH-IL, and inclusion in the Index does not imply endorsement. DARIAH-IL disclaims any representations, whether express or implied, including, but not limited to, regarding the suitability of content, or services included on the IDHI for any specific purpose, and accordingly, any reliance on statements, positions, advice or any other information posted on IDHI is made at the User’s sole discretion and responsibility.',
      'While we aim to keep IDHI accurate and up to date, we cannot guarantee that every record is complete, current or free of errors, and it is possible that technical or other errors may occur in relation to the information. DARIAH-IL does not warrant the accuracy, completeness, reliability, or currency of any information contained in IDHI. IDHI, including all content, data, and underlying software, is provided on an ‘as is’ and ‘as available’ basis.',
      'The availability of information and content on IDHI is not permanent. DARIAH-IL may, at its sole discretion and without prior notice, modify, suspend, restrict, or discontinue any part of IDHI. Users shall have no claim against the Operators in connection with such actions.',
      'DARIAH-IL shall be entitled at any time, at its sole discretion and subject to applicable law, to suspend or permanently cease the operation of IDHI without prior notice. The Operators will not be responsible for any loss of information and/or damages arising from or related to the decision to suspend or discontinue the operation of IDHI, in accordance with and to the extent permitted by applicable law.',
      'The User agrees that when using IDHI and the services or content offered on it, they will act in accordance with all laws and will not violate and/or infringe on the privacy rights or any other rights of other users.',
      'Continuous use of IDHI depends, among other factors, on the availability, functionality, and reliability of the internet network and/or (as applicable) the cellular communication network, which may, at certain times and/or in certain areas of Israel, be incomplete or discontinuous. The Operators will not be liable for any loss, expense, damage, or harm, including special, consequential, or indirect damages, arising from the operation or non-operation of IDHI, including (without limitation) any error, malfunction, or technical failure in viewing information.',
    ],
  },
  {
    heading: 'Restriction of Use on IDHI',
    blocks: [
      'DARIAH-IL shall be entitled to prevent a User from using IDHI in any of the following cases:',
      [
        'The User has committed an illegal act and/or violated the provisions of the law;',
        'The User has breached any of these Terms of Use;',
        'The User has committed an act or omission that could harm the Operators and/or their representatives and/or any third party, including other users of IDHI or the proper operation of IDHI.',
      ],
    ],
  },
  {
    heading: 'Intellectual Property',
    blocks: [
      'IDHI and the content contained therein, including the Index and IDHI’s design, drawings, diagrams, illustrations, photographs, images, maps, audio clips, video clips, text, graphics, software, and the selection, compilation and arrangement thereof (collectively, the “Information”), are protected by the copyright and other intellectual property laws.',
      'These Terms of Use do not apply to the IDHI source code, which is available under the licence published in its repository.',
      'Except for the limited License (as defined below), nothing in these Terms of Use grants the User any right, title or interest in or to the Information, and all rights not expressly granted are reserved by the Operators and their licensors.',
      'Subject to the User’s compliance with these Terms of Use, DARIAH-IL grants the User a limited, non-exclusive, non-transferable, non-sublicensable, revocable, royalty-free license to access, view, search, and download the Information, and to quote, cite, and reference such portions in scholarly works, teaching materials, and presentations, solely for non-commercial research, academic, educational, and personal study purposes (the “Permitted Purpose” and the “License”, respectively).',
      'When using any Index content for the Permitted Purpose, the User shall: (i) provide appropriate attribution to IDHI as the source, including, where practicable, a link to the relevant record; (ii) identify the author or creator of the relevant work by name, as required under applicable law; (iii) retain any copyright, attribution, or other proprietary notices appearing on the Information; and (iv) not represent or imply that DARIAH-IL or any of the Operators endorses the User or the User’s use of the Information.',
      'Except as expressly permitted under this license or with the prior written consent of DARIAH-IL, the User shall not: (i) use the Information for any commercial purpose, including selling or licensing the Information, or incorporating it into any product or service offered for a fee or for commercial advantage; (ii) modify or distort the Information, or create derivative works of it; (iii) publish, distribute, or make available the Information, or any substantial part thereof, as a standalone dataset or database, or in a manner that competes with or substitutes for the Index; (iv) use any robot, spider, scraper, or other automated means to systematically extract or download the Information, other than through any interface or export functionality made available by the Operators for that purpose, if at all; or (v) use the Information in any manner that infringes any intellectual property rights, moral rights, publicity or personality rights.',
      'The License shall terminate automatically, without notice, upon any breach by the User of these Terms of Use, and DARIAH-IL may revoke it at any time at its discretion. Upon termination, the User shall cease all use of the Information.',
      'The User agrees not to create a browser environment, frame, or mirror copy of IDHI or any part thereof on other websites without prior written permission from DARIAH-IL.',
    ],
  },
  {
    heading: 'Links',
    blocks: [
      'IDHI may contain links to third party websites. These links are provided for your convenience only. The Operators are not responsible for the content appearing on these websites. The inclusion of links to other websites does not constitute an endorsement of the content of these websites or any connection with these websites. DARIAH-IL does not warrant the accuracy of the links. Use of these websites is subject to the terms of use and privacy policies of those websites, and it is the User’s sole responsibility to review and read the terms and policies before using these websites or providing any information through them. DARIAH-IL reserves the right, in its sole discretion, to remove any link from IDHI and/or to add additional links.',
    ],
  },
  {
    heading: 'User Obligations',
    blocks: [
      'Without derogating from any commitment of the User under these Terms of Use, the use of IDHI and the User’s activity indicate the User’s consent and commitment to act or refrain from acting as follows:',
      [
        'The User agrees to all of the provisions of these Terms of Use.',
        'The User undertakes not to upload, download, transmit, distribute or publish any information or other material that could restrict or prevent others from using IDHI.',
        'The User undertakes not to upload, download, transmit, distribute or publish any information or other material that is prohibited for publication or use, due to being a threat, harm, insult, defamation, libel, hate speech, pornography or other vulgar expression.',
        'The User undertakes not to upload, download, transmit, distribute or publish any information or other material that could encourage, solicit, incite or assist another to commit an act that is prohibited by law or that could give rise to legal liability.',
        'The User undertakes not to upload, download, transmit, distribute or publish any information or other material that could infringe the property rights of another, including intellectual property rights, privacy rights and/or any other property rights.',
        'The User undertakes not to upload, download, transmit, distribute or publish any information or other material that contains a virus or other software that could damage computer systems.',
        'The User undertakes not to upload, download, transmit, distribute or publish any information or other material that contains advertising of any kind without the prior express permission of DARIAH-IL.',
        'The User undertakes not to use IDHI for any commercial purpose.',
        'The User undertakes not to use IDHI in a manner that is not in accordance with any law and/or is not agreed or constitutes forgery, change or deletion of information.',
      ],
    ],
  },
  {
    heading: 'Limitation of Liability',
    blocks: [
      'The use of IDHI is at the User’s own risk. The Operators are not liable for any liability or obligation for any disruption, error or omission in the content of IDHI. The Operators shall not be liable for any direct, indirect, consequential or incidental damage due to access to IDHI, its use or due to any prevention of access or use of IDHI, whether in a contractual or tortious cause. The Operators are not liable for any damage, including due to “viruses” or other software applications, to the User’s computer equipment or any other property of the User, that may be caused due to access, browsing or use of IDHI, including downloading information from IDHI.',
      'The Operators cannot monitor all information and messages that are uploaded, if uploaded, to IDHI by other users.',
      'The above is in addition to any statement attributed to the Operator’s liability in connection with the Terms of Use and there is no intention of this clause to replace any additional statements regarding the Operator’s liability in specific contexts such as liability for links, liability for privacy protection, liability for unauthorized actions of users or in any other context, all as detailed in the Terms of Use on its various clauses and/or in the text contained on IDHI itself.',
    ],
  },
  {
    heading: 'Data Protection and Privacy; Data Security',
    blocks: [
      'DARIAH-IL respects the privacy of users of IDHI. DARIAH-IL’s current privacy policy is always available [at this address](/privacy-policy), and it is an integral part of these Terms of Use.',
      'The User is aware of the limitation of the Internet network regarding information security on the network and releases the Operators from any liability in this regard.',
    ],
  },
  {
    heading: 'Cookies',
    blocks: [
      'IDHI does not use cookies and other tools from third parties. DARIAH-IL’s current cookie policy is always available [at this address](/privacy-policy#cookies) and is an integral part of these Terms of Use.',
    ],
  },
  {
    heading: 'Contributors',
    blocks: [
      'Only approved contributors designated by the Operators may edit the Index, including by uploading, updating, downloading, or otherwise modifying its content. Each such contributor will receive a personal password to the IDHI which they must keep confidential and not share with anyone.',
      'Each contributor agrees that any content or information uploaded to the Index is, to the best of contributor’s knowledge, accurate and up to date, and that the contributor possesses all rights, permissions, consents, licenses and legal authority necessary to upload such content to the Index and permit its use for the purposes of the Index.',
      'Where applicable, the contributor represents and warrants that: (i) the information is derived from publicly available sources; (ii) all consents, permissions and authorizations required under any applicable law, from the relevant individual, author, rights holder, or other third party has been obtained, including, if required with respect to any personal information; and (iii) the upload and use of the content through IDHI complies with all applicable laws and regulations.',
      'Without limiting the foregoing, contributors shall not upload any content that infringes or misappropriates the rights of any third party, including intellectual property rights, privacy rights, publicity rights, confidentiality obligations, or contractual rights. In addition, contributors shall not upload any content that is prohibited under any applicable law for publication or use, including defamation, libel, hate speech, pornography or other vulgar expression, inciting content, nor any content that contains a virus or other software that could damage computer systems.',
      'Contributions should be limited to professional information and other information that may lawfully be processed, displayed, and shared through IDHI.',
      'All contributions are subject to review by the Operators and may be edited, supplemented, consolidated with other content, or removed at the Operators’ discretion in order to maintain the quality, accuracy, consistency, and purposes of IDHI.',
    ],
  },
  {
    heading: 'Miscellaneous',
    blocks: [
      'DARIAH-IL reserves the right to remove, correct, add or change any part of the information contained in IDHI, including the Index, by updating IDHI from time to time. The User shall have no claim against the Operators for changes to the information on IDHI.',
      'DARIAH-IL reserves the right to correct, add or change these Terms of Use by updating this page from time to time. Any change to the Terms of Use will take effect immediately upon its publication on IDHI. The binding version of the Terms of Use is the one that appears on IDHI from time to time. It is the User’s and contributors’ responsibility to stay updated on any changes made to the Terms of Use. Continued use of IDHI after such changes will constitute evidence of acceptance of the changes. It is recommended to review the Terms of Use each time re-visiting the IDHI in order to review any changes (if any) made to the Terms of Use.',
      'DARIAH-IL may assign its rights under these Terms of Use to any third party as it deems appropriate and without any obligation on the part of DARIAH-IL to publish the notice of assignment.',
      'The Users agree to indemnify and compensate the Operators for any direct or indirect damage and/or any expense that may be caused to the Operators in connection with a claim and/or a request arising in connection with these Terms of Use or the use of IDHI.',
      'Without prejudice to any other right of the Operators, in cases where the Operators are concerned that the User’s use of or contributors actions in connection with IDHI is not in accordance with the provisions of these Terms of Use and/or any law, the Operators shall be entitled to track the User’s use of or contributor’s actions in connection with IDHI, prevent the User or contributor from accessing IDHI, or transfer the User’s or contributor’s behavioral patterns on IDHI to third parties who prove, to the DARIAH-IL’s satisfaction, that they are harmed by the User’s or contributor’s infringing activity, as well as any other action that the Operators deem appropriate to take to protect their property and/or rights.',
      'The activity on IDHI and any legal cause arising from the use of IDHI, including the validity and interpretation of these Terms of Use, shall be subject to Israeli law only, and the exclusive jurisdiction in any dispute relating to IDHI and its use shall be vested in the competent courts of the State of Israel and no other courts shall have any jurisdiction over these matters.',
      'If it is determined that any part of these Terms of Use is invalid or unenforceable, then the clauses whose validity or enforceability has been denied or decided that they are not enforceable shall be deemed to be replaced by valid and enforceable clauses, the content of which is closest to the intention of the original clauses and the remaining clauses of these Terms of Use shall remain in force.',
      'Any delay by DARIAH-IL in exercising a right that it is entitled to, or its failure to assert a right under these Terms of Use or by law, is solely a matter of grace and shall not be construed or considered as a waiver of DARIAH-IL’s right to such entitlement.',
    ],
  },
  {
    heading: 'Contact',
    blocks: [
      `For any questions or concerns about these Terms of Use, including if you believe that information on IDHI is inaccurate, infringes your rights, or mentions you and should be corrected, redacted or removed, please write to ${CONTACT_EMAIL}.`,
    ],
  },
]

export const accessibilityDeclarationSections: LegalSection[] = [
  {
    blocks: [
      'As operators of the website https://idh-index.org/ (“IDHI”), we, Tel Aviv University (lead institution), together with The Hebrew University of Jerusalem, Bar-Ilan University, University of Haifa, Ben-Gurion University of the Negev, The Open University of Israel, and the National Library of Israel, make every effort and invest considerable resources to provide all users of our website, including people with disabilities with an equal, dignified, accessible, professional and independent service, all according to the Equal Rights for People with Disabilities Law, 5758-1998, and the regulations enacted thereunder.',
    ],
  },
  {
    heading: 'Accessibility of the website',
    blocks: [
      'An accessible website is a website that allows people with disabilities to surf with the same degree of effectiveness and enjoyment as other users. We believe in and act for equal opportunities on the Internet for people with different disabilities and people who use technology to assist them in the use of a computer.',
    ],
  },
  {
    heading: 'Information on the accessible site',
    blocks: [
      [
        'IDHI site is in compliance with the 2013 Equal Rights for Persons with Disabilities Regulations (Accessibility Adjustments for Service). The Accessibility adjustments were done in accordance with the recommendations of the Israeli Standard (ISR 5568) for Web Content Accessibility at AA level, and the international WCAG2.0 standard.',
        'IDHI site was assessed as having the highest compatibility with Google Chrome.',
        'Delivery of information in an accessible form – we provide our users with the option to receive information in accessible formats. This is provided free of charge for individuals with disabilities. For enquiries and information regarding accessibility, please contact our accessibility officer, whose details appear below.',
      ],
    ],
  },
  {
    heading:
      'Ways of contact for accessibility requests and suggestions for improvements',
    blocks: [
      'It should be noted that we are continuing our efforts to improve the accessibility of IDHI site as a part of our commitment to allow the whole population to receive the most accessible service.',
      'If you have encountered a problem or malfunction regarding accessibility, we would be grateful if you would inform us, and we shall make every effort to find you a suitable solution and to deal with the problem as soon as possible.',
    ],
  },
  {
    heading: 'Details of the accessibility officer',
    blocks: [
      [
        'Name: Jonathan Ben-Dov',
        'Office: Room 118, Rosenberg Building (Jewish Studies), Tel Aviv University',
        'Email: jonbendov@tauex.tau.ac.il',
      ],
    ],
  },
]
