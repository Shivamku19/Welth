/**
 * Check whether two dates fall in different calendar months or years.
 * @param {Date} lastAlertDate
 * @param {Date} currentDate
 * @returns {boolean}
 */
export function isNewMonth(lastAlertDate, currentDate) {
  return (
    lastAlertDate.getMonth() !== currentDate.getMonth() ||
    lastAlertDate.getFullYear() !== currentDate.getFullYear()
  );
}

/**
 * Determine whether a recurring transaction should be processed now.
 * @param {{ lastProcessed?: Date|string|null, nextRecurringDate?: Date|string }} transaction
 * @param {Date} [referenceDate]
 * @returns {boolean}
 */
export function isTransactionDue(transaction, referenceDate = new Date()) {
  if (!transaction.lastProcessed) return true;

  const nextDue = new Date(transaction.nextRecurringDate);
  return nextDue <= referenceDate;
}

/**
 * Compute the next due date for a recurring transaction interval.
 * @param {Date|string} date
 * @param {"DAILY"|"WEEKLY"|"MONTHLY"|"YEARLY"|string} interval
 * @returns {Date}
 */
export function calculateNextRecurringDate(date, interval) {
  const next = new Date(date);
  switch (interval) {
    case "DAILY":
      next.setDate(next.getDate() + 1);
      break;
    case "WEEKLY":
      next.setDate(next.getDate() + 7);
      break;
    case "MONTHLY":
      next.setMonth(next.getMonth() + 1);
      break;
    case "YEARLY":
      next.setFullYear(next.getFullYear() + 1);
      break;
  }
  return next;
}
