import { api } from "../../../app/utils/api";
import { AgendarHoraEntity } from "../domain/reserva";

export async function crearReservaInfra(reserva: AgendarHoraEntity) {
  return api("/api/reservas", {
    method: "POST",
    body: JSON.stringify(reserva),
  });
}