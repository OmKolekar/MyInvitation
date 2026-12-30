import type { LocalizedText } from '../i18n/types.ts';

export interface CeremonyEvent {
  id: string;
  isMainCeremony?: boolean;
  title: LocalizedText;
  subtitle: LocalizedText;
  dateDisplay: LocalizedText;
  timeDisplay: LocalizedText;
  isoStart: string;
  isoEnd: string;
  dressCode: LocalizedText;
  venueName: LocalizedText;
  description: LocalizedText;
}

export interface FamilySide {
  parentsHeading: LocalizedText;
  grandparentsBlessing: LocalizedText;
  gotra: LocalizedText;
  ancestralSeat: LocalizedText;
  siblingsNote: LocalizedText;
}

export interface GalleryItem {
  id: string;
  imageSrc: string;
  alt: LocalizedText;
  caption: LocalizedText;
  width: number;
  height: number;
}

export interface CoordinatorContact {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  phone: string;
}

export interface InvitationData {
  clientSlug: string;
  occasionSlug: string;
  monogram: string;
  sacredInvocation: LocalizedText;
  eldersBlessing: LocalizedText;
  proclamationHeadline: LocalizedText;
  couple: {
    groomName: LocalizedText;
    groomTitle: LocalizedText;
    brideName: LocalizedText;
    brideTitle: LocalizedText;
  };
  muhuratIsoTimestamp: string;
  ceremonyTraditionLabel: LocalizedText;
  families: {
    bride: FamilySide;
    groom: FamilySide;
  };
  events: CeremonyEvent[];
  venue: {
    palaceName: LocalizedText;
    address: LocalizedText;
    mapUrl: string;
    parkingNotes: LocalizedText;
    hospitalityNotes: LocalizedText;
    travelNotes: LocalizedText;
  };
  sacredQuote: {
    shloka: string;
    meaning: LocalizedText;
    attribution: LocalizedText;
  };
  gallery: GalleryItem[];
  coordinators: CoordinatorContact[];
}

export const INVITATION_DATA: InvitationData = {
  clientSlug: 'royal-mewar',
  occasionSlug: 'udaipur-wedding',
  monogram: 'R & D',
  sacredInvocation: {
    mr: '॥ श्री गणेशाय नमः ॥  ॥ श्री कुलस्वामिनी तुळजाभवानी व श्री महालक्ष्मी अंबाबाई प्रसन्न ॥',
    hi: '॥ श्री गणेशाय नमः ॥  ॥ श्री कुलस्वामिनी तुलजाभवानी एवं श्री महालक्ष्मी अंबाबाई प्रसन्न ॥',
    en: 'Shree Ganeshaya Namah  •  With Blessings of Maa Tuljabhavani & Shree Mahalaxmi Ambabai'
  },
  eldersBlessing: {
    mr: 'कै. श्रीमंत उदयसिंहराजे भोसले व कै. सरदार रघुनाथराव देशमुख यांच्या पावन स्मृतींस विनम्र अभिवादन करून, तीर्थस्वरूप वडीलधाऱ्यांच्या शुभाशीर्वादाने मंगल परिणय सोहळा आयोजित केला आहे.',
    hi: 'स्वर्गीय श्रीमंत उदयसिंहराजे भोसले एवं स्वर्गीय सरदार रघुनाथराव देशमुख की पावन स्मृति को नमन करते हुए, बड़े-बुजुर्गों के आशीर्वाद से यह शुभ विवाह आयोजित है।',
    en: 'In loving memory of Late Shrimant Udaysinhraje Bhosale and Late Sardar Raghunathrao Deshmukh, and with the blessings of our revered elders.'
  },
  proclamationHeadline: {
    mr: 'सह्याद्रीच्या राजपरंपरेचा आणि पुण्याच्या सुसंस्कृत पेशवाई वैभवाचा शाही मंगल संगम',
    hi: 'सह्याद्रि की राजपरंपरा और पुणे के सुसंस्कृत पेशवाई वैभव का शाही मंगल संगम',
    en: 'A Royal Union of Sahyadri Maratha Heritage & Pune’s Peshwai Grace'
  },
  couple: {
    groomName: {
      mr: 'चि. राजवर्धनराजे',
      hi: 'चि. राजवर्धनराजे',
      en: 'Chiranjeev Rajvardhanraje'
    },
    groomTitle: {
      mr: 'सुपुत्र — श्रीमंत प्रतापराव व सौ. सुनंदादेवी भोसले (कोल्हापूर - सातारा)',
      hi: 'सुपुत्र — श्रीमंत प्रतापराव एवं सौ. सुनंदादेवी भोसले (कोल्हापुर - सातारा)',
      en: 'Son of Shrimant Prataprao & Sou. Sunandadevi Bhosale (Kolhapur – Satara)'
    },
    brideName: {
      mr: 'चि. सौ. का. देविकाराजे',
      hi: 'चि. सौ. कां. देविकाराजे',
      en: 'Chi. Sou. Ka. Devikaraje'
    },
    brideTitle: {
      mr: 'सुकन्या — सरदार माधवराव व सौ. वसुंधरादेवी देशमुख (पुणे)',
      hi: 'सुपुत्री — सरदार माधवराव एवं सौ. वसुंधरादेवी देशमुख (पुणे)',
      en: 'Daughter of Sardar Madhavrao & Sou. Vasundharadevi Deshmukh (Pune)'
    }
  },
  muhuratIsoTimestamp: '2027-02-21T11:45:00+05:30',
  ceremonyTraditionLabel: {
    mr: 'सीमांतपूजन, मंगलाष्टक व सप्तपदी विधी',
    hi: 'सीमांतपूजन, मंगलाष्टक एवं सप्तपदी विधि',
    en: 'Seemantpoojan, Mangalashtak & Sacred Saptapadi'
  },
  families: {
    bride: {
      parentsHeading: {
        mr: 'सरदार माधवराव देशमुख आणि सौ. वसुंधरादेवी देशमुख',
        hi: 'सरदार माधवराव देशमुख एवं सौ. वसुंधरादेवी देशमुख',
        en: 'Sardar Madhavrao Deshmukh & Sou. Vasundharadevi Deshmukh'
      },
      grandparentsBlessing: {
        mr: 'तीर्थस्वरूप आजी श्रीमती लक्ष्मीबाई देशमुख यांच्या शुभाशीर्वादाने',
        hi: 'पूज्या दादी श्रीमती लक्ष्मीबाई देशमुख के शुभ आशीर्वाद से',
        en: 'Blessed by Grandmother Smt. Laxmibai Deshmukh'
      },
      gotra: {
        mr: 'कश्यप गोत्र (ऋग्वेदी देशस्थ)',
        hi: 'कश्यप गोत्र (ऋग्वेदी देशस्थ)',
        en: 'Kashyap Gotra (Deshastha)'
      },
      ancestralSeat: {
        mr: 'डेक्कन जिमखाना, पुणे (मूळ वतन: वाई - सातारा)',
        hi: 'डेक्कन जिमखाना, पुणे (मूल स्थान: वाई - सातारा)',
        en: 'Deccan Gymkhana, Pune (Ancestral Seat: Wai, Satara)'
      },
      siblingsNote: {
        mr: 'निमंत्रक: चि. आदित्यराज देशमुख व समस्त देशमुख परिवार',
        hi: 'आमंत्रक: चि. आदित्यराज देशमुख एवं समस्त देशमुख परिवार',
        en: 'Hosts: Adityaraj Deshmukh & the entire Deshmukh Household'
      }
    },
    groom: {
      parentsHeading: {
        mr: 'श्रीमंत प्रतापराव भोसले आणि सौ. सुनंदादेवी भोसले',
        hi: 'श्रीमंत प्रतापराव भोसले एवं सौ. सुनंदादेवी भोसले',
        en: 'Shrimant Prataprao Bhosale & Sou. Sunandadevi Bhosale'
      },
      grandparentsBlessing: {
        mr: 'मातोश्री श्रीमती गायत्रीदेवी भोसले यांच्या मंगल आशीर्वादाने',
        hi: 'मातोश्री श्रीमती गायत्रीदेवी भोसले के मंगल आशीर्वाद से',
        en: 'Blessed by Matoshree Smt. Gayatridevi Bhosale'
      },
      gotra: {
        mr: 'कौशिक गोत्र (देवक: पंचपल्लव)',
        hi: 'कौशिक गोत्र (देवक: पंचपल्लव)',
        en: 'Kaushik Gotra (Devak: Panchapallav)'
      },
      ancestralSeat: {
        mr: 'भवानी मंडप राजवाडा परिसर, कोल्हापूर',
        hi: 'भवानी मंडप राजवाड़ा परिसर, कोल्हापुर',
        en: 'Bhavani Mandap Heritage Precinct, Kolhapur'
      },
      siblingsNote: {
        mr: 'निमंत्रक: श्रीमंत रणवीरराजे भोसले व समस्त भोसले परिवार',
        hi: 'आमंत्रक: श्रीमंत रणवीरराजे भोसले एवं समस्त भोसले परिवार',
        en: 'Hosts: Shrimant Ranveerraje Bhosale & the Bhosale Household'
      }
    }
  },
  events: [
    {
      id: 'haldi',
      title: {
        mr: 'हळद, देवकार्य व घाणा भरणे सोहळा',
        hi: 'हल्दी, देवकार्य एवं घाना भरने का मंगल उत्सव',
        en: 'Marathi Halad, Devkarya & Ghana Ritual'
      },
      subtitle: {
        mr: 'सनई-चौघड्यांचे मंगल सूर आणि आंब्याच्या पानांची तोरणे',
        hi: 'शहनाई-चौघड़े की मंगल धुन और आम के पत्तों का तोरण',
        en: 'Auspicious shehnai-chaughada & morning turmeric blessings'
      },
      dateDisplay: {
        mr: 'शुक्रवार, १९ फेब्रुवारी २०२७',
        hi: 'शुक्रवार, 19 फरवरी 2027',
        en: 'Friday, 19 February 2027'
      },
      timeDisplay: {
        mr: 'सकाळी १०:३० वाजता',
        hi: 'प्रातः 10:30 बजे',
        en: '10:30 AM IST'
      },
      isoStart: '2027-02-19T10:30:00+05:30',
      isoEnd: '2027-02-19T13:30:00+05:30',
      dressCode: {
        mr: 'पिवळे व केशरी पारंपारिक नऊवारी आणि कुर्ता-धोतर',
        hi: 'पीत एवं केसरिया पारंपरिक नऊवारी साड़ी और कुर्ता-धोती',
        en: 'Saffron & Haldi Yellow Nauvari / Kurta-Dhotar'
      },
      venueName: {
        mr: 'तुळशीबाग वाडा अंगण, शनिवार पेठ, पुणे',
        hi: 'तुलसीबाग वाड़ा प्रांगण, शनिवार पेठ, पुणे',
        en: 'Tulshibaug Wada Courtyard, Shaniwar Peth, Pune'
      },
      description: {
        mr: 'सुवासिनींच्या हस्ते घाणा भरणे, कुलदेवता देवकार्य, आंब्याच्या डहाळीने हळद लेपन आणि पारंपारिक ओव्या.',
        hi: 'सौभाग्यवती महिलाओं द्वारा घाना भरना, कुलदेवता देवकार्य, मंगल हल्दी और पारंपरिक लोकगीत।',
        en: 'Traditional Devkarya, Ghana ritual, mango-leaf turmeric blessings, and folk ovyas.'
      }
    },
    {
      id: 'mehendi',
      title: {
        mr: 'मेहंदी, सनई-सतार व नाट्यसंगीत संध्या',
        hi: 'मेहंदी, शहनाई-सितार एवं नाट्यसंगीत संध्या',
        en: 'Mehendi & Classical Natyasangeet Evening'
      },
      subtitle: {
        mr: 'हिरव्यागार प्रांगणात कलात्मक मेहंदी आणि अभंग-भावगीत मेजवानी',
        hi: 'हरे-भरे प्रांगण में कलात्मक मेहंदी और शास्त्रीय-अभंग संगीत',
        en: 'Courtyard henna artistry & Marathi classical-sitar recital'
      },
      dateDisplay: {
        mr: 'शनिवार, २० फेब्रुवारी २०२७',
        hi: 'शनिवार, 20 फरवरी 2027',
        en: 'Saturday, 20 February 2027'
      },
      timeDisplay: {
        mr: 'सायंकाळी ४:०० वाजता',
        hi: 'सायं 4:00 बजे',
        en: '4:00 PM IST'
      },
      isoStart: '2027-02-20T16:00:00+05:30',
      isoEnd: '2027-02-20T22:00:00+05:30',
      dressCode: {
        mr: 'पाचू हिरवा अथवा मोरपंखी पैठणी व पारंपारिक उपरणे',
        hi: 'पन्ना हरा अथवा मोरपंखी पैठणी और पारंपरिक उपरना',
        en: 'Emerald Green & Peacock Paithani / Heritage Wear'
      },
      venueName: {
        mr: 'पर्वती पायथा हेरिटेज लॉन्स, पुणे',
        hi: 'पर्वती तलहटी हेरिटेज लॉन्स, पुणे',
        en: 'Parvati Foothills Heritage Lawns, Pune'
      },
      description: {
        mr: 'पुण्याच्या सांस्कृतिक वैभवास साजेसा मेहंदी सोहळा, ढोलकी-लावणी आणि शास्त्रीय संगीत संध्या.',
        hi: 'पुणे की सांस्कृतिक परंपरा के अनुरूप मेहंदी उत्सव और शास्त्रीय संगीत संध्या।',
        en: 'Henna festivities accompanied by Pune classical vocalists, sitar, and festive folk.'
      }
    },
    {
      id: 'lagna-sohala',
      isMainCeremony: true,
      title: {
        mr: 'सीमांतपूजन, शाही वरात, मंगलाष्टके व सप्तपदी',
        hi: 'सीमांतपूजन, शाही बारात, मंगलाष्टक एवं सप्तपदी',
        en: 'Seemantpoojan, Royal Baraat, Mangalashtak & Saptapadi'
      },
      subtitle: {
        mr: 'अभिजित मुहूर्तावर पावन मराठमोळा परिणय सोहळा',
        hi: 'अभिजित मुहूर्त में पावन मराठा परिणय बंधन',
        en: 'Solemnization of vows during the auspicious Abhijit Muhurat'
      },
      dateDisplay: {
        mr: 'रविवार, २१ फेब्रुवारी २०२७',
        hi: 'रविवार, 21 फरवरी 2027',
        en: 'Sunday, 21 February 2027'
      },
      timeDisplay: {
        mr: 'सीमांतपूजन: सकाळी ९:३० | मुहूर्त: सकाळी ११:४५',
        hi: 'सीमांतपूजन: प्रातः 9:30 | मुहूर्त: प्रातः 11:45',
        en: 'Seemantpoojan 9:30 AM  •  Muhurat 11:45 AM IST'
      },
      isoStart: '2027-02-21T09:30:00+05:30',
      isoEnd: '2027-02-21T14:30:00+05:30',
      dressCode: {
        mr: 'येवला पैठणी, चंद्रकोर, पुणेरी फेटा व मराठमोळा शेला',
        hi: 'येवला पैठणी साड़ी, चंद्रकोर, पुणेरी साफा एवं जरी शाल',
        en: 'Yeola Paithani Silks, Puneri Pheta & Ceremonial Shela'
      },
      venueName: {
        mr: 'श्रीमंत सरदार वाडा, शनिवार पेठ, पुणे',
        hi: 'श्रीमंत सरदार वाड़ा, शनिवार पेठ, पुणे',
        en: 'Shrimant Sardar Wada, Shaniwar Peth, Pune'
      },
      description: {
        mr: 'तुतारी व ढोल-ताशांच्या गजरात वरात स्वागत, सीमांतपूजन, अंतरपाट, शुभमंगल मंगलाष्टके आणि अग्निसाक्षी सप्तपदी.',
        hi: 'तुतारी और ढोल-ताशा के गूंजते नाद में बारात स्वागत, सीमांतपूजन, अंतरपट मंगलाष्टक और सप्तपदी।',
        en: 'Tutari & dhol-tasha welcome, Seemantpoojan, sacred Antarpat Mangalashtak, and Saptapadi.'
      }
    },
    {
      id: 'reception',
      title: {
        mr: 'सत्कार सोहळा व शाही मराठमोळे स्नेहभोजन',
        hi: 'स्वागत समारोह एवं शाही मराठा प्रीतिभोज',
        en: 'Grand Reception & Royal Peshwai Banquet'
      },
      subtitle: {
        mr: 'नवदाम्पत्यास शुभाशीर्वाद आणि केळीच्या पानावरील अस्सल पंगत',
        hi: 'नवदम्पति को शुभाशीर्वाद एवं केले के पत्ते पर शाही पंगत',
        en: 'Blessings for the newlyweds & banana-leaf royal feast'
      },
      dateDisplay: {
        mr: 'रविवार, २१ फेब्रुवारी २०२७',
        hi: 'रविवार, 21 फरवरी 2027',
        en: 'Sunday, 21 February 2027'
      },
      timeDisplay: {
        mr: 'सायंकाळी ७:३० वाजता',
        hi: 'सायं 7:30 बजे',
        en: '7:30 PM IST'
      },
      isoStart: '2027-02-21T19:30:00+05:30',
      isoEnd: '2027-02-21T23:00:00+05:30',
      dressCode: {
        mr: 'मरून, सुवर्ण व अँटिक जरी पैठणी किंवा बंधगळा पेहराव',
        hi: 'मैरून, स्वर्ण एवं क्लासिक भारतीय राजसी परिधान',
        en: 'Velvet Maroon, Antique Gold & Regal Bandhgala'
      },
      venueName: {
        mr: 'राजदरबार प्रांगण, कोरेगाव पार्क, पुणे',
        hi: 'राजदरबार प्रांगण, कोरेगांव पार्क, पुणे',
        en: 'Rajdarbar Courtyard, Koregaon Park, Pune'
      },
      description: {
        mr: 'समई-दिव्यांच्या लखलखाटात केशर पुरणपोळी, आम्रखंड, मसालेभात आणि अस्सल कोल्हापुरी-पुणेरी पक्वान्नांची शाही पंगत.',
        hi: 'दीपों की आभा में केसर पूरणपोली, आम्रखंड, मसालेभात और पारंपरिक मराठी व्यंजनों की भव्य पंगत।',
        en: 'Sumptuous Marathi royal banquet featuring Kesar Puranpoli, Amrakhand, Masalebhat, and heritage delicacies.'
      }
    }
  ],
  venue: {
    palaceName: {
      mr: 'श्रीमंत सरदार वाडा व राजदरबार प्रांगण, पुणे',
      hi: 'श्रीमंत सरदार वाड़ा एवं राजदरबार प्रांगण, पुणे',
      en: 'Shrimant Sardar Wada & Rajdarbar Courtyard, Pune'
    },
    address: {
      mr: 'शनिवार वाडा परिसर, शनिवार पेठ, पुणे, महाराष्ट्र ४११०३०',
      hi: 'शनिवार वाड़ा परिसर, शनिवार पेठ, पुणे, महाराष्ट्र 411030',
      en: 'Near Shaniwar Wada, Shaniwar Peth, Pune, Maharashtra 411030'
    },
    mapUrl: 'https://maps.google.com/?q=Shaniwar+Wada+Pune+Maharashtra',
    parkingNotes: {
      mr: 'मुख्य महाद्वाराजवळ व्हॅले पार्किंग तसेच वयोवृद्ध अतिथींसाठी खास वाहन शटल सेवा उपलब्ध आहे.',
      hi: 'मुख्य महाद्वार के पास वैले पार्किंग और वरिष्ठ अतिथियों हेतु विशेष शटल सेवा उपलब्ध रहेगी।',
      en: 'Complimentary valet parking at the main Wada gate with dedicated buggy shuttles for elders.'
    },
    hospitalityNotes: {
      mr: 'बाहेरगावाहून येणाऱ्या सन्माननीय अतिथींची निवास व्यवस्था डेक्कन हेरिटेज विंग व कोरेगाव पार्क येथे करण्यात आली आहे.',
      hi: 'बाहर से पधारने वाले अतिथियों के ठहरने की व्यवस्था डेक्कन हेरिटेज विंग एवं कोरेगांव पार्क में की गई है।',
      en: 'Outstation guests are hosted in heritage suites at Deccan Heritage Wing & Koregaon Park.'
    },
    travelNotes: {
      mr: 'पुणे आंतरराष्ट्रीय विमानतळ (PNQ) व पुणे रेल्वे स्थानकावरून ३० मिनिटांच्या अंतरावर स्वागत वाहन सज्ज असेल.',
      hi: 'पुणे हवाई अड्डे (PNQ) और पुणे रेलवे स्टेशन से 30 मिनट की दूरी पर स्वागत वाहन उपलब्ध रहेगा।',
      en: 'Chauffeur transfers from Pune Airport (PNQ) and Pune Junction (30 mins) are coordinated by our hospitality desk.'
    }
  },
  sacredQuote: {
    shloka: '॥ तदेव लग्नं सुदिनं तदेव ताराबलं चंद्रबलं तदेव । शुभमंगल सावधान ॥',
    meaning: {
      mr: 'श्री गजाननाच्या आणि कुलस्वामिनीच्या कृपेने हा पावन लग्नमुहूर्त अखंड प्रेम, सुख-समृद्धी आणि मंगल सहजीवनाची नांदी ठरो.',
      hi: 'श्री गजानन और कुलस्वामिनी की कृपा से यह पावन लग्न मुहूर्त अखंड प्रेम, सुख-समृद्धि और मंगलमय सहजीवन का शुभारंभ हो।',
      en: 'By the grace of Shree Gajanan and Kuladevata, may this auspicious Muhurat usher in lifelong harmony, devotion, and prosperity.'
    },
    attribution: {
      mr: 'पारंपारिक मराठी मंगलाष्टक आशीर्वचन',
      hi: 'पारंपरिक मराठी मंगलाष्टक आशीर्वचन',
      en: 'Traditional Marathi Mangalashtak Benediction'
    }
  },
  gallery: [
    {
      id: 'couple-crest',
      imageSrc: '/assets/portrait-couple.svg',
      alt: {
        mr: 'राजवर्धनराजे आणि देविकाराजे यांचे शाही मराठा राजमुद्रा पोर्ट्रेट',
        hi: 'राजवर्धनराजे एवं देविकाराजे का शाही मराठा राजमुद्रा चित्र',
        en: 'Royal Maratha monogram crest of Rajvardhanraje and Devikaraje'
      },
      caption: {
        mr: 'सह्याद्री-पेशवाई शाही राजमुद्रा',
        hi: 'सह्याद्रि-पेशवाई शाही राजमुद्रा',
        en: 'Sahyadri–Peshwai Royal Crest'
      },
      width: 600,
      height: 760
    },
    {
      id: 'sardar-wada',
      imageSrc: '/assets/portrait-palace.svg',
      alt: {
        mr: 'पुण्यातील ऐतिहासिक श्रीमंत सरदार वाड्याचे सायंकाळचे दृश्य',
        hi: 'पुणे के ऐतिहासिक श्रीमंत सरदार वाड़ा का सायंकालीन दृश्य',
        en: 'Historic Shrimant Sardar Wada courtyard in Pune at twilight'
      },
      caption: {
        mr: 'श्रीमंत सरदार वाडा, पुणे',
        hi: 'श्रीमंत सरदार वाड़ा, पुणे',
        en: 'Shrimant Sardar Wada, Pune'
      },
      width: 600,
      height: 760
    },
    {
      id: 'sacred-mandap',
      imageSrc: '/assets/portrait-mandap.svg',
      alt: {
        mr: 'मंगलाष्टके आणि सप्तपदीसाठी सज्ज पवित्र मराठमोळा मंडप',
        hi: 'मंगलाष्टक एवं सप्तपदी हेतु सजा पवित्र मराठी मंडप',
        en: 'Sacred Maharashtrian Mandap prepared for Mangalashtak and Saptapadi'
      },
      caption: {
        mr: 'पवित्र सप्तपदी व बोहले मंडप',
        hi: 'पवित्र सप्तपदी एवं बोहले मंडप',
        en: 'Sacred Saptapadi & Bohale Mandap'
      },
      width: 600,
      height: 760
    }
  ],
  coordinators: [
    {
      id: 'coord-pune',
      name: {
        mr: 'श्री. आदित्यराज देशमुख',
        hi: 'श्री आदित्यराज देशमुख',
        en: 'Shri Adityaraj Deshmukh'
      },
      role: {
        mr: 'वधू पक्ष समन्वय (पुणे)',
        hi: 'वधू पक्ष समन्वयक (पुणे)',
        en: 'Bride Side Hospitality (Pune)'
      },
      phone: '+91 98220 11001'
    },
    {
      id: 'coord-kolhapur',
      name: {
        mr: 'श्रीमंत रणवीरराजे भोसले',
        hi: 'श्रीमंत रणवीरराजे भोसले',
        en: 'Shrimant Ranveerraje Bhosale'
      },
      role: {
        mr: 'वर पक्ष व प्रवास समन्वय (कोल्हापूर - पुणे)',
        hi: 'वर पक्ष एवं यात्रा समन्वयक (कोल्हापुर - पुणे)',
        en: 'Groom Side & Travel Desk (Kolhapur – Pune)'
      },
      phone: '+91 98290 22002'
    }
  ]
};
