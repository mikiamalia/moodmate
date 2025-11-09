export type MoodType = 'calm' | 'focused' | 'happy' | 'melancholy' | 'energetic';

export interface TeaSuggestion {
  name: string;
  image: any;
  note: string;
}

export interface PlaylistSuggestion {
  title: string;
  coverArt: any;
}

export interface Quote {
  text: string;
  author: string;
}

export interface MoodData {
  id: MoodType;
  label: string;
  icon: any;
  gradient: string[];
  tea: TeaSuggestion;
  playlist: PlaylistSuggestion;
  quote: Quote;
}

export const moodsData: MoodData[] = [
  {
    id: 'calm',
    label: 'Calm',
    icon: require('../assets/images/moods/calm.png'),
    gradient: ['#E6E6FA', '#4B0082', '#9370DB'],
    tea: {
      name: 'Soothing Chamomile',
      image: require('../assets/images/teas/chamomile.png'),
      note: 'A gentle blend to ease your mind and bring you into a peaceful state of tranquility.',
    },
    playlist: {
      title: 'Serene Ambient Waves',
      coverArt: require('../assets/images/playlists/calm.png'),
    },
    quote: {
      text: 'Peace comes from within. Do not seek it without.',
      author: 'Buddha',
    },
  },
  {
    id: 'focused',
    label: 'Focused',
    icon: require('../assets/images/moods/focused.png'),
    gradient: ['#4B0082', '#2F4F4F', '#8FBC8F'],
    tea: {
      name: 'Clarity Matcha',
      image: require('../assets/images/teas/matcha.png'),
      note: 'Rich in antioxidants, this vibrant tea sharpens your mind and enhances concentration.',
    },
    playlist: {
      title: 'Deep Focus Instrumentals',
      coverArt: require('../assets/images/playlists/focused.png'),
    },
    quote: {
      text: 'The successful warrior is the average man, with laser-like focus.',
      author: 'Bruce Lee',
    },
  },
  {
    id: 'happy',
    label: 'Happy',
    icon: require('../assets/images/moods/happy.png'),
    gradient: ['#FFFACD', '#FFD700', '#FFF8DC'],
    tea: {
      name: 'Uplifting Jasmine',
      image: require('../assets/images/teas/jasmine.png'),
      note: 'A fragrant, joyful tea that brightens your spirit and fills you with warmth.',
    },
    playlist: {
      title: 'Uplifting Acoustic Jams',
      coverArt: require('../assets/images/playlists/happy.png'),
    },
    quote: {
      text: 'Happiness is not something ready made. It comes from your own actions.',
      author: 'Dalai Lama',
    },
  },
  {
    id: 'melancholy',
    label: 'Melancholy',
    icon: require('../assets/images/moods/melancholy.png'),
    gradient: ['#E6E6FA', '#808080', '#D8BFD8'],
    tea: {
      name: 'Contemplative Earl Grey',
      image: require('../assets/images/teas/earl-grey.png'),
      note: 'A classic tea for reflective moments, offering comfort in times of introspection.',
    },
    playlist: {
      title: 'Melancholic Piano Dreams',
      coverArt: require('../assets/images/playlists/melancholy.png'),
    },
    quote: {
      text: 'The soul would have no rainbow if the eyes had no tears.',
      author: 'Native American Proverb',
    },
  },
  {
    id: 'energetic',
    label: 'Energetic',
    icon: require('../assets/images/moods/energetic.png'),
    gradient: ['#FFA500', '#FFD700', '#FF8C00'],
    tea: {
      name: 'Dynamic Yerba Mate',
      image: require('../assets/images/teas/yerba-mate.png'),
      note: 'A powerful boost of natural energy to fuel your active lifestyle and adventures.',
    },
    playlist: {
      title: 'High Energy Beats',
      coverArt: require('../assets/images/playlists/energetic.png'),
    },
    quote: {
      text: 'Energy and persistence conquer all things.',
      author: 'Benjamin Franklin',
    },
  },
];
