import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'galleryPhoto',
  title: 'Gallery photo',
  type: 'document',
  fields: [
    defineField({name: 'image', title: 'Photo', type: 'image', options: {hotspot: true}, validation: (r) => r.required()}),
    defineField({name: 'caption', title: 'Caption', type: 'string', description: 'For example Weights area'}),
    defineField({name: 'order', title: 'Order on the page', type: 'number', initialValue: 1}),
  ],
  orderings: [{title: 'Order on the page', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'caption', media: 'image'}},
})
