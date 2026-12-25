import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'trainer',
  title: 'Trainer',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string', initialValue: 'Harsh Tomar'}),
    defineField({name: 'role', title: 'Role', type: 'string', description: 'For example Founder and head coach'}),
    defineField({name: 'bio', title: 'Short bio', type: 'text', rows: 4}),
    defineField({name: 'experience', title: 'Experience', type: 'string', description: 'For example 8 years'}),
    defineField({name: 'certifications', title: 'Certifications', type: 'string'}),
    defineField({name: 'instagram', title: 'Instagram handle', type: 'string', description: 'Without the @'}),
    defineField({name: 'photo', title: 'Photo', type: 'image', options: {hotspot: true}}),
  ],
  preview: {select: {title: 'name', subtitle: 'role', media: 'photo'}},
})
