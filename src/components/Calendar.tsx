
import { useState } from 'react';
import { Calendar, type EventInput } from '@fullcalendar/react';

import themePlugin from '@fullcalendar/react/themes/monarch';
import dayGridPlugin from '@fullcalendar/react/daygrid';
import listPlugin from '@fullcalendar/react/list';
import interactionPlugin from '@fullcalendar/react/interaction';

import '../app.css';
import '@fullcalendar/react/skeleton.css';
import '@fullcalendar/react/themes/monarch/theme.css';
import '@fullcalendar/react/themes/monarch/palettes/purple.css';
import type { IEmployee } from '../types';
import employees from './employees';
import calculateEmployeeHours from '../functions/calculateEmployeeHours';
import type { EventClickInfo } from '@fullcalendar/react';

const findById = ( id: string) => {
  return employees.find((object: IEmployee) => object.id === id)
}
const idOne = "1";
const idTwo = "2";
const idThree = "3";

const firstEmployee = findById(idOne);
const secondEmployee = findById(idTwo);
const thirdEmployee = findById(idThree);



const initialEvents: EventInput[] = [
  // Työntekijä 1: täydet 7,5 h joka arkipäivä
  { id: '1', title: firstEmployee?.name, start: '2026-11-30T08:00:00', end: '2026-11-30T15:30:00', employee: findById(idOne) },
  { id: '2', title: firstEmployee?.name, start: '2026-12-01T08:00:00', end: '2026-12-01T15:30:00', employee: findById(idOne) },
  { id: '3', title: firstEmployee?.name, start: '2026-12-02T08:00:00', end: '2026-12-02T15:30:00', employee: findById(idOne) },
  { id: '4', title: firstEmployee?.name, start: '2026-12-03T08:00:00', end: '2026-12-03T15:30:00', employee: findById(idOne) },
  { id: '5', title: firstEmployee?.name, start: '2026-12-04T08:00:00', end: '2026-12-04T15:30:00', employee: findById(idOne) },

  // Työntekijä 2: vaihtelevasti lyhyempiä työpäiviä
  { id: '6', title: secondEmployee?.name, start: '2026-11-30T08:00:00', end: '2026-11-30T12:00:00', employee: findById(idTwo) },
  { id: '7', title: secondEmployee?.name, start: '2026-12-02T09:00:00', end: '2026-12-02T14:00:00', employee: findById(idTwo) },
  { id: '8', title: secondEmployee?.name, start: '2026-12-04T08:00:00', end: '2026-12-04T11:00:00', employee: findById(idTwo) },

  // Työntekijä 3: vain pari vuoroa
  { id: '9', title: thirdEmployee?.name, start: '2026-12-01T08:00:00', end: '2026-12-01T14:00:00', employee: findById(idThree) },
  { id: '10', title: thirdEmployee?.name, start: '2026-12-03T10:00:00', end: '2026-12-03T14:00:00', employee: findById(idThree) },
];

export const CalendarComponent = () => {

  const [events, setEvents] = useState<EventInput[]>(initialEvents);

  // Poistetaan tapahtuma
 const handleEventClick = (info: EventClickInfo) => {
  const confirmed = window.confirm(
    `Haluatko varmasti poistaa tapahtuman "${info.event.title}" ja korvata sen toisella työntekijällä?`
  );

  if (!confirmed) return;

  const start = info.event.start;
  const end = info.event.end;

  if (!start || !end) return;

  // Muodostetaan päivämäärä muodossa YYYY-MM-DD
  const date = start.toLocaleDateString('sv-SE');

  // Selvitetään nykyisen työntekijän ID
  const currentEmployeeId = info.event.extendedProps.employee?.id;

  // Etsitään työntekijä, jolla on alle 37,5 h viikkotyöaikaa
  const replacementEmployee = employees.find((employee: IEmployee) => {
    if (employee.id === currentEmployeeId) return false;

    return calculateEmployeeHours(date, events, employee.id) < 37.5;
  });

  // Poistetaan alkuperäinen tapahtuma
  const editedEvents = events.filter(
    (event: EventInput) => event.id !== info.event.id
  );

  // Jos korvaavaa työntekijää ei löydy, jätetään tapahtuma poistetuksi
  if (!replacementEmployee) {
    setEvents(editedEvents);
    return;
  }

  // Luodaan uusi tapahtuma samoilla ajoilla
  const editedEvent: EventInput = {
    id: info.event.id,
    title: replacementEmployee.name,
    start: start.toISOString(),
    end: end.toISOString(),
    employee: replacementEmployee,
  };

  editedEvents.push(editedEvent);

  setEvents(editedEvents);
};

  return (
    <Calendar
      colorScheme="light"
      plugins={[
        themePlugin,
        dayGridPlugin,
        listPlugin,
        interactionPlugin
      ]}
      editable={true}
      headerToolbar={{
        start: 'add today prev,next title',
        end: 'dayGridMonth,dayGridWeek,listWeek',
      }}
      eventDrop={(info) => {
        console.log('Uusi päivämäärä:', info.event.start);
      }}
      eventClick={handleEventClick}
      events={events}
      initialView="dayGridMonth"
    />
  );
};

export default CalendarComponent;
