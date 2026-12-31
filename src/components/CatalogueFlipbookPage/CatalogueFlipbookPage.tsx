import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import { FlipBook, type FlipBookHandle } from "react-flipbook-pdf";
import "react-flipbook-pdf/styles.css";
import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import "./CatalogueFlipbookPage.css";
import { catalogUrl } from "../../comms/comms";
import { strings } from "../../comms/strings";

const CATALOGUE_DOWNLOAD_NAME = "Advaita-Hygiene-Catalogue.pdf";

function readCatalogueViewerHeight() {
  if (typeof window === "undefined") return 720;
  const brandBar =
    document.querySelector(".catalogue-flipbook-page__brand")?.getBoundingClientRect()
      .height ?? 44;
  return Math.max(280, Math.round(window.innerHeight - brandBar));
}

function useCatalogueViewerHeight() {
  const [height, setHeight] = useState(readCatalogueViewerHeight);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    const update = () => setHeight(readCatalogueViewerHeight());
    update();
    window.addEventListener("resize", update);
    window.visualViewport?.addEventListener("resize", update);
    return () => {
      window.removeEventListener("resize", update);
      window.visualViewport?.removeEventListener("resize", update);
    };
  }, []);

  return height;
}

function placeResetButton(viewer: HTMLElement, reset: HTMLButtonElement) {
  const toolbar = viewer.querySelector<HTMLElement>(".rp-toolbar");
  if (!toolbar) {
    reset.style.visibility = "hidden";
    return;
  }

  reset.style.visibility = "visible";
  const viewerRect = viewer.getBoundingClientRect();
  const toolbarRect = toolbar.getBoundingClientRect();
  const gap = 8;
  const edge = 12;
  const resetWidth = reset.offsetWidth || 61;
  const canSitBeside =
    viewerRect.right - toolbarRect.right >= resetWidth + gap + edge;

  reset.style.top = "auto";
  if (canSitBeside) {
    reset.style.left = `${Math.round(toolbarRect.right - viewerRect.left + gap)}px`;
    reset.style.right = "auto";
    reset.style.bottom = `${Math.round(viewerRect.bottom - toolbarRect.bottom)}px`;
    return;
  }

  reset.style.left = "auto";
  reset.style.right = `${edge}px`;
  reset.style.bottom = `${Math.round(viewerRect.bottom - toolbarRect.top + gap)}px`;
}

function useResetButtonPlacement(
  viewerRef: RefObject<HTMLDivElement | null>,
  resetRef: RefObject<HTMLButtonElement | null>,
  viewerHeight: number,
) {
  useLayoutEffect(() => {
    const viewer = viewerRef.current;
    const reset = resetRef.current;
    if (!viewer || !reset) return;

    const place = () => placeResetButton(viewer, reset);
    place();

    const resizeObserver = new ResizeObserver(place);
    resizeObserver.observe(viewer);
    const toolbar = viewer.querySelector(".rp-toolbar");
    if (toolbar) resizeObserver.observe(toolbar);

    const mutationObserver = new MutationObserver(() => {
      const nextToolbar = viewer.querySelector(".rp-toolbar");
      if (nextToolbar) resizeObserver.observe(nextToolbar);
      place();
    });
    mutationObserver.observe(viewer, { childList: true, subtree: true });

    window.addEventListener("resize", place);
    window.visualViewport?.addEventListener("resize", place);
    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("resize", place);
      window.visualViewport?.removeEventListener("resize", place);
    };
  }, [resetRef, viewerHeight, viewerRef]);
}

export function CatalogueFlipbookPage() {
  const viewerHeight = useCatalogueViewerHeight();
  const bookRef = useRef<FlipBookHandle>(null);
  const viewerRef = useRef<HTMLDivElement>(null);
  const resetRef = useRef<HTMLButtonElement>(null);
  useResetButtonPlacement(viewerRef, resetRef, viewerHeight);

  return (
    <section
      className="catalogue-flipbook-page"
      aria-labelledby="catalogue-flipbook-title"
    >
      <p className="catalogue-flipbook-page__brand">{strings.brand.name}</p>
      <h1 id="catalogue-flipbook-title" className="catalogue-flipbook-page__title">
        {strings.cataloguePage.title}
      </h1>
      <p className="catalogue-flipbook-page__body">{strings.cataloguePage.body}</p>

      <div
        ref={viewerRef}
        className="catalogue-flipbook-page__viewer"
        style={{ height: viewerHeight }}
      >
        <FlipBook
          ref={bookRef}
          source={catalogUrl}
          workerSrc={workerSrc}
          downloadFileName={CATALOGUE_DOWNLOAD_NAME}
          theme="light"
          primaryColor="#0a2540"
          background="#e8eef4"
          showCover
          sound={false}
          pageMode="auto"
          height={viewerHeight}
          performanceMode="high"
          controls={[
            "thumbnails",
            "prev",
            "page",
            "next",
            "zoom",
            "download",
            "fullscreen",
          ]}
          moreControls={["first", "last"]}
          compactControls={["prev", "page", "next", "zoom", "download"]}
          labels={{
            download: strings.cataloguePage.download,
            pages: strings.cataloguePage.allPages,
          }}
        />
        <button
          ref={resetRef}
          type="button"
          className="catalogue-flipbook-page__reset"
          aria-label={strings.cataloguePage.resetZoomLabel}
          onClick={() => bookRef.current?.resetZoom()}
        >
          {strings.cataloguePage.resetZoom}
        </button>
      </div>
    </section>
  );
}
