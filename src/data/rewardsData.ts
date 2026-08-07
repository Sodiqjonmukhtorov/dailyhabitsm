import { RewardItem } from '../types';

export const REWARDS_CATALOG: RewardItem[] = [
  {
    id: 'rew_music_30',
    titleUz: '🎵 30 min Music Time',
    titleEn: '🎵 30 min Music Time',
    icon: '🎵',
    coinCost: 100,
    category: 'entertainment',
    descriptionUz: '30 daqiqa davomida sevimli musiqalaringizni eshitib hordiq chiqaring.',
    descriptionEn: 'Enjoy 30 minutes of listening to your favorite music.',
    parentApprovalRequired: false
  },
  {
    id: 'rew_free_30',
    titleUz: '📱 30 min Free Time',
    titleEn: '📱 30 min Free Time',
    icon: '📱',
    coinCost: 150,
    category: 'privilege',
    descriptionUz: '30 daqiqa telefon yoki noutbukda erkin vaqt o‘tkazing.',
    descriptionEn: '30 minutes of free phone or break time.',
    parentApprovalRequired: true
  },
  {
    id: 'rew_video_30',
    titleUz: '🎬 30 min Video Time',
    titleEn: '🎬 30 min Video Time',
    icon: '🎬',
    coinCost: 200,
    category: 'entertainment',
    descriptionUz: 'YouTube yoki qiziqarli video tomosha qilish uchun 30 daqiqa.',
    descriptionEn: '30 minutes to watch YouTube videos or short clips.',
    parentApprovalRequired: true
  },
  {
    id: 'rew_video_60',
    titleUz: '🎬 1 soat Video Time',
    titleEn: '🎬 1 Hour Video Time',
    icon: '🍿',
    coinCost: 350,
    category: 'entertainment',
    descriptionUz: '1 soatlik sevimli serial yoki film qismini ko‘rish roziligi.',
    descriptionEn: '1 hour permission to watch a movie or video series.',
    parentApprovalRequired: true
  },
  {
    id: 'rew_pubg_30',
    titleUz: '🎮 PUBG 30 min',
    titleEn: '🎮 PUBG 30 min',
    icon: '🎮',
    coinCost: 300,
    category: 'entertainment',
    descriptionUz: '30 daqiqa PUBG yoki mobil o‘yin oynash ruxsati.',
    descriptionEn: '30 minutes gaming time on PUBG or mobile game.',
    parentApprovalRequired: true
  },
  {
    id: 'rew_pubg_60',
    titleUz: '🎮 PUBG 1 soat',
    titleEn: '🎮 PUBG 1 Hour',
    icon: '🎮',
    coinCost: 600,
    category: 'entertainment',
    descriptionUz: '1 soat davomida do‘stlar bilan PUBG o‘ynash.',
    descriptionEn: '1 full hour of PUBG gaming with friends.',
    parentApprovalRequired: true
  },
  {
    id: 'rew_pubg_120',
    titleUz: '🎮 PUBG 2 soat',
    titleEn: '🎮 PUBG 2 Hours',
    icon: '🕹️',
    coinCost: 1200,
    category: 'entertainment',
    descriptionUz: '2 soatlik katta PUBG / geyming sessiyasi.',
    descriptionEn: 'Extended 2-hour PUBG gaming marathon session.',
    parentApprovalRequired: true
  },
  {
    id: 'rew_swimming',
    titleUz: '🏊 Swimming',
    titleEn: '🏊 Swimming',
    icon: '🏊',
    coinCost: 1000,
    category: 'activity',
    descriptionUz: 'Sport va salomatlik uchun basseynga borish vaucheri.',
    descriptionEn: 'A fun trip to the swimming pool for fitness and leisure.',
    parentApprovalRequired: true
  },
  {
    id: 'rew_chores_1day',
    titleUz: '🛋️ 1 kunlik ayrim uy ishidan ozod bo‘lish',
    titleEn: '🛋️ 1 Day House Chores Exemption',
    icon: '🛋️',
    coinCost: 1500,
    category: 'privilege',
    descriptionUz: 'Bir kun davomida belgilangan uy ishlaridan ozod bo‘lish imtiyozi.',
    descriptionEn: 'One full day exemption from designated daily household chores.',
    parentApprovalRequired: true
  },
  {
    id: 'rew_special',
    titleUz: '⭐ Special Reward',
    titleEn: '⭐ Special Reward',
    icon: '⭐',
    coinCost: 2000,
    category: 'privilege',
    descriptionUz: 'Ota-ona bilan kelishilgan maxsus katta sovg‘a.',
    descriptionEn: 'Special high-value surprise reward agreed with parents.',
    parentApprovalRequired: true
  }
];

