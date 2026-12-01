// A row of a list that a deletion takes away, before the page drops it

// How long a row that left waits for the page to drop it before it shows again
export const RETURN_MS = 1500;

// The row a form lives in: a list's item, a table's row or a marked row
export const rowOf = (form: HTMLElement) => form.closest<HTMLElement>("li, tr, [data-row]");

// Sends a row away: it closes up by its own height while the deletion runs
export const leaveRow = (row: HTMLElement) => {
  row.style.setProperty("--leave-h", `${String(row.getBoundingClientRect().height)}px`);
  row.dataset.leaving = "";
};

// Shows a row again if the page kept it, at once or after a wait
export const bringBack = (row: HTMLElement, after = RETURN_MS) => {
  window.setTimeout(() => {
    delete row.dataset.leaving;
  }, after);
};
