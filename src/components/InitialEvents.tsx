import type { EventInput } from "@fullcalendar/react";
import type { IEmployee } from "../types";
import employees from "./employees";

export const initialEvents = () => {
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
  return initialEvents;

};

export default initialEvents;