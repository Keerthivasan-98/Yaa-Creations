// Photos from the previous yaacreations.com gallery. Add a .webp to public/images/gallery and a line here.
export type Photo = { file: string; category: 'Celebrations' | 'Together' | 'At work'; caption: string; width: number; height: number };

export const photos: Photo[] = [
  { file: 'anniversary', category: 'Celebrations', caption: 'Anniversary day at the office', width: 1500, height: 1125 },
  { file: 'blue-balloons', category: 'Celebrations', caption: 'Cake and balloons', width: 1280, height: 960 },
  { file: 'all-hands-cake', category: 'Celebrations', caption: 'Many hands, one cake', width: 960, height: 960 },
  { file: 'birthday-1', category: 'Celebrations', caption: 'Birthday cake time', width: 1125, height: 1500 },
  { file: 'birthday-2', category: 'Celebrations', caption: 'Another year older', width: 1125, height: 1500 },
  { file: 'birthday-3', category: 'Celebrations', caption: 'Candles out', width: 1125, height: 1500 },
  { file: 'birthday-4', category: 'Celebrations', caption: 'A sweet break', width: 1125, height: 1500 },
  { file: 'birthday-5', category: 'Celebrations', caption: 'The first slice', width: 885, height: 1167 },
  { file: 'cake-table', category: 'Celebrations', caption: 'Gathered round the table', width: 1280, height: 960 },
  { file: 'group-balloons', category: 'Celebrations', caption: 'The whole crew celebrating', width: 1500, height: 718 },
  { file: 'team-selfie', category: 'Together', caption: 'The full-office selfie', width: 1500, height: 1125 },
  { file: 'team-lunch', category: 'Together', caption: 'Team lunch out', width: 1500, height: 1125 },
  { file: 'movie-day', category: 'Together', caption: 'Movie day', width: 1500, height: 1125 },
  { file: 'outing', category: 'Together', caption: 'Out of the office', width: 1500, height: 1125 },
  { file: 'team-office', category: 'Together', caption: 'The team at the office', width: 1500, height: 1125 },
  { file: 'festive-day', category: 'Together', caption: 'Festive best', width: 1280, height: 960 },
  { file: 'rooftop', category: 'Together', caption: 'Evening on the rooftop', width: 1280, height: 960 },
  { file: 'rooftop-meal', category: 'Together', caption: 'Lunch on the terrace', width: 1280, height: 960 },
  { file: 'yaaconnect-event', category: 'At work', caption: 'Presenting Yaa Connect', width: 1080, height: 1080 },
  { file: 'working-session', category: 'At work', caption: 'A working session', width: 960, height: 960 },
  { file: 'conference-room', category: 'At work', caption: 'Around the conference table', width: 1280, height: 960 },
  { file: 'stand-up', category: 'At work', caption: 'All-hands stand-up', width: 1500, height: 1125 },
  { file: 'team-talk', category: 'At work', caption: 'A word with the team', width: 1280, height: 960 },
  { file: 'brand-wall', category: 'At work', caption: 'At the brand wall', width: 1280, height: 960 },
];
export const src = (p: Photo) => `/images/gallery/${p.file}.webp`;
