# Optional book reading
From Read, select **Book** beside Verse and Chapter. The current exact verse and edition open directly in a distraction-free full reading page. Alternatively, open Bible → Read a book (or select the reference) → choose a Bible edition and book → Open book for the book cover. The typographic cover is original CSS, not a reproduced
published edition. Choose Begin reading, Resume (if saved), or the optional
source-backed introduction. Introductions use the existing original bookNotes
literary summary and explicitly named Catholic reading, with its USCCB source.
All 73 currently included books have an introduction. They are not Bible text. If unavailable in a future corpus, say so. No external source is fetched
until the reader explicitly follows its link.

Logical pages ("reading leaves") partition the actual edition-specific book in
chapter order. A conservative viewport and text-size budget selects up to ten complete verses or roughly 210 words, ordinarily fewer on a phone. The longest
single verse remains intact on its own scrollable leaf. These are reading
segments, not the physical pages of a printed edition or identical numbering
across editions. Text does not shrink or truncate to fit; scroll the leaf as
needed. The always-visible previous/next controls, tap on the outer page edge, horizontal touch swipes, and Left/Right while the leaf has keyboard focus provide equivalent actions. Vertical scrolling and selection stay separate. The top Reading controls button reveals the edition, source and appearance actions; a center tap also reveals the controls. Close or Android Back returns to the exact shared anchor. No auto-turn. The Book-specific appearance setting offers **Off** (default), **Slide / fade**, or **Page turn**. The latter uses a short, restrained perspective turn, not a simulation of a printed sheet. Only an explicit adjacent turn animates the current text element; direct jumps, edition changes, font resizing and panel returns do not create extra text or trigger a turn. The operating system’s reduced-motion preference overrides the setting, including a change while a turn is active. Forced-colors mode uses the simple slide/fade rather than the perspective turn. No downloaded animation assets or motion libraries are needed.
The last page cannot advance past the book. Missing books stay unavailable in
the chosen edition and edition changes return to the cover; no silent fallback.

Each turn sets the shared reading position to the first exact verse of the leaf,
and a numbered verse button selects its exact anchor. Resume remembers one
exact verse per book/edition in the existing local schema-1 journal backup,
not a page number or inferred alignment. Legacy backups remain valid, and missing or invalid page-animation choices restore to Off. The optional choice is included in the same local backup. Restore
rejects unknown/mismatched anchors; the maximum entry count is bounded by the
existing book/edition catalog. The cover remains available without mutating
the reading position. Study selected verse opens the ordinary source-backed Study view; Back restores the reading leaf. Read selected verse and Read selected chapter explicitly enter the corresponding normal Read presentation with the same edition and reference, even when Book was opened from Study, Deep study or Research. On native devices this waits for the existing reading-mode preference save. Ordinary Back restores the prior panel, not a forced mode change. Existing direct chapter/verse, journal and
Study/Deep/Research controls remain. The data is device-local, in the user's
existing backup, not encrypted or transmitted by the app.

The editorial folio uses the selected reading typeface, opaque theme colors, a single chapter opener, quiet verse numbers and one page counter. The compact previous/next and close/controls buttons remain visible outside the scrolling page. Long verses retain their full text and scrolling boundary. The web test suite asserts the actual entry route, five-edition corpus
partition, intro citation, touch/keyboard, exact verses and persistence, mobile
tablet/desktop layout, 200% text, missing books and end/offline navigation; actual touch vertical scroll preserves the anchor, and the opaque Scripture leaf passes checked body-text contrast in Valley, Paper and Night. The animation test exercises real page buttons, keyboard and CDP touch, checks the actual Web Animations options, preserves the exact native-edition anchor on rotation/reflow, and verifies the preference across reload, plus the OS reduced-motion override.
Native device accessibility and physical touch/audio behavior require separate
hosted native and physical verification; this is not a store release.
