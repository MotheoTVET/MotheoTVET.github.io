/*
 * Motheo Magazine — list of issues.
 *
 * TO ADD A NEW ISSUE:
 *   1. Put the PDF in  files/magazine/   (keep it under ~50 MB; export "for web").
 *   2. Add an entry at the TOP of the list below (newest first).
 *      The home page always features the first entry.
 *
 *   id          short unique name, no spaces (used in links: magazine.html#issue=<id>)
 *   title       e.g. "Issue 1"
 *   date        e.g. "December 2026"
 *   file        path to the PDF
 *   cover       OPTIONAL image path, e.g. "imgs/magazine/2026-issue-1.jpg".
 *               If left out, the first page of the PDF is used as the cover.
 *   description OPTIONAL one or two sentences about the issue.
 */
window.MAGAZINE_ISSUES = [
    {
        id: "centre-link-2026-december",
        title: "Centre Link",
        date: "December 2026",
        file: "files/magazine/centre-link-2026-december.pdf",
        cover: "imgs/magazine/centre-link-2026-december.jpg",
        description: "The official newsletter of our college community."
    },
    // {
    //     id: "2026-issue-1",
    //     title: "Issue 1",
    //     date: "December 2026",
    //     file: "files/magazine/2026-issue-1.pdf",
    //     description: "Graduation highlights, campus news and student achievements from 2026."
    // },
];
