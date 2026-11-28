export const toPence = (input) => Math.round(Number.parseFloat(input) * 100);
export const formatMoney = (pence, currency = "GBP", locale = "en-GB") =>
  new Intl.NumberFormat(locale, { style: "currency", currency }).format(pence / 100);
