import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { LlmSimulator } from "@/components/llm-simulator";
import { getContent } from "@/content";
import { ui } from "@/lib/ui-strings";

let locale: "ru" | "kk" = "ru";

vi.mock("@/lib/i18n", async () => {
  const content = await import("@/content");
  const strings = await import("@/lib/ui-strings");
  return {
    useI18n: () => ({ locale, setLocale: () => {}, t: strings.ui[locale], content: content.getContent(locale) }),
  };
});

// Each timer is set by an effect of the previous step, so effects must flush between them.
const finishReply = () => {
  for (let i = 0; i < 2000 && vi.getTimerCount() > 0; i++) {
    act(() => {
      vi.advanceTimersToNextTimer();
    });
  }
};

// Long replies step through hundreds of timers; on a busy laptop that takes over a minute.
describe("LLM simulator", { timeout: 180_000 }, () => {
  beforeEach(() => {
    locale = "ru";
    vi.useFakeTimers();
    vi.spyOn(Math, "random").mockReturnValue(0.5);
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("offers every experiment and shows tokens as soon as the student types", () => {
    render(<LlmSimulator />);
    for (const preset of getContent("ru").llmSim.presets) {
      expect(screen.getByRole("button", { name: new RegExp(preset.title) })).toBeInTheDocument();
    }

    const input = screen.getByRole("textbox", { name: ui.ru.simulator.chat.placeholder });
    fireEvent.change(input, { target: { value: "Какая столица" } });
    expect(screen.getByText(ui.ru.simulator.chat.draftTokens(3))).toBeInTheDocument();
    expect(screen.getByText(ui.ru.simulator.hood.status.draft)).toBeInTheDocument();
  });

  it("streams a reply, then explains it and offers the next experiment", () => {
    render(<LlmSimulator />);
    fireEvent.click(screen.getByRole("button", { name: ui.ru.simulator.hood.speeds.fast }));
    fireEvent.click(screen.getByRole("button", { name: /Какая столица Казахстана/ }));
    const chat = within(screen.getByRole("log"));
    expect(chat.getByText("Какая столица Казахстана?")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: ui.ru.simulator.chat.stop })).toBeInTheDocument();

    finishReply();

    expect(chat.getByText(/Астана\./)).toBeInTheDocument();
    expect(chat.getByText(ui.ru.simulator.chat.note)).toBeInTheDocument();
    expect(chat.getByRole("button", { name: "Возразить модели" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: ui.ru.simulator.chat.send })).toBeInTheDocument();
  });

  it("sends with Enter and keeps every variant when asked again", () => {
    render(<LlmSimulator />);
    fireEvent.click(screen.getByRole("button", { name: ui.ru.simulator.hood.speeds.fast }));
    const input = screen.getByRole("textbox", { name: ui.ru.simulator.chat.placeholder });
    fireEvent.change(input, { target: { value: "Привет" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(input).toHaveValue("");
    finishReply();

    fireEvent.click(screen.getByRole("button", { name: ui.ru.simulator.chat.again }));
    finishReply();

    expect(screen.getByText(`${ui.ru.simulator.chat.variant(1)}:`)).toBeInTheDocument();
    expect(screen.getByText(ui.ru.simulator.chat.variant(2))).toBeInTheDocument();
  });

  it("walks through the stages by hand and lets the student pick a token", () => {
    render(<LlmSimulator />);
    const t = ui.ru.simulator.hood.transport;
    const back = screen.getByRole("button", { name: t.stepBack });
    const next = screen.getByRole("button", { name: t.stepForward });
    expect(back).toBeDisabled();

    fireEvent.click(next);
    expect(within(screen.getByRole("log")).getByText("Какая столица Казахстана?")).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(60_000));
    expect(screen.getByText(/разбито на/)).toBeInTheDocument();
    expect(screen.getByText(t.paused)).toBeInTheDocument();

    for (let i = 0; i < 3; i++) fireEvent.click(next);
    expect(screen.getByText(/softmax перевёл/)).toBeInTheDocument();
    expect(screen.getByText(ui.ru.simulator.hood.probabilities.pickHint)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /^Сто: / }));
    expect(screen.getByText(/Вы выбрали/)).toBeInTheDocument();
    fireEvent.click(next);
    expect(screen.getByText(/дописан в контекст/)).toBeInTheDocument();

    fireEvent.click(back);
    expect(screen.getByText(/Вы выбрали/)).toBeInTheDocument();
  });

  it("plays, pauses, rewinds and plays the same reply again", () => {
    render(<LlmSimulator />);
    const t = ui.ru.simulator.hood.transport;
    const button = (name: string) => screen.getByRole("button", { name });
    fireEvent.click(button(ui.ru.simulator.hood.speeds.fast));

    fireEvent.click(button(t.play));
    const chat = within(screen.getByRole("log"));
    expect(chat.getByText("Какая столица Казахстана?")).toBeInTheDocument();

    fireEvent.click(button(t.pause));
    expect(vi.getTimerCount()).toBe(0);

    fireEvent.click(button(t.play));
    finishReply();
    const reply = chat.getByText(/Астана\./).textContent;
    expect(button(t.stop)).toBeDisabled();
    expect(button(t.toEnd)).toBeDisabled();

    fireEvent.click(button(t.toStart));
    expect(chat.queryByText(/Астана\./)).not.toBeInTheDocument();
    expect(vi.getTimerCount()).toBe(0);

    fireEvent.click(button(t.toEnd));
    expect(chat.getByText(/Астана\./).textContent).toBe(reply);

    fireEvent.click(button(t.play));
    expect(chat.queryByText(/Астана\./)).not.toBeInTheDocument();
    finishReply();
    expect(chat.getByText(/Астана\./).textContent).toBe(reply);
  });

  it("starts from the draft when there is nothing to play", () => {
    render(<LlmSimulator />);
    fireEvent.change(screen.getByRole("textbox", { name: ui.ru.simulator.chat.placeholder }), {
      target: { value: "Сколько будет 2 + 2?" },
    });
    fireEvent.click(screen.getByRole("button", { name: ui.ru.simulator.hood.transport.play }));
    expect(within(screen.getByRole("log")).getByText("Сколько будет 2 + 2?")).toBeInTheDocument();
  });

  it("shows a smaller window, and a new chat clears the conversation", () => {
    render(<LlmSimulator />);
    fireEvent.click(screen.getByRole("button", { name: ui.ru.simulator.hood.speeds.fast }));
    fireEvent.click(screen.getByRole("button", { name: "64" }));
    expect(screen.getByRole("button", { name: "64" })).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(screen.getByRole("button", { name: /Дай научную статью/ }));
    finishReply();
    expect(screen.getByText(ui.ru.simulator.chat.cut)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: ui.ru.simulator.chat.newChat }));
    expect(screen.getByText(ui.ru.simulator.chat.emptyTitle)).toBeInTheDocument();
  });

  it("speaks Kazakh on the Kazakh site", () => {
    locale = "kk";
    render(<LlmSimulator />);
    expect(screen.getByText(ui.kk.simulator.hood.title)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: ui.kk.simulator.hood.speeds.fast }));
    fireEvent.click(screen.getByRole("button", { name: /Қазақстанның астанасы қай қала/ }));
    finishReply();
    expect(within(screen.getByRole("log")).getByText(/астанасы — Астана/)).toBeInTheDocument();
  });
});
