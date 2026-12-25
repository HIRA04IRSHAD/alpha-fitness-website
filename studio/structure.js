export const singletonTypes = new Set(['siteSettings', 'trainer', 'contact'])

const single = (S, type, title) =>
  S.listItem().title(title).id(type).child(S.document().schemaType(type).documentId(type).title(title))

export const structure = (S) =>
  S.list()
    .title('Content')
    .items([
      single(S, 'siteSettings', 'Home page'),
      S.documentTypeListItem('program').title('Programs'),
      S.documentTypeListItem('plan').title('Plans and prices'),
      S.documentTypeListItem('timing').title('Timings'),
      single(S, 'trainer', 'Trainer'),
      S.documentTypeListItem('galleryPhoto').title('Gallery'),
      single(S, 'contact', 'Contact'),
    ])
