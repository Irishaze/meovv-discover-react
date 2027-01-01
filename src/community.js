export const previewStudents = [
  ['Lindsay Collins-Pacocha', 'Wisconsin · SESP', 'SESP', 'Reading', 'Book Club', 'Lindsay.png'],
  ['Stacy Cho', 'South Korea · Weinberg', 'Weinberg', 'Music', 'Orchestra', 'Stacy.png'],
  ['Avery Lane', 'Liked your profile', 'McCormick', 'Climbing', 'Outdoors', 'Avery.png'],
  ['Alex Morgan', 'Frequently viewed', 'Medill', 'Photography', 'Photo Club', 'Alex.png'],
].map(([name, caption, Colleges, Interests, Clubs, photo], index) => ({
  id: 'sample-' + index, name, caption, Colleges, Interests, Clubs,
  image: '/images/' + photo,
}));
