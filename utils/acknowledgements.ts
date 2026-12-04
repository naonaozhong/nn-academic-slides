export interface Person {
  name: string
  portrait?: string
  role?: string
  contribution?: string
  affiliation?: string
  objectPosition?: string
}

export interface AcknowledgementsData {
  labName: string
  description?: string
  notice?: string
  featured?: Person
  members?: Person[]
  collaborators?: { institution: string; people: Person[] }[]
  funding?: { name: string; logo?: string; grant?: string }[]
}
