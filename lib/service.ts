// Texto del servicio elegido (se usa en la agenda y en "Paga tu masaje").
import type { Dict } from "./content";
import type { BookType, Level, Minutes, Pressure } from "./prices";

export type ServiceSel = {
  type: BookType;
  massage: Pressure;
  level: Level;
  min: Minutes;
  ritual: "basic" | "premium";
  place: "spa" | "domicilio";
  people: number;
  zone: "terrenas" | "limon" | "samana";
  massage2?: Pressure;
};

export function serviceLabel(t: Dict, s: ServiceSel, extras = false) {
  const b = t.booking;
  const m = t.massages;
  const parts: string[] = [b.types[s.type].t];
  // «Relajante» o, si en la pareja cada uno eligió uno distinto, «Relajante + Profundo»
  const names = s.massage2 && s.massage2 !== s.massage ? `${m.names[s.massage]} + ${m.names[s.massage2]}` : m.names[s.massage];
  if (s.type === "pareja") {
    parts.push(`Ritual Connection ${b.ritualOpts[s.ritual].t}`);
    if (s.ritual === "basic") parts.push(names);
  } else if (s.type === "grupo") {
    // Grupos: cada persona elige su masaje (el detalle va en el mensaje). En el spa, turnos de 2 personas.
    parts.push(s.place === "spa" ? `${Math.ceil(s.people / 2)} ${b.turnsWord}` : b.places.domicilio);
    if (extras) parts.push(`${s.people} ${b.people.toLowerCase()}`, ...(s.place === "domicilio" ? [b.zones[s.zone]] : []));
    return parts.join(" · ");
  } else {
    if (s.type === "domicilio") parts.push(b.villaTypes[s.people === 2 ? "pareja" : "individual"].t);
    parts.push(names);
    if (s.type === "individual") parts.push(m.levels[s.level]);
  }
  parts.push(`${s.type === "pareja" && s.ritual === "premium" ? 60 : s.min} min`);
  if (extras) {
    if (s.type === "domicilio") parts.push(b.zones[s.zone]);
  }
  return parts.join(" · ");
}
