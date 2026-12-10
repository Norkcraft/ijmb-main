export type NigeriaRegion =
  | 'South-West'
  | 'South-East'
  | 'South-South'
  | 'North-Central'
  | 'North-West'
  | 'North-East';

export const NIGERIA_REGIONS: NigeriaRegion[] = [
  'South-West',
  'South-East',
  'South-South',
  'North-Central',
  'North-West',
  'North-East',
];

export interface StateLocationInfo {
  slug: string;
  name: string;
  stateFullName: string;
  capital: string;
  region: NigeriaRegion;
  hasDirectIjmbCentre: boolean;
  nearestIjmbHub: string;
  desc: string;
  population: string;
  highlights: string[];
  universities: string[];
  uniqueIntroIjmb: string;
  uniqueIntroJupeb: string;
  tipIjmb: string;
  tipJupeb: string;
  nearbySlugs: string[];
}

export const NIGERIA_STATES: StateLocationInfo[] = [
  {
    slug: 'abia',
    name: 'Abia',
    stateFullName: 'Abia State',
    capital: 'Umuahia',
    region: 'South-East',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Awka / Oko (Anambra) — approx. 1.5–2 hours via Aba/Owerri corridor',
    desc: 'a major commercial and agricultural state in South-East Nigeria',
    population: 'over 4.1 million residents',
    highlights: [
      'Direct access to MOUAU Umudike & Abia State University (ABSU)',
      'Strong commercial corridor linking Aba, Umuahia, and South-South campuses',
      'Small tutorial classes for Sciences, Law, and Management',
    ],
    universities: [
      'Michael Okpara University of Agriculture, Umudike (MOUAU)',
      'Abia State University, Uturu (ABSU)',
      'Gregory University, Uturu',
      'Spiritan University, Nneochi',
    ],
    uniqueIntroIjmb:
      'Students across Umuahia, Aba, and Uturu in Abia State use the IJMB A-Level route to gain Direct Entry into 200 Level at ABSU, MOUAU, and federal universities nationwide without sitting UTME repeatedly. Candidates from Abia can complete registration online and attend lectures at our nearby Oko/Awka IJMB hub in Anambra State or choose JUPEB directly in Umuahia.',
    uniqueIntroJupeb:
      'JUPEB registration in Abia State serves candidates across Umuahia, Aba, Ohafia, and Uturu seeking 200-level Direct Entry without UTME. With our Umuahia study centre active for JUPEB, students target ABSU, MOUAU, UNN, FUTO, and top southern universities with intensive 3-subject A-Level coaching.',
    tipIjmb:
      'Candidates targeting MOUAU Umudike should verify Agricultural, Engineering, or Pure Science subject combinations early—Biology, Chemistry, and Agricultural Science remain strong for agriculture and allied faculties.',
    tipJupeb:
      'Apply early for JUPEB in Umuahia and align your 3 A-Level subjects with ABSU, UNN, or UNIPORT departmental requirements. Aim for 12+ points for Medicine, Law, and Engineering.',
    nearbySlugs: ['imo', 'anambra', 'enugu', 'akwa-ibom'],
  },
  {
    slug: 'abuja',
    name: 'Abuja (FCT)',
    stateFullName: 'Federal Capital Territory (FCT), Abuja',
    capital: 'Abuja',
    region: 'North-Central',
    hasDirectIjmbCentre: true,
    nearestIjmbHub: 'Abuja FCT Centre',
    desc: "Nigeria's federal capital territory and central administrative hub",
    population: 'over 3.6 million residents',
    highlights: [
      'Accredited study centre supporting both IJMB and JUPEB',
      'Serene learning environment serving Gwagwalada, Kubwa, Wuse & Lugbe',
      'Proximity to UNIABUJA and private FCT universities',
    ],
    universities: [
      'University of Abuja (UNIABUJA)',
      'Nile University of Nigeria',
      'Baze University, Abuja',
      'Veritas University, Bwari',
      'African University of Science & Technology (AUST)',
    ],
    uniqueIntroIjmb:
      'Abuja hosts one of our flagship IJMB centres serving candidates across Wuse, Garki, Kubwa, Gwagwalada, and satellite towns from Nasarawa and Niger. Its proximity to Northern federal universities—including UNIABUJA and Ahmadu Bello University Zaria (which moderates IJMB)—gives Abuja students strong administrative and academic support.',
    uniqueIntroJupeb:
      'Our Abuja JUPEB study centre provides structured 9-month A-Level preparation in Nigeria’s capital city. Students targeting UNIABUJA, Nile University, Veritas University, Baze University, UNILORIN, or southern federal universities complete JUPEB clearance in Abuja and gain Direct Entry into 200 Level.',
    tipIjmb:
      'Abuja IJMB slots fill quickly because candidates from Nasarawa and Kogi also apply there. Register online as soon as the session opens to secure hostel or daytime lecture placement.',
    tipJupeb:
      'Verify whether your target Abuja private university or federal institution accepts JUPEB Direct Entry at 8–12+ points, and lock in your JAMB Direct Entry registration window early.',
    nearbySlugs: ['nasarawa', 'niger', 'kogi', 'kaduna'],
  },
  {
    slug: 'adamawa',
    name: 'Adamawa',
    stateFullName: 'Adamawa State',
    capital: 'Yola',
    region: 'North-East',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Jos (Plateau) or Abuja FCT for IJMB; Yola for JUPEB',
    desc: 'a major educational gateway in North-East Nigeria',
    population: 'over 4.9 million residents',
    highlights: [
      'Yola JUPEB centre supporting Mubi, Numan, and Jimeta candidates',
      'Pathway to Modibbo Adama University (MAU) Yola and ADSU Mubi',
      'Focused Science, Engineering & Management exam tutorials',
    ],
    universities: [
      'Modibbo Adama University, Yola (MAU)',
      'Adamawa State University, Mubi (ADSU)',
      'American University of Nigeria, Yola (AUN)',
    ],
    uniqueIntroIjmb:
      'Candidates from Yola, Jimeta, Mubi, and Numan in Adamawa State routinely use IJMB Direct Entry to enter 200 Level in MAU Yola, UNIMAID, ABU Zaria, and UNIJOS. Online application is open nationwide, with physical IJMB lecture hubs in Jos and Abuja or local JUPEB placement in Yola.',
    uniqueIntroJupeb:
      'JUPEB registration in Adamawa State gives students in Yola, Jimeta, Mubi, and surrounding North-East towns access to our Yola JUPEB centre. Complete three relevant A-Level subjects and advance straight to 200 Level without retaking UTME.',
    tipIjmb:
      'Most Adamawa candidates aiming for MAU Yola or ABU Zaria Engineering pick Mathematics, Physics, and Chemistry—ensure you sit continuous mocks before February exams.',
    tipJupeb:
      'Yola JUPEB candidates aiming for Medicine, Pharmacy, or Law at federal universities should target 13–15 points alongside 5 O-Level credits in English and Maths.',
    nearbySlugs: ['taraba', 'gombe', 'borno', 'plateau'],
  },
  {
    slug: 'akwa-ibom',
    name: 'Akwa Ibom',
    stateFullName: 'Akwa Ibom State',
    capital: 'Uyo',
    region: 'South-South',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Asaba / Delta or Anambra for IJMB; Uyo for JUPEB',
    desc: 'a fast-developing South-South coastal state anchored by Uyo',
    population: 'over 5.4 million residents',
    highlights: [
      'Direct Uyo JUPEB centre serving Uyo, Eket, Ikot Ekpene & Oron',
      'Strong alignment with University of Uyo (UNIUYO) JUPEB criteria',
      'Modern tutorial coverage across Sciences, Arts, and Commerce',
    ],
    universities: [
      'University of Uyo (UNIUYO)',
      'Akwa Ibom State University, Ikot Akpaden (AKSU)',
      'Ritman University, Ikot Ekpene',
      'Topfaith University, Mkpatak',
    ],
    uniqueIntroIjmb:
      'Students across Uyo, Eket, and Ikot Ekpene can apply online for IJMB Direct Entry or enroll directly in JUPEB inside Uyo. An IJMB certificate never expires and opens Direct Entry doors at UNICAL, UNIPORT, UNILORIN, and universities nationwide.',
    uniqueIntroJupeb:
      'Uyo is one of the strongest JUPEB markets in the South-South because the University of Uyo (UNIUYO) actively admits JUPEB Direct Entry candidates alongside AKSU and UNICAL. Studying JUPEB in Uyo lets Akwa Ibom students prepare close to home.',
    tipIjmb:
      'If you choose IJMB from Akwa Ibom, confirm whether UNIUYO or your chosen northern/middle-belt university gives higher weight to ABU-moderated IJMB for your course.',
    tipJupeb:
      'UNIUYO Medicine, Law, and Engineering are competitive on JUPEB points—combine disciplined past-question practice with early JAMB Direct Entry PIN registration.',
    nearbySlugs: ['cross-river', 'rivers', 'abia'],
  },
  {
    slug: 'anambra',
    name: 'Anambra',
    stateFullName: 'Anambra State',
    capital: 'Awka',
    region: 'South-East',
    hasDirectIjmbCentre: true,
    nearestIjmbHub: 'Oko / Awka, Anambra State (Active IJMB & JUPEB Centre)',
    desc: 'a leading commercial and educational powerhouse in South-East Nigeria',
    population: 'over 5.9 million residents',
    highlights: [
      'Established Oko / Awka campus active for BOTH IJMB and JUPEB',
      'Serves Awka, Onitsha, Nnewi, Ekwulobia & Oko students',
      'High historical Direct Entry placement into UNIZIK, COOU & UNN',
    ],
    universities: [
      'Nnamdi Azikiwe University, Awka (UNIZIK)',
      'Chukwuemeka Odumegwu Ojukwu University (COOU)',
      'Madonna University, Okija',
      'Tansian University, Umunya',
      'Paul University, Awka',
    ],
    uniqueIntroIjmb:
      'Our Oko, Anambra study centre is one of Nigeria’s busiest accredited IJMB hubs in the South-East, welcoming candidates from Awka, Onitsha, Nnewi, and neighbouring Imo and Enugu states. Graduates secure 200-level Direct Entry into UNIZIK, COOU, UNN, and federal institutions nationwide.',
    uniqueIntroJupeb:
      'Anambra students now have direct access to JUPEB at our Anambra centre, built specifically for candidates aiming at UNIZIK Awka, UNN Nsukka, COOU, UNIBEN, and UNILAG. Enjoy focused A-Level coaching without losing an academic year to UTME.',
    tipIjmb:
      'UNIZIK and COOU accept strong IJMB scores, especially when paired with complete 5 O-Level credits in English and Maths. Register early to secure Oko hostel accommodation.',
    tipJupeb:
      'UNIZIK has a high JUPEB intake for Nursing, Medical Lab Science, Pharmacy, Law, and Engineering—target 12–15 points out of 16 for top competitive courses.',
    nearbySlugs: ['enugu', 'imo', 'delta', 'abia', 'kogi'],
  },
  {
    slug: 'bauchi',
    name: 'Bauchi',
    stateFullName: 'Bauchi State',
    capital: 'Bauchi',
    region: 'North-East',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Jos (Plateau — approx. 2 hours from Bauchi); Bauchi for JUPEB',
    desc: 'a major engineering and academic corridor in North-East Nigeria',
    population: 'over 8.3 million residents',
    highlights: [
      'Bauchi study centre offering JUPEB nationwide access',
      'Proximity to ATBU Bauchi and Jos IJMB hub (2 hours away)',
      'Targeted coaching for Engineering, Medicine & Management',
    ],
    universities: [
      'Abubakar Tafawa Balewa University, Bauchi (ATBU)',
      'Sa’adu Zungur University (formerly BASUG), Gadau',
    ],
    uniqueIntroIjmb:
      'Candidates in Bauchi State frequently combine online portal registration with nearby IJMB lectures in Jos, Plateau State (under two hours by road), positioning themselves for Direct Entry into ATBU Bauchi, ABU Zaria, UNIJOS, and BUK.',
    uniqueIntroJupeb:
      'Our Bauchi JUPEB study centre opens accredited 9-month Direct Entry preparation right in Bauchi city. Students targeting ATBU, BASUG, UNIABUJA, or private universities across Nigeria can complete their JUPEB A-Levels without leaving the state.',
    tipIjmb:
      'For ATBU Bauchi Engineering and Environmental Technology Direct Entry, verify whether your department accepts 9–12 IJMB points in Mathematics, Physics, and Chemistry.',
    tipJupeb:
      'Pair your Bauchi JUPEB registration with an early review of O-Level English and Mathematics credits so university screening goes smoothly.',
    nearbySlugs: ['plateau', 'gombe', 'kaduna', 'kano', 'jigawa'],
  },
  {
    slug: 'bayelsa',
    name: 'Bayelsa',
    stateFullName: 'Bayelsa State',
    capital: 'Yenagoa',
    region: 'South-South',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Delta (Asaba/Warri corridor) for IJMB; Yenagoa for JUPEB',
    desc: 'a core Niger Delta state home to NDU and Federal University Otuoke',
    population: 'over 2.5 million residents',
    highlights: [
      'Yenagoa centre active for JUPEB registration and A-Level prep',
      'Close alignment with Niger Delta University (NDU) & FUO Otuoke',
      'Dedicated Science, Medical & Maritime/Engineering tracks',
    ],
    universities: [
      'Niger Delta University, Wilberforce Island (NDU)',
      'Federal University Otuoke (FUO)',
      'Bayelsa Medical University, Yenagoa',
      'University of Africa, Toru-Orua',
    ],
    uniqueIntroIjmb:
      'Bayelsa candidates from Yenagoa, Amassoma, and Otuoke can apply online for IJMB Direct Entry via our Delta or Abuja hubs, or enroll directly in JUPEB inside Yenagoa to advance straight into 200 Level.',
    uniqueIntroJupeb:
      'Niger Delta University (NDU) and Federal University Otuoke both operate strong Direct Entry channels for JUPEB holders. Studying JUPEB at our Yenagoa centre helps Bayelsa applicants prepare locally for 200-level Medicine, Nursing, Law, and Engineering.',
    tipIjmb:
      'If targeting federal universities in the North or Middle Belt after IJMB, select Abuja or Delta as your preferred study centre during Step 1.',
    tipJupeb:
      'Bayelsa Medical University and NDU look closely at Biology, Chemistry, and Physics grades—aim for B grades (12+ total points) to stay competitive.',
    nearbySlugs: ['rivers', 'delta'],
  },
  {
    slug: 'benue',
    name: 'Benue',
    stateFullName: 'Benue State',
    capital: 'Makurdi',
    region: 'North-Central',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Jos (Plateau) or Abuja FCT for IJMB; Makurdi for JUPEB',
    desc: 'an agricultural and educational hub in North-Central Nigeria',
    population: 'over 6.1 million residents',
    highlights: [
      'Makurdi JUPEB study centre serving Gboko, Otukpo & Makurdi',
      'Pathway to Benue State University & JOSTUM (FUAM)',
      'Strong Sciences, Agriculture, Law & Social Sciences tuition',
    ],
    universities: [
      'Rev. Fr. Moses Orshio Adasu University / Benue State University (BSU), Makurdi',
      'Joseph Sarwuan Tarka University, Makurdi (JOSTUM)',
      'University of Mkar, Gboko',
    ],
    uniqueIntroIjmb:
      'Students from Makurdi, Otukpo, and Gboko have used IJMB for decades to enter 200 Level at BSU, JOSTUM, UNIJOS, ABU Zaria, and UNIABUJA. Register online and choose our Jos or Abuja IJMB hub—or enroll locally for JUPEB in Makurdi.',
    uniqueIntroJupeb:
      'JUPEB in Benue State operates through our Makurdi study centre, making accredited 200-level Direct Entry preparation accessible to candidates across Makurdi, Gboko, and Otukpo without travelling out of state.',
    tipIjmb:
      'BSU Makurdi Medicine and Law faculties accept strong IJMB points—confirm specific faculty cut-offs early and maintain 80%+ attendance in lectures.',
    tipJupeb:
      'Makurdi JUPEB candidates targeting JOSTUM Agriculture or Engineering should register Mathematics, Physics, and Chemistry or Biology/Chemistry combinations early.',
    nearbySlugs: ['nasarawa', 'kogi', 'enugu', 'ebonyi', 'cross-river', 'taraba'],
  },
  {
    slug: 'borno',
    name: 'Borno',
    stateFullName: 'Borno State',
    capital: 'Maiduguri',
    region: 'North-East',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Abuja FCT or Jos (Plateau) for IJMB; Maiduguri for JUPEB',
    desc: 'a major North-East regional capital anchored by University of Maiduguri',
    population: 'over 6.1 million residents',
    highlights: [
      'Maiduguri centre providing JUPEB Direct Entry access',
      'Aligned with University of Maiduguri (UNIMAID) & BOSU requirements',
      'Intensive tutorials in Sciences, Arts & Commercial tracks',
    ],
    universities: [
      'University of Maiduguri (UNIMAID)',
      'Borno State University, Maiduguri (BOSU)',
      'Nigerian Army University, Biu',
    ],
    uniqueIntroIjmb:
      'University of Maiduguri (UNIMAID) is well known for accepting IJMB for 200-level Direct Entry across multiple faculties. Candidates from Borno State can register online for IJMB (at Jos or Abuja centres) or study JUPEB directly in Maiduguri.',
    uniqueIntroJupeb:
      'JUPEB registration in Borno State is available in Maiduguri for candidates seeking an accredited 9-month Direct Entry qualification accepted by UNIMAID, UNIABUJA, UNILAG, and universities across Nigeria.',
    tipIjmb:
      'UNIMAID Medical and Engineering quotas via IJMB are competitive—start past-question revision from month one and verify your JAMB Direct Entry upload window.',
    tipJupeb:
      'Keep your O-Level certificates verified before the JUPEB exam period in May/June so your Direct Entry screening faces zero delay.',
    nearbySlugs: ['yobe', 'adamawa', 'gombe'],
  },
  {
    slug: 'cross-river',
    name: 'Cross River',
    stateFullName: 'Cross River State',
    capital: 'Calabar',
    region: 'South-South',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Oko / Anambra or Asaba / Delta for IJMB; Calabar for JUPEB',
    desc: 'a coastal South-South educational hub home to UNICAL',
    population: 'over 4.4 million residents',
    highlights: [
      'Calabar JUPEB centre serving Calabar, Ikom & Ogoja students',
      'Strong pathway into University of Calabar (UNICAL) & UNICROSS',
      'Dedicated practical coaching for Science, Law & Humanities tracks',
    ],
    universities: [
      'University of Calabar (UNICAL)',
      'University of Cross River State (UNICROSS)',
      'Arthur Jarvis University, Akpabuyo',
    ],
    uniqueIntroIjmb:
      'University of Calabar (UNICAL) accepts accredited IJMB results for Direct Entry into numerous departments. Cross River candidates can register online for IJMB through our South-East/South-South centres or enroll locally for JUPEB in Calabar.',
    uniqueIntroJupeb:
      'Our Calabar JUPEB centre supports candidates across Calabar, Ikom, and Ogoja seeking 200-level admission into UNICAL, UNICROSS, UNIUYO, UNIPORT, and leading southern universities without UTME.',
    tipIjmb:
      'Confirm UNICAL’s exact Direct Entry A-Level point cutoff for Medicine, Pharmacy, or Law before choosing your 3 subjects.',
    tipJupeb:
      'Calabar JUPEB applicants aiming for UNICAL Law or Mass Communication should pair Literature, Government, and CRS/History for maximum compatibility.',
    nearbySlugs: ['akwa-ibom', 'ebonyi', 'benue', 'abia'],
  },
  {
    slug: 'delta',
    name: 'Delta',
    stateFullName: 'Delta State',
    capital: 'Asaba',
    region: 'South-South',
    hasDirectIjmbCentre: true,
    nearestIjmbHub: 'Asaba / Delta Centre (Active IJMB & JUPEB Centre)',
    desc: 'a major South-South industrial and university state spanning Asaba & Warri',
    population: 'over 5.6 million residents',
    highlights: [
      'Accredited Delta centre offering BOTH IJMB and JUPEB',
      'Serves Asaba, Warri, Ughelli, Sapele & Abraka students',
      'Close alignment with DELSU Abraka, UNIDEL & FUPRE',
    ],
    universities: [
      'Delta State University, Abraka (DELSU)',
      'Federal University of Petroleum Resources, Effurun (FUPRE)',
      'University of Delta, Agbor (UNIDEL)',
      'Dennis Osadebay University, Asaba',
      'Edwin Clark University, Kiagbodo',
    ],
    uniqueIntroIjmb:
      'Delta State hosts an active IJMB study centre serving candidates across Asaba, Warri, Effurun, Abraka, and Agbor. Whether targeting DELSU, FUPRE, UNIBEN, or northern federal institutions, IJMB offers a lifetime-valid A-Level credential straight into 200 Level.',
    uniqueIntroJupeb:
      'DELSU Abraka, UNIDEL Agbor, and FUPRE all have well-established JUPEB Direct Entry pathways. Studying JUPEB at our Delta centre puts you on track for 200-level Medicine, Petroleum Engineering, Nursing, Law, and Management.',
    tipIjmb:
      'Applicants commuting from Warri, Ughelli, or Agbor can select optional hostel accommodation after admission clearance.',
    tipJupeb:
      'DELSU Abraka requires top JUPEB points for Medicine, Nursing, and Law—target 12–15 points and upload your JAMB DE credentials as soon as results drop.',
    nearbySlugs: ['edo', 'anambra', 'bayelsa', 'rivers', 'ondo'],
  },
  {
    slug: 'ebonyi',
    name: 'Ebonyi',
    stateFullName: 'Ebonyi State',
    capital: 'Abakaliki',
    region: 'South-East',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Awka / Oko (Anambra) for IJMB; Abakaliki for JUPEB',
    desc: 'a growing academic hub in South-East Nigeria anchored by Abakaliki',
    population: 'over 3.2 million residents',
    highlights: [
      'Abakaliki centre offering JUPEB A-Level Direct Entry preparation',
      'Direct pathway to AE-FUNAI and Ebonyi State University (EBSU)',
      'Intensive preparation for Medical, Legal & Engineering courses',
    ],
    universities: [
      'Alex Ekwueme Federal University Ndufu-Alike (AE-FUNAI)',
      'Ebonyi State University, Abakaliki (EBSU)',
      'David Umahi Federal University of Health Sciences, Uburu (DUFUHS)',
    ],
    uniqueIntroIjmb:
      'Ebonyi candidates targeting AE-FUNAI, EBSU, UNN, or UNIZIK use IJMB to skip UTME congestion and compete for 200-level Direct Entry slots. Students can apply online and attend our Anambra IJMB centre or take JUPEB right in Abakaliki.',
    uniqueIntroJupeb:
      'Our Abakaliki JUPEB centre gives Ebonyi students access to accredited JUPEB preparation without relocating out of state—ideal for candidates eyeing AE-FUNAI, DUFUHS Uburu, EBSU, and UNN Nsukka.',
    tipIjmb:
      'For Health Sciences at DUFUHS or EBSU, keep Biology, Chemistry, and Physics sharp alongside verified 5 O-Level Science credits.',
    tipJupeb:
      'AE-FUNAI strongly welcomes JUPEB Direct Entry graduates—apply early in Abakaliki to get full mock-exam coverage.',
    nearbySlugs: ['enugu', 'abia', 'cross-river', 'benue'],
  },
  {
    slug: 'edo',
    name: 'Edo',
    stateFullName: 'Edo State',
    capital: 'Benin City',
    region: 'South-South',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Asaba (Delta) for IJMB; Benin City for JUPEB',
    desc: 'a historic South-South educational hub home to UNIBEN',
    population: 'over 4.8 million residents',
    highlights: [
      'Benin City JUPEB study centre serving Edo South, Central & North',
      'Direct alignment with UNIBEN, AAU Ekpoma & Edo State University',
      'High historical Direct Entry demand in Medicine, Law & Engineering',
    ],
    universities: [
      'University of Benin (UNIBEN)',
      'Ambrose Alli University, Ekpoma (AAU)',
      'Edo State University, Uzairue',
      'Benson Idahosa University, Benin City',
      'Igbinedion University, Okada',
    ],
    uniqueIntroIjmb:
      'Candidates across Benin City, Ekpoma, and Auchi can pursue IJMB Direct Entry (with a nearby physical hub just across the border in Asaba, Delta) or register directly for JUPEB inside Benin City.',
    uniqueIntroJupeb:
      'UNIBEN is one of Nigeria’s premier JUPEB institutions, making Benin City a prime destination for JUPEB candidates. Studying JUPEB at our Benin City centre aligns directly with UNIBEN, AAU Ekpoma, BIU, and Igbinedion University 200-level intakes.',
    tipIjmb:
      'UNIBEN Direct Entry requirements are strict—whether using IJMB or JUPEB, aim for 12+ points for Law, Medicine, Pharmacy, and Engineering.',
    tipJupeb:
      'Benin City JUPEB candidates targeting UNIBEN should confirm O-Level sitting rules (one vs two sittings for MBBS/Pharmacy) before JAMB DE registration.',
    nearbySlugs: ['delta', 'ondo', 'kogi', 'anambra'],
  },
  {
    slug: 'ekiti',
    name: 'Ekiti',
    stateFullName: 'Ekiti State',
    capital: 'Ado-Ekiti',
    region: 'South-West',
    hasDirectIjmbCentre: true,
    nearestIjmbHub: 'Ado-Ekiti Centre (Active IJMB & JUPEB Centre)',
    desc: 'known nationally as the Fountain of Knowledge in South-West Nigeria',
    population: 'over 3.6 million residents',
    highlights: [
      'Active Ado-Ekiti campus for BOTH IJMB and JUPEB',
      'Direct proximity to EKSU, FUOYE & Afe Babalola University (ABUAD)',
      'Strong academic culture and affordable student living',
    ],
    universities: [
      'Ekiti State University, Ado-Ekiti (EKSU)',
      'Federal University Oye-Ekiti (FUOYE)',
      'Afe Babalola University, Ado-Ekiti (ABUAD)',
      'Bamidele Olumilua University of Education, Science & Technology, Ikere',
    ],
    uniqueIntroIjmb:
      'Ado-Ekiti hosts one of our established South-West IJMB study centres, giving students across Ekiti State access to disciplined A-Level lectures for 200-level Direct Entry into EKSU, FUOYE, ABUAD, UNILORIN, and federal universities nationwide.',
    uniqueIntroJupeb:
      'JUPEB in Ado-Ekiti connects Ekiti candidates directly with FUOYE, EKSU, and ABUAD—three universities with robust JUPEB Direct Entry pathways—plus UI, OAU, and UNILAG.',
    tipIjmb:
      'Ekiti students aiming for FUOYE or UNILORIN should check faculty cut-off trends early and treat every continuous assessment mock like the final exam.',
    tipJupeb:
      'FUOYE Engineering, Law, and Nursing quotas fill quickly via JAMB Direct Entry; submit your ABUAD/EKSU/FUOYE DE screening documents promptly after results.',
    nearbySlugs: ['ondo', 'osun', 'kwara', 'kogi'],
  },
  {
    slug: 'enugu',
    name: 'Enugu',
    stateFullName: 'Enugu State',
    capital: 'Enugu',
    region: 'South-East',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Awka / Oko (Anambra — approx. 1 hour away) for IJMB; Enugu for JUPEB',
    desc: 'the Coal City and major university hub of South-East Nigeria',
    population: 'over 4.7 million residents',
    highlights: [
      'Enugu JUPEB study centre supporting UNN Nsukka & ESUT hopefuls',
      'Roughly 1 hour from our Anambra IJMB centre for IJMB candidates',
      'Dedicated tutorials for Medicine, Law, Pharmacy & Engineering',
    ],
    universities: [
      'University of Nigeria, Nsukka (UNN)',
      'Enugu State University of Science & Technology (ESUT)',
      'Godfrey Okoye University, Enugu',
      'Caritas University, Amorji-Nike',
      'Coal City University, Enugu',
    ],
    uniqueIntroIjmb:
      'Enugu and Nsukka candidates have strong Direct Entry demand for UNN and ESUT. Students opting for IJMB can apply online and attend our nearby Awka/Oko IJMB centre in Anambra State, or study JUPEB right inside Enugu city.',
    uniqueIntroJupeb:
      'University of Nigeria, Nsukka (UNN) is one of Nigeria’s foremost JUPEB destinations, making Enugu a top-tier state for JUPEB preparation. Our Enugu centre prepares candidates locally for 200-level admission at UNN, ESUT, Godfrey Okoye, and beyond.',
    tipIjmb:
      'Ensure your O-Level credits match UNN’s departmental requirements before sitting the A-Level exam—Medicine requires all 5 credits in one sitting at select faculties.',
    tipJupeb:
      'For UNN Nsukka Law, Pharmacy, and Medicine via JUPEB, aim for 13–15 points and stay alert for UNN Direct Entry screening announcements.',
    nearbySlugs: ['anambra', 'ebonyi', 'abia', 'imo', 'kogi', 'benue'],
  },
  {
    slug: 'gombe',
    name: 'Gombe',
    stateFullName: 'Gombe State',
    capital: 'Gombe',
    region: 'North-East',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Jos (Plateau) for IJMB; Gombe for JUPEB',
    desc: 'the commercial jewel of the Savannah in North-East Nigeria',
    population: 'over 3.9 million residents',
    highlights: [
      'Gombe JUPEB study centre serving all LGAs across Gombe State',
      'Aligned with Gombe State University (GSU) & FUK Kashere',
      'Accessible central North-East transit connection',
    ],
    universities: [
      'Gombe State University (GSU)',
      'Federal University of Kashere (FUK)',
      'Gombe State University of Science & Technology, Kumo',
    ],
    uniqueIntroIjmb:
      'Gombe candidates targeting GSU, FUK Kashere, ATBU Bauchi, or ABU Zaria use IJMB to bypass UTME bottlenecks. Online registration takes minutes, with nearby IJMB campus options in Jos or local JUPEB placement in Gombe.',
    uniqueIntroJupeb:
      'JUPEB registration in Gombe brings 9-month Direct Entry A-Level coaching right to Gombe metropolis. Pass three relevant subjects and qualify for 200-level admission across Nigeria.',
    tipIjmb:
      'GSU Direct Entry candidates should review subject compatibility in Sciences and Arts carefully before locking in exam subjects.',
    tipJupeb:
      'Consistent mock-test attendance in Gombe helps lift candidates from average grades (8–9 pts) to scholarship/Medicine range (13–15 pts).',
    nearbySlugs: ['bauchi', 'adamawa', 'taraba', 'yobe', 'borno'],
  },
  {
    slug: 'imo',
    name: 'Imo',
    stateFullName: 'Imo State',
    capital: 'Owerri',
    region: 'South-East',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Oko / Anambra (approx. 1 hour) for IJMB; Owerri for JUPEB',
    desc: 'a vibrant South-East academic centre home to FUTO and IMSU',
    population: 'over 5.4 million residents',
    highlights: [
      'Owerri JUPEB study centre supporting FUTO & IMSU candidates',
      'Strong Engineering, Health Sciences & Law tutorial focus',
      'Close regional link to Anambra IJMB centre (Oko/Awka)',
    ],
    universities: [
      'Federal University of Technology, Owerri (FUTO)',
      'Imo State University, Owerri (IMSU)',
      'University of Agriculture & Environmental Sciences, Umuagwo',
      'Claretian University of Nigeria, Nekede',
    ],
    uniqueIntroIjmb:
      'Imo State students across Owerri, Orlu, and Okigwe frequently use IJMB to enter 200 Level at FUTO, IMSU, UNIZIK, and federal universities across Nigeria. Apply online for our nearby Oko/Anambra IJMB centre or join JUPEB directly in Owerri.',
    uniqueIntroJupeb:
      'FUTO and IMSU make Owerri one of the highest-demand JUPEB hubs in the South-East. At our Owerri JUPEB centre, students train specifically for 200-level Direct Entry into Engineering, Computer Science, Nursing, Medicine, and Law.',
    tipIjmb:
      'FUTO Engineering applicants must take Mathematics, Physics, and Chemistry—weakness in Further Maths fundamentals can cost valuable A-Level points.',
    tipJupeb:
      'IMSU and FUTO publish specific JUPEB point benchmarks annually—aim for 11–14 points for competitive Science and Health faculties.',
    nearbySlugs: ['anambra', 'abia', 'rivers', 'enugu'],
  },
  {
    slug: 'jigawa',
    name: 'Jigawa',
    stateFullName: 'Jigawa State',
    capital: 'Dutse',
    region: 'North-West',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Abuja FCT or Jos (Plateau) for IJMB; Dutse for JUPEB',
    desc: 'a peaceful North-West state anchored by Federal University Dutse',
    population: 'over 7.4 million residents',
    highlights: [
      'Dutse JUPEB centre for Jigawa & neighbouring northern applicants',
      'Direct pathway to Federal University Dutse (FUD) & Sule Lamido University',
      'Focused Science, Computing & Social Science preparation',
    ],
    universities: [
      'Federal University Dutse (FUD)',
      'Sule Lamido University, Kafin Hausa (SLU)',
      'Khadija University, Majia',
    ],
    uniqueIntroIjmb:
      'Candidates across Dutse, Hadejia, and Kazaure rely on IJMB to enter 200 Level in FUD, Bayero University Kano, and ABU Zaria. Register online for IJMB or start JUPEB locally in Dutse.',
    uniqueIntroJupeb:
      'Our Dutse JUPEB centre enables Jigawa students to prepare for JUPEB examinations close to home and apply for 200-level Direct Entry into FUD, BUK, UNIABUJA, and universities nationwide.',
    tipIjmb:
      'BUK and FUD Direct Entry quotas reward strong O-Level + IJMB combinations—verify your English & Maths credits early.',
    tipJupeb:
      'Target 10+ points at Dutse JUPEB centre for Computer Science, Cyber Security, and Allied Health courses.',
    nearbySlugs: ['kano', 'bauchi', 'yobe', 'katsina'],
  },
  {
    slug: 'kaduna',
    name: 'Kaduna',
    stateFullName: 'Kaduna State',
    capital: 'Kaduna',
    region: 'North-West',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Abuja FCT or Jos (Plateau) for IJMB; Kaduna for JUPEB',
    desc: 'the historic home of Ahmadu Bello University Zaria and KASU',
    population: 'over 9.0 million residents',
    highlights: [
      'Kaduna JUPEB study centre serving Kaduna & Zaria students',
      'Home state of ABU Zaria (IJMB examining body), KASU & Greenfield',
      'Rich academic tradition across Engineering, Medicine & Law',
    ],
    universities: [
      'Ahmadu Bello University, Zaria (ABU)',
      'Kaduna State University (KASU)',
      'Nigerian Defence Academy, Kaduna (NDA)',
      'Greenfield University, Kaduna',
    ],
    uniqueIntroIjmb:
      'Kaduna State is uniquely tied to IJMB because Ahmadu Bello University (ABU) Zaria administers IJMB examinations nationwide. Students across Kaduna and Zaria can register online via our Abuja/Jos IJMB hubs or join JUPEB directly in Kaduna.',
    uniqueIntroJupeb:
      'Our Kaduna JUPEB centre serves applicants across Kaduna metropolis, Zaria, and Kafanchan who want accredited 9-month JUPEB preparation for KASU, UNIABUJA, and universities across southern and northern Nigeria.',
    tipIjmb:
      'If your #1 university choice is ABU Zaria, check the specific IJMB cut-off and faculty requirements early—ABU remains one of the largest IJMB Direct Entry receivers in Nigeria.',
    tipJupeb:
      'KASU and private universities in Kaduna accept qualified Direct Entry candidates—combine strong JUPEB scores with early JAMB DE registration.',
    nearbySlugs: ['abuja', 'niger', 'kano', 'katsina', 'plateau', 'bauchi', 'nasarawa'],
  },
  {
    slug: 'kano',
    name: 'Kano',
    stateFullName: 'Kano State',
    capital: 'Kano',
    region: 'North-West',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Abuja FCT or Jos (Plateau) for IJMB; Kano for JUPEB',
    desc: 'Northern Nigeria’s largest commercial metropolis and home to BUK',
    population: 'over 15.4 million residents',
    highlights: [
      'Kano JUPEB study centre serving Kano city, Wudil & Bichi',
      'Aligned with Bayero University Kano (BUK) & ADUSTECH Wudil',
      'Strong Commercial, Medical, Law & Computing preparation',
    ],
    universities: [
      'Bayero University, Kano (BUK)',
      'Aliko Dangote University of Science & Technology, Wudil (ADUSTECH)',
      'Yusuf Maitama Sule University, Kano (YUMSUK)',
      'Maryam Abacha American University of Nigeria, Kano',
    ],
    uniqueIntroIjmb:
      'Bayero University Kano (BUK) has a strong annual IJMB Direct Entry quota. Kano candidates can apply online for IJMB via our Abuja or Jos hubs or complete JUPEB directly in Kano city.',
    uniqueIntroJupeb:
      'JUPEB registration in Kano gives Northern Nigeria’s commercial hub direct local access to the 9-month JUPEB A-Level pathway, qualifying graduates for Direct Entry across federal, state, and private universities nationwide.',
    tipIjmb:
      'For BUK Direct Entry into Law, Medicine, or Accounting, maintain top grades across all three A-Level papers plus 5 relevant O-Level credits.',
    tipJupeb:
      'Verify university acceptance carefully before choosing JUPEB vs IJMB in Kano—some northern faculties prefer IJMB while southern and private universities strongly favour JUPEB.',
    nearbySlugs: ['jigawa', 'katsina', 'kaduna', 'bauchi'],
  },
  {
    slug: 'katsina',
    name: 'Katsina',
    stateFullName: 'Katsina State',
    capital: 'Katsina',
    region: 'North-West',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Abuja FCT for IJMB; Katsina for JUPEB',
    desc: 'a growing North-West university state anchored by FUDMA and UMYU',
    population: 'over 9.3 million residents',
    highlights: [
      'Katsina JUPEB centre serving Katsina, Daura & Funtua candidates',
      'Supports Direct Entry into FUDMA, UMYU & Al-Qalam University',
      'Intensive tuition for Sciences, Humanities & Management',
    ],
    universities: [
      'Federal University Dutsin-Ma (FUDMA)',
      'Umaru Musa Yar’adua University, Katsina (UMYU)',
      'Al-Qalam University, Katsina',
    ],
    uniqueIntroIjmb:
      'Students from Katsina, Funtua, and Dutsin-Ma regularly use IJMB to secure 200-level Direct Entry into FUDMA, UMYU, BUK, and ABU Zaria. Register online and select our Abuja IJMB centre or apply locally for JUPEB in Katsina.',
    uniqueIntroJupeb:
      'With our Katsina JUPEB study centre active, candidates in Katsina State no longer need to travel across regions to begin JUPEB registration and tutorials.',
    tipIjmb:
      'Students in Funtua and Southern Katsina often find ABU Zaria and FUDMA accessible via IJMB—prepare past questions rigorously.',
    tipJupeb:
      'Double-check O-Level credits and subject combinations for FUDMA or your chosen southern/central university before submitting Step 1.',
    nearbySlugs: ['kano', 'kaduna', 'zamfara', 'jigawa'],
  },
  {
    slug: 'kebbi',
    name: 'Kebbi',
    stateFullName: 'Kebbi State',
    capital: 'Birnin Kebbi',
    region: 'North-West',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Abuja FCT for IJMB; Birnin Kebbi for JUPEB',
    desc: 'an agricultural and university state in North-West Nigeria',
    population: 'over 5.5 million residents',
    highlights: [
      'Birnin Kebbi study centre active for JUPEB A-Level registration',
      'Pathway to Federal University Birnin Kebbi (FUBK) & KSUSTA',
      'Focused Science, Agriculture & Social Sciences coaching',
    ],
    universities: [
      'Federal University Birnin Kebbi (FUBK)',
      'Kebbi State University of Science & Technology, Aliero (KSUSTA)',
    ],
    uniqueIntroIjmb:
      'Candidates across Birnin Kebbi, Argungu, Yauri, and Zuru use IJMB to enter 200 Level at FUBK, UDUSOK Sokoto, and ABU Zaria. Online registration connects Kebbi students to IJMB (via Abuja) or local JUPEB classes in Birnin Kebbi.',
    uniqueIntroJupeb:
      'Our Birnin Kebbi JUPEB study centre opens direct local access to the nationally approved JUPEB Direct Entry programme for students across Kebbi State.',
    tipIjmb:
      'Confirm KSUSTA and FUBK Direct Entry point cut-offs early so you aim well above the minimum requirement.',
    tipJupeb:
      'Ensure your O-Level English and Mathematics credits are complete before JAMB Direct Entry verification.',
    nearbySlugs: ['sokoto', 'zamfara', 'niger'],
  },
  {
    slug: 'kogi',
    name: 'Kogi',
    stateFullName: 'Kogi State',
    capital: 'Lokoja',
    region: 'North-Central',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Ilorin (Kwara) or Abuja FCT for IJMB; Lokoja for JUPEB',
    desc: 'the Confluence State linking Northern and Southern Nigeria',
    population: 'over 4.5 million residents',
    highlights: [
      'Lokoja JUPEB study centre serving Lokoja, Okene, Idah & Anyigba',
      'Easy transit to Abuja & Ilorin IJMB centres for IJMB applicants',
      'Direct preparation for FUL Lokoja, PAAU Anyigba & CUSTECH',
    ],
    universities: [
      'Federal University Lokoja (FUL)',
      'Prince Abubakar Audu University, Anyigba (PAAU)',
      'Confluence University of Science & Technology, Osara (CUSTECH)',
      'Salem University, Lokoja',
    ],
    uniqueIntroIjmb:
      'Positioned between Abuja and Ilorin, Kogi students across Lokoja, Okene, and Anyigba have easy access to IJMB centres in Abuja or Kwara—and strong Direct Entry demand at FUL Lokoja, PAAU Anyigba, and UNILORIN.',
    uniqueIntroJupeb:
      'JUPEB in Lokoja serves candidates from Kogi Central, Kogi East, and Kogi West seeking 200-level Direct Entry into FUL Lokoja, CUSTECH Osara, UNIABUJA, UNILORIN, or southern universities.',
    tipIjmb:
      'Many Kogi students combine Abuja or Ilorin IJMB centres with Direct Entry applications to UNILORIN and FUL Lokoja—check both universities’ DE cut-offs.',
    tipJupeb:
      'Take continuous mock exams seriously at the Lokoja JUPEB centre to push your score above 11 points for Engineering, Computing, and Medical courses.',
    nearbySlugs: ['abuja', 'kwara', 'niger', 'nasarawa', 'benue', 'enugu', 'anambra', 'edo', 'ondo', 'ekiti'],
  },
  {
    slug: 'kwara',
    name: 'Kwara',
    stateFullName: 'Kwara State',
    capital: 'Ilorin',
    region: 'North-Central',
    hasDirectIjmbCentre: true,
    nearestIjmbHub: 'Ilorin, Kwara Centre (Active IJMB & JUPEB Centre)',
    desc: 'home to UNILORIN and one of Nigeria’s strongest IJMB hubs',
    population: 'over 3.6 million residents',
    highlights: [
      'Flagship Ilorin centre active for BOTH IJMB and JUPEB',
      'Historic IJMB track record into UNILORIN & KWASU',
      'Affordable accommodation and calm student environment',
    ],
    universities: [
      'University of Ilorin (UNILORIN)',
      'Kwara State University, Malete (KWASU)',
      'Al-Hikmah University, Ilorin',
      'Landmark University, Omu-Aran',
      'Thomas Adewumi University, Oko-Irese',
    ],
    uniqueIntroIjmb:
      'Ilorin, Kwara State is arguably the most popular IJMB destination in Nigeria outside Zaria. Anchored by the University of Ilorin (UNILORIN)—one of the most consistent IJMB Direct Entry universities in the country—our Ilorin centre attracts candidates from Kwara, Oyo, Osun, Ekiti, Kogi, and Lagos.',
    uniqueIntroJupeb:
      'UNILORIN and KWASU also run active JUPEB Direct Entry admissions. Registering at our Ilorin JUPEB centre allows candidates to live affordably in Kwara while preparing intensively for 200-level admission across Nigeria.',
    tipIjmb:
      'UNILORIN is strict on O-Level sitting requirements and high IJMB points (13–15 pts for MBBS/Law, 11–13 pts for Engineering). Register early to secure our Ilorin hostel spaces.',
    tipJupeb:
      'Compare UNILORIN’s latest Direct Entry brochure before locking in JUPEB vs IJMB subjects—our Ilorin coordinators can advise after registration.',
    nearbySlugs: ['oyo', 'osun', 'ekiti', 'kogi', 'niger'],
  },
  {
    slug: 'lagos',
    name: 'Lagos',
    stateFullName: 'Lagos State',
    capital: 'Ikeja',
    region: 'South-West',
    hasDirectIjmbCentre: true,
    nearestIjmbHub: 'Lagos Centre (Active IJMB & JUPEB Centre)',
    desc: 'Nigeria’s commercial hub and home to UNILAG, LASU & LASUSTECH',
    population: 'over 15 million residents',
    highlights: [
      'Premier Lagos study centre active for BOTH IJMB and JUPEB',
      'Close to UNILAG (JUPEB founding university) & LASU',
      'Top-tier lecturers across Sciences, Law, Engineering & Finance',
    ],
    universities: [
      'University of Lagos (UNILAG)',
      'Lagos State University (LASU)',
      'Lagos State University of Science & Technology (LASUSTECH)',
      'Lagos State University of Education (LASUED)',
      'Pan-Atlantic University, Ibeju-Lekki',
    ],
    uniqueIntroIjmb:
      'Studying IJMB in Lagos connects candidates from Ikeja, Mainland, Island, Ikorodu, and Lekki to experienced A-Level tutors and lifetime-valid Direct Entry credentials accepted by LASU, OOU, UNILORIN, UI, and private universities nationwide.',
    uniqueIntroJupeb:
      'Lagos is the birthplace of JUPEB—UNILAG is one of its founding moderating universities. Our Lagos JUPEB study centre gives students structured 9-month preparation geared directly toward UNILAG, LASU, LASUSTECH, OAU, and top private institutions.',
    tipIjmb:
      'Note carefully: if UNILAG is your #1 university choice, compare IJMB vs JUPEB before selecting your programme—UNILAG strongly favours JUPEB, whereas LASU, OOU, and UNILORIN accept strong IJMB results.',
    tipJupeb:
      'UNILAG and LASU JUPEB cut-offs are competitive (13–15+ points for Medicine/Law, 11–13 for Engineering/Computer Science). Register early in Lagos to begin tutorials ahead of the crowd.',
    nearbySlugs: ['ogun', 'oyo', 'ondo'],
  },
  {
    slug: 'nasarawa',
    name: 'Nasarawa',
    stateFullName: 'Nasarawa State',
    capital: 'Lafia',
    region: 'North-Central',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Abuja FCT (under 1 hour from Keffi/Mararaba) for IJMB; Lafia for JUPEB',
    desc: 'a fast-growing North-Central academic corridor bordering Abuja',
    population: 'over 2.9 million residents',
    highlights: [
      'Lafia JUPEB centre serving Lafia, Keffi, Akwanga & Karu',
      'Quick commute to Abuja IJMB centre from Karu/Mararaba/Keffi',
      'Strong links to NSUK Keffi, FULafia & Bingham University',
    ],
    universities: [
      'Federal University of Lafia (FULafia)',
      'Nasarawa State University, Keffi (NSUK)',
      'Bingham University, Auta Balefi (Karu)',
    ],
    uniqueIntroIjmb:
      'Candidates across Keffi, Karu, Mararaba, and Lafia frequently attend our Abuja IJMB centre to prepare for Direct Entry into NSUK Keffi, FULafia, UNIABUJA, and UNIJOS—or choose JUPEB locally in Lafia.',
    uniqueIntroJupeb:
      'Our Lafia JUPEB study centre brings accredited 9-month Direct Entry tuition inside Nasarawa State, serving candidates targeting FULafia, NSUK, Bingham University, and central/southern universities.',
    tipIjmb:
      'NSUK and FULafia offer accessible Direct Entry quotas via IJMB—stay consistent with practicals and continuous mock tests.',
    tipJupeb:
      'Students commuting from Karu/Mararaba can compare Abuja vs Lafia centre schedules during onboarding.',
    nearbySlugs: ['abuja', 'benue', 'plateau', 'kaduna', 'kogi', 'taraba'],
  },
  {
    slug: 'niger',
    name: 'Niger',
    stateFullName: 'Niger State',
    capital: 'Minna',
    region: 'North-Central',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Abuja FCT or Ilorin (Kwara) for IJMB; Minna for JUPEB',
    desc: 'Nigeria’s largest state by landmass and home to FUT Minna',
    population: 'over 6.7 million residents',
    highlights: [
      'Minna JUPEB study centre serving Minna, Bida, Suleja & Kontagora',
      'Strong alignment with FUT Minna Engineering & Computing courses',
      'Suleja candidates sit just minutes from Abuja FCT centre',
    ],
    universities: [
      'Federal University of Technology, Minna (FUTMINNA)',
      'Ibrahim Badamasi Babangida University, Lapai (IBBUL)',
      'Edusoko University, Bida',
    ],
    uniqueIntroIjmb:
      'FUT Minna is one of Northern Nigeria’s top technology universities accepting IJMB Direct Entry. Candidates across Minna, Suleja, and Bida apply online for IJMB (via Abuja or Ilorin) or enroll in JUPEB directly inside Minna.',
    uniqueIntroJupeb:
      'With an active JUPEB centre in Minna, Niger State applicants can prepare locally for 200-level Direct Entry into FUT Minna, IBBUL Lapai, UNIABUJA, and universities nationwide.',
    tipIjmb:
      'For FUT Minna Engineering and Architecture, prioritize strong scores in Mathematics, Physics, and Chemistry.',
    tipJupeb:
      'Students living in Suleja or Madalla can easily opt for either Minna or Abuja centres depending on commute preference.',
    nearbySlugs: ['abuja', 'kaduna', 'kwara', 'kogi', 'kebbi', 'zamfara'],
  },
  {
    slug: 'ogun',
    name: 'Ogun',
    stateFullName: 'Ogun State',
    capital: 'Abeokuta',
    region: 'South-West',
    hasDirectIjmbCentre: true,
    nearestIjmbHub: 'Ogun Centre (Active IJMB & JUPEB Centre)',
    desc: 'Nigeria’s leading private-and-public university belt in the South-West',
    population: 'over 6.3 million residents',
    highlights: [
      'Active Ogun centre offering BOTH IJMB and JUPEB',
      'Home to FUNAAB, OOU, Covenant University & Babcock University',
      'Ideal peaceful alternative to Lagos traffic with top universities nearby',
    ],
    universities: [
      'Federal University of Agriculture, Abeokuta (FUNAAB)',
      'Olabisi Onabanjo University, Ago-Iwoye (OOU)',
      'Covenant University, Ota',
      'Babcock University, Ilishan-Remo',
      'Bells University of Technology, Ota',
    ],
    uniqueIntroIjmb:
      'Ogun State hosts more universities than almost any other Nigerian state, and our accredited Ogun study centre supports IJMB candidates across Abeokuta, Ota, Sagamu, and Ijebu-Ode targeting FUNAAB, OOU, and private institutions.',
    uniqueIntroJupeb:
      'FUNAAB, OOU, Babcock, and Bells University strongly recognise JUPEB Direct Entry. Our Ogun JUPEB centre delivers intensive 9-month tutorials to prepare students for 10–15 point scores.',
    tipIjmb:
      'OOU Ago-Iwoye and FUNAAB have consistent IJMB Direct Entry intake—make sure your O-Level English and Maths are verified early.',
    tipJupeb:
      'Ogun State private universities like Babcock and ABUAD (nearby Ekiti) process Direct Entry fast once JUPEB points hit 8–12+.',
    nearbySlugs: ['lagos', 'oyo', 'ondo', 'osun'],
  },
  {
    slug: 'ondo',
    name: 'Ondo',
    stateFullName: 'Ondo State',
    capital: 'Akure',
    region: 'South-West',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Ado-Ekiti (approx. 45 mins) or Osogbo/Oyo for IJMB; Akure for JUPEB',
    desc: 'an academic stronghold in South-West Nigeria anchored by FUTA',
    population: 'over 5.3 million residents',
    highlights: [
      'Akure JUPEB study centre serving Akure, Ondo, Owo & Ikare',
      'Direct proximity to FUTA, AAUA Akungba & UNIMED Ondo',
      'Less than 1 hour from Ado-Ekiti IJMB centre',
    ],
    universities: [
      'Federal University of Technology, Akure (FUTA)',
      'Adekunle Ajasin University, Akungba-Akoko (AAUA)',
      'University of Medical Sciences, Ondo (UNIMED)',
      'Olusegun Agagu University of Science & Technology, Okitipupa (OAUSTECH)',
      'Elizade University, Ilara-Mokin',
    ],
    uniqueIntroIjmb:
      'Students from Akure, Ondo Town, and Owo enjoy quick proximity to Ado-Ekiti for IJMB lectures while targeting FUTA, AAUA, and UNILORIN Direct Entry—or can register locally in Akure for JUPEB.',
    uniqueIntroJupeb:
      'FUTA and UNIMED Ondo are top JUPEB destinations for Science, Health, and Engineering students. Our Akure JUPEB centre prepares Ondo State students locally for 200-level Direct Entry without UTME.',
    tipIjmb:
      'FUTA Direct Entry engineering candidates should double down on A-Level Mathematics and Physics past papers.',
    tipJupeb:
      'UNIMED Ondo Nursing, Medicine, and Physiotherapy candidates need top Biology, Chemistry, and Physics points—aim for 12–15 points.',
    nearbySlugs: ['ekiti', 'osun', 'edo', 'ogun', 'kogi', 'delta'],
  },
  {
    slug: 'osun',
    name: 'Osun',
    stateFullName: 'Osun State',
    capital: 'Osogbo',
    region: 'South-West',
    hasDirectIjmbCentre: true,
    nearestIjmbHub: 'Osun Centre (Active IJMB & JUPEB Centre)',
    desc: 'home to OAU Ile-Ife, UNIOSUN, Bowen & Redeemer’s University',
    population: 'over 4.4 million residents',
    highlights: [
      'Accredited Osun centre offering BOTH IJMB and JUPEB',
      'Direct access to OAU Ile-Ife (JUPEB founder), UNIOSUN & Bowen',
      'Calm, affordable academic cities across Osogbo, Ife & Ede',
    ],
    universities: [
      'Obafemi Awolowo University, Ile-Ife (OAU)',
      'Osun State University, Osogbo (UNIOSUN)',
      'Bowen University, Iwo',
      'Redeemer’s University, Ede',
      'Adeleke University, Ede',
    ],
    uniqueIntroIjmb:
      'Osun State hosts one of our core South-West IJMB centres, preparing students from Osogbo, Ile-Ife, Ilesa, and Ede for Direct Entry into UNIOSUN, UNILORIN, and federal/private institutions nationwide.',
    uniqueIntroJupeb:
      'Obafemi Awolowo University (OAU), Ile-Ife is a founding JUPEB member institution, alongside UNIOSUN, Bowen, and Redeemer’s University in Osun State. Studying JUPEB at our Osun centre directly positions you for OAU and top South-West universities.',
    tipIjmb:
      'Check whether your chosen department at OAU accepts JUPEB strictly or both IJMB and JUPEB—if OAU is your primary target, consider JUPEB in Osun.',
    tipJupeb:
      'OAU Direct Entry into Law, Medicine, Pharmacy, and Accounting usually expects 12–15 points out of 16—start intensive tutorial drills early.',
    nearbySlugs: ['oyo', 'ekiti', 'ondo', 'ogun', 'kwara'],
  },
  {
    slug: 'oyo',
    name: 'Oyo',
    stateFullName: 'Oyo State',
    capital: 'Ibadan',
    region: 'South-West',
    hasDirectIjmbCentre: true,
    nearestIjmbHub: 'Ibadan / Oyo Centre (Active IJMB & JUPEB Centre)',
    desc: 'home to the University of Ibadan (UI) and LAUTECH Ogbomoso',
    population: 'over 7.9 million residents',
    highlights: [
      'Active Oyo/Ibadan centre offering BOTH IJMB and JUPEB',
      'Proximity to University of Ibadan (UI), LAUTECH & Lead City',
      'Rich scholarly culture and lower living costs than Lagos',
    ],
    universities: [
      'University of Ibadan (UI)',
      'Ladoke Akintola University of Technology, Ogbomoso (LAUTECH)',
      'Lead City University, Ibadan',
      'Ajayi Crowther University, Oyo',
      'Dominican University, Ibadan',
    ],
    uniqueIntroIjmb:
      'Ibadan hosts one of Nigeria’s strongest academic ecosystems anchored by the University of Ibadan (UI). Our Oyo IJMB centre prepares students from Ibadan, Ogbomoso, Oyo Town, and Iseyin for 200-level Direct Entry across LAUTECH, UI, UNILORIN, and universities nationwide.',
    uniqueIntroJupeb:
      'JUPEB in Oyo State serves thousands of candidates annually targeting UI, LAUTECH, OAU, UNILAG, and Lead City University. Enjoy full tutorial and mock-exam coverage right in Oyo State.',
    tipIjmb:
      'Students targeting UI through IJMB should target 12–15 points and ensure their O-Level credits match faculty rules (UI checks O-Level sittings strictly).',
    tipJupeb:
      'LAUTECH and UI Direct Entry admissions run through JAMB DE—register your A-Level programme early so your preparation spans all syllabus modules.',
    nearbySlugs: ['ogun', 'osun', 'kwara', 'lagos'],
  },
  {
    slug: 'plateau',
    name: 'Plateau',
    stateFullName: 'Plateau State',
    capital: 'Jos',
    region: 'North-Central',
    hasDirectIjmbCentre: true,
    nearestIjmbHub: 'Jos, Plateau Centre (Active IJMB & JUPEB Centre)',
    desc: 'famous for its cool climate and serene University of Jos ecosystem',
    population: 'over 4.7 million residents',
    highlights: [
      'Accredited Jos campus active for BOTH IJMB and JUPEB',
      'Cool temperate climate ideal for focused 9-month study',
      'Serves UNIJOS, PLASU Bokkos & surrounding North-Central states',
    ],
    universities: [
      'University of Jos (UNIJOS)',
      'Plateau State University, Bokkos (PLASU)',
      'Karl-Kumm University, Vom',
    ],
    uniqueIntroIjmb:
      'Jos has been a premier IJMB centre in North-Central Nigeria for decades, supporting candidates from Plateau, Bauchi, Benue, Nasarawa, and Taraba. University of Jos (UNIJOS) actively welcomes strong IJMB candidates into 200 Level across nearly all faculties.',
    uniqueIntroJupeb:
      'Our Plateau study centre in Jos also delivers JUPEB registration and A-Level lectures, giving students across the Middle Belt a cool, distraction-free environment to earn high JUPEB points.',
    tipIjmb:
      'UNIJOS Medicine, Pharmacy, and Law Direct Entry demand high IJMB grades—make use of Jos’s serene study environment to drill past questions.',
    tipJupeb:
      'Verify UNIJOS Direct Entry guidelines for both IJMB and JUPEB depending on your faculty preference.',
    nearbySlugs: ['bauchi', 'kaduna', 'nasarawa', 'taraba'],
  },
  {
    slug: 'rivers',
    name: 'Rivers',
    stateFullName: 'Rivers State',
    capital: 'Port Harcourt',
    region: 'South-South',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Delta or Oko/Anambra for IJMB; Port Harcourt for JUPEB',
    desc: 'Nigeria’s oil & gas capital and home to UNIPORT and RSU',
    population: 'over 7.4 million residents',
    highlights: [
      'Port Harcourt JUPEB study centre serving Choba, GRA, Obio-Akpor & Eleme',
      'Strong alignment with UNIPORT & Rivers State University (RSU)',
      'High engineering, petroleum, medical & law Direct Entry demand',
    ],
    universities: [
      'University of Port Harcourt (UNIPORT)',
      'Rivers State University, Nkpolu-Oroworukwo (RSU)',
      'Ignatius Ajuru University of Education (IAUE)',
      'Madonna University / PAMO University of Medical Sciences',
    ],
    uniqueIntroIjmb:
      'Students in Port Harcourt, Obio-Akpor, and Bonny can apply online for IJMB Direct Entry (attending nearby Delta or Anambra centres) or register locally in Port Harcourt for JUPEB—both offering 200-level admission without UTME.',
    uniqueIntroJupeb:
      'UNIPORT and Rivers State University (RSU) have strong JUPEB acceptance rates, making our Port Harcourt JUPEB centre one of the most strategic options in the South-South for Engineering, Medicine, Law, and Management.',
    tipIjmb:
      'Engineering hopefuls from Rivers State should focus heavily on Maths, Physics, and Chemistry practicals.',
    tipJupeb:
      'UNIPORT Direct Entry into Petroleum Engineering, MBBS, and Law usually demands 12–15 JUPEB points—enroll early in Port Harcourt to cover the full syllabus.',
    nearbySlugs: ['bayelsa', 'imo', 'abia', 'akwa-ibom', 'delta'],
  },
  {
    slug: 'sokoto',
    name: 'Sokoto',
    stateFullName: 'Sokoto State',
    capital: 'Sokoto',
    region: 'North-West',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Abuja FCT for IJMB; Sokoto for JUPEB',
    desc: 'the Seat of the Caliphate and home to UDUSOK in North-West Nigeria',
    population: 'over 6.3 million residents',
    highlights: [
      'Sokoto JUPEB centre opening Direct Entry access in the far North-West',
      'Serves UDUSOK and Sokoto State University applicants',
      'Intensive tutorials in Sciences, Law, Arts & Social Sciences',
    ],
    universities: [
      'Usmanu Danfodiyo University, Sokoto (UDUSOK)',
      'Sokoto State University (SSU)',
    ],
    uniqueIntroIjmb:
      'UDUSOK Sokoto is well known for accepting IJMB results for Direct Entry admission. Candidates from Sokoto State can apply online for IJMB (via our Abuja hub) or study JUPEB directly in Sokoto.',
    uniqueIntroJupeb:
      'Our Sokoto JUPEB study centre enables students across Sokoto State to prepare locally for the 9-month JUPEB programme and apply for 200-level Direct Entry across Nigerian universities.',
    tipIjmb:
      'UDUSOK Medicine and Law Direct Entry candidates should aim for 12+ points alongside five verified O-Level credits.',
    tipJupeb:
      'Check both UDUSOK and your backup federal/private universities’ Direct Entry brochures when choosing JUPEB subjects.',
    nearbySlugs: ['kebbi', 'zamfara'],
  },
  {
    slug: 'taraba',
    name: 'Taraba',
    stateFullName: 'Taraba State',
    capital: 'Jalingo',
    region: 'North-East',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Jos (Plateau) for IJMB; Jalingo for JUPEB',
    desc: 'Nature’s Gift to the Nation in North-East Nigeria anchored by Jalingo & Wukari',
    population: 'over 3.6 million residents',
    highlights: [
      'Jalingo JUPEB centre supporting Jalingo, Wukari & Takum students',
      'Supports Direct Entry into Federal University Wukari & TSU Jalingo',
      'Nearby Jos IJMB link for Middle Belt/ABU-track candidates',
    ],
    universities: [
      'Federal University Wukari (FUW)',
      'Taraba State University, Jalingo (TSU)',
      'Kwararafa University, Wukari',
    ],
    uniqueIntroIjmb:
      'Candidates across Jalingo, Wukari, and Bali apply online for IJMB Direct Entry into FU Wukari, TSU Jalingo, UNIJOS, and ABU Zaria—attending lectures in nearby Jos or enrolling locally in Jalingo for JUPEB.',
    uniqueIntroJupeb:
      'JUPEB registration in Jalingo provides Taraba students with local 9-month A-Level tuition leading to 200-level university admission nationwide without rewriting UTME.',
    tipIjmb:
      'Wukari and Jalingo applicants targeting UNIJOS or FUW should match their 3 IJMB subjects strictly to the JAMB Direct Entry brochure.',
    tipJupeb:
      'Register early at our Jalingo JUPEB centre and review past A-Level practical questions consistently.',
    nearbySlugs: ['adamawa', 'benue', 'plateau', 'gombe', 'nasarawa'],
  },
  {
    slug: 'yobe',
    name: 'Yobe',
    stateFullName: 'Yobe State',
    capital: 'Damaturu',
    region: 'North-East',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Jos (Plateau) or Abuja FCT for IJMB; Damaturu for JUPEB',
    desc: 'an emerging North-East university state anchored by Damaturu & Gashua',
    population: 'over 3.6 million residents',
    highlights: [
      'Damaturu JUPEB centre serving Damaturu, Potiskum & Gashua',
      'Direct path to Yobe State University & Federal University Gashua',
      'Structured support for Science, Computing & Arts applicants',
    ],
    universities: [
      'Yobe State University, Damaturu (YSU)',
      'Federal University Gashua (FUGA)',
    ],
    uniqueIntroIjmb:
      'Students from Damaturu, Potiskum, and Gashua use IJMB to enter 200 Level in YSU, FUGA, UNIMAID, and ABU Zaria. Register online via our portal for Jos/Abuja IJMB hubs or join JUPEB locally in Damaturu.',
    uniqueIntroJupeb:
      'Our Damaturu JUPEB study centre opens accredited Direct Entry preparation locally in Yobe State so qualified O-Level holders can skip 100 Level.',
    tipIjmb:
      'Verify YSU and UNIMAID Direct Entry cut-offs for your target faculty and keep O-Level results uploaded cleanly.',
    tipJupeb:
      'Target consistent A/B grades across your three JUPEB courses in Damaturu to qualify for top federal and state institutions.',
    nearbySlugs: ['borno', 'jigawa', 'gombe', 'bauchi'],
  },
  {
    slug: 'zamfara',
    name: 'Zamfara',
    stateFullName: 'Zamfara State',
    capital: 'Gusau',
    region: 'North-West',
    hasDirectIjmbCentre: false,
    nearestIjmbHub: 'Abuja FCT for IJMB; Gusau for JUPEB',
    desc: 'a North-West university state anchored by Federal University Gusau',
    population: 'over 5.8 million residents',
    highlights: [
      'Gusau JUPEB study centre serving Gusau, Kaura Namoda & Talata Mafara',
      'Supports Direct Entry into Federal University Gusau & ZAMSU',
      'Focused Science, Education & Social Science exam coaching',
    ],
    universities: [
      'Federal University Gusau (FUGUS)',
      'Zamfara State University, Talata Mafara (ZAMSU)',
    ],
    uniqueIntroIjmb:
      'Candidates across Gusau and Talata Mafara regularly pursue IJMB Direct Entry into FUGUS, ZAMSU, UDUSOK, and ABU Zaria. Apply online via our portal (with IJMB centres in Abuja/Jos or local JUPEB classes in Gusau).',
    uniqueIntroJupeb:
      'JUPEB registration in Gusau gives Zamfara students direct local access to the nationally recognized JUPEB Direct Entry pathway for 200-level admission without UTME.',
    tipIjmb:
      'Keep your 5 O-Level credits verified early and target 10+ IJMB points for competitive Science and Education courses at FUGUS or ABU.',
    tipJupeb:
      'Take continuous mock examinations at the Gusau centre seriously—each grade step adds meaningful Direct Entry points.',
    nearbySlugs: ['sokoto', 'kebbi', 'katsina', 'niger', 'kaduna'],
  },
];

export const NIGERIA_STATES_BY_SLUG: Record<string, StateLocationInfo> = Object.fromEntries(
  NIGERIA_STATES.map((s) => [s.slug, s])
);

export const ALL_STATE_SLUGS: string[] = NIGERIA_STATES.map((s) => s.slug);

// Original 28 IJMB city/state route slugs preserved 100% intact
export const LEGACY_IJMB_CITY_SLUGS: string[] = [
  'lagos',
  'abuja',
  'ibadan',
  'ilorin',
  'port-harcourt',
  'benin',
  'kano',
  'kaduna',
  'jos',
  'enugu',
  'owerri',
  'aba',
  'uyo',
  'akure',
  'ado-ekiti',
  'abeokuta',
  'osogbo',
  'minna',
  'lokoja',
  'makurdi',
  'anambra',
  'awka',
  'onitsha',
  'asaba',
  'calabar',
  'warri',
  'sokoto',
  'zaria',
];

// Maps major legacy city slugs to their parent state slug for cross-linking IJMB <-> JUPEB pages
export const CITY_TO_STATE_SLUG: Record<string, string> = {
  ibadan: 'oyo',
  ilorin: 'kwara',
  'port-harcourt': 'rivers',
  benin: 'edo',
  jos: 'plateau',
  owerri: 'imo',
  aba: 'abia',
  uyo: 'akwa-ibom',
  akure: 'ondo',
  'ado-ekiti': 'ekiti',
  abeokuta: 'ogun',
  osogbo: 'osun',
  minna: 'niger',
  lokoja: 'kogi',
  makurdi: 'benue',
  awka: 'anambra',
  onitsha: 'anambra',
  asaba: 'delta',
  calabar: 'cross-river',
  warri: 'delta',
  zaria: 'kaduna',
};

// Union of all 37 states + 28 legacy city slugs (no duplicates)
export const ALL_IJMB_LOCATION_SLUGS: string[] = Array.from(
  new Set([...LEGACY_IJMB_CITY_SLUGS, ...ALL_STATE_SLUGS])
);

export function getStateSlugForLocation(locationSlug: string): string | undefined {
  const norm = locationSlug.toLowerCase();
  if (NIGERIA_STATES_BY_SLUG[norm]) return norm;
  return CITY_TO_STATE_SLUG[norm];
}
