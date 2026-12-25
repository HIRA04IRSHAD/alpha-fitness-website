import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'plan',
  title: 'Plan',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'Plan name', type: 'string', description: 'For example Monthly or 3 months', validation: (r) => r.required()}),
    defineField({name: 'price', title: 'Price', type: 'string', description: 'As it should show, for example ₹1,500'}),
    defineField({name: 'priceNote', title: 'Under the price', type: 'string', description: 'For example per month, or plus GST'}),
    defineField({name: 'features', title: "What's included", type: 'array', of: [{type: 'string'}]}),
    defineField({name: 'badge', title: 'Badge', type: 'string', description: 'Optional, for example Popular pick. Plans with a badge are highlighted.'}),
    defineField({name: 'order', title: 'Order on the page', type: 'number', initialValue: 1}),
  ],
  orderings: [{title: 'Order on the page', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'name', subtitle: 'price'}},
})
