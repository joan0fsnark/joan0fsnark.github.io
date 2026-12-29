// Class time and included setup/cleanup are both paid time.
// Store money as integer cents and round only the per-person display.
const classRates = (() => {
  const hourly = 4000;
  const sessions = [
    {minutes: 60, setup: 30, base: 6000},
    {minutes: 90, setup: 30, base: 8000},
    {minutes: 120, setup: 30, base: 10000}
  ];
  function quote(index, students) {
    if (!Number.isInteger(students) || students < 1 || students > 6 ||
        !Number.isInteger(index) || !sessions[index]) throw new RangeError('Invalid class selection');
    const session = sessions[index];
    const total = Math.max(session.base, Math.ceil((session.minutes + session.setup) * hourly / 60));
    return { ...session, total, students, each: Math.ceil(total / students) };
  }
  const money = cents => '$' + (cents / 100).toFixed(cents % 100 ? 2 : 0);
  return {sessions, quote, money, hourly};
})();
