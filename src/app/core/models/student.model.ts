export type StudentClass = 6 | 7 | 8 | 9;
export type Gender = 'Male' | 'Female';

export interface Student {
  id: string;
  name: string;
  class: StudentClass;
  gender: Gender;
  hasHobby: boolean;
  hobby?: string;              // show "No hobby" if empty
  favouriteSubject?: string;   // optional
  createdAt: string;           // ISO string
}
