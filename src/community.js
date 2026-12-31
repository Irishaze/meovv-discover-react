export const previewStudents = [
  ['Lindsay Collins-Pacocha', 'Wisconsin · SESP', 'Education', 'Reading', 'Book Club', '1494790108377-be9c29b29330'],
  ['Stacy Cho', 'South Korea · Weinberg', 'Economics', 'Music', 'Orchestra', '1534528741775-53994a69daeb'],
  ['Avery Lane', 'Liked your profile', 'Engineering', 'Climbing', 'Outdoors', '1531123897727-8f129e1688ce'],
  ['Alex Morgan', 'Frequently viewed', 'Journalism', 'Photography', 'Photo Club', '1500648767791-00dcc994a43e'],
].map(([name, caption, Majors, Interests, Clubs, photo], index) => ({
  id: 'sample-' + index, name, caption, Majors, Interests, Clubs,
  image: 'https://images.unsplash.com/photo-' + photo + '?auto=format&fit=crop&w=460&q=82',
}));
