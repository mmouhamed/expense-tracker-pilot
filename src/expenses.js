export const add = (list, e) => [...list, e];
export const remove = (list, id) => list.filter((e) => e.id !== id);
export const filterByMonth = (list, month) => list.filter((e) => e.date.startsWith(month));
export const totalsByCategory = (list) =>
  list.reduce((t, e) => ({ ...t, [e.category]: (t[e.category] ?? 0) + e.amount }), {});
