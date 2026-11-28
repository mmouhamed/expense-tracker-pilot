const KEY = "expenses:v1";
export function loadExpenses() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
export function saveExpenses(expenses) {
  localStorage.setItem(KEY, JSON.stringify(expenses));
}
