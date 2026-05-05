# Extend Notes

Resumen operativo del `AGENTS.md` oficial revisado antes de crear el scaffold.
No hay integracion de Extend en este repo todavia.

## Conceptos

- Extend procesa documentos con extraction, classification, splitting, parsing,
  editing y workflows.
- El SDK oficial de TypeScript se instala con `npm install extend-ai`.
- Los SDKs manejan versionado de API automaticamente cuando estan al dia.
- Para HTTP directo se requiere `Authorization: Bearer sk_...` y
  `x-extend-api-version: 2026-02-09`.

## Procesamiento

- Sync: endpoints como `/extract`, `/classify`, `/split`, `/parse` y `/edit`.
  Sirve para pruebas y archivos pequenos; timeout de 5 minutos.
- Async: endpoints `*_runs` y helpers del SDK como `createAndPoll`.
  Es el camino recomendado para produccion.
- Estados terminales comunes: `PROCESSED`, `FAILED`, `CANCELLED`.
  Workflows tambien pueden terminar en `NEEDS_REVIEW` o `REJECTED`.

## Extraction Schema

- El root debe ser un objeto.
- Los primitivos deben aceptar `null`.
- Objetos y arrays no deben ser nullable.
- Incluir `required` con todas las propiedades.
- Usar `additionalProperties: false` en todos los objetos.
- Tipos especiales utiles: date, currency y signature.

## Webhooks

- Extend firma webhooks con HMAC-SHA256.
- El SDK puede verificar y parsear eventos con helpers de webhooks.
- Si se verifica manualmente, comparar la firma contra
  `v0:{timestamp}:{body}` y rechazar timestamps viejos.

## Cuando conectemos Extend

1. Agregar `extend-ai`.
2. Crear `.env.local` con `EXTEND_API_KEY`.
3. Probar primero `client.extract()` con un archivo pequeno.
4. Pasar flujos reales a `client.extractRuns.createAndPoll()`.
5. Mantener los esquemas en codigo y validar nullability antes de enviar.
