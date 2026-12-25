import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'timing',
  title: 'Timing',
  type: 'document',
  fields: [
    defineField({name: 'days', title: 'Days', type: 'string', description: 'For example Monday to Saturday', validation: (r) => r.required()}),
    defineField({name: 'hours', title: 'Hours', type: 'string', description: 'For example 5 AM to 11 AM and 4 PM to 10 PM'}),
    defineField({name: 'order', title: 'Order on the page', type: 'number', initialValue: 1}),
  ],
  orderings: [{title: 'Order on the page', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'days', subtitle: 'hours'}},
})
