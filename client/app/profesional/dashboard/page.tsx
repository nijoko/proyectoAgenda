"use client";
import { useState, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import { DateSelectArg, EventClickArg } from "@fullcalendar/core";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";

export default function DashboardProfesional() {
  const [events, setEvents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar disponibilidad del calendario
  const loadAvailability = async () => {
    const accessToken = localStorage.getItem("profesional_access_token");
    
    try {
      const response = await fetch(
        "https://www.googleapis.com/calendar/v3/calendars/primary/events?" +
        new URLSearchParams({
          q: "DISPONIBLE",
          timeMin: new Date().toISOString(),
          maxResults: "100",
          singleEvents: "true",
          orderBy: "startTime"
        }),
        {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        }
      );

      const data = await response.json();
      setEvents(data.items || []);
    } catch (error) {
      console.error("Error cargando disponibilidad:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Crear nuevo bloque de disponibilidad
  const createAvailability = async (start: string, end: string) => {
    const accessToken = localStorage.getItem("profesional_access_token");
    
    await fetch(
      "https://www.googleapis.com/calendar/v3/calendars/primary/events",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          summary: "DISPONIBLE",
          start: { dateTime: start },
          end: { dateTime: end },
          colorId: "5" // Verde
        })
      }
    );
    
    loadAvailability();
  };

  // Eliminar disponibilidad
  const deleteAvailability = async (eventId: string) => {
    const accessToken = localStorage.getItem("profesional_access_token");
    
    await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/primary/events/${eventId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      }
    );
    
    loadAvailability();
  };

  // Cargar disponibilidad inicial
  useEffect(() => {
    loadAvailability();
  }, []);

  // Vista de carga
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-xl font-semibold">
          Cargando calendario...
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 h-screen">
      <FullCalendar
        plugins={[timeGridPlugin, interactionPlugin]}
        initialView="timeGridWeek"
        selectable={true}
        locale="es"
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "timeGridDay,timeGridWeek"
        }}
        events={events.map(event => ({
          id: event.id,
          title: event.summary,
          start: event.start.dateTime,
          end: event.end.dateTime,
          backgroundColor: "#4CAF50",
          borderColor: "#388E3C"
        }))}
        select={(info: DateSelectArg) => {
          if (confirm("¿Crear horario disponible en este período?")) {
            createAvailability(
              info.start.toISOString(),
              info.end.toISOString()
            );
          }
        }}
        eventClick={(info: EventClickArg) => {
          if (confirm("¿Eliminar este horario disponible?")) {
            deleteAvailability(info.event.id);
          }
        }}
        height="100%"
      />
    </div>
  );
}