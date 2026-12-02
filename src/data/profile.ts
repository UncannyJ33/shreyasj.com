// The one source for the About and Resume pages, so the two never disagree. SJ fills these in. Every array is empty
// today, and a section whose array is empty renders nothing at all. Do not add placeholder or invented entries.

export interface Role {
  title: string;
  organisation: string;
  start: number;
  // Leave out for a role that is still current.
  end?: number;
  // One line, optional.
  description?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: number;
  description?: string;
}

export const experience: Role[] = [];
export const education: Role[] = [];
export const certifications: Certification[] = [];
