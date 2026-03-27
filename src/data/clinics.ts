export interface Clinic {
  id: string;
  name: string;
  state: string;
  city: string;
  lat: number;
  lng: number;
  type: 'fertility_clinic' | 'reproductive_endocrinology' | 'ivf_center' | 'sperm_bank';
  accepts_insurance: boolean;
  payment_options: string[];
  website: string | null;
  phone: string;
  description: string;
  services: string[];
  specialties: string[];
  rating: number;
  review_count: number;
  success_rates: {
    ivf_under_35?: number;
    ivf_35_37?: number;
    ivf_38_40?: number;
    ivf_over_40?: number;
  };
  established_year: number;
  doctors_count: number;
  locations: number;
  // Google Maps data
  photos?: string[];
  googleRating?: number | null;
  googleReviewCount?: number | null;
  googlePhone?: string | null;
  googleAddress?: string | null;
  googleWebsite?: string | null;
  hours?: string | null;
  googleReviews?: Array<{
    author: string;
    rating: number;
    text: string;
    time: string | null;
  }>;
}

export function getClinicImageUrl(clinic: { state: string; type: string; id: string }, size?: { w: number; h: number }): string {
  const w = size?.w ?? 800;
  const h = size?.h ?? 500;
  
  // Medical/clinical stock photos
  const photos: Record<string, string[]> = {
    medical: [
      '1519494026892-80bbd2d6fd0d', // hospital building
      '1504439468489-c8920d796a29', // medical hallway
      '1551076805-e1869033e561', // doctor office
      '1530497610245-94d3c16cda28', // medical equipment
      '1581595220892-4093ae3f89c7', // hospital room
    ],
    laboratory: [
      '1532187863486-abf9dbad1b69', // lab equipment
      '1576086213369-97a306d36557', // microscope
      '1579165466741-46e9e9f4e3c5', // test tubes
      '1581093458791-9d42e3c7e117', // laboratory
      '1581093588401-fbb62a02f120', // medical lab
    ],
    consultation: [
      '1576091160550-2173dba999ef', // doctor consultation
      '1666214280557-f1b5022eb634', // medical consultation
      '1631217868264-e5b90bb7e133', // doctor patient
      '1559757148-5c350d0d3c56', // healthcare
      '1584982751601-97dcc096659c', // medical office
    ],
    family: [
      '1492725764893-90b379c2b6e7', // pregnant woman
      '1555252333-9f8e92e65df9', // family
      '1516627145497-ae6968895b74', // baby
      '1509103357219-26e73c521766', // family portrait
      '1476703993599-0035a21b17a9', // mother child
    ],
  };

  // Determine category based on type and state
  let category: string;
  if (clinic.type === 'ivf_center') {
    category = 'laboratory';
  } else if (clinic.type === 'sperm_bank') {
    category = 'laboratory';
  } else if (clinic.type === 'reproductive_endocrinology') {
    category = 'consultation';
  } else {
    category = 'medical';
  }

  // Deterministic pick based on clinic id
  let hash = 0;
  for (let i = 0; i < clinic.id.length; i++) hash = clinic.id.charCodeAt(i) + ((hash << 5) - hash);
  const photoList = photos[category];
  const photoId = photoList[Math.abs(hash) % photoList.length];

  return `https://images.unsplash.com/photo-${photoId}?w=${w}&h=${h}&fit=crop&auto=format&q=75`;
}

export const clinics: Clinic[] = [
{
    id: 'ucsf-fertility-center',
    name: 'UCSF Fertility Center',
    state: 'CA',
    city: 'San Francisco',
    lat: 37.7749,
    lng: -122.4194,
    type: 'reproductive_endocrinology',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.ucsfhealth.org/clinics/fertility-center',
    phone: '(415) 353-7475',
    description: 'Leading academic fertility center offering comprehensive reproductive medicine services with cutting-edge research and personalized care. Part of UCSF Medical Center with world-renowned specialists.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Surrogacy'],
    specialties: ['Male Infertility', 'PCOS', 'Endometriosis', 'Recurrent Pregnancy Loss', 'LGBTQ+ Family Building'],
    rating: 4.7,
    review_count: 892,
    success_rates: { ivf_under_35: 65, ivf_35_37: 58, ivf_38_40: 42, ivf_over_40: 24 },
    established_year: 1982,
    doctors_count: 12,
    locations: 3,
    googleRating: 3.9,
    googleReviewCount: 86,
    googlePhone: '(415) 353-7475',
    googleAddress: '499 Illinois St Sixth Floor, San Francisco, CA 94158, USA',
    googleWebsite: 'https://www.ucsfhealth.org/clinics/center-for-reproductive-health-at-mission-bay',
    hours: 'Monday: 8:00 AM – 4:45 PM\nTuesday: 8:00 AM – 4:45 PM\nWednesday: 8:00 AM – 4:45 PM\nThursday: 8:00 AM – 4:45 PM\nFriday: 8:00 AM – 4:45 PM\nSaturday: Closed\nSunday: Closed',
    googleReviews: [
      {
        author: 'Cheryl Winter',
        rating: 5,
        text: 'I cannot say enough positive things about Dr. Shapiro and her team. From the first meeting, we felt very supported, well educated about each step in the IVF process, and were impressed with the kindness and professionalism of all the staff. The IVF process was personally very emotional, at times overwhelming,- YET the UCSF staff were always incredibly responsive both in the messaging portal that I used a lot and over the phone. I ended up going through two rounds of egg retrievals and had some unexpected sad experiences with the first round. Dr. Shapiro and her team were so kind, compassionate, supportive and competent through it all.\n\nAfter two rounds of retrievals (at age 42) we prepared for the transfer. Dr. Shapiro moved around her schedule to be able to do the transfer herself. Our embryo implanted and now I’m writing this review with my three month old daughter sleeping in a wrap on me. We would not have the privilege of having our baby girl without the support and expertise of Dr. Shapiro’s team. In particular, Vivian and Katherine, both on Dr. Shapiro’s team, were so unbelievably patient with me and kind through the whole process. Looking back at the patient portal we exchanged over 172 messages! They went above and beyond to help answer my questions and offer support through a very difficult time. I highly recommend this clinic for IVF and in particular, Dr. Shapiro and her team. Thank you for making a miracle possible for us.',
        time: '2026-01-02T02:49:30.659380075Z'
      },
      {
        author: 'Caroline Begleiter',
        rating: 2,
        text: 'Dr. Cakmak is wonderful.\n\nHowever, during an appointment in November, he recommended I start medicated cycles. It’s now February and despite calling and messaging his office repeatedly, sometimes multiple times a week, I have not yet been prescribed. I am promised calls back I never get. I feel low priority given I’m not yet ready for a big ticket procedure.\n\nFor context my partner and I have done all preliminary testing for treatment, and the appointment in November was the care plan call.\n\nGiven how emotional and stressful this process already is, I’m surprised at how inconsiderate the administration team is.',
        time: '2026-02-03T17:58:40.097333513Z'
      },
      {
        author: 'Yubing Ji',
        rating: 5,
        text: 'Very knowledgeable friendly and caring staff. Facility is super clean and equipped with the latest technology. They are very patient centric and care about your whole experience (from small things like warm gels to cute ovary shaped plush). There are also simply snacks and coffee. What’s nice is they provide hot water kettle for teas and not just coffee and cold water. There is plenty of waiting spaces in and outside of the patient areas and you can work while waiting and they will happily allow you to work for longer hours if you need to. Best experience I can imagine.',
        time: '2025-10-16T19:11:16.037894760Z'
      }
    ]
  },
{
    id: 'hrc-fertility-los-angeles',
    name: 'HRC Fertility',
    state: 'CA',
    city: 'Los Angeles',
    lat: 34.0522,
    lng: -118.2437,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.hrcfertility.com',
    phone: '(424) 339-2100',
    description: 'Premier fertility clinic with multiple locations throughout California, known for innovative treatments and high success rates. Offers comprehensive fertility services and family building options.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Gestational Surrogacy'],
    specialties: ['IVF', 'Egg Donation', 'Male Infertility', 'Recurrent Pregnancy Loss', 'Fertility Preservation'],
    rating: 4.5,
    review_count: 1234,
    success_rates: { ivf_under_35: 68, ivf_35_37: 62, ivf_38_40: 45, ivf_over_40: 28 },
    established_year: 1988,
    doctors_count: 15,
    locations: 8,
    googleRating: 3.5,
    googleReviewCount: 11,
    googlePhone: '(866) 472-4483',
    googleAddress: '11500 W Olympic Blvd #504, Los Angeles, CA 90064, USA',
    googleWebsite: 'https://www.havingbabies.com/west-la/?utm_source=gbp_west_la&utm_medium=primary_link&utm_campaign=local_organic',
    hours: 'Monday: 8:00 AM – 4:00 PM\nTuesday: 8:00 AM – 4:00 PM\nWednesday: 8:00 AM – 4:00 PM\nThursday: 8:00 AM – 4:00 PM\nFriday: 8:00 AM – 4:00 PM\nSaturday: Closed\nSunday: Closed',
    googleReviews: [
      {
        author: 'Andre Belarmino',
        rating: 5,
        text: 'We had an excellent experience working with Dr. Mandelbaum and her team. From the very first consultation, she took the time to listen to our concerns, explain all our options clearly, and guide us through every step of the process. Her approach was both compassionate and thorough, which made what could have been a stressful experience feel manageable and positive.\n\nThe clinic staff were equally wonderful—professional, responsive, and always willing to answer questions quickly, whether by phone or email. We appreciated how organized the entire process was, with clear instructions and regular updates, which made us feel supported and confident in our decision.\n\n10/10 would recommend!',
        time: '2025-07-30T17:43:11.696523810Z'
      },
      {
        author: 'Dessere Givertz',
        rating: 5,
        text: 'Had the most positive experience freezing my eggs with Dr. Mandelbaum. She was so kind and took her time with me. She did each of my ultrasounds and checked in on me every step of the way. Her needle free medication system is a game changer. Super grateful she was recommended to me. 10/10.',
        time: '2025-07-03T15:39:02.697702819Z'
      },
      {
        author: 'Jacqueline Ruge',
        rating: 5,
        text: 'I’m currently going through the process of freezing my eggs with Dr. Mandelbuam at HRC Fertility and I couldn’t be more pleased with the her and the entire staff there. I am 37 and have found out through this process that I have low ovarian reserve so freezing my eggs has not been an easy process. I started this process with UCLA and found it to be extremely impersonal, expensive and difficult. I switched to HRC and was blown away by how attentive, knowledgeable, and kind Dr. Mandelbuam is. Our first meeting, she spent over an hour just explaining the process and my condition to me in a way that no one had ever explained it before (with visuals!). Every time I need to go get a scan, Dr. Mandelbuam is the one doing it. She even called me personally on a Friday evening to check on me after a cycle didn’t go the way I had hoped it would. This journey, whether trying to freeze your eggs with low ovarian reserve or going through IVF or dealing with any other infertility issue, is SO emotional and you want someone like Dr. Mandelbuam on your team. She even invented a Needle-Less IVF catheter system that is amazing for anyone who is uncomfortable poking themselves with needles day after day. On top of that, the other staff members like her nurse Jasmine and the financial advisor April, are kind, supportive, communicative, and helpful. Jasmine responds quickly by email or text, making herself available for any questions or concerns. She walks you through how to administer the medication and even offered to FaceTime with me the first time I did it to make sure I felt comfortable. Every person who has drawn my blood has been amazing and shout out to Leah at the Encino surgery center who held my hand through a painful ovarian cyst aspiration procedure (my advice: spend the money on the anesthesia!) and was so kind. All this to say, I highly recommend HRC Fertility!',
        time: '2025-05-03T18:21:02.216643Z'
      }
    ]
  },
{
    id: 'stanford-fertility-center',
    name: 'Stanford Fertility and Reproductive Medicine Center',
    state: 'CA',
    city: 'Palo Alto',
    lat: 37.4419,
    lng: -122.1430,
    type: 'reproductive_endocrinology',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://stanfordhealthcare.org/medical-clinics/fertility-reproductive-medicine.html',
    phone: '(650) 498-7911',
    description: 'Stanford\'s fertility center combines academic excellence with compassionate care, offering advanced reproductive technologies and research-based treatments in the heart of Silicon Valley.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Fertility Preservation'],
    specialties: ['Reproductive Endocrinology', 'Male Infertility', 'Fertility Preservation', 'PCOS', 'Endometriosis'],
    rating: 4.6,
    review_count: 567,
    success_rates: { ivf_under_35: 64, ivf_35_37: 57, ivf_38_40: 41, ivf_over_40: 23 },
    established_year: 1985,
    doctors_count: 8,
    locations: 2,
    googleRating: 4.5,
    googleReviewCount: 49,
    googlePhone: '(650) 618-6010',
    googleAddress: '1900 University Ave 101 e, Palo Alto, CA 94303, USA',
    googleWebsite: 'https://rmanetwork.com/our-locations/rma-northern-california/palo-alto-ca/?utm_campaign=gmb&utm_medium=organic&utm_source=local',
    hours: 'Monday: 7:00 AM – 4:00 PM\nTuesday: 7:00 AM – 4:00 PM\nWednesday: 7:00 AM – 4:00 PM\nThursday: 7:00 AM – 4:00 PM\nFriday: 7:00 AM – 4:00 PM\nSaturday: Closed\nSunday: Closed',
    googleReviews: [
      {
        author: 'Carla Yuan',
        rating: 5,
        text: 'I am completing my first trimester and am beyond grateful to the incredible care team at RMA Palo Alto, especially Dr. Kort, for making this miracle possible.\n\nWe transported our embryos from another fertility clinic, and the difference was truly night and day. I thought my previous clinic was good until I came to RMA. From the very beginning, the level of care, attention, and organization was on a completely different level.\n\nDr. Kort genuinely cares. He took the time to review my history thoroughly and suggested a couple of key procedures that ultimately made all the difference. He focused on getting my uterus into the best possible shape to receive the embryo, something that gave me confidence I hadn’t felt before. Even then, I wasn’t sure it would work, but our very first transfer at RMA took.\n\nThe care team is exceptional. Everything runs smoothly and efficiently, and I never felt like just another patient. Nurse Kylie was absolutely wonderful and always responded to my questions right away, which brought so much reassurance during such an emotional process. I even had the chance to see Dr. Kort for several ultrasounds, and he was incredibly responsive through the Spruce app. He even FaceTimed me personally. I never once felt rushed and always felt heard.\n\nWhen I was feeling anxious about my HCG levels rising, I asked to come in for a third beta test, and they immediately accommodated me. That flexibility and compassion meant more than I can put into words. My appointment wait times were consistently under 10 minutes, which only added to the overall sense of calm and trust.\n\nIf you are looking for a fertility clinic that truly cares about you and the end result, look no further. This team is invested, thoughtful, and deeply committed to their patients’ success. I am forever grateful to RMA Palo Alto and Dr. Kort for helping make our dream come true. They are simply the best.',
        time: '2026-01-04T19:30:13.297245683Z'
      },
      {
        author: 'Guinea P.',
        rating: 5,
        text: 'I had an excellent experience with this clinic for fertility preservation. The entire team is incredibly well-coordinated. I initially worked with Dr. Keyhan, who is both professional and compassionate, and later transitioned to Dr. Kaser. The transition was perfectly smooth. They explain every step clearly and follow a well-structured protocol. A special shout-out to the clinical staff: I usually bruise easily due to small veins, but I didn\'t have a single bruise despite frequent bloodwork.',
        time: '2025-12-18T00:17:57.090368732Z'
      },
      {
        author: 'Chloe Ta',
        rating: 5,
        text: 'Dr. Kort is truly amazing. We cannot thank him enough for everything he has done for us. After going through multiple failed IUIs and embryo transfers, I was ready to give up. We came to Dr. Kort for one last attempt, and meeting him not only restored our hope, it gave us the opportunity to become parents. We are incredibly grateful for all he has done for us. The entire RMA team was also a tremendous support throughout this journey.',
        time: '2026-01-31T16:19:46.230640074Z'
      }
    ]
  },
{
    id: 'california-ivf-davis',
    name: 'California IVF: Davis Fertility Center',
    state: 'CA',
    city: 'Davis',
    lat: 38.5449,
    lng: -121.7405,
    type: 'ivf_center',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.californiafertility.com',
    phone: '(530) 771-0177',
    description: 'Northern California\'s leading fertility practice with a commitment to personalized care and innovative treatments. Serving patients throughout the Sacramento Valley.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services'],
    specialties: ['IVF', 'Male Factor Infertility', 'Recurrent Pregnancy Loss', 'Fertility Preservation'],
    rating: 4.4,
    review_count: 423,
    success_rates: { ivf_under_35: 61, ivf_35_37: 54, ivf_38_40: 38, ivf_over_40: 21 },
    established_year: 1995,
    doctors_count: 6,
    locations: 4,
    googlePhone: '(530) 771-0133',
    googleAddress: '1550 Drew Ave, Davis, CA 95618, USA',
    googleWebsite: 'http://www.babiesindavis.com/contact.html'
  },
{
    id: 'reproductive-partners-la',
    name: 'Reproductive Partners Medical Group',
    state: 'CA',
    city: 'Beverly Hills',
    lat: 34.0736,
    lng: -118.4004,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing'],
    website: 'https://www.reproductivepartners.com',
    phone: '(310) 881-8846',
    description: 'Full-service fertility practice in Beverly Hills offering comprehensive reproductive medicine services with a focus on patient-centered care and cutting-edge technology.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Surrogacy'],
    specialties: ['IVF', 'Egg Donation', 'Male Infertility', 'LGBTQ+ Family Building', 'Fertility Preservation'],
    rating: 4.3,
    review_count: 789,
    success_rates: { ivf_under_35: 62, ivf_35_37: 56, ivf_38_40: 39, ivf_over_40: 22 },
    established_year: 1992,
    doctors_count: 9,
    locations: 5,
    googleRating: 4.2,
    googleReviewCount: 89,
    googlePhone: '(310) 855-2229',
    googleAddress: '8383 Wilshire Blvd # 700, Beverly Hills, CA 90211, USA',
    googleWebsite: 'http://beverlyhills.reproductivepartners.com/',
    hours: 'Monday: 7:30 AM – 4:00 PM\nTuesday: 7:30 AM – 4:00 PM\nWednesday: 7:30 AM – 4:00 PM\nThursday: 7:30 AM – 4:00 PM\nFriday: 7:30 AM – 4:00 PM\nSaturday: 7:30 AM – 12:00 PM\nSunday: 7:30 AM – 12:00 PM',
    googleReviews: [
      {
        author: 'jordan besil',
        rating: 5,
        text: 'Dr. Huang at Beverly Hills Reproductive Partners is very professional and kind. Walking into fertility treatment is one of the most vulnerable and emotional experiences a person can face, and from the very first appointment, his knowledge and skill were exemplary, but what truly sets him apart is his compassion. He never rushed me, always explained every step with patience and clarity, and consistently treated me with kindness and respect. I truly felt I was in the best hands. The entire team at Beverly Hills Reproductive Partners reflects warmth and professionalism — I felt supported at every stage of my journey.\n\nOnce I conceived, he and his staff supported me throughout the first trimester. As I live 2 hours from his clinic, his nurse Claudia kept in touch with me on a weekly basis. I was amazed at how much his team cared and followed up with me until I was able to get off my meds during the 10th week.\n\nThanks to Dr. Huang and this incredible practice, I now have a beautiful baby girl. I will forever be grateful for the care, dedication, and heart they poured into my journey. If you are searching for a fertility doctor who is both a brilliant physician and a truly wonderful human being, look no further.',
        time: '2026-01-16T03:04:12.746216239Z'
      },
      {
        author: 'JoAnna Pallante',
        rating: 5,
        text: 'I previously went through IVF with another fertility group in Los Angeles, but after two close friends strongly recommended Dr. Huang, I decided to make the switch to RPMG—and I am so grateful that I did.\n\nI had a successful transfer on my first round with Dr. Huang who used what’s called a natural transfer to achieve this result. Dr. Huang truly listens to his patients’ needs and concerns and never treats you like a one-size-fits-all case, which I found to be a huge difference from other fertility practices. His approach is thoughtful, individualized, and incredibly reassuring during what can be an emotionally overwhelming process.\n\nThe entire RPMG office runs seamlessly and efficiently, and every single person—from the front desk to the clinical team—makes you feel supported, respected, and genuinely cared for. You are treated like a valued patient, not a number. I cannot recommend Dr. Huang and his team highly enough.',
        time: '2025-12-23T16:17:28.264294534Z'
      },
      {
        author: 'Alex Ostrove',
        rating: 5,
        text: 'RPMG was incredible. They took what could have been a daunting or isolating experience and made it empowering, informative, kind, and human. The whole team - doctors, nurses, phlebotomists, front office - treat their patients fantastically, which is to say they\'re patient, friendly, and go out of their way to explain things and make you feel taken care of.\n\nDr Brower was my doctor and she was incredible. She\'s the perfect balance of patient, proactive, informed, and empathetic. She really listens, which is a huge gift in both this process and anything health related. She\'s also super informed, capable, optimistic but not annoying, confident but curious. She is easily the best doctor I\'ve ever worked with, and I will always be grateful that she was the leader in our fertility journey.\n\nIf you\'re planning to go on this journey, you could not be in better hands than with Dr Brower and her team.',
        time: '2025-10-13T19:07:40.691552383Z'
      }
    ]
  },
{
    id: 'spring-fertility-san-francisco',
    name: 'Spring Fertility San Francisco',
    state: 'CA',
    city: 'San Francisco',
    lat: 37.7849,
    lng: -122.4094,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.springfertility.com',
    phone: '(415) 529-4565',
    description: 'Modern fertility clinic focused on making fertility care more accessible and transparent. Offers evidence-based treatments with a patient-first approach.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services'],
    specialties: ['IVF', 'Egg Freezing', 'Male Infertility', 'LGBTQ+ Care', 'Fertility Preservation'],
    rating: 4.2,
    review_count: 345,
    success_rates: { ivf_under_35: 59, ivf_35_37: 52, ivf_38_40: 36, ivf_over_40: 19 },
    established_year: 2017,
    doctors_count: 7,
    locations: 2,
    googleRating: 4.2,
    googleReviewCount: 67,
    googlePhone: '(415) 964-5618',
    googleAddress: '1 Daniel Burnham Ct Ste 110C, San Francisco, CA 94109, USA',
    googleWebsite: 'http://www.springfertility.com/',
    hours: 'Monday: 7:30 AM – 4:00 PM\nTuesday: 7:30 AM – 4:00 PM\nWednesday: 7:30 AM – 4:00 PM\nThursday: 7:30 AM – 4:00 PM\nFriday: 7:30 AM – 4:00 PM\nSaturday: 7:30 AM – 2:30 PM\nSunday: 7:30 AM – 2:30 PM',
    googleReviews: [
      {
        author: 'Sylvia N\'guessan',
        rating: 5,
        text: 'I cannot recommend Dr. Zore highly enough. As a patient over 40, I came to her hoping for success but uncertain about the path forward. Dr. Zore took the time to thoroughly explain all of my options and alternatives, empowering me to make informed decisions that felt right for my body and my family. Her approach using a modified natural cycle ultimately led to not one, but two successful pregnancies.\n\nI also want to highlight how exceptionally organized her staff has been throughout this journey. They provided us with detailed calendars outlining exactly what medications to take and when to expect each FET. This level of organization gave my partner and me tremendous peace of mind during what can be an incredibly stressful process.\n\nThanks to Dr. Zore and her team, we now have a super healthy baby boy and are currently expecting a super healthy baby girl. We are beyond grateful for the care, expertise, and support we received. Dr. Zore didn\'t just help us grow our family—she gave us hope and confidence every step of the way.',
        time: '2026-02-17T02:07:10.749006459Z'
      },
      {
        author: 'Matt G',
        rating: 1,
        text: 'Amazing company doing great work helping people build families in challenging situations.  My one complaint is their price gouging on embryo storage.  Our rate has increased from $300 annually to $475 with really no recourse or other options.  Our rate increased by over $75 in the last year alone with no justification.  For something as intimate as embryo storage, leaving us with really no options, it feels wrong to allow for such large price increases.  Traditional captive audience private equity price increase play - for something like embryo storage that is just simply gross.  Questionable at best - immoral at worst.',
        time: '2026-01-16T23:32:07.810048055Z'
      },
      {
        author: 'Emily D',
        rating: 1,
        text: 'Incompetent staff - the doctors may be experienced, but most of the time you\'re dealing with the staff members and they are just not competent or remotely helpful. Often results in a lot of frustration. It makes us feel their job is to make our lives harder. And consider the money we’re spending with them!\n\nWe\'ve worked with 4 fertility clinics in SF now, this is by far the worst! Save your money and frustration and go somewhere else',
        time: '2026-01-27T20:17:28.342400616Z'
      }
    ]
  },
{
    id: 'cornell-fertility-center',
    name: 'Cornell Center for Reproductive Medicine',
    state: 'NY',
    city: 'New York',
    lat: 40.7589,
    lng: -73.9441,
    type: 'reproductive_endocrinology',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://ivf.org',
    phone: '(646) 962-3743',
    description: 'World-renowned fertility center and the first to achieve pregnancy through IVF in the United States. Leading research institution with exceptional success rates.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Surrogacy'],
    specialties: ['IVF', 'Reproductive Endocrinology', 'Male Infertility', 'Fertility Preservation', 'Research'],
    rating: 4.8,
    review_count: 1567,
    success_rates: { ivf_under_35: 71, ivf_35_37: 65, ivf_38_40: 48, ivf_over_40: 29 },
    established_year: 1988,
    doctors_count: 14,
    locations: 3,
    googleRating: 3.3,
    googleReviewCount: 40,
    googlePhone: '(888) 703-3456',
    googleAddress: '1305 York Ave 6th floor, New York, NY 10021, USA',
    googleWebsite: 'https://weillcornell.org/repromed?utm_source=google&utm_medium=Yext',
    hours: 'Monday: 9:00 AM – 5:00 PM\nTuesday: 9:00 AM – 5:00 PM\nWednesday: 9:00 AM – 5:00 PM\nThursday: 9:00 AM – 5:00 PM\nFriday: 9:00 AM – 5:00 PM\nSaturday: Closed\nSunday: Closed',
    googleReviews: [
      {
        author: 'Elizabeth',
        rating: 1,
        text: 'I received this recommendation from a close friend. My hopes were high, however the experience has been disappointing on every level.\n\nFirst of all, they charge about $1,000 for about 15 seconds with the MD. I have a certain expectation about this price point and the highly personal and intimate condition this institution is presumably attempting to treat. Capitation care does not cut it. It becomes apparent fairly quickly this is first and foremost about profit. I had pre-cert procedures to get done; Pfeifer MD claimed I did not complete one of these and would have do "come back and start over". Looked into it and actually I did complete it...but I guess why not lie to me and be able charge me another $2,500 for a do over.\n\nSecond, there is a factory, militarized feel to this place. No one knows your name, they certainly do not know your chart and when the nurses with attitude call, they have their marching orders to tell you a singular protocol. Any questions are met with cricket silence..because you are after all, just a billable number with a uterus here.\n\nThird, Pfeifer MD does NOT have a good bedside manner. If you disagree or worse ask a question she is extremely defensive. The ego and competence are not in alignment on this one. At this price point and in the specialization of fertility, a dose of humble humility would be nice. I have had fairly routine challenges along the way and her response was vacant and refers me to the constantly rotating nursing team (not sure I have ever spoken to the same nurse twice over 6 months) and to prescribe me hormones contraindicated for fertility. Hmm. A good doctor would give context around this,,ahh but that would require personal attention beyond my serial number. Given the military theatre like setup I have no earthly idea how/where/how much it costs to ask a question on a prescription order.\n\nThis leads me to my final comment about WC and it relates to the Billing arm of this operation. A comment above notes this and anyone considering WC should be aware that you are signing away key rights just to be seen here. Then when you do pay, you get the following "notice" from WC attorney block: "In accordance with NYS General Business Law 519 (a) take notice that when you pay with a credit card, you will be ""foregoing"\'" certain state and federal legal rights that apply to medical debt, including protections for interest rate limits, credit agency reporting, wage garnishment and property liens" Stay with me here. by paying with a Credit Card at WC you are ceding your state and federal rights when it comes to medical billing which were created due to medical billing abuses being so rampant in the U.S.. It just does not sound very patient centered to me. Combine this with the fact that there billing arm is moronic and it is a recipe for disaster.\n\nHard pass,,I would NEVER RECOMMEND this place to an enemy much less a friend. WC should be ashamed of themselves for so insiduously manipulating a woman\'s hope of a child to extract maximum financial gain.',
        time: '2026-03-07T04:43:42.292428671Z'
      },
      {
        author: 'Elizabeth Salsgiver',
        rating: 5,
        text: 'Excellent experience with Dr. Elias and Jane, one of his nurses. Completed 3 retrievals and one embryo development process. The retrieval/stimulation process can be overwhelming but I loved the team I was assigned to.',
        time: '2025-11-29T03:26:52.793038200Z'
      },
      {
        author: 'Ah-Hyun “Yoona” Kim',
        rating: 1,
        text: 'I am very disappointed how this facility only considers how to get payment from patients. I went there to get pregnant with the recommendation from one of the staffs from weil cornell medicine but ended up getting more stress. The hospital informed me that they accept my insurance and my insurance has processed claims. After few months of treatments, hospital charges me tremendous bill and saying insurance doesn’t cover while my insurance company says different. This hospital keeps calling and sending bills and harassing me to pay the bill. They should let me know correctly from the beginning for shortly after my first visit so I could decide either continuing treatment or not. They only care about the money but not patient’s sake.',
        time: '2025-09-16T03:11:30.929177612Z'
      }
    ]
  },
{
    id: 'rma-new-york',
    name: 'RMA of New York',
    state: 'NY',
    city: 'New York',
    lat: 40.7614,
    lng: -73.9776,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.rmany.com',
    phone: '(212) 756-5777',
    description: 'Leading fertility practice in New York with multiple locations, known for innovative treatments and personalized care. Part of the RMA network with excellent success rates.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Gestational Surrogacy'],
    specialties: ['IVF', 'Egg Donation', 'Male Infertility', 'Recurrent Pregnancy Loss', 'LGBTQ+ Family Building'],
    rating: 4.6,
    review_count: 1234,
    success_rates: { ivf_under_35: 67, ivf_35_37: 61, ivf_38_40: 44, ivf_over_40: 26 },
    established_year: 1997,
    doctors_count: 18,
    locations: 6,
    googleRating: 4,
    googleReviewCount: 107,
    googlePhone: '(212) 256-8200',
    googleAddress: '200 W 57th St Suite #900, New York, NY 10019, USA',
    googleWebsite: 'https://www.rmany.com/about-rmany/locations/manhattan/rma-westside',
    hours: 'Monday: 7:00 AM – 4:00 PM\nTuesday: 7:00 AM – 4:00 PM\nWednesday: 7:00 AM – 4:00 PM\nThursday: 7:00 AM – 4:00 PM\nFriday: 7:00 AM – 4:00 PM\nSaturday: Closed\nSunday: Closed',
    googleReviews: [
      {
        author: 'J K',
        rating: 5,
        text: 'I want to thank Dr. Stein’s team — the staff have always been kind, supportive, and professional.\n\nIskandar, who handles finance matters, was incredibly helpful. He responded to every one of my emails promptly and thoroughly. Even though it had been a year since my treatment, he replied right away and guided me through the situation. Thanks to his support, I was able to resolve the unexpected and erroneous charge on my credit card and receive a refund.\n\nI truly appreciate his professionalism and responsiveness.',
        time: '2026-03-04T16:06:26.430320186Z'
      },
      {
        author: 'Rayna Jackson',
        rating: 5,
        text: 'Hello all,\n\nI want to take a moment to praise Dr. Daniel Stein and his entire team. He has been my fertility doctor for approximately four years, and for much of that time, I was in denial about my fertility journey. He offered excellent advice, but it took me years to truly listen. Now that I have followed his protocol, I’m pregnant at age 48!!!\n\nDr. Stein is knowledgeable, patient, trustworthy, and an expert in infertility care. He performed exams that were usually painful for me, but when he conducted them, I didn’t feel a pinch.\n\nHis entire team made me feel at ease and consistently showed compassion and care throughout my journey. Mohini, RN, and Heather, RN, always followed up with me and returned my calls promptly. Even though everyone is busy, I always felt heard, and my questions were answered.\n\nI truly appreciate the entire team at RMA, including the phlebotomists, who were professional and always greeted me with a smile.\n\nDr. Stein is truly a GEM at RMA. I could not have asked for a better experience with a reproductive endocrinologist who is both experienced and compassionate about his work.\n\nRegards,\n\nEbony Jackson',
        time: '2025-12-30T00:16:19.566020817Z'
      },
      {
        author: 'K. Fallon Parker',
        rating: 5,
        text: 'We had our first appointment with Dr. Stein for unexplained fertility in April and I was pregnant by October (after two egg retrievals and two frozen embryo transfers). The Westside office is very well run. I always received phone calls and instructions in a timely manner. The morning monitoring sessions are busy, but that’s to be expected. The nurses are excellent and treat every patient with kindness. We had a few disappointing results throughout our journey and Dr. Stein made sure to call us day of to explain everything. In those moments he was straightforward but empathetic. I always had a list of questions every appointment which Dr. Stein happily answered. He tweaked our protocol after the first egg retrieval, which led to better results the second time. After my first transfer failed I asked for a modified natural cycle, which he accommodated.\n\nOverall we are really happy with our experience with RMA Westside! Dr. Stein and the nursing staff are professional, organized, and very good at their jobs. I highly recommend!',
        time: '2025-12-01T22:16:29.103762903Z'
      }
    ]
  },
{
    id: 'columbia-fertility-associates',
    name: 'Columbia Fertility Associates',
    state: 'NY',
    city: 'New York',
    lat: 40.8176,
    lng: -73.9482,
    type: 'reproductive_endocrinology',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.columbiafertility.org',
    phone: '(212) 326-8635',
    description: 'Academic fertility center affiliated with Columbia University, offering cutting-edge reproductive medicine with a focus on research and patient care.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Fertility Preservation'],
    specialties: ['Reproductive Endocrinology', 'Male Infertility', 'PCOS', 'Endometriosis', 'Research'],
    rating: 4.5,
    review_count: 678,
    success_rates: { ivf_under_35: 63, ivf_35_37: 56, ivf_38_40: 40, ivf_over_40: 23 },
    established_year: 1983,
    doctors_count: 11,
    locations: 2,
    googleRating: 4.3,
    googleReviewCount: 75,
    googlePhone: '(646) 756-8282',
    googleAddress: '5 Columbus Cir Suite PH Suite PH, New York, NY 10019, USA',
    googleWebsite: 'https://www.columbiadoctors.org/specialties/obstetrics-gynecology/our-services/columbia-university-fertility-center?utm_source=yextgmb&utm_medium=organic&utm_campaign=yext_doctor_listings',
    googleReviews: [
      {
        author: 'Danielle Shea',
        rating: 5,
        text: 'I am incredibly grateful for my experience with Dr. Forman at CUFC. From the very beginning, I respected and appreciated Dr. Forman’s ability to meet us exactly where we were emotionally and medically throughout a long and challenging infertility journey.\n\nHis communication was consistently excellent. Responses were prompt (often impressively quick), thoughtful, and always focused on clear next steps. I never felt dismissed. Dr. Forman took our questions, ideas, and concerns seriously, even when they weren’t ultimately the right direction, and he always explained the reasoning with care and clarity.\n\nWhen obstacles came up, I never felt like we were out of options. Dr. Forman remained committed to evidence-based care while still being flexible and open to exploring reasonable paths forward. He was clear, data-driven, and transparent about our IVF strategy, which made it much easier to trust the process during an inherently stressful time. He also made time to see me in person when it truly mattered, which meant more than I can express.\n\nOur journey took three embryo transfers, but I recently delivered my rainbow baby. I am deeply grateful to Dr. Forman and the entire Columbia team, including Dr. Williams for his expertise and support through pregnancy loss. I would recommend Dr. Forman without hesitation to anyone navigating infertility or IVF and looking for compassionate, thoughtful, and evidence-based care.',
        time: '2026-02-08T18:59:53.371792840Z'
      },
      {
        author: 'Teresa Scannapieco',
        rating: 5,
        text: 'After nearly seven years and consultations with other fertility specialists, we can confidently say Dr. Forman stands in a class all his own. He remained committed to David and I when others were not, offering consistent support, clear guidance, and genuine compassion throughout our journey. His team was outstanding—highly responsive, organized, and incredibly helpful at every stage. Together, they made a complex and overwhelming process feel far more manageable. We highly recommend him and his exceptional team to anyone navigating infertility.  My heart is full and it is because of Dr. Forman.',
        time: '2026-01-26T22:35:10.996472452Z'
      },
      {
        author: 'Lilia Sabrina Carpenter',
        rating: 5,
        text: 'I cannot express enough gratitude for Dr. Robles and the entire team at Columbia university fertility center. After five long years of struggling with infertility and feeling hopeless at another clinic, I finally found the support and expertise I needed here.\nThe clinic itself is conveniently located, making it easy to find and access for appointments. Upon entering, I was immediately struck by how comfortable and welcoming the environment is. The interior is not only clean but also thoughtfully designed to create a calming atmosphere, which is essential when you\'re undergoing treatments like IVF.\n\nDuring my egg retrieval, I felt supported and cared for by the staff. The recovery area was cozy and well-equipped, allowing me to relax after the procedure. I truly appreciated the attention to detail in making sure patients feel at ease.\n\nFrom the very first consultation, Dr. Robles was compassionate, attentive, and incredibly knowledgeable. His positive attitude and encouragement made all the difference during such a challenging time. Thanks to Dr. Robles\' meticulous care and dedication, I am now pregnant, which I once thought was impossible.\n\nIf you are looking for a skilled and empathetic fertility specialist, I wholeheartedly recommend Dr. Robles and Columbia fertility clinic. He truly changed my life!\n\nThank you!!',
        time: '2025-11-22T22:54:19.156220472Z'
      }
    ]
  },
{
    id: 'cny-fertility-syracuse',
    name: 'CNY Fertility Center',
    state: 'NY',
    city: 'Syracuse',
    lat: 43.0481,
    lng: -76.1474,
    type: 'fertility_clinic',
    accepts_insurance: false,
    payment_options: ['Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.cnyfertility.com',
    phone: '(315) 469-8700',
    description: 'Affordable fertility clinic with multiple locations, known for transparent pricing and comprehensive services. Focuses on making fertility treatment accessible to all.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Acupuncture'],
    specialties: ['Affordable IVF', 'Natural IVF', 'Male Infertility', 'Holistic Care', 'LGBTQ+ Services'],
    rating: 4.3,
    review_count: 892,
    success_rates: { ivf_under_35: 58, ivf_35_37: 51, ivf_38_40: 35, ivf_over_40: 18 },
    established_year: 1997,
    doctors_count: 8,
    locations: 7,
    googleRating: 3.4,
    googleReviewCount: 260,
    googlePhone: '(315) 469-8700',
    googleAddress: '195 Intrepid Ln, Syracuse, NY 13205, USA',
    googleWebsite: 'http://www.cnyfertility.com/',
    hours: 'Monday: 6:00 AM – 4:00 PM\nTuesday: 6:00 AM – 4:00 PM\nWednesday: 6:00 AM – 4:00 PM\nThursday: 6:00 AM – 12:00 PM\nFriday: 6:00 AM – 4:00 PM\nSaturday: 7:00 AM – 12:00 PM\nSunday: Closed',
    googleReviews: [
      {
        author: 'Shanise White',
        rating: 5,
        text: 'Words are not enough to express how amazing this fertility clinic. I was referred to CNY by a previous patient from another location, however, she informed CNY as a whole is an amazing fertility clinic and I will have to agree with her. I was particularly seen at the Syracuse location and if I give infinite stars I will! The medical team made me felt seen, particularly cared for, and in tuned with their part on what they had to do for patients fertility comfort and success. Most places you can easily feel like just another number even if they are doing their job. But at this place by no means at any point did I feel like just another number there. The medical team genuinely seem interested in you, your life, and your journey beyond just medically. My nurse Sam for sure talked and engaged with me every step of the way! My doctors Dr. Cabrera and Dr. Mora, immediately gave me a since of calm and comfort the moment they walked in. My embryologist Cheed, sat close and endearingly next to me after my retrieval to tell me some unexpected wonderful news! Just the overall warmth and care from this fertility is completely unmatched and nothing I have never experienced before from medical staff! I believe the clinic is owned by a man name Dr. Robert Kiltz, I don’t know if he hands pick his staff personally or not but rather it’s him or someone it is very obvious they are intentional and thoughtful on who they bring into their team. I am here to say I will never go anywhere else for my fertility treatment!',
        time: '2026-02-23T03:47:00.227316975Z'
      },
      {
        author: 'Casondra Brown',
        rating: 5,
        text: 'I just want to say from the front desk - Anita, to the Andrologist - D.S., Embryologist - Gabi, Anesthesiologist - Dr. Piper, Doctor - Dr. Luthringer and most importantly the Nurse who took care of me - Sam! Thank you so much for your professionalism, warm welcoming and taking care of my husband and I for our egg retrieval! Despite the snow storm, you all took a very special moment for us and turned it into an amazing experience! Truly happy with our decision to come to Syracuse, NY - we can’t wait to come back for our embryo transfer!',
        time: '2025-12-30T21:36:16.495087511Z'
      },
      {
        author: 'Alyssa DeLeon',
        rating: 2,
        text: 'I want to first clarify that I did NOT do IVF with CNY Fertility. We get pregnant very easily. Our problem was that we lost 5 babies in a year and a half period, and bloodwork and testing was all showing perfect health. So we were sent to CNY Fertility to try and get more help. So this is in no way a review of their IVF. I am very unfamiliar with that.\n\nA very mixed experience here. Communication was not great. We rarely saw the same person twice, and we would be questioned on why we were there almost every time. Sometimes a nurse would ask if we were there for IVF. You\'d think that would be written down somewhere. There were constant communication issues on medication. When I left they told my regular OBGYN I was taking medications that I was not and never had taken. I had one lady who I always seemed to have doing my blood pressure and bloodwork, and while she was incredibly kind, she was terrible at her job. She blew my vein out once and the other times she would often miss or roll my veins. I have been having bloodwork done for a year and a half now with my miscarriages and every person has always said I have incredible and easy veins. She was not trained very well.\n\nNow all of that being said, there are some really awesome people working here. I had to have almost daily ultrasounds during ovulation and a one lady in particular was phenomenal. I wish I could remember her name to give her a shout out. And a few of the ladies who would do my bloodwork were very sweet, positive, and good at their job. Our initial phone consult was with Dr. D\'Souza and he was also wonderful. He explained things very carefully to us and his initial thoughts based on my original bloodwork turned out to be exactly right.\n\nUnfortunately the clinic did not seem to agree with him and did not prescribe us progesterone until September (our initial phone consult was in May.) Progesterone and thyroid medication turned  out to be our only issues, but they were constantly pushing to put me on other medications and use trigger shots for ovulation, etc. Huge thank you to Dr. D\'Souza because he was 100% correct. We are currently nine weeks pregnant with a very healthy baby. We only ever made it to six weeks before with extremely weak hCG and progesterone numbers.\n\nThe cost is definitely up there. Especially since it turned out we had such a basic problem. They insisted on almost daily ultrasounds during ovulation, which adds up quickly, of course. Our insurance did help, but be wary if you are heading into this out of pocket. But it didn\'t seem crazy expensive to me for a specialist.\n\nAlso would like to point out that their patient portal is not super user friendly. Especially the app is really difficult to navigate.',
        time: '2025-11-05T00:47:09.756703114Z'
      }
    ]
  },
{
    id: 'extend-fertility',
    name: 'Extend Fertility',
    state: 'NY',
    city: 'New York',
    lat: 40.7505,
    lng: -73.9934,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.extendfertility.com',
    phone: '(212) 810-9200',
    description: 'Specialized fertility clinic focusing on egg freezing and fertility preservation. Modern approach to helping women take control of their reproductive timeline.',
    services: ['Egg Freezing', 'Fertility Testing', 'IVF', 'IUI', 'ICSI', 'PGT'],
    specialties: ['Egg Freezing', 'Fertility Preservation', 'Career Women', 'Fertility Assessment'],
    rating: 4.4,
    review_count: 456,
    success_rates: { ivf_under_35: 60, ivf_35_37: 53, ivf_38_40: 37, ivf_over_40: 20 },
    established_year: 2016,
    doctors_count: 5,
    locations: 2,
    googleRating: 4.4,
    googleReviewCount: 138,
    googlePhone: '(212) 810-2828',
    googleAddress: '200 W 57th St #1101, New York, NY 10019, USA',
    googleWebsite: 'https://extendfertility.com/',
    hours: 'Monday: 7:00 AM – 5:00 PM\nTuesday: 7:00 AM – 5:00 PM\nWednesday: 7:00 AM – 5:00 PM\nThursday: 7:00 AM – 5:00 PM\nFriday: 7:00 AM – 5:00 PM\nSaturday: 7:00 AM – 12:00 PM\nSunday: 7:00 AM – 12:00 PM',
    googleReviews: [
      {
        author: 'alicia King',
        rating: 1,
        text: 'I would not recommend Dr. Klein or this facility. We paid over $400 for a consultation and were left waiting over an hour past our scheduled time. When we were finally seen, Dr. Klein was unapologetic, even though it was obvious we were upset. He came across as distracted, avoided eye contact, and was not personable.\n\nAfter the appointment, I sent my medical records along with a follow-up email and never received a response. When I called the office, I was told to forward everything again because “Dr. Klein is not good with email.” For the price and importance of fertility treatment, this level of care and professionalism is unacceptable.\n\nDr. Klein is not listed on any reputable “best doctors” lists, and based on my experience, it’s easy to see why. I would strongly suggest seeking care elsewhere.',
        time: '2025-09-07T10:38:05.574236921Z'
      },
      {
        author: 'Chelsea Abt',
        rating: 5,
        text: 'Words can’t express how grateful we are to the entire team at Extend Fertility. We were with another clinic for 4+ years with zero answers and the finish line constantly being pushed out. We were treated as a customer at the previous clinic and not patients. The drastic difference we experienced from our very first consultation with Extend, we felt supported, informed, and genuinely cared for. The doctors took the time to explain every step of the process, and the nurses were compassionate and encouraging throughout every appointment. As we know, it is very expensive to undergo these treatments and the billing staff goes over and beyond to ensure your insurance is covering what they are supposed to and/or out of pockets are communicated beforehand.\n\nIf you\'re looking for a fertility clinic that combines professionalism with empathy, this is the place. We couldn\'t recommend them more highly!',
        time: '2025-05-05T14:41:46.978586Z'
      },
      {
        author: 'Louisa Social Acceleration Group',
        rating: 5,
        text: 'Extend Fertility is amazing! As someone who underwent egg freezing in their NYC-based clinic, I couldn\'t be more impressed with the whole experience. The team\'s professionalism, compassion & knowledge is very reassuring. I got great results thanks to them. I highly recommend Extend Fertility to anyone considering egg freezing!',
        time: '2023-08-21T09:30:38.407212Z'
      }
    ]
  },
{
    id: 'houston-fertility-institute',
    name: 'Houston Fertility Institute',
    state: 'TX',
    city: 'Houston',
    lat: 29.7604,
    lng: -95.3698,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.houstonfertilityinstitute.com',
    phone: '(713) 490-0040',
    description: 'Leading fertility clinic in Texas offering comprehensive reproductive medicine services with state-of-the-art facilities and personalized care.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Surrogacy'],
    specialties: ['IVF', 'Male Infertility', 'PCOS', 'Endometriosis', 'Recurrent Pregnancy Loss'],
    rating: 4.5,
    review_count: 789,
    success_rates: { ivf_under_35: 64, ivf_35_37: 57, ivf_38_40: 41, ivf_over_40: 24 },
    established_year: 1991,
    doctors_count: 10,
    locations: 4,
    googleRating: 4.2,
    googleReviewCount: 85,
    googlePhone: '(346) 489-6151',
    googleAddress: '9055 Katy Fwy Ste 450, Houston, TX 77024, USA',
    googleWebsite: 'https://www.infertilityivfhouston.com/locations/houston-office/',
    hours: 'Monday: 7:00 AM – 4:00 PM\nTuesday: 7:00 AM – 4:00 PM\nWednesday: 7:00 AM – 4:00 PM\nThursday: 7:00 AM – 4:00 PM\nFriday: 7:00 AM – 4:00 PM\nSaturday: Closed\nSunday: Closed',
    googleReviews: [
      {
        author: 'Amra Akin',
        rating: 5,
        text: 'Dr. K and her team were nothing short of amazing. Our journey hasn’t been easy, and we’ve gone through some very challenging moments, but thanks to their expertise, compassion, and constant support, we are now growing our baby. We truly could not be on this path without Dr. K and her incredible team.\nFrom day one, we have felt cared for, heard, and supported every step of the way. If you’re looking for a team of doctors who genuinely care about their patients and treat you like family, look no further.\nA special thank you to Blanca, who has been so kind, encouraging, and supportive, and to Lauren for always making both me and my wife feel so welcomed and comfortable. We are incredibly grateful for this amazing team. 🩵🩵🩵',
        time: '2025-12-16T19:53:21.155741643Z'
      },
      {
        author: 'Isabella Gomez',
        rating: 5,
        text: 'I had a wonderful experience at Houston Fertility Center. The entire team was compassionate, professional, and truly supportive throughout my fertility journey. The small office feel made the experience much more personal and comforting—I never felt like just another patient, Mayra, Blanca and the rest of the staff really took the time to get to know me. Dr. Kristiansen took the time to explain each step clearly and made me feel cared for and hopeful. The clinic was clean, welcoming, and well-organized, which helped ease the stress of the process. Thanks to their dedication, I felt confident every step of the way and would highly recommend them to anyone seeking fertility care.',
        time: '2025-10-06T15:44:07.965205034Z'
      },
      {
        author: 'K L',
        rating: 5,
        text: 'This is the best fertility clinic in town! I saw 4 different fertility specialists before coming to Houston Fertility Center. Best decision! I love Dr. K. She cares. She is sincere. I actually love every single person who works in her office- nurses, receptionist, financial coordinator, even the embryologist. They are all so nice. I was able to conceive after one cycle of IVF with them. I know not everyone is lucky like me, and IVF doesn’t guarantee a baby, but if you’re struggling, try Houston Fertility Center. They might be able to help you!',
        time: '2025-11-17T02:44:29.450182701Z'
      }
    ]
  },
{
    id: 'dallas-ivf',
    name: 'Dallas IVF',
    state: 'TX',
    city: 'Dallas',
    lat: 32.7767,
    lng: -96.7970,
    type: 'ivf_center',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.dallasivf.com',
    phone: '(214) 247-6200',
    description: 'Premier IVF center in Dallas with over 25 years of experience helping families grow. Known for excellent success rates and compassionate care.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Mini-IVF'],
    specialties: ['IVF', 'Mini-IVF', 'Egg Donation', 'Male Infertility', 'Fertility Preservation'],
    rating: 4.6,
    review_count: 1012,
    success_rates: { ivf_under_35: 66, ivf_35_37: 59, ivf_38_40: 43, ivf_over_40: 25 },
    established_year: 1995,
    doctors_count: 8,
    locations: 3,
    googleRating: 4.5,
    googleReviewCount: 109,
    googlePhone: '(214) 225-2057',
    googleAddress: '3600 Gaston Ave Barnett Barnett Tower, Baylor University Medical Center Dallas, #1001, Dallas, TX 75246, USA',
    googleWebsite: 'https://dallasivf.com/',
    hours: 'Monday: 8:00 AM – 12:00 PM, 1:00 – 4:00 PM\nTuesday: 8:00 AM – 12:00 PM, 1:00 – 4:00 PM\nWednesday: 8:00 AM – 12:00 PM, 1:00 – 4:00 PM\nThursday: 8:00 AM – 12:00 PM, 1:00 – 4:00 PM\nFriday: 8:00 AM – 12:00 PM, 1:00 – 4:00 PM\nSaturday: Closed\nSunday: Closed',
    googleReviews: [
      {
        author: 'Paige Vetters',
        rating: 5,
        text: 'I cannot say enough incredible things about Dr. Agrawala. From our very first appointment, she made me feel completely comfortable, heard, and supported. Her bedside manner is exceptional — warm, calm, and deeply compassionate — yet she balances that with an impressive command of the data behind every recommendation she makes.\n\nWhat sets Dr. Agrawala apart is how thoughtful and strategic she is. Every decision was backed by clear reasoning and evidence, and she always took the time to explain the “why” behind our plan. At the same time, she was creative and proactive — if something didn’t work, she had another well-considered approach ready. I always felt like she was thinking one step ahead on our behalf.\n\nShe truly went above and beyond. Unlike many practices where you primarily communicate through nurses, Dr. Agrawala was personally involved and accessible throughout our journey. Those direct interactions made such a difference — I felt cared for as a person, not just a patient.\n\nThanks to her expert guidance, we are now successfully pregnant, and I am endlessly grateful. She changed our lives. If you are looking for a physician who combines clinical excellence, innovation, and genuine compassion, Dr. Agrawala is simply the best.',
        time: '2026-02-16T19:52:44.302249016Z'
      },
      {
        author: 'Courtney Walker',
        rating: 5,
        text: 'We are beyond grateful for Dr. Agrawala and her incredible team at Dallas IVF. From the very beginning, they made us feel supported, informed, and cared for every step of the way. Thanks to their expertise and compassion, our dream of completing our family came true in under a year. We truly cannot thank Dr. Agrawala and her amazing staff enough for helping make this miracle possible!',
        time: '2025-10-16T23:06:52.910178761Z'
      },
      {
        author: 'Hannah Lorton',
        rating: 1,
        text: 'I scheduled an appointment to discuss 2.5 years of unexplained secondary infertility and was hopeful about finally feeling heard and supported. Unfortunately, that wasn’t my experience.\nWhile I was explaining my history and why I was there, I mentioned that my progesterone had dropped from 18 to 7.3. I was abruptly cut off and told, very rudely, “that’s not low,” with no explanation or discussion until I later asked Dr. Mucowski to help me understand why it wasn’t considered “low” to her. After years of trying to understand what’s happening with my body, being dismissed mid-sentence felt incredibly invalidating.\nWhen asked why IUI was hard on me, I explained that the medication had caused significant breakouts and anxiety. The anxiety — which was the hardest part — was completely ignored. Instead, I was told that when I get pregnant again I may break out, “so that’s something to think about.” That response felt minimizing and insensitive.\nI was instructed ahead of time to upload all of my medical records, which I did. During the appointment, it was clear they hadn’t been reviewed. Instead, I was taken through a generic presentation that felt rehearsed — like something delivered hundreds of times — covering basic information I already knew. There was no personalization, no meaningful discussion of my specific case, and no curiosity about the nuances of my history. After such a long and emotional journey with secondary infertility, compassion and attentiveness matter. Unfortunately, I did not experience either here with Dr. Mucowski.\nI’m not the person to leave reviews, but I feel for women walking through the emotional roller coaster of infertility. She is NOT the provider for you if you want to feel heard and supported from someone who treats you like a human being and not just another infertility case placed into the “once size fits all” category.\nPatients deserve to feel respected. Unfortunately, that was not my experience here. I hope this feedback encourages more compassionate communication and patient-centered care in the future.\nI will not be pursuing care with this provider',
        time: '2026-02-13T20:32:34.638507478Z'
      }
    ]
  },
{
    id: 'austin-fertility-center',
    name: 'Austin Fertility Center',
    state: 'TX',
    city: 'Austin',
    lat: 30.2672,
    lng: -97.7431,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.austinfertility.com',
    phone: '(512) 451-0149',
    description: 'Austin\'s premier fertility center offering comprehensive reproductive services in a warm, supportive environment. Serving Central Texas families for over 20 years.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services'],
    specialties: ['IVF', 'Male Infertility', 'LGBTQ+ Family Building', 'Fertility Preservation'],
    rating: 4.4,
    review_count: 567,
    success_rates: { ivf_under_35: 62, ivf_35_37: 55, ivf_38_40: 39, ivf_over_40: 22 },
    established_year: 1998,
    doctors_count: 6,
    locations: 2,
    googleRating: 4.4,
    googleReviewCount: 225,
    googlePhone: '(512) 451-0149',
    googleAddress: '6500 N Mopac Expy #1200, Austin, TX 78731, USA',
    googleWebsite: 'http://www.txfertility.com/',
    hours: 'Monday: 8:30 – 11:30 AM, 12:30 – 3:30 PM\nTuesday: 8:30 – 11:30 AM, 12:30 – 3:30 PM\nWednesday: 8:30 – 11:30 AM, 12:30 – 3:30 PM\nThursday: 8:30 – 11:30 AM, 12:30 – 3:30 PM\nFriday: 8:30 – 11:30 AM, 12:30 – 3:30 PM\nSaturday: Closed\nSunday: Closed',
    googleReviews: [
      {
        author: 'Eidee Ornelas',
        rating: 1,
        text: 'If I could choose again, I would never go to Texas Fertility Center. As a fertility preservation patient before chemotherapy, I felt completely unsupported. Dr. Gavrizi was in and out of the room with no explanation, no compassion, and no guidance. I went through one IVF cycle that failed, then did it again, feeling like I went in completely blindly. When I first saw my baby on ultrasound, she simply said there was no heartbeat with zero empathy. After that, I started looking for a second opinion, where I was treated much more differently. I eventually miscarried, but after that I refused to do anything further with Texas Fertility Center and refused to keep giving them my money. Even the checkout was cold and focused on money. The only person who showed genuine care was Nurse Jaime. IVF is already emotionally and financially exhausting, we all deserve a doctor who truly cares, reads your chart, and treats you like a human being. Save your money! I’m not saying all the doctors there are bad but if I could choose again I would NEVER choose Dr. Gavrizi.',
        time: '2026-02-27T04:05:57.942201990Z'
      },
      {
        author: 'Ramesh Krishnan',
        rating: 5,
        text: 'We had an incredible experience with Dr. Amy Schutt and her team at the TFC Cedar Park location. They were our rock throughout our journey, offering unwavering support and assistance. Dr. Schutt was incredibly compassionate and understanding, and every appointment with her made our family feel more confident and at ease. The nurses were always there for us, treating us like our own.\n\nDr. Schutt is always up for a chat, and she was super excited to hear what my wife had to say. My wife felt totally safe sharing any questions or thoughts she had with her. The vibe and positive energy Dr.Schutt and her team bring to every visit was amazing!\n\nLooking back, we can confidently say that we would highly recommend Dr. Schutt and her team to our friends and family.',
        time: '2025-10-25T16:47:47.784237532Z'
      },
      {
        author: 'Shelby Ramos',
        rating: 5,
        text: 'We are beyond grateful and thankful for Dr. Anthony Propst and his incredible team. Without their expertise, compassion, and unwavering support, we would not have our beautiful baby, Eliana. Words will never be enough to express how thankful we are for these wonderful people who truly were God’s instruments in our journey to parenthood. From the bottom of our hearts, Eliana, my husband, and I will forever be grateful for everything you have done for our family. Thank you for making our dream of becoming parents a reality.',
        time: '2026-01-08T02:00:15.130426380Z'
      }
    ]
  },
{
    id: 'fertility-center-san-antonio',
    name: 'Fertility Center of San Antonio',
    state: 'TX',
    city: 'San Antonio',
    lat: 29.4241,
    lng: -98.4936,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.fertilitysa.com',
    phone: '(210) 692-0577',
    description: 'South Texas fertility center providing personalized reproductive care with advanced technology and compassionate support for growing families.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Surrogacy'],
    specialties: ['IVF', 'Male Infertility', 'PCOS', 'Endometriosis', 'Hispanic Family Building'],
    rating: 4.3,
    review_count: 434,
    success_rates: { ivf_under_35: 61, ivf_35_37: 54, ivf_38_40: 38, ivf_over_40: 21 },
    established_year: 2001,
    doctors_count: 7,
    locations: 3,
    googleRating: 4.7,
    googleReviewCount: 451,
    googlePhone: '(210) 899-5951',
    googleAddress: '7707 Ewing Halsell Dr suite 103, San Antonio, TX 78229, USA',
    googleWebsite: 'https://www.fertilitysa.com/?utm_campaign=gmb',
    hours: 'Monday: 7:30 AM – 4:00 PM\nTuesday: 7:30 AM – 4:00 PM\nWednesday: 7:30 AM – 4:00 PM\nThursday: 7:30 AM – 4:00 PM\nFriday: 7:30 AM – 4:00 PM\nSaturday: Closed\nSunday: Closed',
    googleReviews: [
      {
        author: 'Sammy Singh',
        rating: 5,
        text: 'Choosing the right IVF clinic is such an important decision, and we’re so grateful we chose Dr. Retzloff and Dr. Neal. We visited about five clinics before making our decision, and they stood out by providing clear, honest information — including both the pros and cons — which helped us feel confident moving forward.\n\nThey truly care about their patients and never treat you like just a number. Over time, we built a wonderful relationship with them, and their guidance and support meant everything to us.\n\nA special thank you to Monika, Sandra, Ms. Sylvia, Evelyn, Irene, and the entire staff for going above and beyond throughout our journey.\n\nToday is our graduation day, and we couldn’t be more thankful. We highly recommend this clinic to anyone in San Antonio looking for compassionate and professional care.',
        time: '2026-02-19T19:13:56.716095856Z'
      },
      {
        author: 'Kelly Manteck Karas',
        rating: 5,
        text: 'Truly the best clinic ever.\nI cannot say enough wonderful things about the Fertility Center of San Antonio and the incredible team that works there. Going through the IVF process is one of the most emotional and challenging journeys anyone can take, but the care, compassion, and professionalism of everyone here made all the difference for us.\n\nFrom day one, we felt truly supported and cared for — not just as patients, but as people. They treated us like family. Every single person we encountered went above and beyond to make this experience as smooth and hopeful as possible. A huge heartfelt thank-you to Mariela, Monica, Irene, Sandra, Diana, Alyssa, Roslyn, Evelyn, Suzie, Sylvia, and Ashley — your kindness, encouragement, and patience meant the world to us. You made each appointment feel personal, and your positivity carried us through the hardest moments.\n\nTo the entire Lab team, thank you for your meticulous work and dedication behind the scenes — we know how crucial your role is, and we’re so grateful. And of course, to the extraordinary doctors, Dr. Neal and Dr. Retzloff, thank you for your expertise, guidance, and genuine care. Your confidence and compassion gave us hope when we needed it most.\n\nBecause of this amazing team, we were able to have a successful IVF cycle — something we could not have achieved without each and every one of you. We are forever thankful for your support, professionalism, and the kindness you showed us throughout this journey. We will see you in the future 🥰',
        time: '2025-10-14T22:19:16.503409734Z'
      },
      {
        author: 'Lisa Gallo',
        rating: 5,
        text: 'The staff up front has been so helpful and patient. The hormones are real, the nursing staff is quick to respond. The portal works much better now. The Doctor’s have been warm welcoming. The new office is very adorable. Water, good AC, clean.',
        time: '2024-07-01T16:19:10.758129Z'
      }
    ]
  },
{
    id: 'shady-grove-fertility-orlando',
    name: 'Shady Grove Fertility Orlando',
    state: 'FL',
    city: 'Orlando',
    lat: 28.5383,
    lng: -81.3792,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.shadygrovefertility.com',
    phone: '(407) 472-2229',
    description: 'Part of the largest fertility practice in the US, offering comprehensive reproductive medicine services with proven success rates and personalized care.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Surrogacy'],
    specialties: ['IVF', 'Egg Donation', 'Male Infertility', 'Recurrent Pregnancy Loss', 'LGBTQ+ Services'],
    rating: 4.5,
    review_count: 892,
    success_rates: { ivf_under_35: 65, ivf_35_37: 58, ivf_38_40: 42, ivf_over_40: 25 },
    established_year: 2005,
    doctors_count: 12,
    locations: 5,
    googleRating: 4.6,
    googleReviewCount: 99,
    googlePhone: '(689) 500-4016',
    googleAddress: '265 E Rollins St Suite 10100, Orlando, FL 32804, USA',
    googleWebsite: 'https://www.shadygrovefertility.com/locations/florida/orlando-fertility-center/',
    hours: 'Monday: 8:00 AM – 4:00 PM\nTuesday: 8:00 AM – 4:00 PM\nWednesday: 8:00 AM – 4:00 PM\nThursday: 8:00 AM – 4:00 PM\nFriday: 8:00 AM – 4:00 PM\nSaturday: Closed\nSunday: Closed',
    googleReviews: [
      {
        author: 'Hilda María',
        rating: 5,
        text: 'I had an incredibly positive experience with Dr. George Patounakis and this clinic, and I’m truly grateful for the care we received as embryo recipients. After trying two other clinics, we were emotionally exhausted and starting to lose hope—so finding Dr. Patounakis and finally having things work meant more to us than I can put into words. From the start, Dr. Patounakis was calm, thoughtful, and reassuring. He is extremely knowledgeable and has a rare gift for explaining complex medical information in simple, clear ways—so we always felt informed rather than overwhelmed. He took time to answer every question with patience, never made us feel rushed, and partnered with us in every decision, which gave us real confidence and peace of mind throughout the process.\n\nThe nursing staff and care coordinators were just as exceptional. Nurse Madisson stayed with us through the entire journey—supportive, kind, and reassuring in the moments we needed it most. My coordinator, Yuri Ferrer, was a huge help and made everything feel manageable. She was responsive and organized, and because of her guidance and communication, the coordination and overall process went smoothly from start to finish. The whole team was compassionate and quick to respond, and it was such a relief to know that whenever we reached out, someone would be there to help us feel supported.\n\nThe clinic itself was always clean, welcoming, and well maintained, which made every visit more comfortable. The scheduling team was on top of appointments and genuinely accommodating when we needed to reschedule. That flexibility and understanding made a stressful time much easier to navigate.\n\nIf I had to mention anything for new patients, it’s simply that the process can involve frequent monitoring appointments, so plan your schedule accordingly. Even so, the clinic’s organization and communication made everything feel as smooth as possible.\n\nOverall, we felt cared for every step of the way—not just medically, but emotionally too. This team turned a hard and vulnerable process into one that felt supported, respectful, and hopeful. We would absolutely recommend Dr. Patounakis and this clinic to anyone looking for compassionate, attentive care.',
        time: '2026-01-27T22:31:09.513451105Z'
      },
      {
        author: 'Mary Gutierrez',
        rating: 5,
        text: 'Shady Grove Fertility has been an absolute blessing to us! They have made what can be a difficult and overwhelming process feel seamless, supported, and hopeful.\n\nDr. Kendall is incredibly kind, compassionate, and truly makes you feel cared for every step of the way. Our Financial Educator, Nelida, has also been amazing!!! She has explained everything so clearly and made the financial side feel so much less stressful!\n\nEvery staff member we’ve encountered has been warm, patient, and genuinely caring. Nothing about this clinic feels cold or clinical, which makes such a difference during such an invasive journey!\n\nI am beyond grateful for this team and would recommend Shady Grove Fertility again and again!!',
        time: '2026-02-20T15:58:45.622422979Z'
      },
      {
        author: 'V A',
        rating: 5,
        text: 'I have only been with Shady Grove Orlando a couple of months, but from the moment I stepped inside, they have been nothing but friendly and welcoming. They listen, validate and take your understanding of your own body into account. I have had such a positive experience from Dr. Kendall who really listened and tailored the treatment towards my needs. The nurse, Nikki and the financial advisor, Nelida, were friendly, supportive and were great in answering my questions with genuine responses. They are great to work with and I felt like they really cared.\n\nBefore making my decision, I had called other fertility clinics and was met with lackluster responses and guidance and felt like I was just another patient but Shady Grove felt super personalized. From the nurses who did vitals and blood work to the front desk staff everyone I have spoken with has been kind, knowledgeable and so helpful. With their treatment, I was able to get pregnant and while it\'s early I feel supported in this process! Thank you Shady Grove.',
        time: '2026-02-19T20:22:23.428936240Z'
      }
    ]
  },
{
    id: 'ivf-florida',
    name: 'IVF Florida Reproductive Associates',
    state: 'FL',
    city: 'Miami',
    lat: 25.7617,
    lng: -80.1918,
    type: 'ivf_center',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.ivfflorida.com',
    phone: '(305) 740-8890',
    description: 'Premier fertility center in South Florida with multiple locations, offering advanced reproductive technologies and bilingual services for diverse communities.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Surrogacy'],
    specialties: ['IVF', 'Hispanic Family Building', 'Male Infertility', 'Fertility Preservation'],
    rating: 4.4,
    review_count: 678,
    success_rates: { ivf_under_35: 63, ivf_35_37: 56, ivf_38_40: 40, ivf_over_40: 23 },
    established_year: 1987,
    doctors_count: 9,
    locations: 4,
    googleRating: 3.9,
    googleReviewCount: 123,
    googlePhone: '(954) 247-6200',
    googleAddress: '126 Aragon Ave #126, Coral Gables, FL 33134, USA',
    googleWebsite: 'https://ivfflorida.com/our-center/our-facilities-locations/coral-gables-fertility-center/',
    hours: 'Monday: 8:00 AM – 4:30 PM\nTuesday: 8:00 AM – 4:30 PM\nWednesday: 8:00 AM – 4:30 PM\nThursday: 8:00 AM – 4:30 PM\nFriday: 8:00 AM – 4:30 PM\nSaturday: Closed\nSunday: Closed',
    googleReviews: [
      {
        author: 'Karina Gonzalez',
        rating: 5,
        text: 'I love coming to this office because they truly make you feel like family. Noemi the ultrasound tech is amazing, she truly takes the time to get to know you and makes you feel comfortable during the process and she’s the best and I love her for always making me so welcome when I come in for every visit. Claudia my nurse, she has been my angel through this whole process and has been my support system. She has taken the time to explain everything and ensure that every step of the way that I well supported. The whole office here in coral gables is just phenomenal. Hands down will always recommend and ensure that everyone I know comes here that’s located in Miami. But overall the whole IVF Florida is amazing and I can’t believe how the process has been with them, it’s been so smooth and easy. Not even a single stressful moment throughout the whole process.',
        time: '2025-11-27T14:31:09.563194232Z'
      },
      {
        author: 'Isidora Martinez',
        rating: 1,
        text: 'Avoid this place.\n\nIVF is already one of the most emotionally and physically vulnerable experiences a woman can endure. What should have been a medically guided and supportive process instead became an experience marked by poor communication, administrative chaos, and a lack of empathy.\n\nMy assigned coordinator, Lauren Suarez, was consistently difficult to reach. Portal messages often went unanswered for days, and voicemails did not receive timely responses. There was no reliable way to communicate directly with the team. I also received conflicting instructions between Lauren, the clinic nurse, and the portal, which created unnecessary confusion while administering time-sensitive injections. Instead of feeling guided, I felt left to manage critical steps on my own.\n\nIn addition to the communication breakdown, I often felt spoken to in a dismissive and condescending manner. During such a fragile time, professionalism and compassion are essential — and that was not my experience.\n\nAfter raising concerns multiple times, I did not feel meaningful solutions were offered. In one phone conversation, I felt I was spoken to in a raised tone by Dr. Bou Nemer, which was deeply upsetting.\n\nAdministratively, the office felt disorganized throughout the entire process. This was not just my perception — my husband shared the same concerns, and a close friend and her husband ultimately decided not to continue treatment there due to similar administrative issues.\n\nThe only consistently positive aspect of my experience was the nursing staff at the Coral Gables office — especially Claudia — who were warm, kind, and compassionate.\n\nI hope serious improvements are made so no woman going through IVF feels unsupported, unheard, or alone during such an important journey.',
        time: '2026-02-23T14:12:02.834457643Z'
      },
      {
        author: 'Alexa Garcia',
        rating: 5,
        text: 'I have had such a great experience with the Coral Gables office of IVF Florida. Brittany R, the patient care coordinator, is always responding promptly to my messages and nothing is ever unclear. Dr. Bou Nemer is fantastic and very knowledgeable. I would highly recommend this clinic.',
        time: '2026-02-23T14:27:19.064623026Z'
      }
    ]
  },
{
    id: 'reproductive-medicine-group',
    name: 'Reproductive Medicine Group',
    state: 'FL',
    city: 'Tampa',
    lat: 27.9506,
    lng: -82.4572,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.rmgtampa.com',
    phone: '(813) 222-8111',
    description: 'Tampa Bay\'s leading fertility clinic offering comprehensive reproductive medicine services with a focus on personalized care and cutting-edge technology.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services'],
    specialties: ['IVF', 'Male Infertility', 'PCOS', 'Endometriosis', 'Fertility Preservation'],
    rating: 4.3,
    review_count: 523,
    success_rates: { ivf_under_35: 60, ivf_35_37: 53, ivf_38_40: 37, ivf_over_40: 20 },
    established_year: 1992,
    doctors_count: 8,
    locations: 3,
    googleRating: 4.1,
    googleReviewCount: 273,
    googlePhone: '(813) 914-7304',
    googleAddress: '5245 E Fletcher Ave Ste 1, Tampa, FL 33617, USA',
    googleWebsite: 'https://www.floridafertility.com/rmg-office-locations/?utm_source=gbo&utm_medium=organic&utm_campaign=location-listing-RMGNTA&y_source=1_OTQyMzc5MTctNzE1LWxvY2F0aW9uLndlYnNpdGU=',
    hours: 'Monday: 8:30 AM – 5:00 PM\nTuesday: 8:30 AM – 5:00 PM\nWednesday: 8:30 AM – 5:00 PM\nThursday: 8:30 AM – 5:00 PM\nFriday: 8:30 AM – 5:00 PM\nSaturday: Closed\nSunday: Closed',
    googleReviews: [
      {
        author: 'Jessica Currin',
        rating: 5,
        text: 'I had a wonderful experience at RMG. From the very beginning, the entire team made me feel supported and cared for throughout the process. The office staff was always friendly, organized, and quick to respond to any questions I had, which made such a difference during what can be a stressful journey.\n\nDr. Goodman was absolutely great to work with. She was knowledgeable, compassionate, and took the time to explain everything clearly so I always felt informed and comfortable with each step of the process.\n\nI’m so grateful to say that my transfer was successful, and I truly believe the excellent care and professionalism of this clinic played a big role in that. I highly recommend them to anyone considering IVF or fertility treatment. Thank you to Dr. Goodman and the amazing staff for making this experience such a positive one!',
        time: '2026-03-08T19:17:37.279271786Z'
      },
      {
        author: 'Jennifer Brandon',
        rating: 5,
        text: 'My husband, Joseph, and I would like to extend a huge thank you to all the staff at RMG. During the course of our treatment, we have visited every office, and interacted with many staff members. Everyone was professional and kind.\n\nFrom our first appointment, Dr. Tarantino made us feel nothing but hope for the journey, and his confidence instilled confidence in ourselves.\n\nDr. Feferkorn was exceptional at both a last minute appointment when experiencing a complication, to my first FET.\n\nOur sonographer, Jana, was so kind, gentle, and empathetic at every visit. Even when we got unhappy news, she was there at the next visit with her smile and compassionate demeanor.\n\nThe ART team was fantastic, accepted and answered my frantic messages with patience and reassurance.\n\nThe surgery center experiences were wonderful at both my egg retrieval and transfer. I was understandably incredibly nervous, but felt very at ease with the professionalism and kindness I was shown. I cannot recall my nurse’s name (anesthesia), but I want to thank her for even trying to help me put my nose ring back in after my procedure,  haha!!\n\nRMG is our success story and we are so thankful for everyone who had a part - big or small - for making our dreams come true. Thank you for what you do.',
        time: '2026-01-07T22:22:36.432221612Z'
      },
      {
        author: 'Ju Hee Katzman',
        rating: 5,
        text: 'I cannot say enough great things about Dr. Yeko and all the providers and staff at the Reproductive Medicine Group. From the very beginning, communication has been incredibly smooth and easy — the Prelude app makes the whole process clear and organized, and I always felt up‑to‑date without having to ask.\nEvery staff member I’ve interacted with, across multiple clinic locations, has been consistently supportive, knowledgeable, and genuinely kind. They anticipate questions before you even think to ask them and take the time to explain everything thoroughly. You never feel rushed, and you always feel cared for.\nThe clinic itself is run extremely efficiently, and you can tell that patient experience is truly a priority. It’s rare to find a medical group where every level of staff works together so seamlessly.\nIf you’re searching for exceptional reproductive care, look no further. Go see Dr. Yeko — you’ll be in the best hands.',
        time: '2026-02-11T21:21:59.409068339Z'
      }
    ]
  },
{
    id: 'fertility-centers-illinois',
    name: 'Fertility Centers of Illinois',
    state: 'IL',
    city: 'Chicago',
    lat: 41.8781,
    lng: -87.6298,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.fcionline.com',
    phone: '(847) 844-7599',
    description: 'The largest fertility practice in the Midwest, offering comprehensive reproductive medicine services with multiple locations throughout Illinois.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Surrogacy'],
    specialties: ['IVF', 'Egg Donation', 'Male Infertility', 'Recurrent Pregnancy Loss', 'LGBTQ+ Care'],
    rating: 4.5,
    review_count: 1345,
    success_rates: { ivf_under_35: 64, ivf_35_37: 57, ivf_38_40: 41, ivf_over_40: 24 },
    established_year: 1985,
    doctors_count: 16,
    locations: 8,
    googleRating: 3.6,
    googleReviewCount: 206,
    googlePhone: '(312) 222-8230',
    googleAddress: '900 N Kingsbury St Suite RW6, Chicago, IL 60610, USA',
    googleWebsite: 'https://www.fcionline.com/river-north-ivf-center',
    hours: 'Monday: 6:30 AM – 4:00 PM\nTuesday: 6:30 AM – 4:00 PM\nWednesday: 6:30 AM – 4:00 PM\nThursday: 6:30 AM – 4:00 PM\nFriday: 6:30 AM – 4:00 PM\nSaturday: Closed\nSunday: Closed',
    googleReviews: [
      {
        author: 'Carolyn Daly',
        rating: 5,
        text: 'I loved the FCI clinic on Kingsbury! At every appointment staff was always welcoming and friendly. They were always efficient and on time and if I came in early for an appointment they saw me early. I enjoyed the staff from front desk, to ultrasound to phlebotomy. Appointments availability was early so I was able to go and still make it on time for work. I had my retrieval and transfer on Chestnut such a beautiful location with the warmest staff as well! I would recommend FCI without hesitation. Keep up all the great work you all are a blessing!!!',
        time: '2026-01-18T03:42:34.085255519Z'
      },
      {
        author: 'M',
        rating: 5,
        text: 'I cannot recommend Dr. Hirshfeld-Cytron and her incredible team highly enough. My journey with her began five years ago with  egg retrieval, she has been a constant source of brilliance and compassion. I am now finally, thankfully pregnant!\n\nFrom day one, Dr. Hirshfeld-Cytron made me feel like a human being, not just another fertility case. She explains complex medical details in a way that is easy to understand and truly listens to your concerns.\n\nThe support staff is equally world-class. In an environment that is naturally stressful, they made the logistics feel \'easy.\' I was consistently blown away by their responsiveness—usually replying to my messages within the same day. Whether it was ensuring my medications arrived on time or calling just to check up on me, they handled my care with such intentionality. If you are looking for a doctor who cares, look no further.',
        time: '2026-01-30T22:21:54.602660977Z'
      },
      {
        author: 'Kate Heffernan',
        rating: 5,
        text: 'Rachel from FCOI River North, is truly one of the best phlebotomists I’ve ever had draw my blood!! She was incredibly kind and patient, taking the time to answer my questions and making the entire experience feel calm and comfortable. I genuinely enjoyed our conversation, which helped put me at ease. She also made the draw look effortless—even though I’m not historically an easy draw. Rachel’s skill, professionalism, and bedside manner made a typically stressful experience a very positive one. Highly recommend!',
        time: '2026-01-24T16:23:26.025696847Z'
      }
    ]
  },
{
    id: 'northwestern-fertility',
    name: 'Northwestern Medicine Fertility and Reproductive Medicine',
    state: 'IL',
    city: 'Chicago',
    lat: 41.8947,
    lng: -87.6197,
    type: 'reproductive_endocrinology',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.nm.org/conditions-and-care-areas/womens-health/fertility-and-reproductive-medicine',
    phone: '(312) 472-4673',
    description: 'Academic fertility center affiliated with Northwestern University, combining cutting-edge research with compassionate patient care.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Fertility Preservation'],
    specialties: ['Reproductive Endocrinology', 'Male Infertility', 'Research', 'PCOS', 'Endometriosis'],
    rating: 4.6,
    review_count: 789,
    success_rates: { ivf_under_35: 66, ivf_35_37: 59, ivf_38_40: 43, ivf_over_40: 26 },
    established_year: 1978,
    doctors_count: 10,
    locations: 3,
    googleRating: 3,
    googleReviewCount: 43,
    googlePhone: '(312) 695-7269',
    googleAddress: '259 E Erie St Suite 2400, Chicago, IL 60611, USA',
    googleWebsite: 'https://www.nm.org/locations/fertility-and-reproductive-medicine-chicago?utm_source=yext&utm_medium=other+location&utm_campaign=online+listings&y_source=1_ODIyOTg2MC03MTUtbG9jYXRpb24ud2Vic2l0ZQ%3D%3D',
    hours: 'Monday: 6:30 AM – 4:30 PM\nTuesday: 6:30 AM – 4:30 PM\nWednesday: 6:30 AM – 4:30 PM\nThursday: 6:30 AM – 4:30 PM\nFriday: 6:30 AM – 4:30 PM\nSaturday: 7:00 AM – 2:00 PM\nSunday: 7:00 AM – 2:00 PM',
    googleReviews: [
      {
        author: 'Cassandra Villadonga',
        rating: 1,
        text: 'The problems at this clinic started right away. I had a few different nurses but then finally got placed with one for my given doctor. We had many questions like most first time IVF patients would expect to have. I was met with resistance at every turn. The night before my egg retrieval I received a blocked number calling me and it was Olivia P their program manager. I never met her and did not understand why she was calling me or why she was in my locked hippa chart. She would always call me on speaker which felt very unsettling. My first transfer of a 6AA embryo was a failure. During my second transfer I had more medical questions . This time I got a blocked call from one of the nurses who asked me, "what I wanted?". No one ever wanted to help me. During this second cycle I still had this Olivia P contacting me. The second IVF transfer ended with the death of my baby at 15 weeks. My dead baby\'s pathology showed the opposite gender of what was implanted and I only had embryos of one gender. So we sent samples to whole genome sequencing and sent a sample back to their pgt place, RGI to verify it was ours.  I mycharted with Dr. Pavone who was very apologetic about my loss and she told me to make a follow up once I felt well enough. A few days later while I\'m bleeding from my D& E procedure Dr. Jungheim, Chief of this department calls me on speaker phone and tells me I cannot get medical care at northwestern. She then sent me a letter with cryptic words that are used to describe an alive baby and she wrote, " our patient relationship is not viable." She also wrote that I didn\'t trust them. I think any mother whose baby was an opposite gender would be confused. Anyways, seemed like a very harsh use of words to a mother who just spent 4 years trying to conceive and was still bleeding after removal of the dead IVF baby. This place needs to make some big changes in how they treat patients. We had to spend thousands of dollars to move our embryos out of here. Many months of time have been wasted and so far all of our embryos created here did not make it to a live birth.',
        time: '2026-02-23T00:01:18.804838552Z'
      },
      {
        author: 'Jesus Rodriguez',
        rating: 1,
        text: 'I am documenting this experience because, despite interacting with this team for only about a month, I developed serious concerns about communication, procedural fairness, and bias in care.\n\nThe issue began when I received inaccurate insurance guidance from a specialty pharmacy representative and was directed to obtain documentation that ultimately proved inconsistent with actual policy requirements. This resulted in unnecessary confusion and significant time spent trying to resolve conflicting information.\n\nOver the course of a week, I made repeated good-faith efforts to communicate with the pharmacy, the Center, and Patient Relations to clarify the situation. Despite these efforts, I did not receive clear clinical clarification. Instead, I later received written notice from Emily Stevenson (a University of Phoenix graduate by the way) that my behavior had been characterized as “aggressive,” and my care was terminated.\n\nThe term “aggressive” is not neutral. As a woman of color, being labeled this way after expressing frustration about inaccurate information is deeply concerning. There is substantial research documenting that women of color are disproportionately described as “aggressive” when advocating for themselves in medical and professional settings. That broader context cannot be separated from this experience.\n\nThere were no prior documented conduct concerns, no warning, and no attempt at mediation before termination. I was not in an active treatment cycle at the time.\n\nDuring my consultation, Dr. Bulun arrived late and primarily deferred to his fellow. At different points during the visit, the fellow and attending appeared to contradict one another, which created confusion and undermined confidence in the clarity of the care plan being presented. While scheduling delays can happen in busy clinics, the overall interaction felt rushed and not particularly patient-centered.\n\nFertility care is emotionally and financially intensive. Patients deserve accurate insurance guidance, coordinated communication between clinics and pharmacies, and thoughtful handling of conflict when concerns arise. In my experience, those standards were not met.\n\nPatients, particularly patients of color, should expect equitable treatment, careful communication, and fair process when advocating for themselves.',
        time: '2026-02-21T06:41:08.501952731Z'
      },
      {
        author: 'Katelyn Thompson',
        rating: 1,
        text: 'The service I have received from this office is extremely slow & impersonal.  I would not recommend Northwestern Medicine to anyone beginning their family planning journey.  Often times I feel like I am just a part of a factory where they are trying to push people out the door.\n\nBased on what I have heard from others receiving service from other hospital networks things could be moving much quicker & I should be meeting more often with my doctor.',
        time: '2025-07-29T22:06:13.132508588Z'
      }
    ]
  },
{
    id: 'boston-ivf',
    name: 'Boston IVF',
    state: 'MA',
    city: 'Waltham',
    lat: 42.3751,
    lng: -71.2356,
    type: 'ivf_center',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.bostonivf.com',
    phone: '(781) 434-6500',
    description: 'New England\'s premier fertility center and one of the largest in the world, known for innovative treatments and exceptional success rates.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Surrogacy'],
    specialties: ['IVF', 'Egg Donation', 'Male Infertility', 'Fertility Preservation', 'Research'],
    rating: 4.7,
    review_count: 1567,
    success_rates: { ivf_under_35: 69, ivf_35_37: 62, ivf_38_40: 46, ivf_over_40: 28 },
    established_year: 1986,
    doctors_count: 20,
    locations: 9,
    googleRating: 4.3,
    googleReviewCount: 476,
    googlePhone: '(888) 300-2483',
    googleAddress: '130 2nd Ave, Waltham, MA 02451, USA',
    googleWebsite: 'http://www.bostonivf.com/locations/the-waltham-ma-fertility-center/',
    hours: 'Monday: 9:00 AM – 5:00 PM\nTuesday: 9:00 AM – 5:00 PM\nWednesday: 9:00 AM – 5:00 PM\nThursday: 9:00 AM – 5:00 PM\nFriday: 9:00 AM – 5:00 PM\nSaturday: 9:00 AM – 3:00 PM\nSunday: 9:00 AM – 3:00 PM',
    googleReviews: [
      {
        author: 'David Pudlo',
        rating: 2,
        text: 'I regret getting services provided through Boston IVF. I was there to support my partner through procedures to potentially preserve fertility before she goes into chemo, and to get a sperm analysis to see about my role in the process (in case we wanted to try for freezing embryos).\n\nMy partner was given prior notice of costs for her treatments which would be uncovered, and specifically consented to and paid for them beforehand. I was re-assured several times, after my insurance had been provided and presumably reviewed multiple times, that my services would be covered by my insurance.\n\nThen the bills came, surprise! Lesson learned, don\'t trust Boston IVF\'s word, you always have to check with your insurance. Boston IVF staff as a whole seem mostly concerned with saying whatever makes you feel comfortable moving forward so they can crank through as many patients as possible for maximum revenue. And there is not consistency between patients on information regarding upcoming costs.\n\nThat being said, there were a few individual staff in there who were kind, informative, and helped to try and support some of us through the oncofertility program. One staff member, Heidi, did what she could to help us keep medicine costs down and she is an angel. Really went above and beyond. Two stars instead of one simply because that woman is doing great work.',
        time: '2026-01-26T20:58:36.056953632Z'
      },
      {
        author: 'Tiffany N',
        rating: 5,
        text: 'I used the South Portland, Maine office for most of my visits. Small, lovely location with amazing staff. I had to go to the Waltham, MA office once, my husband had to go twice, and our experience there was the same. A much bigger location, but the staff were great. HUGE shoutout to Christian who guided me through each and every step via email. She answered all my insane and persistent questions with kindness! Here in southern Maine there are limited options for IVF services, and certainly even more limited for donor egg IVF, but no need to compare - Boston IVF will help! I couldn’t believer just how fast the process we had to go through was done. October we started paperwork, January made the payment, March 1 was transfer day! (Then I had our baby in November!) *note: we got lucky it worked on cycle 1.',
        time: '2026-01-22T01:28:50.131975447Z'
      },
      {
        author: 'Diana Kay',
        rating: 1,
        text: 'Rude staff, not transparent process, hard to schedule, and in the end charged for an appointment that never happened. Now they will not remove personal information even after requested. Incredible how bad interactions have been and surprising for a clinic providing very sensitive patient services. Avoid! Should\'ve read the Reddit reviews ahead of time - many other people experienced the same thing.',
        time: '2026-02-23T16:01:23.113188759Z'
      }
    ]
  },
{
    id: 'brigham-womens-fertility',
    name: 'Brigham and Women\'s Hospital Center for Reproductive Medicine',
    state: 'MA',
    city: 'Boston',
    lat: 42.3356,
    lng: -71.1067,
    type: 'reproductive_endocrinology',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.brighamandwomens.org/obgyn/infertility-reproductive-medicine',
    phone: '(617) 732-4222',
    description: 'Academic fertility center at Harvard Medical School affiliate, offering cutting-edge reproductive medicine with research-driven treatments.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Fertility Preservation'],
    specialties: ['Reproductive Endocrinology', 'Research', 'Complex Cases', 'Male Infertility'],
    rating: 4.5,
    review_count: 678,
    success_rates: { ivf_under_35: 63, ivf_35_37: 56, ivf_38_40: 40, ivf_over_40: 23 },
    established_year: 1980,
    doctors_count: 12,
    locations: 2,
  },
{
    id: 'colorado-center-reproductive-medicine',
    name: 'Colorado Center for Reproductive Medicine',
    state: 'CO',
    city: 'Denver',
    lat: 39.7392,
    lng: -104.9903,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.colocrm.com',
    phone: '(303) 788-8300',
    description: 'Leading fertility clinic in Colorado with multiple locations, known for innovative treatments and high success rates. Offers comprehensive reproductive services.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Surrogacy'],
    specialties: ['IVF', 'High Altitude Fertility', 'Male Infertility', 'LGBTQ+ Services', 'Fertility Preservation'],
    rating: 4.6,
    review_count: 892,
    success_rates: { ivf_under_35: 67, ivf_35_37: 60, ivf_38_40: 44, ivf_over_40: 27 },
    established_year: 1987,
    doctors_count: 14,
    locations: 6,
    googleRating: 3.1,
    googleReviewCount: 130,
    googlePhone: '(303) 355-2555',
    googleAddress: '4600 E Hale Pkwy #490, Denver, CO 80220, USA',
    googleWebsite: 'https://www.ccrmivf.com/location/us/colorado/denver/?utm_source=google&utm_medium=businessprofile',
    hours: 'Monday: 7:30 AM – 4:30 PM\nTuesday: 7:30 AM – 4:30 PM\nWednesday: 7:30 AM – 4:30 PM\nThursday: 7:30 AM – 4:30 PM\nFriday: 7:30 AM – 4:30 PM\nSaturday: Closed\nSunday: Closed',
    googleReviews: [
      {
        author: 'Katie Kosyan',
        rating: 5,
        text: 'WE LOVE CCRM! Thank you for working so hard to get our baby girl here. Dr Barton is great (very no nonsense but we were looking for a doctor, not a therapist) and the nurses are angels (they cried with us, celebrated with us, and were so supportive and helpful).\n\nWe had a great experience. Well, a horrible experience and journey made better because we knew we were in the best hands.\n\nThank you for everything you do.',
        time: '2025-12-08T20:28:47.809708866Z'
      },
      {
        author: 'A. Castle',
        rating: 1,
        text: 'Like many others who have left poor reviews we have experienced communication and billing issues throughout the process. One day I had to rush to the specialty pharmacy to get additional medications on a Sunday because they were not ordered in time (these are time sensitive injections). We were forced to prepay for most of the billing only to mistakenly be billed for many of the procedures we already paid for again. You will not be speaking to the same nurse consistently and often they do not know what the other nurse said before and on occasion we got conflicting directions on what to do. We even got the wrong directions for how to prepare for the extraction procedure and luckily remember another nurse had told us the opposite and had to correct the nurse and have her confirm she gave us the wrong directions with the doctor.\n\nThey are clearly a high volume practice with little concern for the patient’s experience given these same type of reviews are consistently being left and nothing is changing for patients.\n\nIt has been so stressful dealing with all of this on top of IVF already being a difficult process. My wife has been brought to tears multiple times not because of the IVF treatment itself but the added stress of surprise/inaccurate bills, wrong or conflicting directions, missing directions, etc.\n\nWe spoke to the practice manager once about these issues and nothing changed. If we could do it all over we would definitely go with another clinic.',
        time: '2025-12-02T15:51:10.936081426Z'
      },
      {
        author: 'Liz Callahan',
        rating: 5,
        text: 'Dr. K is great and so kind. We switched from Shady Grove after our first cycle failed. Had a horrible experience there so we wanted to switch to CCRM in hopes for better outcomes. So glad we did. Our second cycle (1st with CCRM) was a success! I feel as though CCRM is more personable, empathetic, and it’s less chaotic. The salve app is convenient and someone is always there to respond back quickly and answer any questions.',
        time: '2025-12-26T08:01:57.326304087Z'
      }
    ]
  },
{
    id: 'shady-grove-fertility-atlanta',
    name: 'Shady Grove Fertility Atlanta',
    state: 'GA',
    city: 'Atlanta',
    lat: 33.7490,
    lng: -84.3880,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.shadygrovefertility.com',
    phone: '(678) 841-1980',
    description: 'Part of the largest fertility practice in the US, bringing proven success and comprehensive care to Atlanta-area families.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Surrogacy'],
    specialties: ['IVF', 'Egg Donation', 'Male Infertility', 'Recurrent Pregnancy Loss', 'LGBTQ+ Care'],
    rating: 4.4,
    review_count: 567,
    success_rates: { ivf_under_35: 64, ivf_35_37: 57, ivf_38_40: 41, ivf_over_40: 24 },
    established_year: 2008,
    doctors_count: 8,
    locations: 4,
    googleRating: 4.2,
    googleReviewCount: 350,
    googlePhone: '(404) 843-2229',
    googleAddress: '1100 Lake Hearn Dr NE Suite 400, Atlanta, GA 30342, USA',
    googleWebsite: 'https://www.shadygrovefertility.com/locations/georgia/atlanta-fertility-center/',
    hours: 'Monday: 7:00 AM – 4:00 PM\nTuesday: 7:00 AM – 4:00 PM\nWednesday: 7:00 AM – 4:00 PM\nThursday: 7:00 AM – 4:00 PM\nFriday: 7:00 AM – 4:00 PM\nSaturday: 7:00 – 10:00 AM\nSunday: 7:00 – 10:00 AM',
    googleReviews: [
      {
        author: 'Caitlin Buono',
        rating: 5,
        text: 'We are incredibly grateful to Dr. Brahma and her wonderful team at Shady Grove. With their guidance, expertise, and support, we were blessed with two amazing babies who have completed our family. From the very beginning, everyone we encountered was compassionate, patient, and truly invested in our journey. They made what can be an overwhelming process feel supported and hopeful every step of the way. We cannot say enough positive things about our experience and will always be thankful for the care we received.',
        time: '2026-02-28T11:06:23.549831167Z'
      },
      {
        author: 'Persephonie Rose',
        rating: 1,
        text: 'Dr. Katler presents as caring — until accountability is required.\n\nI began treatment at Shady Grove in 2024 after being told I had “plenty of time” and qualified for the shared-risk program. That representation influenced my decision to proceed.\n\nAfter the loss of my full-term child at 37 weeks, I returned within a month to continue IVF planning. Over the following months, I experienced shifting requirements and delayed disclosure of eligibility limits. After approximately seven months, I was informed I no longer qualified for shared-risk due to an AMH cutoff and an age restriction under 41 — criteria not clearly disclosed when I began treatment, despite the fact that I am under 41.\n\nThe most serious concerns arose after I formally withdrew from care.\n\nOn 2/12 at 3 PM, Dr. Katler called regarding a negative review I left the day I discontinued treatment. He described a revised fertility plan and stated he had a proposal for my husband and me. The discussion then shifted to how the review affected him personally. He stated it would take him a long time to recover and that no one had ever “done this to him.” He requested that I remove the review. I deleted it after he indicated he would follow up with treatment planning. I agreed to hear him out but made clear I had already secured another physician.\n\nOn 2/13 at 3:22 PM, after I had left the practice and while my husband was in the hospital, Dr. Katler called again. The call centered on his reaction to the review rather than my treatment. I reiterated that I was not comfortable continuing care with him and had found another physician. He then stated he was too emotional to remain objective and could not continue as my doctor. The call lasted over twenty minutes and focused on his feelings about the now deleted review. I reminded him that he was the physician and I was the patient and suggested he seek appropriate support rather than continue discussing his emotional distress with me. I ended the call and returned to the hospital, where he knew my husband was.\n\nA physician contacting a former patient to discuss personal distress about a review, requesting its removal in proximity to treatment discussion, and acknowledging inability to remain objective reflects serious lapses in professional boundaries and judgment.\n\nI have reported this matter to Shady Grove administration and to the Georgia Composite Medical Board.\n\nPatients deserve physicians who maintain objectivity, composure, and clear separation between personal reputation and patient care.',
        time: '2026-02-15T16:04:59.988287951Z'
      },
      {
        author: 'Elisheba Ashimolowo',
        rating: 5,
        text: 'SGF provided a great experience from start to finish. Dr. Katler is the absolute best. He listens, he is well informed and he has a great team that really understands what every step of this process means to their patients. I have worked with other clinics that made me feel like just another number and I am so happy that I left those places. At SGF I really felt like Dr. Katler and the team took the time to understand my personal needs and tailored my plan specific to my needs. Their knowledge, compassion, attention to detail, responsiveness and professionalism helped to decrease some of the stress of this process and ultimately lead to our success!! Thank you SGF!!',
        time: '2026-02-09T18:01:23.310753793Z'
      }
    ]
  },
{
    id: 'reproductive-biology-associates',
    name: 'Reproductive Biology Associates',
    state: 'GA',
    city: 'Atlanta',
    lat: 33.7590,
    lng: -84.3880,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.rba-online.com',
    phone: '(404) 843-0579',
    description: 'Georgia\'s first IVF program and leading fertility center with over 35 years of experience helping families grow.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Surrogacy'],
    specialties: ['IVF', 'Pioneer in Georgia', 'Male Infertility', 'Fertility Preservation'],
    rating: 4.5,
    review_count: 789,
    success_rates: { ivf_under_35: 65, ivf_35_37: 58, ivf_38_40: 42, ivf_over_40: 25 },
    established_year: 1983,
    doctors_count: 12,
    locations: 5,
    googleRating: 4.8,
    googleReviewCount: 30,
    googlePhone: '(404) 665-5722',
    googleAddress: '35 Collier Rd NW UNIT 160, Atlanta, GA 30309, USA',
    googleWebsite: 'https://www.rbafertility.com/rba-fertility-clinics/piedmont-hospital-atlanta?utm_source=gbp&utm_medium=organic&utm_campaign=location-listing-RBAPIED',
    hours: 'Monday: 8:00 AM – 3:30 PM\nTuesday: 8:00 AM – 3:30 PM\nWednesday: 8:00 AM – 3:30 PM\nThursday: 8:00 AM – 3:30 PM\nFriday: 8:00 AM – 2:30 PM\nSaturday: Closed\nSunday: Closed',
    googleReviews: [
      {
        author: 'Ashley Soden',
        rating: 5,
        text: 'The AA Michelle is absolutely amazing. She is so caring and was made for her position. She went above and beyond to handle a stressful situation for me and I couldn\'t be more appreciative of her.',
        time: '2026-02-19T19:54:10.832185114Z'
      },
      {
        author: 'Ed Batson',
        rating: 5,
        text: 'Dr. Rubin actually listened to our concerns and considered my feedback for treament and other issues. She was always knowledgeable, methodical and displayed a great level of bedside manner. I will forever be grateful to her support team consisting of Sharon, Caitlin and Rachel. They showed kindness, were humble if I ever questioned anything and considerate of my experience and what I may be feeling. Through the big wins and losses I felt like I had a supportive medical team.',
        time: '2024-10-23T18:48:06.685788Z'
      },
      {
        author: 'Eva Christine\'s Sweets',
        rating: 5,
        text: 'This was my first time meeting Dr. Rubin and she was amazing. She is playing things so well she has such a warming energy and was so sweet. She was well knowledgeable in my appointment. I would recommend her to any woman!',
        time: '2025-05-06T15:21:48.431109Z'
      }
    ]
  },
{
    id: 'duke-fertility-center',
    name: 'Duke Fertility Center',
    state: 'NC',
    city: 'Durham',
    lat: 35.9940,
    lng: -78.8986,
    type: 'reproductive_endocrinology',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.dukehealth.org/treatments/fertility-treatments',
    phone: '(919) 572-4673',
    description: 'Academic fertility center at Duke University Medical Center, combining research excellence with compassionate patient care.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Fertility Preservation'],
    specialties: ['Reproductive Endocrinology', 'Research', 'Complex Cases', 'Male Infertility'],
    rating: 4.5,
    review_count: 456,
    success_rates: { ivf_under_35: 62, ivf_35_37: 55, ivf_38_40: 39, ivf_over_40: 22 },
    established_year: 1985,
    doctors_count: 8,
    locations: 2,
    googleRating: 3.4,
    googleReviewCount: 76,
    googlePhone: '(919) 572-4673',
    googleAddress: '5601 Arringdon Park Dr Suite 210, Morrisville, NC 27560, USA',
    googleWebsite: 'https://www.dukehealth.org/locations/duke-fertility-center?utm_source=google&utm_medium=local&utm_campaign=evergreen',
    hours: 'Monday: 8:00 AM – 5:00 PM\nTuesday: 8:00 AM – 5:00 PM\nWednesday: 8:00 AM – 5:00 PM\nThursday: 8:00 AM – 5:00 PM\nFriday: 8:00 AM – 5:00 PM\nSaturday: Closed\nSunday: Closed',
    googleReviews: [
      {
        author: 'Nicholas McMillan',
        rating: 5,
        text: 'After years of trying to have a baby and multiple IVF attempts at several facilities, we were finally blessed with our son. The professionalism, care, and attention to detail at Duke Fertility were unmatched, and I now understand why they are rated as a top-five clinic. I will never be able to fully express my gratitude for the incredible gift they gave our family. I only wish we had made the decision to come here sooner.',
        time: '2026-02-07T16:11:16.611390242Z'
      },
      {
        author: 'Marjan Ehtesab',
        rating: 5,
        text: 'Words cannot fully express my gratitude to Dr. Steven Young and the incredible team at Duke Fertility. After two unsuccessful IVF cycles at another clinic and being rejected by numerous doctors who believed my case was hopeless, I found Dr. Young, who gave me a chance when no one else would. From the very first consultation, I felt supported, understood, and, for the first time in years, truly hopeful.\n\nDr. Young went above and beyond, dedicating himself to understanding my unique situation and conducting extensive research to create a personalized plan. His expertise, determination, and compassionate care turned what once felt like an impossible dream into reality. Today, I am thrilled to share that I have a 3-month-old baby, and it is all thanks to his dedication and brilliance.\n\nThe entire team at Duke Fertility deserves immense praise as well. Every staff member I encountered treated me with kindness, professionalism, and respect. The clinic’s environment was warm and welcoming, and I always felt like I was in the best hands. From the nurses to the administrative staff, everyone worked together to make this journey a positive and memorable experience.\n\nDr. Young and the team at Duke Fertility have truly changed my life, and I will forever be grateful for their unwavering support and commitment to helping me achieve my dream of becoming a parent. If you are searching for a fertility clinic that will fight for you and treat you like family, I cannot recommend Duke Fertility enough. They are miracle workers, and I am eternally thankful for everything they have done for me and my family.',
        time: '2025-11-10T16:25:39.499386224Z'
      },
      {
        author: 'Adrian Chavez',
        rating: 2,
        text: 'My wife and I have just finished our third IUI at this clinic. Everybody is very professional and very friendly on that aspect. I have no issue however when it comes to billing, this is where it starts to get sketchy we requested If we can have a print out of all of our payments that we have been paying out-of-pocket, and they cannot provide us with any information. We messaged The accounts manager that we spoke to prior to starting IUI at this clinic, and she had no answers for us as well when it comes to this clinic yes, they are very professional however, I would avoid paying out-of-pocket and continue pushing it off until they can provide you with a breakdown of what you were paying for me and my wife found this very sketchy and have called their account team to get us a print out of what we have been paying.',
        time: '2026-02-26T15:19:03.993225592Z'
      }
    ]
  },
{
    id: 'carolina-conceptions',
    name: 'Carolina Conceptions',
    state: 'NC',
    city: 'Raleigh',
    lat: 35.7796,
    lng: -78.6382,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.carolinaconceptions.com',
    phone: '(919) 233-1680',
    description: 'North Carolina\'s premier fertility practice with multiple locations, offering personalized care and advanced reproductive technologies.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services'],
    specialties: ['IVF', 'Male Infertility', 'PCOS', 'Endometriosis', 'Southern Hospitality'],
    rating: 4.4,
    review_count: 623,
    success_rates: { ivf_under_35: 61, ivf_35_37: 54, ivf_38_40: 38, ivf_over_40: 21 },
    established_year: 1995,
    doctors_count: 10,
    locations: 4,
    googleRating: 4.4,
    googleReviewCount: 306,
    googlePhone: '(919) 782-5911',
    googleAddress: '2601 Lake Dr #301, Raleigh, NC 27607, USA',
    googleWebsite: 'https://carolinaconceptions.com/',
    hours: 'Monday: 7:30 AM – 4:00 PM\nTuesday: 7:30 AM – 4:00 PM\nWednesday: 7:30 AM – 4:00 PM\nThursday: 7:30 AM – 4:00 PM\nFriday: 7:30 AM – 4:00 PM\nSaturday: Closed\nSunday: Closed',
    googleReviews: [
      {
        author: 'Rachel Drommer',
        rating: 5,
        text: '5 stars hands down! I could write a novel here about how amazing our experience was at Carolina Conceptions truly. My husband and I are SO thankful for all of the staff especially Dr. Johnson for assisting us with our infertility journey. We are so lucky to have found this clinic and have been so blessed. We started January 2025 with an egg retrieval, did our 1st IVF transfer in April resulting in a positive pregnancy test, and ended our year in December 2025 with our baby girl. We can\'t thank Carolina Conceptions enough - they are truly miracle workers and all so sweet, genuine, and caring to work with. Thank you for helping us start our family as first time parents. Highly recommend, we will be returning for our 2nd someday in the future!',
        time: '2026-02-23T21:38:46.134678936Z'
      },
      {
        author: 'Heather Sage',
        rating: 5,
        text: 'My wife and I had a great experience with Carolina Conceptions and Dr. Johnson in particular. The entire staff is very welcoming and we always felt safe and comfortable. We welcomed our baby girl on Thanksgiving Day!',
        time: '2026-01-15T01:16:53.483270026Z'
      },
      {
        author: 'Elena Bordonali',
        rating: 5,
        text: 'So grateful for Dr. Park and the whole team at Carolina Conceptions for helping us bring a baby home! I had a positive experience overall at this clinic. I felt like the doctors cared about me and listened to my concerns. They were willing to explore multiple paths for testing and discuss various treatment options, without pressuring us to do anything specifically. We made decisions ourselves with guidance from doctors who were knowledgeable and kind. The admin staff were always helpful and friendly and the nurses were gentle, thorough and competent. Strongly recommend!',
        time: '2026-01-03T19:34:03.958912940Z'
      }
    ]
  },
{
    id: 'virginia-center-reproductive-medicine',
    name: 'Virginia Center for Reproductive Medicine',
    state: 'VA',
    city: 'Reston',
    lat: 38.9587,
    lng: -77.3570,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.vcrmed.com',
    phone: '(703) 854-1560',
    description: 'Northern Virginia\'s leading fertility center offering comprehensive reproductive medicine services with personalized care and advanced technology.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Surrogacy'],
    specialties: ['IVF', 'Male Infertility', 'LGBTQ+ Services', 'Fertility Preservation'],
    rating: 4.3,
    review_count: 534,
    success_rates: { ivf_under_35: 60, ivf_35_37: 53, ivf_38_40: 37, ivf_over_40: 20 },
    established_year: 1990,
    doctors_count: 9,
    locations: 3,
  },
{
    id: 'shady-grove-fertility-rockville',
    name: 'Shady Grove Fertility Rockville',
    state: 'MD',
    city: 'Rockville',
    lat: 39.0840,
    lng: -77.1528,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.shadygrovefertility.com',
    phone: '(301) 340-1188',
    description: 'Flagship location of the largest fertility practice in the US, offering comprehensive reproductive medicine services with exceptional success rates.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Surrogacy'],
    specialties: ['IVF', 'Egg Donation', 'Male Infertility', 'Recurrent Pregnancy Loss', 'Research'],
    rating: 4.6,
    review_count: 1678,
    success_rates: { ivf_under_35: 68, ivf_35_37: 61, ivf_38_40: 45, ivf_over_40: 27 },
    established_year: 1991,
    doctors_count: 22,
    locations: 12,
  },
{
    id: 'johns-hopkins-fertility',
    name: 'Johns Hopkins Fertility Center',
    state: 'MD',
    city: 'Baltimore',
    lat: 39.2904,
    lng: -76.6122,
    type: 'reproductive_endocrinology',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.hopkinsmedicine.org/gynecology_obstetrics/specialty_areas/fertility/',
    phone: '(410) 502-7137',
    description: 'Academic fertility center at Johns Hopkins, offering cutting-edge reproductive medicine with research-driven treatments and expert care.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Fertility Preservation'],
    specialties: ['Reproductive Endocrinology', 'Research', 'Complex Cases', 'Academic Medicine'],
    rating: 4.5,
    review_count: 567,
    success_rates: { ivf_under_35: 63, ivf_35_37: 56, ivf_38_40: 40, ivf_over_40: 23 },
    established_year: 1984,
    doctors_count: 11,
    locations: 3,
  },
{
    id: 'penn-fertility-care',
    name: 'Penn Fertility Care',
    state: 'PA',
    city: 'Philadelphia',
    lat: 39.9526,
    lng: -75.1652,
    type: 'reproductive_endocrinology',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.pennmedicine.org/for-patients-and-visitors/find-a-program-or-service/womens-health/fertility-care',
    phone: '(215) 662-6100',
    description: 'Academic fertility center at University of Pennsylvania, offering comprehensive reproductive medicine with cutting-edge research and personalized care.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Fertility Preservation'],
    specialties: ['Reproductive Endocrinology', 'Research', 'Male Infertility', 'Complex Cases'],
    rating: 4.4,
    review_count: 678,
    success_rates: { ivf_under_35: 62, ivf_35_37: 55, ivf_38_40: 39, ivf_over_40: 22 },
    established_year: 1982,
    doctors_count: 12,
    locations: 4,
  },
{
    id: 'reproductive-science-center',
    name: 'Reproductive Science Center of the Main Line',
    state: 'PA',
    city: 'Bryn Mawr',
    lat: 40.0204,
    lng: -75.3138,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.rscivf.com',
    phone: '(610) 527-2100',
    description: 'Premier fertility clinic serving Philadelphia\'s Main Line, known for personalized care and excellent success rates.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services'],
    specialties: ['IVF', 'Male Infertility', 'PCOS', 'Endometriosis', 'LGBTQ+ Care'],
    rating: 4.5,
    review_count: 456,
    success_rates: { ivf_under_35: 64, ivf_35_37: 57, ivf_38_40: 41, ivf_over_40: 24 },
    established_year: 1988,
    doctors_count: 7,
    locations: 2,
  },
{
    id: 'rma-new-jersey',
    name: 'RMA of New Jersey',
    state: 'NJ',
    city: 'Morristown',
    lat: 40.7968,
    lng: -74.4815,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.rmanj.com',
    phone: '(973) 656-2875',
    description: 'Leading fertility practice in New Jersey, part of the RMA network, known for innovative treatments and exceptional success rates.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Surrogacy'],
    specialties: ['IVF', 'Egg Donation', 'Male Infertility', 'Recurrent Pregnancy Loss', 'Research'],
    rating: 4.6,
    review_count: 1123,
    success_rates: { ivf_under_35: 67, ivf_35_37: 60, ivf_38_40: 44, ivf_over_40: 26 },
    established_year: 1999,
    doctors_count: 15,
    locations: 7,
  },
{
    id: 'yale-fertility-center',
    name: 'Yale Fertility Center',
    state: 'CT',
    city: 'New Haven',
    lat: 41.3083,
    lng: -72.9279,
    type: 'reproductive_endocrinology',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.yalemedicine.org/conditions/fertility',
    phone: '(203) 785-4708',
    description: 'Academic fertility center at Yale School of Medicine, combining cutting-edge research with compassionate reproductive care.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Fertility Preservation'],
    specialties: ['Reproductive Endocrinology', 'Research', 'Complex Cases', 'Academic Medicine'],
    rating: 4.5,
    review_count: 423,
    success_rates: { ivf_under_35: 63, ivf_35_37: 56, ivf_38_40: 40, ivf_over_40: 23 },
    established_year: 1986,
    doctors_count: 8,
    locations: 2,
  },
{
    id: 'ohio-reproductive-medicine',
    name: 'Ohio Reproductive Medicine',
    state: 'OH',
    city: 'Columbus',
    lat: 39.9612,
    lng: -82.9988,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.ohioreproductivemedicine.com',
    phone: '(614) 859-2229',
    description: 'Ohio\'s leading fertility practice with multiple locations, offering comprehensive reproductive medicine services with personalized care.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services'],
    specialties: ['IVF', 'Male Infertility', 'PCOS', 'Endometriosis', 'Midwest Values'],
    rating: 4.4,
    review_count: 567,
    success_rates: { ivf_under_35: 61, ivf_35_37: 54, ivf_38_40: 38, ivf_over_40: 21 },
    established_year: 1991,
    doctors_count: 10,
    locations: 5,
  },
{
    id: 'cleveland-clinic-fertility',
    name: 'Cleveland Clinic Fertility Center',
    state: 'OH',
    city: 'Cleveland',
    lat: 41.4993,
    lng: -81.6944,
    type: 'reproductive_endocrinology',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://my.clevelandclinic.org/departments/womens-health/depts/fertility-center',
    phone: '(216) 444-1758',
    description: 'World-renowned fertility center at Cleveland Clinic, offering comprehensive reproductive medicine with academic excellence and innovative treatments.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Fertility Preservation'],
    specialties: ['Reproductive Endocrinology', 'Research', 'Complex Cases', 'World-Class Care'],
    rating: 4.6,
    review_count: 789,
    success_rates: { ivf_under_35: 65, ivf_35_37: 58, ivf_38_40: 42, ivf_over_40: 25 },
    established_year: 1980,
    doctors_count: 13,
    locations: 4,
  },
{
    id: 'michigan-reproductive-medicine',
    name: 'Michigan Reproductive Medicine',
    state: 'MI',
    city: 'Bloomfield Hills',
    lat: 42.5831,
    lng: -83.2455,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.michiganreproductivemedicine.com',
    phone: '(248) 593-9009',
    description: 'Michigan\'s premier fertility practice offering comprehensive reproductive medicine services with personalized care and advanced technology.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services'],
    specialties: ['IVF', 'Male Infertility', 'Great Lakes Care', 'LGBTQ+ Services'],
    rating: 4.4,
    review_count: 456,
    success_rates: { ivf_under_35: 62, ivf_35_37: 55, ivf_38_40: 39, ivf_over_40: 22 },
    established_year: 1994,
    doctors_count: 8,
    locations: 3,
  },
{
    id: 'pacific-northwest-fertility',
    name: 'Pacific Northwest Fertility',
    state: 'WA',
    city: 'Seattle',
    lat: 47.6062,
    lng: -122.3321,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.pnwfertility.com',
    phone: '(206) 301-5000',
    description: 'Seattle\'s premier fertility center offering comprehensive reproductive medicine services with a focus on innovation and patient-centered care.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Surrogacy'],
    specialties: ['IVF', 'Tech-Forward Care', 'LGBTQ+ Services', 'Pacific Northwest Values'],
    rating: 4.5,
    review_count: 678,
    success_rates: { ivf_under_35: 64, ivf_35_37: 57, ivf_38_40: 41, ivf_over_40: 24 },
    established_year: 1987,
    doctors_count: 12,
    locations: 4,
  },
{
    id: 'university-washington-fertility',
    name: 'University of Washington Medical Center Reproductive Endocrinology',
    state: 'WA',
    city: 'Seattle',
    lat: 47.6505,
    lng: -122.3052,
    type: 'reproductive_endocrinology',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.uwmedicine.org/locations/uw-medical-center-roosevelt/womens-reproductive-medicine',
    phone: '(206) 543-3200',
    description: 'Academic fertility center at University of Washington, combining research excellence with comprehensive reproductive medicine care.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Fertility Preservation'],
    specialties: ['Reproductive Endocrinology', 'Research', 'Academic Medicine', 'Complex Cases'],
    rating: 4.3,
    review_count: 345,
    success_rates: { ivf_under_35: 60, ivf_35_37: 53, ivf_38_40: 37, ivf_over_40: 20 },
    established_year: 1983,
    doctors_count: 9,
    locations: 2,
  },
{
    id: 'arizona-center-reproductive-medicine',
    name: 'Arizona Center for Reproductive Medicine',
    state: 'AZ',
    city: 'Phoenix',
    lat: 33.4484,
    lng: -112.0740,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.azrm.com',
    phone: '(602) 956-7481',
    description: 'Arizona\'s leading fertility center offering comprehensive reproductive medicine services in the beautiful Sonoran Desert setting.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services'],
    specialties: ['IVF', 'Desert Climate Care', 'Male Infertility', 'LGBTQ+ Services'],
    rating: 4.4,
    review_count: 523,
    success_rates: { ivf_under_35: 62, ivf_35_37: 55, ivf_38_40: 39, ivf_over_40: 22 },
    established_year: 1992,
    doctors_count: 9,
    locations: 3,
  },
{
    id: 'fertility-center-las-vegas',
    name: 'Fertility Center of Las Vegas',
    state: 'NV',
    city: 'Las Vegas',
    lat: 36.1699,
    lng: -115.1398,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.fcov.com',
    phone: '(702) 254-1777',
    description: 'Las Vegas\' premier fertility clinic offering comprehensive reproductive medicine services with a focus on personalized care and advanced technology.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services'],
    specialties: ['IVF', 'Desert Care', 'Male Infertility', 'Entertainment Industry Services'],
    rating: 4.3,
    review_count: 378,
    success_rates: { ivf_under_35: 60, ivf_35_37: 53, ivf_38_40: 37, ivf_over_40: 20 },
    established_year: 1988,
    doctors_count: 6,
    locations: 2,
  },
{
    id: 'oregon-reproductive-medicine',
    name: 'Oregon Reproductive Medicine',
    state: 'OR',
    city: 'Portland',
    lat: 45.5152,
    lng: -122.6784,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.oregonreproductivemedicine.com',
    phone: '(503) 274-4444',
    description: 'Pacific Northwest\'s leading fertility clinic offering comprehensive reproductive medicine services with a focus on natural approaches and advanced technology.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services', 'Natural IVF'],
    specialties: ['IVF', 'Natural Approaches', 'Male Infertility', 'Pacific Northwest Values'],
    rating: 4.5,
    review_count: 567,
    success_rates: { ivf_under_35: 63, ivf_35_37: 56, ivf_38_40: 40, ivf_over_40: 23 },
    established_year: 1989,
    doctors_count: 8,
    locations: 3,
  },
{
    id: 'tennessee-reproductive-medicine',
    name: 'Tennessee Reproductive Medicine',
    state: 'TN',
    city: 'Nashville',
    lat: 36.1627,
    lng: -86.7816,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.tennesseerepro.com',
    phone: '(615) 321-8899',
    description: 'Nashville\'s premier fertility clinic offering comprehensive reproductive medicine services with Southern hospitality and advanced care.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services'],
    specialties: ['IVF', 'Southern Hospitality', 'Male Infertility', 'Country Music Industry Care'],
    rating: 4.4,
    review_count: 456,
    success_rates: { ivf_under_35: 61, ivf_35_37: 54, ivf_38_40: 38, ivf_over_40: 21 },
    established_year: 1991,
    doctors_count: 7,
    locations: 2,
  },
{
    id: 'midwest-fertility-specialists',
    name: 'Midwest Fertility Specialists',
    state: 'WI',
    city: 'Milwaukee',
    lat: 43.0389,
    lng: -87.9065,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.midwestfertility.com',
    phone: '(414) 219-6323',
    description: 'Wisconsin\'s leading fertility clinic offering comprehensive reproductive medicine services with Midwest values and advanced technology.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services'],
    specialties: ['IVF', 'Midwest Values', 'Male Infertility', 'Family-Centered Care'],
    rating: 4.3,
    review_count: 345,
    success_rates: { ivf_under_35: 59, ivf_35_37: 52, ivf_38_40: 36, ivf_over_40: 19 },
    established_year: 1993,
    doctors_count: 6,
    locations: 3,
  },
{
    id: 'fertility-institute-new-orleans',
    name: 'Fertility Institute of New Orleans',
    state: 'LA',
    city: 'New Orleans',
    lat: 29.9511,
    lng: -90.0715,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.fertilityinstitute.com',
    phone: '(504) 896-9880',
    description: 'New Orleans\' premier fertility clinic offering comprehensive reproductive medicine services with Creole hospitality and advanced care.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services'],
    specialties: ['IVF', 'Creole Culture', 'Male Infertility', 'Gulf Coast Care'],
    rating: 4.2,
    review_count: 289,
    success_rates: { ivf_under_35: 58, ivf_35_37: 51, ivf_38_40: 35, ivf_over_40: 18 },
    established_year: 1990,
    doctors_count: 5,
    locations: 2,
  },
{
    id: 'alabama-fertility-specialists',
    name: 'Alabama Fertility Specialists',
    state: 'AL',
    city: 'Birmingham',
    lat: 33.5186,
    lng: -86.8104,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.alabamafertility.com',
    phone: '(205) 874-0000',
    description: 'Alabama\'s leading fertility clinic offering comprehensive reproductive medicine services with Southern charm and advanced technology.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services'],
    specialties: ['IVF', 'Southern Care', 'Male Infertility', 'Faith-Based Options'],
    rating: 4.3,
    review_count: 367,
    success_rates: { ivf_under_35: 59, ivf_35_37: 52, ivf_38_40: 36, ivf_over_40: 19 },
    established_year: 1989,
    doctors_count: 6,
    locations: 2,
  },
{
    id: 'southeastern-fertility',
    name: 'Southeastern Fertility',
    state: 'SC',
    city: 'Charleston',
    lat: 32.7765,
    lng: -79.9311,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.southeasternfertility.com',
    phone: '(843) 766-0160',
    description: 'Charleston\'s premier fertility clinic offering comprehensive reproductive medicine services with Lowcountry hospitality and advanced care.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services'],
    specialties: ['IVF', 'Coastal Care', 'Male Infertility', 'Southern Hospitality'],
    rating: 4.4,
    review_count: 423,
    success_rates: { ivf_under_35: 61, ivf_35_37: 54, ivf_38_40: 38, ivf_over_40: 21 },
    established_year: 1992,
    doctors_count: 7,
    locations: 3,
  },
{
    id: 'reproductive-resource-center',
    name: 'Reproductive Resource Center of Greater Kansas City',
    state: 'KS',
    city: 'Overland Park',
    lat: 38.9822,
    lng: -94.6708,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.rrcivf.com',
    phone: '(913) 894-2323',
    description: 'Greater Kansas City\'s leading fertility clinic offering comprehensive reproductive medicine services with Heartland values and advanced technology.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services'],
    specialties: ['IVF', 'Heartland Values', 'Male Infertility', 'Community-Centered Care'],
    rating: 4.2,
    review_count: 312,
    success_rates: { ivf_under_35: 58, ivf_35_37: 51, ivf_38_40: 35, ivf_over_40: 18 },
    established_year: 1988,
    doctors_count: 5,
    locations: 2,
  },
{
    id: 'utah-fertility-center',
    name: 'Utah Fertility Center',
    state: 'UT',
    city: 'Salt Lake City',
    lat: 40.7608,
    lng: -111.8910,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.utahfertility.com',
    phone: '(801) 785-5100',
    description: 'Utah\'s premier fertility clinic offering comprehensive reproductive medicine services with Rocky Mountain care and advanced technology.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services'],
    specialties: ['IVF', 'High Altitude Care', 'Male Infertility', 'Family Values'],
    rating: 4.3,
    review_count: 445,
    success_rates: { ivf_under_35: 60, ivf_35_37: 53, ivf_38_40: 37, ivf_over_40: 20 },
    established_year: 1989,
    doctors_count: 8,
    locations: 3,
  },
{
    id: 'bennett-fertility-institute',
    name: 'Bennett Fertility Institute',
    state: 'OK',
    city: 'Oklahoma City',
    lat: 35.4676,
    lng: -97.5164,
    type: 'fertility_clinic',
    accepts_insurance: true,
    payment_options: ['Insurance', 'Cash', 'Financing', 'HSA/FSA'],
    website: 'https://www.bennettfertility.com',
    phone: '(405) 702-7799',
    description: 'Oklahoma\'s leading fertility clinic offering comprehensive reproductive medicine services with Sooner State hospitality and advanced care.',
    services: ['IVF', 'IUI', 'Egg Freezing', 'ICSI', 'PGT', 'Donor Services'],
    specialties: ['IVF', 'Plains Care', 'Male Infertility', 'Oil Industry Services'],
    rating: 4.1,
    review_count: 267,
    success_rates: { ivf_under_35: 57, ivf_35_37: 50, ivf_38_40: 34, ivf_over_40: 17 },
    established_year: 1994,
    doctors_count: 4,
    locations: 2,
  }
];

export function getFeaturedClinics(): Clinic[] {
  // Return top-rated clinics with high review counts
  return clinics
    .filter(c => c.rating >= 4.5 && c.review_count >= 500)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);
}

export function getClinicsByState(state: string): Clinic[] {
  return clinics.filter(c => c.state === state).sort((a, b) => b.rating - a.rating);
}

export function getClinicsByType(type: string): Clinic[] {
  return clinics.filter(c => c.type === type).sort((a, b) => b.rating - a.rating);
}

export function searchClinics(query: string): Clinic[] {
  const q = query.toLowerCase();
  return clinics.filter(c => 
    c.name.toLowerCase().includes(q) ||
    c.city.toLowerCase().includes(q) ||
    c.state.toLowerCase().includes(q) ||
    c.specialties.some(s => s.toLowerCase().includes(q)) ||
    c.services.some(s => s.toLowerCase().includes(q))
  ).sort((a, b) => b.rating - a.rating);
}