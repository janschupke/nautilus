import { describe, expect, it } from "vitest";
import {
  ALL_TOPIC_IDS,
  MANIFEST,
  findModuleIdForTopic,
  moduleParams,
  moduleTopicParams,
} from "./manifest";

describe("moduleParams", () => {
  it("gives one param per module", () => {
    expect(moduleParams()).toEqual(
      MANIFEST.modules.map((m) => ({ moduleId: m.id })),
    );
  });
});

describe("moduleTopicParams", () => {
  const pairs = moduleTopicParams();

  it("pairs every topic with its own module, once", () => {
    expect(pairs).toHaveLength(ALL_TOPIC_IDS.length);
    for (const topicId of ALL_TOPIC_IDS) {
      expect(pairs.filter((p) => p.topicId === topicId)).toEqual([
        { moduleId: findModuleIdForTopic(topicId), topicId },
      ]);
    }
  });

  it("has no topic under another module", () => {
    expect(pairs).not.toContainEqual({
      moduleId: "basics",
      topicId: "01-nmap",
    });
  });
});

describe("findModuleIdForTopic", () => {
  it("returns the module id for topics in each group", () => {
    expect(findModuleIdForTopic("01-environment")).toBe("basics");
    expect(findModuleIdForTopic("02-fhs")).toBe("filesystem");
    expect(findModuleIdForTopic("08-grep")).toBe("basics");
    expect(findModuleIdForTopic("03-wget")).toBe("networking");
    expect(findModuleIdForTopic("09-logs")).toBe("basics");
    expect(findModuleIdForTopic("01-nmap")).toBe("exploitation");
    expect(findModuleIdForTopic("01-artifacts")).toBe("forensics");
  });

  it("returns null for unknown ids", () => {
    expect(findModuleIdForTopic("99-not-a-topic")).toBeNull();
    expect(findModuleIdForTopic("")).toBeNull();
  });
});
