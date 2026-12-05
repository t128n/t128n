import { describe, expect, it } from "bun:test";
import { renderText } from "./text";

describe("renderText", () => {
  it("responds with plain text and an explicit charset", async () => {
    const response = await renderText("hello", {});

    expect(response.headers.get("content-type")).toBe("text/plain; charset=utf-8");
  });

  it("renders Liquid placeholders", async () => {
    const response = await renderText("Name: {{ author }}", { author: "Torben Haack" });

    expect(await response.text()).toBe("Name: Torben Haack");
  });

  it("leaves values unescaped, as the .txt templates expect", async () => {
    const value = `<a href="/x?a=1&b=2">"quote"</a>`;
    const response = await renderText("{{ value }}", { value });

    expect(await response.text()).toBe(value);
  });

  it("keeps the whitespace behaviour of conditional tags", async () => {
    const template = `Links
  - Site: {{ url }}
{%- if post_count > 0 %}
  - Blog: {{ url }}/blog/
{%- endif %}
`;

    const empty = await renderText(template, { url: "https://t128n.dev", post_count: 0 });
    const filled = await renderText(template, { url: "https://t128n.dev", post_count: 1 });

    expect(await empty.text()).toBe("Links\n  - Site: https://t128n.dev\n");
    expect(await filled.text()).toBe(
      "Links\n  - Site: https://t128n.dev\n  - Blog: https://t128n.dev/blog/\n",
    );
  });

  it("rejects on a broken template instead of returning a partial response", async () => {
    let error: unknown;

    try {
      await renderText("{% nope %}", {});
    } catch (caught) {
      error = caught;
    }

    expect(error).toBeInstanceOf(Error);
  });
});
