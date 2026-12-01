import type { Currency } from "@/shared/lib/money";
import type { PageTone } from "@/shared/lib/navigation";
import type { IconName } from "@/shared/ui/Icon/icons";

// The event that opens the palette from a button anywhere in the app
export const OPEN_EVENT = "finance:command-palette";

// Opens the command palette, as Ctrl+K or Cmd+K does
export const openCommandPalette = () => {
  window.dispatchEvent(new Event(OPEN_EVENT));
};

// The event that opens the list of keyboard shortcuts
export const SHORTCUTS_EVENT = "finance:shortcuts";

// Opens the list of keyboard shortcuts, as ? does
export const openShortcuts = () => {
  window.dispatchEvent(new Event(SHORTCUTS_EVENT));
};

type CommandGroup = "actions" | "pages" | "accounts" | "investments" | "entries";

// The groups in the order the palette lists them
export const COMMAND_GROUPS: readonly CommandGroup[] = ["actions", "pages", "accounts", "investments", "entries"];

// Left of a command: an icon on a grey disc, a page's own disc or an emoji
type CommandMark = { icon: IconName; tone?: PageTone } | { emoji: string; colorSlot?: number };

// What sits on the right: a note that the page is open, or an amount
type CommandTrailing =
  | { here: true }
  | { amount: number; currency: Currency; sign?: boolean; tone: "income" | "expense" | "muted"; strong?: boolean };

export interface Command {
  id: string;
  group: CommandGroup;
  label: string;
  hint?: string;
  keywords?: string;
  mark: CommandMark;
  trailing?: CommandTrailing;
  run: () => void;
}
