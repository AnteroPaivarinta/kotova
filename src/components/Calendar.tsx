
import { Calendar, type EventInput } from '@fullcalendar/react';
import { useEvents } from './EventsContext';

import themePlugin from '@fullcalendar/react/themes/monarch';
import dayGridPlugin from '@fullcalendar/react/daygrid';
import listPlugin from '@fullcalendar/react/list';
import interactionPlugin from '@fullcalendar/react/interaction';

import '../app.css';
import '@fullcalendar/react/skeleton.css';
import '@fullcalendar/react/themes/monarch/theme.css';
import '@fullcalendar/react/themes/monarch/palettes/purple.css';

import type { CalendarProps, IEmployee } from '../types';
import type { EventClickInfo } from '@fullcalendar/react';

import employees from './employees';
import calculateEmployeeHours from '../functions/calculateEmployeeHours';

export const CalendarComponent = ({ employeeId }: CalendarProps) => {

  // Haetaan tapahtumat Contextista
  const { events, setEvents } = useEvents();

  // Suodatetaan tapahtumat työntekijän ID:n perusteella
  const visibleEvents = employeeId
    ? events.filter(
        (event) =>
          (event as EventInput & { employee?: IEmployee })
            .employee?.id === employeeId
      )
    : events;

  // Poistetaan tapahtuma ja etsitään korvaava työntekijä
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

    // Etsitään korvaava työntekijä
    const replacementEmployee = employees.find(
      (employee: IEmployee) => {
        if (employee.id === currentEmployeeId) return false;

        return calculateEmployeeHours(date, events, employee.id) < 37.5;
      }
    );

    // Poistetaan alkuperäinen tapahtuma
    const editedEvents = events.filter(
      (event: EventInput) => event.id !== info.event.id
    );

    // Jos korvaavaa työntekijää ei löydy, poistetaan tapahtuma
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

    // Päivitetään Context
    setEvents(editedEvents);
  };

  return (
    <Calendar
      colorScheme="light"
      plugins={[
        themePlugin,
        dayGridPlugin,
        listPlugin,
        interactionPlugin,
      ]}
      editable={!employeeId}
      eventClick={employeeId ? undefined : handleEventClick}
      headerToolbar={{
        start: 'today prev,next title',
        end: 'dayGridMonth,dayGridWeek,listWeek',
      }}
      eventDrop={(info) => {
        const updatedEvent = info.event;
        const start = updatedEvent.start;
        const end = updatedEvent.end;

        if (!start) {
          info.revert();
          return;
        }

        setEvents((prevEvents) =>
          prevEvents.map((event) =>
            event.id === updatedEvent.id
              ? {
                  ...event,
                  start: start.toISOString(),
                  end: end?.toISOString(),
                }
              : event
          )
        );
      }}
      events={visibleEvents}
      initialView="dayGridMonth"
    />
  );
};

export default CalendarComponent;
