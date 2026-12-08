// Stamps stay in subject order (Korean, English, math) across trips and ages.
// The game saves each operation alongside the corresponding material transfer.
const StudyBalance = (() => {
  function whole(value) {
    return Number.isSafeInteger(value) && value >= 0 ? value : 0;
  }
  function restore(record) {
    return {
      stamps: [0, 1, 2].map(i => whole(record?.stamps?.[i])),
      tickets: whole(record?.tickets)
    };
  }
  function credit(balance, subject) {
    if (!Number.isInteger(subject) || subject < 0 || subject > 2) {
      throw new RangeError('Unknown study subject');
    }
    balance.stamps[subject] += 1;
  }
  function ready(balance) {
    return Math.min(...balance.stamps);
  }
  function settle(balance) {
    const sets = ready(balance);
    balance.stamps = balance.stamps.map(count => count - sets);
    balance.tickets += sets;
    return sets;
  }
  function spend(balance) {
    if (balance.tickets === 0) return false;
    balance.tickets -= 1;
    return true;
  }
  function refund(balance) {
    balance.tickets += 1;
  }
  return {restore, credit, ready, settle, spend, refund};
})();
