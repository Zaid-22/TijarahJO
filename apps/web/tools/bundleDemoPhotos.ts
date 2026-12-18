import type { Plugin } from "vite";
import { categories, createSeed } from "../src/demo/seed";

async function download(url: string): Promise<Uint8Array> {
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const bytes = new Uint8Array(await response.arrayBuffer());
      if (bytes.length < 1000 || bytes[0] !== 0xff || bytes[1] !== 0xd8)
        throw new Error("Expected a JPEG photograph");
      return bytes;
    } catch (error) {
      if (attempt >= 2) throw new Error(`Failed to download ${url}: ${error}`);
      await new Promise(resolve => setTimeout(resolve, 500 * (attempt + 1)));
    }
  }
}

export function bundleDemoPhotos(): Plugin {
  return {
    name: "bundle-demo-photos",
    apply: "build",
    async generateBundle() {
      const sources = [
        ...categories.map(category => category.Image),
        ...createSeed().posts.map(post => post.image),
      ];
      const files = new Set<string>();
      const jobs = sources.map(url => {
        const id = url?.match(/^https:\/\/images\.pexels\.com\/photos\/(\d+)\//)?.[1];
        if (!url || !id || files.has(id)) throw new Error(`Missing or duplicate catalog image: ${url}`);
        files.add(id);
        return { id, url };
      });
      const failures: string[] = [];
      const worker = async () => {
        for (let job = jobs.pop(); job; job = jobs.pop()) {
          const { id, url } = job;
          try {
            const source = await download(url);
            this.emitFile({ type: "asset", fileName: `demo/photos/${id}.jpg`, source });
          } catch (error) {
            failures.push(String(error));
          }
        }
      };
      await Promise.all(Array.from({ length: 6 }, worker));
      if (failures.length) throw new Error(failures.join("\n"));
      this.info(`Bundled ${files.size} Pexels photos`);
    },
  };
}
