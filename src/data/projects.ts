export interface Project {
  id: string
  title: string
  category: string
  description: string
  date: string
  location: string
  client?: string
  thumbnail: string
  images: string[]
}

export const projects: Project[] = [
  {
    id: 'urban-geometry',
    title: 'Urban Geometry',
    category: 'Architecture',
    description:
      'A study of lines, shadows, and negative space across modern metropolitan structures. This series examines how contemporary architecture frames our perception of scale and solitude within dense urban environments.',
    date: 'October 2023',
    location: 'Berlin, Germany',
    client: 'Monocle Magazine',
    thumbnail: 'https://picsum.photos/seed/urbangeometry/800/1000',
    images: [
      'https://picsum.photos/seed/urban1/1200/800',
      'https://picsum.photos/seed/urban2/1200/800',
      'https://picsum.photos/seed/urban3/800/1000',
    ],
  },
  {
    id: 'silent-faces',
    title: 'Silent Faces',
    category: 'Portraits',
    description:
      'An intimate portrait series capturing quiet resilience. Shot entirely with natural light across changing seasons, each frame seeks the moment just before expression — when character reveals itself without performance.',
    date: 'March 2023',
    location: 'St. Petersburg, Russia',
    thumbnail: 'https://picsum.photos/seed/silentfaces/800/1000',
    images: [
      'https://picsum.photos/seed/portrait1/1200/800',
      'https://picsum.photos/seed/portrait2/800/1000',
      'https://picsum.photos/seed/portrait3/1200/800',
    ],
  },
  {
    id: 'northbound',
    title: 'Northbound',
    category: 'Documentary',
    description:
      'A road documentary tracing coastal fishing communities along the Arctic Circle. Northbound documents a way of life in transition — where tradition meets the pressures of a changing climate and economy.',
    date: 'August 2022',
    location: 'Tromsø to Lofoten, Norway',
    thumbnail: 'https://picsum.photos/seed/northbound/800/1000',
    images: [
      'https://picsum.photos/seed/north1/1200/800',
      'https://picsum.photos/seed/north2/1200/800',
      'https://picsum.photos/seed/north3/800/1000',
    ],
  },
  {
    id: 'concrete-dreams',
    title: 'Concrete Dreams',
    category: 'Architecture',
    description:
      'Tokyo after hours. This series explores the brutalist and metabolist landmarks of the capital when the crowds dissolve. Concrete Dreams finds warmth in imposing structures through the glow of sodium vapor and moonlight.',
    date: 'November 2022',
    location: 'Tokyo, Japan',
    client: 'Cereal Magazine',
    thumbnail: 'https://picsum.photos/seed/concretedreams/800/1000',
    images: [
      'https://picsum.photos/seed/concrete1/1200/800',
      'https://picsum.photos/seed/concrete2/800/1000',
      'https://picsum.photos/seed/concrete3/1200/800',
    ],
  },
  {
    id: 'the-workshop',
    title: 'The Workshop',
    category: 'Documentary',
    description:
      'Inside the ateliers of Milanese craftspeople keeping analog methods alive. From bookbinders to ceramicists, The Workshop is a tribute to the patience and precision of hand-led creation.',
    date: 'June 2023',
    location: 'Milan, Italy',
    thumbnail: 'https://picsum.photos/seed/theworkshop/800/1000',
    images: [
      'https://picsum.photos/seed/workshop1/1200/800',
      'https://picsum.photos/seed/workshop2/1200/800',
      'https://picsum.photos/seed/workshop3/800/1000',
    ],
  },
  {
    id: 'light-studies',
    title: 'Light Studies',
    category: 'Fine Art',
    description:
      'An ongoing personal project investigating how light behaves in transitional spaces — doorways, corridors, windows at dawn. Minimal in composition, maximal in atmosphere.',
    date: 'Various 2023',
    location: 'Multiple Locations',
    thumbnail: 'https://picsum.photos/seed/lightstudies/800/1000',
    images: [
      'https://picsum.photos/seed/light1/1200/800',
      'https://picsum.photos/seed/light2/800/1000',
      'https://picsum.photos/seed/light3/1200/800',
    ],
  },
]
