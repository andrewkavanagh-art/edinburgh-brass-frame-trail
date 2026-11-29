import { describe, expect, it } from "vitest";
import { heroPhotograph, stopPhotographs } from "@/data/trail-photographs";
import charlotteSquare from "@/assets/charlotte-square.asset.json";
import originalHero from "@/assets/dean-village.asset.json";

describe("Unique location photographs", () => {
  it("assigns a different photograph to each of the ten stops", () => {
    expect(stopPhotographs).toHaveLength(10);
    const urls = stopPhotographs.map((photo) => photo?.url);
    expect(urls.every((url) => typeof url === "string" && url.length > 0)).toBe(true);
    expect(new Set(urls).size).toBe(10);
  });
  it("preserves the hero without reusing it at any stop", () => {
    expect(heroPhotograph?.url).toBe(originalHero.url);
    expect(stopPhotographs.some((photo) => photo?.url === originalHero.url)).toBe(false);
  });
  it("keeps Charlotte Square only at stop 6", () => {
    expect(stopPhotographs[5]?.url).toBe(charlotteSquare.url);
    expect(stopPhotographs.filter((photo) => photo?.url === charlotteSquare.url)).toHaveLength(1);
  });
  it("matches stop 3 to the Frederick Street north-facing photograph", () => {
    expect(stopPhotographs[2]?.source).toBe("https://commons.wikimedia.org/wiki/File:Frederick_Street,_Edinburgh_-_geograph.org.uk_-_932027.jpg");
  });
  it("matches stop 7 to Moray Place", () => {
    expect(stopPhotographs[6]?.source).toBe("https://commons.wikimedia.org/wiki/File:Moray_Place,_Edinburgh_-_geograph.org.uk_-_7272125.jpg");
  });
  it("matches stop 8 to the view from Dean Bridge", () => {
    expect(stopPhotographs[7]?.source).toBe("https://commons.wikimedia.org/wiki/File:View_from_Dean_Bridge_-_geograph.org.uk_-_3515236.jpg");
  });
  it("matches stop 9 to a separate waterside view", () => {
    expect(stopPhotographs[8]?.source).toBe("https://commons.wikimedia.org/wiki/File:Dean_Village,_Edinburgh_-_geograph.org.uk_-_5616580.jpg");
    expect(stopPhotographs[8]?.url).not.toBe(stopPhotographs[7]?.url);
  });
});