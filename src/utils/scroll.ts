/**
 * Smoothly scrolls to a section by DOM element or ID, accounting for the sticky
 * navbar height and leaving balanced breathing room above the section heading.
 */
export const getSectionScrollTop = (element: HTMLElement): number => {
  const docTop = element.getBoundingClientRect().top + window.scrollY;
  if (docTop <= 120) {
    return 0;
  }

  const headerEl = document.querySelector<HTMLElement>("header");
  let stickyHeaderBottom = 0;
  if (headerEl) {
    const style = window.getComputedStyle(headerEl);
    const stickyTop = parseFloat(style.top) || 0;
    const navBar = headerEl.querySelector<HTMLElement>("nav");
    const barHeight = navBar ? navBar.offsetHeight : headerEl.offsetHeight;
    stickyHeaderBottom = Math.max(0, stickyTop) + barHeight;
  }

  const paddingTop =
    parseFloat(window.getComputedStyle(element).paddingTop) || 0;
  const contentTop = docTop + paddingTop;
  const desiredHeadingGap = window.innerWidth < 768 ? 40 : 48;

  const alignedToHeading = contentTop - (stickyHeaderBottom + desiredHeadingGap);
  const alignedToSectionBorder = docTop - stickyHeaderBottom;

  return Math.max(0, Math.max(alignedToSectionBorder, alignedToHeading));
};

export const scrollToSectionElement = (
  element: HTMLElement,
  behavior: ScrollBehavior = "smooth",
): void => {
  const targetTop = getSectionScrollTop(element);
  window.scrollTo({ top: targetTop, behavior });
};

export const scrollToSectionById = (
  sectionId: string,
  behavior: ScrollBehavior = "smooth",
): boolean => {
  const cleanId = sectionId.replace(/^#/, "");
  if (!cleanId) return false;
  const element = document.getElementById(cleanId);
  if (!element) return false;
  scrollToSectionElement(element, behavior);
  return true;
};
