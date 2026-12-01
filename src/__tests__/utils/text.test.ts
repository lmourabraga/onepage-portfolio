import { describe, expect, it } from "vitest";
import { decodeHtmlEntities } from "@/utils/text";

describe("decodeHtmlEntities", () => {
  it("decodes WordPress wptexturize numeric entities like &#038; and smart punctuation", () => {
    expect(
      decodeHtmlEntities(
        "Free React Developer Portfolio &#038; Blog on GitHub Pages",
      ),
    ).toBe("Free React Developer Portfolio & Blog on GitHub Pages");

    expect(
      decodeHtmlEntities(
        "Senior Engineer&#8217;s Guide &#8211; React &#038; TypeScript&#8230;",
      ),
    ).toBe("Senior Engineer’s Guide – React & TypeScript…");
  });

  it("decodes named, hex, and double-encoded HTML entities into plain text", () => {
    expect(decodeHtmlEntities("Architecture &amp; Design")).toBe(
      "Architecture & Design",
    );
    expect(decodeHtmlEntities("Double &amp;#038; Encoded")).toBe(
      "Double & Encoded",
    );
    expect(decodeHtmlEntities("Hex &#x26; Quotes &quot;OK&quot;")).toBe(
      'Hex & Quotes "OK"',
    );
    expect(decodeHtmlEntities("Non&nbsp;breaking&#160;space")).toBe(
      "Non breaking space",
    );
  });

  it("returns strings without ampersands unchanged", () => {
    expect(decodeHtmlEntities("Plain Portfolio Title")).toBe(
      "Plain Portfolio Title",
    );
    expect(decodeHtmlEntities("")).toBe("");
  });
});
