export const previewStudents = [
  ['Lindsay Collins-Pacocha', 'Wisconsin · SESP', 'SESP', 'Wisconsin', 'Lindsay.png'],
  ['Stacy Cho', 'South Korea · Weinberg', 'Weinberg', 'South Korea', 'Stacy.png'],
  ['Avery Lane', 'Liked your profile', 'McCormick', '', 'Avery.png'],
  ['Alex Morgan', 'Frequently viewed', 'Medill', '', 'Alex.png'],
].map(([name, caption, college, hometown, photo], index) => ({
  id: 'sample-' + index, name, caption, college, hometown,
  image: '/images/' + photo,
}));
