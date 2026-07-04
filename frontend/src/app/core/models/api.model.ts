/** Mirrors the `{ data: ... }` envelope returned by the NestJS controllers. */
export interface ApiEnvelope<T> {
  data: T;
}

/** Mirrors `{ status: true }` responses. */
export interface StatusResponse {
  status: boolean;
}

/** Mirrors `{ status, created, data: { id } }` from TeamsController.store(). */
export interface CreatedResponse {
  status: boolean;
  created: boolean;
  data: { id: number };
}
