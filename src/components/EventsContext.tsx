import { createContext, useContext, useState } from 'react';
import type { Dispatch, SetStateAction, ReactNode } from 'react';
import type { EventInput } from '@fullcalendar/react';

interface EventsContextType {
  events: EventInput[];
  setEvents: Dispatch<SetStateAction<EventInput[]>>;
}

const EventsContext = createContext<EventsContextType | undefined>(undefined);

export const EventsProvider = ({ children }: { children: ReactNode }) => {
  const [events, setEvents] = useState<EventInput[]>([
    { id: '1', title: 'Työntekijä 1 (7,5 h)', date: '2026-11-30' },
    { id: '2', title: 'Työntekijä 2 (4 h)', date: '2026-11-30' },
  ]);

  return (
    <EventsContext.Provider value={{ events, setEvents }}>
      {children}
    </EventsContext.Provider>
  );
};

export const useEvents = () => {
  const context = useContext(EventsContext);

  if (!context) {
    throw new Error('useEvents must be used inside EventsProvider');
  }

  return context;
};