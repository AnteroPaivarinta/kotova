import type { EventInput } from '@fullcalendar/react';

const calculateEmployeeHours = (
  date: string,
  events: EventInput[],
  employeeId: string
): number => {
  // Selvitetään viikon maanantai
  const monday = new Date(`${date}T00:00:00`);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));

  // Seuraavan viikon maanantai
  const nextMonday = new Date(monday);
  nextMonday.setDate(monday.getDate() + 7);

  return events.reduce((total, event) => {
    // Tarkistetaan työntekijän ID
    if (event.employee?.id !== employeeId) {
      return total;
    }

    if (
      !event.start ||
      !event.end ||
      typeof event.start !== 'string' ||
      typeof event.end !== 'string'
    ) {
      return total;
    }

    // Muutetaan alkamis- ja päättymisajat Date-olioiksi
    const start = new Date(event.start);
    const end = new Date(event.end);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return total;
    }

    // Tarkistetaan, kuuluuko tapahtuma kyseiseen viikkoon
    if (start < monday || start >= nextMonday) {
      return total;
    }

    // Lasketaan työvuoron kesto tunteina
    const hours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);

    return total + hours;
  }, 0);
};

export default calculateEmployeeHours;