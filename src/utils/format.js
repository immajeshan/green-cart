import { CURRENCY_SYMBOL } from "../config/constants.js";

export const formatMoney = (amount) => `${CURRENCY_SYMBOL}${amount}`;

export const pluralize = (count, singular, plural = `${singular}s`) => `${count} ${count === 1 ? singular : plural}`;
