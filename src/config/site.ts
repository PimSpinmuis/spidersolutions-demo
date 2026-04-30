export const serviceTypeValues = [
  "lekkage",
  "verstopping",
  "cv-ketel",
  "sanitair",
  "spoed",
  "inspectie",
] as const;

export type ServiceType = (typeof serviceTypeValues)[number];

export const site = {
  name: "Rotterdam Loodgieters Service",
  phone: "010 123 45 67",
  email: "service@rotterdamloodgieters.nl",
  responseTime: "Binnen 15 minuten reactie",
  serviceArea: "Rotterdam en omgeving",
  fromEmail: "Rotterdam Loodgieters Service <onboarding@resend.dev>",
  serviceTypes: [
    { value: "lekkage", label: "Lekkage" },
    { value: "verstopping", label: "Verstopping" },
    { value: "cv-ketel", label: "CV-ketel storing" },
    { value: "sanitair", label: "Sanitair plaatsen of repareren" },
    { value: "spoed", label: "Spoedklus" },
    { value: "inspectie", label: "Inspectie of onderhoud" },
  ] satisfies Array<{ value: ServiceType; label: string }>,
};
