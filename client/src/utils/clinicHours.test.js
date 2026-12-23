import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  formatDayRange,
  formatTimeLabel,
  getClinicOpenStatus,
  getZonedParts,
} from './clinicHours.js';

function createHoursConfig(overrides = {}) {
  return {
    timezone: 'Asia/Kolkata',
    weekly: {
      monday: [
        { open: '09:00', close: '13:00' },
        { open: '17:00', close: '21:00' },
      ],
      tuesday: [
        { open: '09:00', close: '13:00' },
        { open: '17:00', close: '21:00' },
      ],
      wednesday: [
        { open: '09:00', close: '13:00' },
        { open: '17:00', close: '21:00' },
      ],
      thursday: [
        { open: '09:00', close: '13:00' },
        { open: '17:00', close: '21:00' },
      ],
      friday: [
        { open: '09:00', close: '13:00' },
        { open: '17:00', close: '21:00' },
      ],
      saturday: [
        { open: '09:00', close: '13:00' },
        { open: '17:00', close: '21:00' },
      ],
      sunday: [],
    },
    closedDates: [],
    temporaryClosureMessage: '',
    ...overrides,
  };
}

// Helper to construct a Date representing an exact IST wall-clock moment.
function istDate(isoDateTime) {
  return new Date(`${isoDateTime}+05:30`);
}

describe('clinicHours formatting', () => {
  it('formats 24-hour times into compact 12-hour labels', () => {
    assert.equal(formatTimeLabel('00:00'), '12 AM');
    assert.equal(formatTimeLabel('09:00'), '9 AM');
    assert.equal(formatTimeLabel('12:00'), '12 PM');
    assert.equal(formatTimeLabel('13:30'), '1:30 PM');
    assert.equal(formatTimeLabel('21:00'), '9 PM');
    assert.equal(formatTimeLabel('24:00'), '12 AM');
  });

  it('formats daily slot ranges and empty days', () => {
    assert.equal(
      formatDayRange([
        { open: '09:00', close: '13:00' },
        { open: '17:00', close: '21:00' },
      ]),
      '9 AM – 1 PM, 5 PM – 9 PM'
    );
    assert.equal(formatDayRange([]), 'Closed');
  });
});

describe('getClinicOpenStatus in Asia/Kolkata', () => {
  it('reports "Open now, till 9 PM" at 8:00 PM IST on a weekday', () => {
    // 2026-12-24 is a Thursday
    const status = getClinicOpenStatus(
      createHoursConfig(),
      istDate('2026-12-24T20:00:00')
    );

    assert.equal(status.isOpen, true);
    assert.equal(status.reason, 'open');
    assert.equal(status.statusText, 'Open now, till 9 PM');
    assert.equal(status.closesAt, '9 PM');
    assert.equal(status.nextOpening, null);
    assert.equal(status.dateKey, '2026-12-24');
    assert.equal(status.todayKey, 'thursday');
  });

  it('treats exact opening time as open and exact closing time as closed', () => {
    const config = createHoursConfig();

    const atOpen = getClinicOpenStatus(config, istDate('2026-12-24T17:00:00'));
    assert.equal(atOpen.isOpen, true);
    assert.equal(atOpen.statusText, 'Open now, till 9 PM');

    const atClose = getClinicOpenStatus(config, istDate('2026-12-24T21:00:00'));
    assert.equal(atClose.isOpen, false);
    assert.equal(atClose.reason, 'outside_hours');
    assert.equal(atClose.nextOpeningText, 'Opens tomorrow at 9 AM');
  });

  it('returns later slot today during afternoon break between shifts', () => {
    const status = getClinicOpenStatus(
      createHoursConfig(),
      istDate('2026-12-24T14:30:00')
    );

    assert.equal(status.isOpen, false);
    assert.equal(status.reason, 'outside_hours');
    assert.equal(status.nextOpening.dateKey, '2026-12-24');
    assert.equal(status.nextOpeningText, 'Opens today at 5 PM');
  });

  it('returns later slot today before morning opening', () => {
    const status = getClinicOpenStatus(
      createHoursConfig(),
      istDate('2026-12-24T07:45:00')
    );

    assert.equal(status.isOpen, false);
    assert.equal(status.nextOpeningText, 'Opens today at 9 AM');
  });

  it('skips closed weekday (Sunday) when Saturday evening closes', () => {
    // 2026-12-26 is Saturday; 2026-12-27 is Sunday (closed)
    const status = getClinicOpenStatus(
      createHoursConfig(),
      istDate('2026-12-26T21:30:00')
    );

    assert.equal(status.isOpen, false);
    assert.equal(status.nextOpening.dateKey, '2026-12-28');
    assert.equal(status.nextOpeningText, 'Opens Monday at 9 AM');
  });

  it('reports closed on Sunday and opens tomorrow (Monday)', () => {
    // 2026-12-27 is Sunday
    const status = getClinicOpenStatus(
      createHoursConfig(),
      istDate('2026-12-27T11:00:00')
    );

    assert.equal(status.isOpen, false);
    assert.equal(status.reason, 'closed_day');
    assert.equal(status.nextOpening.dateKey, '2026-12-28');
    assert.equal(status.nextOpeningText, 'Opens tomorrow at 9 AM');
  });

  it('computes date and weekday in IST across UTC midnight boundary', () => {
    // 2026-12-24T18:45:00Z is 2026-12-25 00:15 IST (Friday)
    const utcInstant = new Date('2026-12-24T18:45:00Z');
    const zoned = getZonedParts(utcInstant, 'Asia/Kolkata');

    assert.equal(zoned.dateKey, '2026-12-25');
    assert.equal(zoned.weekdayKey, 'friday');
    assert.equal(zoned.hour, 0);
    assert.equal(zoned.minute, 15);

    const status = getClinicOpenStatus(
      createHoursConfig({ closedDates: ['2026-12-25'] }),
      utcInstant
    );
    assert.equal(status.isOpen, false);
    assert.equal(status.reason, 'closed_date');
    assert.equal(status.nextOpening.dateKey, '2026-12-26');
    assert.equal(status.nextOpeningText, 'Opens tomorrow at 9 AM');
  });

  it('respects closedDates when today is listed', () => {
    const config = createHoursConfig({ closedDates: ['2026-12-24'] });
    const status = getClinicOpenStatus(config, istDate('2026-12-24T10:00:00'));

    assert.equal(status.isOpen, false);
    assert.equal(status.reason, 'closed_date');
    assert.equal(status.statusText, 'Closed today');
    assert.equal(status.nextOpening.dateKey, '2026-12-25');
    assert.equal(status.nextOpeningText, 'Opens tomorrow at 9 AM');
  });

  it('skips consecutive closedDates and closed weekdays for next opening time', () => {
    // 2026-12-24 (Thu) closed, 2026-12-25 (Fri) closed, 2026-12-26 (Sat) closed,
    // 2026-12-27 (Sun) weekly closed -> next open is Mon 2026-12-28
    const config = createHoursConfig({
      closedDates: ['2026-12-24', ' 2026-12-25 ', '2026-12-26'],
    });
    const status = getClinicOpenStatus(config, istDate('2026-12-24T19:00:00'));

    assert.equal(status.isOpen, false);
    assert.equal(status.reason, 'closed_date');
    assert.equal(status.nextOpening.dateKey, '2026-12-28');
    assert.equal(status.nextOpeningText, 'Opens Monday at 9 AM');
  });

  it('skips tomorrow if tomorrow is in closedDates after closing today', () => {
    // Thu 2026-12-24 at 21:30 IST, Fri 2026-12-25 is closed -> Sat 2026-12-26
    const config = createHoursConfig({ closedDates: ['2026-12-25'] });
    const status = getClinicOpenStatus(config, istDate('2026-12-24T21:30:00'));

    assert.equal(status.isOpen, false);
    assert.equal(status.reason, 'outside_hours');
    assert.equal(status.nextOpening.dateKey, '2026-12-26');
    assert.equal(status.nextOpeningText, 'Opens Saturday at 9 AM');
  });

  it('handles year rollover and >6-day closedDates streak cleanly', () => {
    const config = createHoursConfig({
      closedDates: [
        '2027-01-01',
        '2027-01-02',
        '2027-01-04',
        '2027-01-05',
        '2027-01-06',
        '2027-01-07',
      ],
    });
    // 2026-12-31 (Thu) at 22:00 IST -> skips Jan 1,2, Sun 3, Mon 4, Tue 5, Wed 6, Thu 7
    // Opens Fri, 8 Jan 2027
    const status = getClinicOpenStatus(config, istDate('2026-12-31T22:00:00'));

    assert.equal(status.isOpen, false);
    assert.equal(status.nextOpening.dateKey, '2027-01-08');
    assert.equal(status.nextOpeningText, 'Opens Fri, 8 Jan at 9 AM');
  });

  it('respects temporaryClosureMessage over open hours and hides next opening time', () => {
    const config = createHoursConfig({
      temporaryClosureMessage: '  Clinic is temporarily closed for renovation.  ',
    });
    const status = getClinicOpenStatus(config, istDate('2026-12-24T20:00:00'));

    assert.equal(status.isOpen, false);
    assert.equal(status.reason, 'temporary_closure');
    assert.equal(status.statusText, 'Temporarily closed');
    assert.equal(status.message, 'Clinic is temporarily closed for renovation.');
    assert.equal(status.nextOpening, null);
    assert.equal(status.nextOpeningText, null);
  });

  it('ignores whitespace-only temporaryClosureMessage', () => {
    const config = createHoursConfig({
      temporaryClosureMessage: '   ',
    });
    const status = getClinicOpenStatus(config, istDate('2026-12-24T20:00:00'));

    assert.equal(status.isOpen, true);
    assert.equal(status.statusText, 'Open now, till 9 PM');
  });

  it('returns null nextOpening when no days are open within lookahead window', () => {
    const config = createHoursConfig({
      weekly: {
        monday: [],
        tuesday: [],
        wednesday: [],
        thursday: [],
        friday: [],
        saturday: [],
        sunday: [],
      },
    });
    const status = getClinicOpenStatus(config, istDate('2026-12-24T10:00:00'));

    assert.equal(status.isOpen, false);
    assert.equal(status.statusText, 'Closed');
    assert.equal(status.nextOpening, null);
    assert.equal(status.nextOpeningText, null);
  });

  it('throws a clear error when a slot has close <= open', () => {
    assert.throws(
      () => formatDayRange([{ open: '09:00', close: '09:00' }]),
      /Invalid clinic hours slot "09:00 - 09:00": close time must be after open time/
    );

    assert.throws(
      () =>
        getClinicOpenStatus(
          createHoursConfig({
            weekly: {
              ...createHoursConfig().weekly,
              thursday: [{ open: '17:00', close: '13:00' }],
            },
          }),
          istDate('2026-12-24T10:00:00')
        ),
      /Invalid clinic hours slot "17:00 - 13:00": close time must be after open time/
    );
  });

  it('throws when a future weekday contains an invalid slot while finding next opening', () => {
    const config = createHoursConfig({
      weekly: {
        ...createHoursConfig().weekly,
        friday: [{ open: '10:00', close: '10:00' }],
      },
    });

    assert.throws(
      () => getClinicOpenStatus(config, istDate('2026-12-24T21:30:00')),
      /Invalid clinic hours slot "10:00 - 10:00": close time must be after open time/
    );
  });
});
