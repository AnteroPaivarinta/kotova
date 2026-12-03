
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
  const { events, setEvents } = useEvents();

  // Employee näkee vain omat vuoronsa.
  // Manager näkee kaikki vuorot.
  const visibleEvents = employeeId
    ? events.filter(
        (event) =>
          (event as EventInput & { employee?: IEmployee })
            .employee?.id === employeeId
      )
    : events;

  // Managerin toiminto: vaihdetaan vuoron työntekijä.
  const handleEventClick = (info: EventClickInfo) => {
    const confirmed = window.confirm(
      `Haluatko varmasti vaihtaa työntekijän vuorosta "${info.event.title}"?`
    );

    if (!confirmed) return;

    const start = info.event.start;
    const end = info.event.end;

    if (!start || !end) return;

    const date = start.toLocaleDateString('sv-SE');
    const currentEmployeeId = info.event.extendedProps.employee?.id;

    const replacementEmployee = employees.find(
      (employee: IEmployee) => {
        if (employee.id === currentEmployeeId) return false;

        return calculateEmployeeHours(date, events, employee.id) < 37.5;
      }
    );

    const editedEvents = events.filter(
      (event) => event.id !== info.event.id
    );

    if (!replacementEmployee) {
      setEvents(editedEvents);
      return;
    }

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

  // Employee voi poistaa oman työvuoronsa.
  const handleCancelShift = (info: EventClickInfo) => {
    const confirmed = window.confirm(
      `Haluatko varmasti perua työvuoron "${info.event.title}"?`
    );

    if (!confirmed) return;

    setEvents((prevEvents) =>
      prevEvents.filter(
        (event) => event.id !== info.event.id
      )
    );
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
      eventClick={
        employeeId
          ? handleCancelShift
          : handleEventClick
      }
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
