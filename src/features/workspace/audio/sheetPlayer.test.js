import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Giả lập Tone.js: chỉ cần ghi lại lệnh pause/start và callback của Tone.Part để gọi tay
const { tone, sampler, clock } = vi.hoisted(() => {
  const parts = [];
  class Part {
    constructor(callback, events) {
      this.callback = callback;
      this.events = events;
      parts.push(this);
    }
    start() {
      return this;
    }
    dispose() {}
  }
  return {
    tone: {
      parts,
      Part,
      Transport: { state: "stopped", PPQ: 192, pause: vi.fn(), start: vi.fn(), stop: vi.fn(), clear: vi.fn(), scheduleOnce: vi.fn(() => 1) },
      Draw: { schedule: vi.fn(), cancel: vi.fn() },
      context: { state: "running" },
      start: vi.fn(),
      now: () => 0,
      immediate: () => 0,
    },
    sampler: { loaded: true, triggerAttackRelease: vi.fn(), releaseAll: vi.fn() },
    clock: { songTime: 0 },
  };
});

vi.mock("tone", () => tone);
vi.mock("../../piano/audio/toneEngine", () => ({
  pianoSampler: sampler,
  resetPlayback: vi.fn(),
  playNoteImmediately: vi.fn(),
  stopNote: vi.fn(),
}));
vi.mock("./songClock", () => ({
  getPlaybackRate: () => 1,
  getSongTime: () => clock.songTime,
  setSongTempo: vi.fn(),
  setSongTime: vi.fn(),
  setPlaybackRate: vi.fn(),
  songTimeToTicks: (seconds) => Math.round(seconds * 100),
}));

const { handleUserNote, isWaitingForNotes, loadSheet, resetWaitState } = await import("./sheetPlayer");
const { setSongTime } = await import("./songClock");
const { useWorkspaceStore } = await import("../store/useWorkspaceStore");

const note = (name, required = true) => ({ name, required, duration: 0.5, velocity: 0.8 });
const CHORDS = [
  { index: 0, time: 1, octaves: { left: 3, right: 4 }, notes: [note("C4"), note("E4"), note("G2", false)] },
  { index: 1, time: 2, octaves: { left: 3, right: 4 }, notes: [note("D4")] },
];
const NOTES = [{ name: "C4", time: 1, duration: 0.5, velocity: 0.8, hand: "right" }];

let now = 0;
const reachChord = (index) => {
  const chordPart = tone.parts.at(-1); // Part thứ hai trong loadSheet là Part của hợp âm
  chordPart.callback(CHORDS[index].time, CHORDS[index]);
};

beforeEach(() => {
  vi.clearAllMocks();
  now = 10_000;
  vi.spyOn(performance, "now").mockImplementation(() => now);
  tone.parts.length = 0;
  tone.Transport.state = "started";
  clock.songTime = 0.5;
  resetWaitState();
  loadSheet(NOTES, 120, CHORDS);
  useWorkspaceStore.setState({ currentMode: "PRACTICE", isPlaying: true, playbackKeys: {} });
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Play mode (sheetPlayer)", () => {
  it("dừng đúng tại hợp âm và gợi ý các nốt bắt buộc", () => {
    reachChord(0);

    expect(tone.Transport.pause).toHaveBeenCalledWith(1);
    expect(isWaitingForNotes()).toBe(true);
    expect(Object.keys(useWorkspaceStore.getState().playbackKeys).sort()).toEqual(["C4", "E4"]);
  });

  it("chỉ đi tiếp khi bấm đủ mọi nốt bắt buộc, rồi tự phát nốt không bắt buộc", () => {
    reachChord(0);

    handleUserNote("C4");
    expect(isWaitingForNotes()).toBe(true);
    expect(tone.Transport.start).not.toHaveBeenCalled();

    handleUserNote("E4");
    expect(isWaitingForNotes()).toBe(false);
    expect(tone.Transport.start).toHaveBeenCalledTimes(1);
    expect(useWorkspaceStore.getState().playbackKeys).toEqual({});
    expect(sampler.triggerAttackRelease).toHaveBeenCalledWith("G2", 0.5, 0, 0.8);
  });

  it("bấm sai nốt thì vẫn chờ", () => {
    reachChord(0);
    handleUserNote("D4");
    handleUserNote("F4");

    expect(isWaitingForNotes()).toBe(true);
    expect(tone.Transport.start).not.toHaveBeenCalled();
  });

  it("bấm sớm trong vòng 400 ms trước hợp âm thì không phải dừng", () => {
    handleUserNote("C4");
    handleUserNote("E4");
    now += 400;
    reachChord(0);

    expect(tone.Transport.pause).not.toHaveBeenCalled();
    expect(isWaitingForNotes()).toBe(false);
  });

  it("bấm sớm hơn 400 ms thì không được tính, vẫn dừng chờ", () => {
    handleUserNote("C4");
    handleUserNote("E4");
    now += 401;
    reachChord(0);

    expect(tone.Transport.pause).toHaveBeenCalledWith(1);
    expect(isWaitingForNotes()).toBe(true);
  });

  it("chế độ Auto Play không dừng ở hợp âm và bỏ qua phím người chơi", () => {
    useWorkspaceStore.setState({ currentMode: "AUTO_PLAY" });
    reachChord(0);
    handleUserNote("C4");

    expect(tone.Transport.pause).not.toHaveBeenCalled();
    expect(isWaitingForNotes()).toBe(false);
  });

  it("chưa bắt đầu bài: bấm một nốt của hợp âm đầu thì tua tới hợp âm đó và phát", async () => {
    tone.Transport.state = "stopped";
    clock.songTime = 0;
    handleUserNote("E4");
    await Promise.resolve();

    expect(setSongTime).toHaveBeenCalledWith(1);
    expect(tone.Transport.start).toHaveBeenCalledTimes(1);
  });
});
