import React from "react";
import dayjs from "dayjs";
import {
  CalendarContainer,
  mapTaskToEvent,
  mapEventToTask,
  type Task,
  type Area,
} from "pull-plan-calendar";
import "pull-plan-calendar/dist/calendar.css";

// Start of the week (Monday) so events are in the visible range when calendar opens
function getWeekStart() {
  return dayjs().startOf("week");
}

const MOCK_AREAS: Area[] = [
  { id: "area-1", name: "Development" },
  { id: "area-2", name: "Design" },
  { id: "area-3", name: "Marketing" },
];

function getMockScheduledTasks(): Task[] {
  const weekStart = getWeekStart();
  const mon = weekStart.format("YYYY-MM-DD");
  const tue = weekStart.add(1, "day").format("YYYY-MM-DD");
  const wed = weekStart.add(2, "day").format("YYYY-MM-DD");
  const thu = weekStart.add(3, "day").format("YYYY-MM-DD");
  const fri = weekStart.add(4, "day").format("YYYY-MM-DD");
  return [
    { id: "1", name: "Team standup", startDate: `${mon}T09:00:00`, endDate: `${mon}T09:30:00`, employees: [] },
    { id: "2", name: "Meeting", startDate: `${mon}T10:00:00`, endDate: `${mon}T11:00:00`, employees: [] },
    { id: "3", name: "Lunch", startDate: `${mon}T12:00:00`, endDate: `${mon}T13:00:00`, employees: [] },
    { id: "4", name: "Design review", startDate: `${mon}T14:00:00`, endDate: `${mon}T15:30:00`, employees: [] },
    { id: "5", name: "Planning", startDate: `${tue}T10:00:00`, endDate: `${tue}T12:00:00`, employees: [] },
    { id: "6", name: "1:1", startDate: `${tue}T14:00:00`, endDate: `${tue}T14:30:00`, employees: [] },
    { id: "7", name: "Workshop", startDate: `${wed}T09:00:00`, endDate: `${wed}T11:00:00`, employees: [] },
    { id: "8", name: "Demo", startDate: `${fri}T15:00:00`, endDate: `${fri}T16:00:00`, employees: [] },
  ];
}

function getMockUnscheduledTasks(): Task[] {
  const d = getWeekStart().format("YYYY-MM-DD");
  return [
    { id: "u1", name: "Backlog item", startDate: d, endDate: d, employees: [] },
    { id: "u2", name: "Triage", startDate: d, endDate: d, employees: [] },
  ];
}

export default function CalendarComponent() {
  return (
    <CalendarContainer
      showSwitcher={true}
      showTabs={true}
      areas={MOCK_AREAS}
      initialScheduledEvents={getMockScheduledTasks().map(mapTaskToEvent)}
      initialUnscheduledEvents={getMockUnscheduledTasks().map(mapTaskToEvent)}
      mapFromEvent={mapEventToTask}
    />
  );
}
