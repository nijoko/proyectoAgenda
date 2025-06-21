"use client";
import { useState, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import { DateSelectArg, EventClickArg } from "@fullcalendar/core";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";

// Obtiene el professional_id del backend usando el token
const getProfessionalId = async (accessToken: string) => {
  const res = await fetch("/api/profesional/me", {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  if (!res.ok) throw new Error("No se pudo obtener el ID del profesional");
  const data = await res.json();
  return data.id;
};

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

  // Crear nuevo bloque de disponibilidad (Google Calendar + Backend)
  const createAvailability = async (start: string, end: string) => {
    const accessToken = localStorage.getItem("profesional_access_token");
    // 1. Crear evento en Google Calendar
    const response = await fetch(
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
          colorId: "5"
        })
      }
    );
    const event = await response.json();

    // 2. Obtener el professional_id desde el backend
    // ...en DashboardProfesional...
    const professional_id = 1; // O el ID real de tu profesional en la base de datos
    //const professional_id = await getProfessionalId(accessToken!);

    // 3. Crear disponibilidad en tu backend
    await fetch("/api/disponibilidad", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        professional_id,
        start_time: start,
        end_time: end,
        google_event_id: event.id
      })
    });

    loadAvailability();
  };

  // Eliminar disponibilidad (Google Calendar + Backend)
  const deleteAvailability = async (eventId: string) => {
    const accessToken = localStorage.getItem("profesional_access_token");
    // 1. Eliminar evento en Google Calendar
    await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/primary/events/${eventId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      }
    );
    // 2. Eliminar disponibilidad en tu backend
    await fetch("/api/disponibilidad", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ google_event_id: eventId })
    });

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