// A midnight message from the other side of the bed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

class PillowText {
  private readonly grievances = [
    "you've drooled on me",
    "flipped me for the cold side",
  ];
  private readonly sting = "and still introduce me as 'just a pillow'";

  compose(): string {
    const list = this.grievances.join(", ");
    return `We need to talk: ${list}, ${this.sting}.`;
  }
}

const message = new PillowText().compose();
if (message.length > 140 || !message.endsWith(".")) {
  throw new Error("pillow text out of spec");
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), message + "\n", "utf8");
console.log(message.length);
