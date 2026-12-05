import { Liquid } from "liquidjs";

const liquid = new Liquid();

const CONTENT_TYPE = "text/plain; charset=utf-8";

/**
 * Render a Liquid template to a plain-text HTTP response.
 *
 * Liquid's default configuration leaves output unescaped, which the .txt
 * templates rely on for URLs and prose. Template errors reject, so the calling
 * endpoint fails exactly as it did before this module existed.
 */
export async function renderText(
  template: string,
  data: Record<string, unknown>,
): Promise<Response> {
  const text = await liquid.parseAndRender(template, data);

  return new Response(text, {
    headers: { "Content-Type": CONTENT_TYPE },
  });
}
