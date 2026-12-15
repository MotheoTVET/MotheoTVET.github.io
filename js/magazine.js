// Shared helpers for the Motheo Magazine (used by magazine.html and index.html).
import * as pdfjsLib from "../pdfjs/build/pdf.mjs";

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL("../pdfjs/build/pdf.worker.mjs", import.meta.url).href;

export const issues = window.MAGAZINE_ISSUES || [];

// URL of the in-browser viewer for an issue (no download needed).
export function viewerUrl(issue) {
    const file = new URL(issue.file, document.baseURI).href;
    const viewer = new URL("../pdfjs/web/viewer.html", import.meta.url);
    return viewer.href + "?file=" + encodeURIComponent(file) + "#zoom=page-fit&pagemode=none";
}

// Fill `box` with the issue's cover: its cover image if given, else page 1 of the PDF.
export async function drawCover(issue, box) {
    const alt = "Cover of Motheo Magazine " + issue.title;
    if (issue.cover) {
        const img = document.createElement("img");
        img.src = issue.cover;
        img.alt = alt;
        img.className = "w-full h-full object-cover";
        box.replaceChildren(img);
        return;
    }
    try {
        // Range requests: only the bytes needed for page 1 are downloaded.
        const task = pdfjsLib.getDocument({
            url: issue.file,
            disableAutoFetch: true,
            disableStream: true,
        });
        const pdf = await task.promise;
        const page = await pdf.getPage(1);
        const base = page.getViewport({ scale: 1 });
        const scale = (box.clientWidth * Math.min(window.devicePixelRatio || 1, 2)) / base.width;
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.className = "w-full h-full object-cover";
        canvas.setAttribute("role", "img");
        canvas.setAttribute("aria-label", alt);
        await page.render({ canvasContext: canvas.getContext("2d"), canvas, viewport }).promise;
        box.replaceChildren(canvas);
        task.destroy();
    } catch (err) {
        console.warn("Could not draw magazine cover", issue.file, err);
        box.classList.add("cover-fallback");
    }
}

// Draw covers only when they scroll into view.
export function lazyCover(issue, box) {
    if (!("IntersectionObserver" in window)) return drawCover(issue, box);
    const io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) {
            io.disconnect();
            drawCover(issue, box);
        }
    }, { rootMargin: "200px" });
    io.observe(box);
}
