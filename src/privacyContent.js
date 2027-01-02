// Shared, plain text source for in-app and public policy/support pages.
// The statements describe this implementation, not other services or store approval.
export const reviewedDate='2027-01-01'
export const privacyContent=[
  {title:'What stays on your device',body:[
    'Mappa Verbi stores reading position, edition, appearance, bookmarks, personal notes, reading history, study and prayer progress, and other study preferences in the local browser or app storage. Religious study records can be sensitive. The native interface preference also uses app-private storage. When available in your edition, mode and research workspace preferences are local too; the workspace preference stores pane layout and a pinned Scripture reference, not note text or search queries.',
    'The current app has no account, sign-in, advertising, analytics, or app-operated service for collecting or synchronizing these records. The app does not automatically send journal entries or progress to its developer. Local records and JSON backups are not encrypted by the app. Device protection, profile isolation and any device backups depend on your platform.'
  ]},
  {title:'Network and offline reading',body:[
    'The web edition downloads its library and application files from the hosting site. It caches the library for offline use and checks for updates when connected. Network requests to the host may carry IP addresses and ordinary web request information. GitHub Pages logs visitor IP addresses for security. Its privacy statement applies to those hosting services.',
    'The native Android and iOS apps include the library. Reading and study do not require an account or internet connection. External links, the operating system, browser, app store and device services have their own data practices.'
  ],links:[['GitHub Pages hosting information','https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages'],['GitHub Privacy Statement','https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement']]},
  {title:'Optional actions that can leave the app',body:[
    'When you choose Copy, Share, Export or Save PNG, the material is passed to your clipboard, browser download or device share service as appropriate. Your chosen recipient, clipboard manager, backup or cloud-storage provider may retain it. Exported JSON backups can contain personal notes and progress; share them only with recipients you trust.',
    'The native share function temporarily writes exported files in the app cache and attempts to remove older app exports before the next export. A recipient or file saved outside the app is separate.',
    'Listen uses the browser or operating system speech service. The app prefers a compatible local voice; when the browser has not reported voices it may use its default English voice. Voice availability and processing depend on the speech provider. The speech feature reads Scripture or prayer text, not personal journal notes.',
    'External citation and support links open only when you select them. Their destinations have separate privacy practices. Shared study links can identify the verse, topic or document you choose.'
  ]},
  {title:'Managing, keeping and removing your records',body:[
    'Use Settings to export or import your journal and reading backup. Study Along completion and interface preferences are separate local records, not included in the journal backup. When present, the JPS 1917 Tanakh reader has a separate edition-native journal with reading position, notes and bookmarks. Export or import that journal from the Tanakh reader itself; it is not part of the legacy backup. Native Tanakh records use fixed app-private files to retain the last verified save. When present, mode and research workspace preferences are also separate; a user-selected research export may include the note for the current passage. Importing replaces the current journal data only after you confirm. Notes and bookmarks can be removed in the app.',
    'Local records remain until you remove or replace them, clear app/site data, or your platform removes them. For a full device-local reset, use your browser’s site-data controls or your device’s app-data controls. Export anything you want to keep first. Clearing browser data for the same origin can affect other pages or apps, and uninstalling may not remove copies that your platform or recipients kept.',
    'Android disables the app’s standard Android backup setting. Platform or device transfer behavior can differ; the developer cannot guarantee that every device copy or external backup is erased. The app cannot erase previously shared or exported files outside its storage.'
  ]},
  {title:'Privacy questions',body:[
    'For public project questions, use the support page. Never include journal notes, religious beliefs, private backups, addresses, account details, or other personal information in a public issue. If you cannot ask without including sensitive information, do not publish the report. No private support channel is designated in this release.'
  ],links:[['Mappa Verbi public support','./support.html']]}
]
export const supportContent=[
  {title:'Getting help',body:[
    'Mappa Verbi is a personal study application. For a problem, first update to the current release, or reload the web edition when connected. Export your local journal backup (and separate Tanakh backup, if used) before clearing site or app data; it is not an encrypted backup and does not contain all separate preferences.',
    'The public GitHub issue tracker is the designated route for bug reports and feature suggestions. Issues and comments are public. Report the app version, operating system or browser, the steps to reproduce the problem and the behavior you expected. Use a synthetic example. Do not post personal notes, religious information, backups, contact details, device identifiers or sensitive screenshots.'
  ],links:[['Public GitHub issue tracker','https://github.com/tbols2721/mappaverbi/issues'],['Project releases','https://github.com/tbols2721/mappaverbi/releases']]},
  {title:'Rights, sources and corrections',body:[
    'The app includes multiple Scripture editions, historic translations, maps, fonts, software dependencies and original study material. Rights and terms differ by source and, for some texts, by jurisdiction. The Sources and licenses notice identifies the sources and applicable notices; it does not grant an application-wide license or establish permission for every use in every country.',
    'For attribution or source corrections, identify the work, edition, reference or section and a public source supporting the correction. Do not attach a copyrighted work or sensitive material. The app is a study aid, not an official Church-approved liturgical text.'
  ],links:[['Sources and licenses','./NOTICES.txt'],['Project source and documentation','https://github.com/tbols2721/mappaverbi']]},
  {title:'Privacy',body:['The privacy notice describes local records, optional sharing, speech and network behavior, plus how to manage or remove records.'],links:[['Privacy notice','./privacy.html']]}
]
