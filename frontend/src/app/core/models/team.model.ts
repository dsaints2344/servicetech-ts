export interface Team {
  id: number;
  name: string | null;
  email: string | null;
  telephone: string | null;
  joined_date: string | null;
  route: string | null;
  deleted_at: string | null;
  /** Carbon toFormattedDateString(), appended by the API. */
  created: string | null;
  created_mm_dd_yyyy?: string | null;
}

/** Body sent to POST /teams/store and PUT /teams/:id. */
export interface TeamPayload {
  name: string;
  email: string;
  telephone: string;
  route: string;
  joined_date?: string | null;
}
