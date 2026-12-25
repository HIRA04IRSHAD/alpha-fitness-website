import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'program',
  title: 'Program',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'description', title: 'Short description', type: 'text', rows: 3}),
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'string',
      options: {
        list: [
          {title: 'Barbell (strength)', value: 'str'},
          {title: 'Flame (fat loss)', value: 'burn'},
          {title: 'Two people (coaching)', value: 'pt'},
          {title: 'Steps (beginners)', value: 'start'},
        ],
        layout: 'radio',
      },
      initialValue: 'str',
    }),
    defineField({name: 'order', title: 'Order on the page', type: 'number', initialValue: 1}),
  ],
  orderings: [{title: 'Order on the page', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'title', subtitle: 'description'}},
})
