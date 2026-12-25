import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'contact',
  title: 'Contact',
  type: 'document',
  fields: [
    defineField({name: 'address', title: 'Street address', type: 'string', description: 'Pilibhit, Uttar Pradesh is added after it'}),
    defineField({name: 'phone', title: 'Phone', type: 'string', description: 'With country code, for example +91 98765 43210'}),
    defineField({name: 'whatsapp', title: 'WhatsApp number', type: 'string', description: 'Digits only with country code, for example 919876543210. Booking requests open WhatsApp with this number.'}),
    defineField({name: 'instagram', title: 'Gym Instagram handle', type: 'string', description: 'Without the @'}),
    defineField({name: 'mapsUrl', title: 'Google Maps link', type: 'url'}),
  ],
  preview: {prepare: () => ({title: 'Contact'})},
})
