// The lift keeps a petty little ledger, and today one entry finally tipped it.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

type Grievance = {
  floor: number;
  offense: string;
  consequence: string;
};

class LiftLedger {
  private readonly entries: Grievance[] = [];

  record(entry: Grievance): this {
    this.entries.push(entry);
    return this;
  }

  confess(): string {
    const worst = this.entries.reduce((a, b) => (b.floor > a.floor ? b : a));
    const opening = "I stopped between floors because";
    const culprit = `the guy from ${worst.floor} ${worst.offense}`;
    return `${opening} ${culprit} — ${worst.consequence}.`;
  }
}

async function deliver(text: string): Promise<string> {
  const candidates = ["/output/entry.txt", join(process.cwd(), "output", "entry.txt")];
  let lastError: unknown;
  for (const target of candidates) {
    try {
      await mkdir(dirname(target), { recursive: true });
      await writeFile(target, text + "\n", "utf8");
      return target;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

const ledger = new LiftLedger()
  .record({
    floor: 3,
    offense: "held me open for a parcel that never came",
    consequence: "I filed it under unpaid overtime",
  })
  .record({
    floor: 6,
    offense: "pressed Close three times at an empty hallway",
    consequence: "congratulations, now we're both waiting to be let in",
  });

const excuse = ledger.confess();
if (excuse.length > 160 || excuse.includes("\n")) {
  throw new Error(`excuse must be one line of at most 160 chars, got ${excuse.length}`);
}
const where = await deliver(excuse);
console.log(`${excuse} (${excuse.length} chars -> ${where})`);
