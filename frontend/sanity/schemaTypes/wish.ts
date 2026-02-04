export default {
  name: 'wish',
  title: 'Wish Store',
  type: 'document',
  fields: [
    {
      name: 'childName',
      title: 'Child Name',
      type: 'string',
    },
    {
      name: 'wishTitle',
      title: 'Wish Title',
      type: 'string',
    },
    {
      name: 'price',
      title: 'Price (PKR)',
      type: 'number',
    },
    {
      name: 'image',
      title: 'Wish Image',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Education', value: 'Education' },
          { title: 'Winter Care', value: 'Winter Care' },
          { title: 'Joy & Play', value: 'Joy & Play' },
        ],
      },
    },
  ],
}