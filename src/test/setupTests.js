import { createElement } from "react";
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterAll, afterEach, beforeAll, vi } from "vitest";
import { server } from "@/test/msw/server";

vi.mock("next/image", () => ({
  default: ({ alt, src, ...props }) => {
    const resolvedSrc =
      typeof src === "string" ? src : src?.src || "";

    delete props.unoptimized;

    return createElement("img", {
      ...props,
      alt,
      src: resolvedSrc,
    });
  },
}));

beforeAll(() => {
  server.listen({
    onUnhandledRequest: "error",
  });
});

afterEach(() => {
  cleanup();
  server.resetHandlers();
});

afterAll(() => {
  server.close();
});