export const profile = {
  name: 'Bobby Caya',
  role: 'Telecom Engineer',
  portrait: { src: '/reel_image5_3x.jpg', alt: 'Bobby Caya on a rocky coast' },
}

// To add a photo, put it in public/ and add its URL and alt text here.
export const photos = [
  { src: '/reel_image2_3x.jpg', alt: 'My vinyl listening setup' },
  { src: '/reel_image7_3x.jpg', alt: 'At Bryce Canyon' },
  { src: '/reel_image1_3x.jpg', alt: 'The Wendover Will sign' },
  { src: '/reel_image6_3x.jpg', alt: 'Illustration of a cactus character' },
  { src: '/reel_image3_3x.jpg', alt: 'Sitting on rocks beside a waterfall' },
  { src: '/reel_image4_3x.jpg', alt: 'Standing by a large tree in the forest' },
]

// Add a card here. Set external for a link outside the portfolio.
export const projects = [
  {
    title: 'My Discogs Collection',
    href: '/records',
    image: '/project_1.png',
    tags: ['React', 'Express', 'Discogs API'],
    description: 'A searchable vinyl collection built with React and an Express backend that pulls release data from Discogs.',
  },
  {
    title: 'National Parks Map Tracker',
    href: 'https://observablehq.com/@bobby-works/national-park-visit-tracker-in-watercolor',
    external: true,
    image: '/map-project.png',
    tags: ['JavaScript', 'JSON', 'Data visualization'],
    description: 'A watercolor map adapted into a national park visit tracker on Observable.',
  },
  {
    title: 'Cyclistic Case Study',
    href: 'https://www.kaggle.com/code/bobbycaya/case-study-cyclistic-bike-share',
    external: true,
    image: '/cyclistic-cover.png',
    tags: ['R', 'Data cleaning', 'Data visualization'],
    description: 'An analysis of bike-share data in R that compares how members and casual riders use the service.',
  },
]
