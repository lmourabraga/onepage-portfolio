import type { ICompactTagsResult } from "@/interfaces";

export const getCompactTags = (
  tags: string[] = [],
  maxChars: number = 24,
  maxCount: number = 3,
): ICompactTagsResult => {
  if (!tags || tags.length === 0) {
    return { visibleTags: [], remaining: 0 };
  }

  const [firstTag, ...restTags] = tags;
  if (firstTag.length >= 18 || tags.length === 1) {
    return {
      visibleTags: [firstTag],
      remaining: tags.length - 1,
    };
  }

  const visible: string[] = [firstTag];
  let currentLength = firstTag.length;

  for (const tag of restTags) {
    if (visible.length >= maxCount) break;
    if (currentLength + tag.length <= maxChars) {
      visible.push(tag);
      currentLength += tag.length;
    } else {
      break;
    }
  }

  return {
    visibleTags: visible,
    remaining: tags.length - visible.length,
  };
};
