export interface ClassScheduleSlot {
  dayNameUz: string;
  dayNameEn: string;
  dayType: 'course' | 'extra_class' | 'stage_prep';
  startTime: string;
  endTime: string;
  titleUz: string;
  titleEn: string;
  isLocked: boolean;
  notesUz: string;
  notesEn: string;
}

export interface ExerciseItem {
  id: string;
  nameUz: string;
  nameEn: string;
  reps: string;
  sets: number;
  durationMinutes: number;
  benefitsUz: string;
  benefitsEn: string;
  iconName: string;
}

export interface DailyWorkoutRoutine {
  dayOfWeekUz: string;
  dayOfWeekEn: string;
  targetGroupUz: string;
  targetGroupEn: string;
  warmupMinutes: number;
  stretchingMinutes: number;
  exercises: ExerciseItem[];
}

export const WEEKLY_CLASS_SCHEDULE: Record<string, ClassScheduleSlot> = {
  // Tuesday
  'Tuesday': {
    dayNameUz: 'Seshanba',
    dayNameEn: 'Tuesday',
    dayType: 'course',
    startTime: '06:10',
    endTime: '11:00',
    titleUz: 'Ingliz tili kursi (Jonli dars)',
    titleEn: 'English Language Course',
    isLocked: true,
    notesUz: '06:10 - 11:00 oralig\'ida qo\'shimcha vazifa qo\'yilmaydi. Barcha darslar va mashqlar 11:00 dan keyinga avtomatik suriladi.',
    notesEn: 'No extra tasks assigned during course hours. All CEFR missions scheduled after 11:00.'
  },
  // Thursday
  'Thursday': {
    dayNameUz: 'Payshanba',
    dayNameEn: 'Thursday',
    dayType: 'course',
    startTime: '06:10',
    endTime: '11:00',
    titleUz: 'Ingliz tili kursi (Jonli dars)',
    titleEn: 'English Language Course',
    isLocked: true,
    notesUz: '06:10 - 11:00 oralig\'ida qo\'shimcha vazifa qo\'yilmaydi. Barcha darslar va mashqlar 11:00 dan keyinga avtomatik suriladi.',
    notesEn: 'No extra tasks assigned during course hours. All CEFR missions scheduled after 11:00.'
  },
  // Saturday
  'Saturday': {
    dayNameUz: 'Shanba',
    dayNameEn: 'Saturday',
    dayType: 'course',
    startTime: '06:10',
    endTime: '11:00',
    titleUz: 'Ingliz tili kursi (Jonli dars)',
    titleEn: 'English Language Course',
    isLocked: true,
    notesUz: '06:10 - 11:00 oralig\'ida qo\'shimcha vazifa qo\'yilmaydi. Barcha darslar va mashqlar 11:00 dan keyinga avtomatik suriladi.',
    notesEn: 'No extra tasks assigned during course hours. All CEFR missions scheduled after 11:00.'
  },
  // Monday
  'Monday': {
    dayNameUz: 'Dushanba',
    dayNameEn: 'Monday',
    dayType: 'extra_class',
    startTime: '17:00',
    endTime: '19:00',
    titleUz: 'Qo\'shimcha dars / Qo\'shimcha Mashg\'ulot',
    titleEn: 'Additional Evening Class',
    isLocked: true,
    notesUz: '17:00 - 18:30/19:00 oralig\'i band deb hisoblanadi. Vazifalar undan oldin yoki keyin rejalashtiriladi.',
    notesEn: '17:00 - 19:00 marked busy. Tasks scheduled before or after.'
  },
  // Wednesday
  'Wednesday': {
    dayNameUz: 'Chorshanba',
    dayNameEn: 'Wednesday',
    dayType: 'extra_class',
    startTime: '17:00',
    endTime: '19:00',
    titleUz: 'Qo\'shimcha dars / Qo\'shimcha Mashg\'ulot',
    titleEn: 'Additional Evening Class',
    isLocked: true,
    notesUz: '17:00 - 18:30/19:00 oralig\'i band deb hisoblanadi. Vazifalar undan oldin yoki keyin rejalashtiriladi.',
    notesEn: '17:00 - 19:00 marked busy. Tasks scheduled before or after.'
  },
  // Friday
  'Friday': {
    dayNameUz: 'Juma',
    dayNameEn: 'Friday',
    dayType: 'extra_class',
    startTime: '17:00',
    endTime: '19:00',
    titleUz: 'Qo\'shimcha dars / Qo\'shimcha Mashg\'ulot',
    titleEn: 'Additional Evening Class',
    isLocked: true,
    notesUz: '17:00 - 18:30/19:00 oralig\'i band deb hisoblanadi. Vazifalar undan oldin yoki keyin rejalashtiriladi.',
    notesEn: '17:00 - 19:00 marked busy. Tasks scheduled before or after.'
  },
  // Sunday
  'Sunday': {
    dayNameUz: 'Yakshanba',
    dayNameEn: 'Sunday',
    dayType: 'stage_prep',
    startTime: '10:00',
    endTime: '12:00',
    titleUz: 'Ota-onalar oldida Sahnaga chiqib gapirish (Multi Level Speaking Part 3)',
    titleEn: 'Sunday Stage Presentation to Parents (Speaking Part 3)',
    isLocked: false,
    notesUz: 'Haftalik yakuniy sahnadagi nutq va ota-onalar oldidagi tayyorgarlik namoyishi.',
    notesEn: 'Final weekly speech presentation in front of parents.'
  }
};

export const WORKOUT_ROTATION_SCHEDULE: Record<string, DailyWorkoutRoutine> = {
  'Monday': {
    dayOfWeekUz: 'Dushanba',
    dayOfWeekEn: 'Monday',
    targetGroupUz: 'Oyoq Mashqlari (Leg Day)',
    targetGroupEn: 'Leg Day Routine',
    warmupMinutes: 5,
    stretchingMinutes: 5,
    exercises: [
      {
        id: 'leg_1',
        nameUz: '20 ta Squat (Presedaniya)',
        nameEn: '20 Bodyweight Squats',
        reps: '20 marta',
        sets: 3,
        durationMinutes: 4,
        benefitsUz: 'Son va chanok muskullarini kuchaytiradi, miyaga qon aylanishini oshirib intellektual energiya beradi.',
        benefitsEn: 'Strengthens quadriceps & glutes, boosts cerebral blood flow for intense study sessions.',
        iconName: 'Activity'
      },
      {
        id: 'leg_2',
        nameUz: '20 ta Lunge (Oyoq almashtirib bosish)',
        nameEn: '20 Walking Lunges',
        reps: '20 marta (10x har bir oyoq)',
        sets: 3,
        durationMinutes: 4,
        benefitsUz: 'Tana muvozanatini yaxshilaydi hamda harakat koordinatsiyasini mustahkamlaydi.',
        benefitsEn: 'Improves unilateral leg strength, core stability, and posture alignment.',
        iconName: 'Activity'
      },
      {
        id: 'leg_3',
        nameUz: '30 soniya Wall-sit (Devorga suyanib turish)',
        nameEn: '30 Seconds Wall Sit',
        reps: '30 soniya ushlash',
        sets: 3,
        durationMinutes: 3,
        benefitsUz: 'Izometrik chidamlilikni oshiradi va tana irodasini (willpower) tarbiyalaydi.',
        benefitsEn: 'Builds isometric endurance and mental discipline under resistance.',
        iconName: 'Shield'
      },
      {
        id: 'leg_4',
        nameUz: '20 ta Calf Raises (Oyoq uchida ko\'tarilish)',
        nameEn: '20 Standing Calf Raises',
        reps: '20 marta',
        sets: 3,
        durationMinutes: 3,
        benefitsUz: 'Boldir muskullarini chiniqtirib, venoz qon aylanishini yaxshilaydi.',
        benefitsEn: 'Strengthens lower calf muscles and enhances venous blood return.',
        iconName: 'Zap'
      }
    ]
  },
  'Tuesday': {
    dayOfWeekUz: 'Seshanba',
    dayOfWeekEn: 'Tuesday',
    targetGroupUz: 'Ko\'krak Mashqlari (Chest Day)',
    targetGroupEn: 'Chest Day Routine',
    warmupMinutes: 5,
    stretchingMinutes: 5,
    exercises: [
      {
        id: 'chest_1',
        nameUz: '15 ta Push-up (Otbjimaniya)',
        nameEn: '15 Standard Push-ups',
        reps: '15 marta',
        sets: 3,
        durationMinutes: 4,
        benefitsUz: 'Ko\'krak va triceps muskullarini kuchaytiradi, qomatni tekislaydi.',
        benefitsEn: 'Develops pectoral strength, anterior deltoids, and upper body push power.',
        iconName: 'Flame'
      },
      {
        id: 'chest_2',
        nameUz: '12 ta Incline Push-up (Balandroq joyga tayanib otjimaniya)',
        nameEn: '12 Incline Push-ups',
        reps: '12 marta',
        sets: 3,
        durationMinutes: 4,
        benefitsUz: 'Paski ko\'krak va elka oldi qismini shakllantiradi.',
        benefitsEn: 'Targets lower chest fibers and improves pressing stability.',
        iconName: 'TrendingUp'
      },
      {
        id: 'chest_3',
        nameUz: '10 ta Diamond Push-up (Qo\'llarni yaqin qo\'yib)',
        nameEn: '10 Diamond Push-ups',
        reps: '10 marta',
        sets: 3,
        durationMinutes: 4,
        benefitsUz: 'Triceps va ko\'krak markazini maksimal zo\'riqish bilan rivojlantiradi.',
        benefitsEn: 'Concentrates stress on triceps brachii and inner chest cleavages.',
        iconName: 'Award'
      },
      {
        id: 'chest_4',
        nameUz: '30 soniya Chest Fly Hold (Qo\'llarni yonga yozib izometriya)',
        nameEn: '30s Isometric Chest Hold',
        reps: '30 soniya',
        sets: 3,
        durationMinutes: 3,
        benefitsUz: 'Ko\'krak muskullari elastikligini va holat statikasini oshiradi.',
        benefitsEn: 'Stretches pectoral muscles and improves chest expansion.',
        iconName: 'Heart'
      }
    ]
  },
  'Wednesday': {
    dayOfWeekUz: 'Chorshanba',
    dayOfWeekEn: 'Wednesday',
    targetGroupUz: 'Qo\'l Mashqlari (Arms Day)',
    targetGroupEn: 'Arms Day Routine',
    warmupMinutes: 5,
    stretchingMinutes: 5,
    exercises: [
      {
        id: 'arm_1',
        nameUz: '15 ta Chair Tricep Dips (Stulga tayanib bukilish)',
        nameEn: '15 Chair Tricep Dips',
        reps: '15 marta',
        sets: 3,
        durationMinutes: 4,
        benefitsUz: 'Qo\'l orqa qismi (triceps) tonomusini oshiradi hamda tirsak bo\'g\'imini mustahkamlaydi.',
        benefitsEn: 'Isolates and tone triceps muscles, strengthening elbow joints.',
        iconName: 'Dumbbell'
      },
      {
        id: 'arm_2',
        nameUz: '20 ta Bicep Isometric Pulse (Qo\'llarni bukish izometriyasi)',
        nameEn: '20 Bicep Tension Pulses',
        reps: '20 marta',
        sets: 3,
        durationMinutes: 3,
        benefitsUz: 'Biceps muskullarini faollashtirib qo\'llardagi kuchni oshiradi.',
        benefitsEn: 'Activates bicep brachii peak tension without heavy weights.',
        iconName: 'Zap'
      },
      {
        id: 'arm_3',
        nameUz: '15 ta Arm Circles Forward & Backward (Qo\'llarni aylantirish)',
        nameEn: '15 Arm Circles (Forward & Reverse)',
        reps: '15 marta har tarafga',
        sets: 3,
        durationMinutes: 3,
        benefitsUz: 'Elka bo\'g\'imida sinovial suyuqlik aylanishini yaxshilaydi.',
        benefitsEn: 'Enhances rotator cuff mobility and joint lubrication.',
        iconName: 'RefreshCw'
      },
      {
        id: 'arm_4',
        nameUz: '30 soniya Plank Punch Hold (Plankda navbat bilan qo\'l uzatish)',
        nameEn: '30s Plank Arm Reaches',
        reps: '30 soniya',
        sets: 3,
        durationMinutes: 4,
        benefitsUz: 'Bilak va core barqarorligini bir vaqtning o\'zida rivojlantiradi.',
        benefitsEn: 'Combines anti-rotational core stability with unilateral arm endurance.',
        iconName: 'Shield'
      }
    ]
  },
  'Thursday': {
    dayOfWeekUz: 'Payshanba',
    dayOfWeekEn: 'Thursday',
    targetGroupUz: 'Core va Pres Mashqlari (Core & Abs)',
    targetGroupEn: 'Core & Abs Routine',
    warmupMinutes: 5,
    stretchingMinutes: 5,
    exercises: [
      {
        id: 'core_1',
        nameUz: '30 soniya Standard Plank',
        nameEn: '30 Seconds Forearm Plank',
        reps: '30 soniya ushlash',
        sets: 3,
        durationMinutes: 3,
        benefitsUz: 'Butun umurtqa pog\'onasi va qorin muskullarini jipslashtiradi, gavda tikligini ta\'minlaydi.',
        benefitsEn: 'Strengthens deep transverse abdominis and stabilizes lumbar spine.',
        iconName: 'Shield'
      },
      {
        id: 'core_2',
        nameUz: '20 ta Crunches (Qorin burish)',
        nameEn: '20 Abdominal Crunches',
        reps: '20 marta',
        sets: 3,
        durationMinutes: 4,
        benefitsUz: 'Yuqori pres qismini chiniqtiradi.',
        benefitsEn: 'Targets upper rectus abdominis muscle endurance.',
        iconName: 'Flame'
      },
      {
        id: 'core_3',
        nameUz: '20 ta Bicycle Crunches (Velosiped mashqi)',
        nameEn: '20 Bicycle Crunches',
        reps: '20 marta',
        sets: 3,
        durationMinutes: 4,
        benefitsUz: 'Yon pres (obliques) va koordinatsiyani mukammallashtiradi.',
        benefitsEn: 'Activates internal and external obliques effectively.',
        iconName: 'Zap'
      },
      {
        id: 'core_4',
        nameUz: '20 ta Leg Raises (Oyoqlarni ko\'tarish)',
        nameEn: '20 Lying Leg Raises',
        reps: '20 marta',
        sets: 3,
        durationMinutes: 4,
        benefitsUz: 'Paski pres va tos muskullari tonusini saqlaydi.',
        benefitsEn: 'Strengthens lower abs and hip flexor stability.',
        iconName: 'TrendingUp'
      }
    ]
  },
  'Friday': {
    dayOfWeekUz: 'Juma',
    dayOfWeekEn: 'Friday',
    targetGroupUz: 'Yelka Mashqlari (Shoulders Day)',
    targetGroupEn: 'Shoulder Mobility & Power',
    warmupMinutes: 5,
    stretchingMinutes: 5,
    exercises: [
      {
        id: 'sh_1',
        nameUz: '15 ta Pike Push-up (Yelka otjimaniyasi)',
        nameEn: '15 Pike Push-ups',
        reps: '15 marta',
        sets: 3,
        durationMinutes: 4,
        benefitsUz: 'Oldi va yon deltalar muskullarini rivojlantirib, kalla qismiga qon oqimini tezlashtiradi.',
        benefitsEn: 'Target deltoids and upper trap muscles for overhead strength.',
        iconName: 'Zap'
      },
      {
        id: 'sh_2',
        nameUz: '20 ta Shoulder Press Motion (O\'tirgan holda qo\'llarni ko\'tarish)',
        nameEn: '20 Seated Overhead Pulses',
        reps: '20 marta',
        sets: 3,
        durationMinutes: 3,
        benefitsUz: 'Yelka bo\'g\'imi harakatchanligini yaxshilaydi, uzoq o\'tirishdagi zo\'riqishni oladi.',
        benefitsEn: 'Relieves upper back tension from long study desk hours.',
        iconName: 'Activity'
      },
      {
        id: 'sh_3',
        nameUz: '15 ta Side Lateral Arm Raises (Qo\'llarni yonga ko\'tarish)',
        nameEn: '15 Lateral Arm Raises',
        reps: '15 marta',
        sets: 3,
        durationMinutes: 3,
        benefitsUz: 'Yon deltani formaga keltirib yelka kengligini oshiradi.',
        benefitsEn: 'Isolates lateral deltoids for posture aesthetics.',
        iconName: 'TrendingUp'
      },
      {
        id: 'sh_4',
        nameUz: '30 soniya Scapular Squeeze Hold (Yelka kuraklarini jipslash)',
        nameEn: '30s Scapular Retraction Hold',
        reps: '30 soniya',
        sets: 3,
        durationMinutes: 3,
        benefitsUz: "Bukchayishni (kyphosis) oldini oladi va o'mrov muskullarini to'g'rilaydi.",
        benefitsEn: 'Fixes rounded shoulder posture caused by prolonged reading.',
        iconName: 'Shield'
      }
    ]
  },
  'Saturday': {
    dayOfWeekUz: 'Shanba',
    dayOfWeekEn: 'Saturday',
    targetGroupUz: 'To\'liq Tana Kompleks Mashqlari (Full Body Workout)',
    targetGroupEn: 'Full Body Conditioning',
    warmupMinutes: 5,
    stretchingMinutes: 5,
    exercises: [
      {
        id: 'fb_1',
        nameUz: '20 ta Squat (Oyoq mashqi)',
        nameEn: '20 Full Range Squats',
        reps: '20 marta',
        sets: 3,
        durationMinutes: 4,
        benefitsUz: 'Paski tana muskullarini uyg\'otadi va metabolizmni tezlashtiradi.',
        benefitsEn: 'Ignites metabolic burn and lower body muscle fibers.',
        iconName: 'Activity'
      },
      {
        id: 'fb_2',
        nameUz: '15 ta Push-up (Ko\'krak va qo\'l)',
        nameEn: '15 Standard Push-ups',
        reps: '15 marta',
        sets: 3,
        durationMinutes: 4,
        benefitsUz: 'Yuqori tana pushing guruhlarini harakatga keltiradi.',
        benefitsEn: 'Activates chest, shoulders, and triceps simultaneously.',
        iconName: 'Flame'
      },
      {
        id: 'fb_3',
        nameUz: '30 soniya Plank (Core barqarorlik)',
        nameEn: '30s Core Plank',
        reps: '30 soniya',
        sets: 3,
        durationMinutes: 3,
        benefitsUz: 'Markaziy core muskullarini jipslaydi.',
        benefitsEn: 'Reinforces central trunk stability.',
        iconName: 'Shield'
      },
      {
        id: 'fb_4',
        nameUz: '20 ta Lunges + 15 ta Arm & Leg Pulses',
        nameEn: '20 Lunges & Body Pulses',
        reps: '20 marta',
        sets: 3,
        durationMinutes: 5,
        benefitsUz: 'To\'liq tana qon aylanishi va energiya portlashini ta\'minlaydi.',
        benefitsEn: 'Full body vascular circulation and maximum calorie burn.',
        iconName: 'Zap'
      }
    ]
  },
  'Sunday': {
    dayOfWeekUz: 'Yakshanba',
    dayOfWeekEn: 'Sunday',
    targetGroupUz: 'Yengil Tiklanish va Stretching (Light Recovery & Mobility)',
    targetGroupEn: 'Active Recovery & Full Body Stretching',
    warmupMinutes: 3,
    stretchingMinutes: 10,
    exercises: [
      {
        id: 'rec_1',
        nameUz: '5 daqiqa O\'mrov va Umurtqa Stretching',
        nameEn: '5 Min Spinal Decompression Stretch',
        reps: '5 daqiqa',
        sets: 1,
        durationMinutes: 5,
        benefitsUz: 'Haftalik zo\'riqishlardan umurtqani bo\'shashtiradi va sahnadagi nutq oldidan hayajonni bosadi.',
        benefitsEn: 'Relieves spinal compression and lowers cortisol prior to stage presentation.',
        iconName: 'Heart'
      },
      {
        id: 'rec_2',
        nameUz: '3 daqiqa Chuqur Diafragmal Nafas Mashqi',
        nameEn: '3 Min Deep Diaphragmatic Breathing',
        reps: '3 daqiqa',
        sets: 1,
        durationMinutes: 3,
        benefitsUz: 'Ovoz paylarini va nafasni stage speaking uchun tayyorlaydi.',
        benefitsEn: 'Calms parasympathetic nervous system and opens vocal resonance.',
        iconName: 'Wind'
      },
      {
        id: 'rec_3',
        nameUz: '5 daqiqa Oyoq va Tos Muskullarini Yozish (Leg Flex Stretches)',
        nameEn: '5 Min Lower Body Mobility',
        reps: '5 daqiqa',
        sets: 1,
        durationMinutes: 5,
        benefitsUz: 'Moslashuvchanlikni oshiradi hamda qon bosimini mo me\'yorga keltiradi.',
        benefitsEn: 'Improves hamstring flexibility and joint fluid retention.',
        iconName: 'Sun'
      }
    ]
  }
};
