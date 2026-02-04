import { type SchemaTypeDefinition } from 'sanity'
import wish from './wish' // Import your wish schema

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [wish], // Add it to this array
}