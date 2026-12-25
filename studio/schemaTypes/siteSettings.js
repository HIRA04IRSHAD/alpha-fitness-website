import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Home page',
  type: 'document',
  fields: [
    defineField({name: 'tagline', title: 'Small line above the headline', type: 'string', initialValue: 'Elite training facility • Pilibhit'}),
    defineField({name: 'headlineTop', title: 'Headline, first line', type: 'string', initialValue: 'Forge your'}),
    defineField({name: 'headlineGold', title: 'Headline, gold word', type: 'string', initialValue: 'strongest'}),
    defineField({name: 'headlineBottom', title: 'Headline, last line', type: 'string', initialValue: 'self.'}),
    defineField({name: 'subline', title: 'Line under the headline', type: 'string', initialValue: 'Alpha Fitness, by Harsh Tomar.'}),
    defineField({name: 'ticker', title: 'Moving strip words', type: 'array', of: [{type: 'string'}]}),
  ],
  preview: {prepare: () => ({title: 'Home page'})},
})
