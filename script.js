// =========================================================================
// BHARAT TOURISM EXPLORER - APPLICATION ENGINE
// Developed by Satish Pandey
// =========================================================================

// --- PRELOADED DESTINATIONS DATABASE ---
const defaultDestinations = [
    {
        id: "dest-tajmahal",
        name: "Taj Mahal",
        state: "Uttar Pradesh",
        district: "Agra",
        category: "Monument",
        description: "The Taj Mahal is an ivory-white marble mausoleum on the south bank of the Yamuna river in the Indian city of Agra. It was commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his favorite wife, Mumtaz Mahal. It is widely considered one of the seven wonders of the world and a supreme masterpiece of Indo-Islamic architecture.",
        photos: [
            "https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1585464231875-d9ef1f5ad396?q=80&w=800&auto=format&fit=crop"
        ],
        entryFee: 50,
        budget: 4500, // Transport, Hotel, Food
        rating: 4.9,
        distance: 230, // From New Delhi (in km)
        bestTime: "October to March",
        lat: "27.1751",
        lng: "78.0421",
        weather: "Sunny (22°C - 32°C)",
        popularity: "Very High (World Wonder)",
        isHiddenGem: false,
        
        // Category-specific details
        openingHours: "6:00 AM - 7:00 PM (Closed on Fridays)",
        history: "Commissioned in 1632 by Emperor Shah Jahan. Built over 20 years with 20,000+ artisans.",
        festivals: "Taj Mahotsav (February)",
        
        // Travel Info
        nearbyAttractions: "Agra Fort, Fatehpur Sikri, Mehtab Bagh",
        travelTips: "Buy tickets online to skip long queues. Early morning visits offer the best soft lighting and fewer crowds.",
        safetyTips: "Hire only government-registered guides. Beware of local touts selling fake replica stones.",
        
        // Hotels
        hotels: {
            budget: "Hotel Taj Resorts (₹1,500/night)",
            mid: "Jaypee Palace Hotel (₹4,500/night)",
            luxury: "The Oberoi Amarvilas (₹25,000/night)"
        }
    },
    {
        id: "dest-kedarnath",
        name: "Kedarnath Temple",
        state: "Uttarakhand",
        district: "Rudraprayag",
        category: "Temple",
        description: "Kedarnath Temple is a sacred Hindu temple dedicated to Shiva. Located on the Garhwal Himalayan range near the Mandakini river, Kedarnath is situated at an altitude of 3,583 meters (11,755 ft) amidst majestic snow-covered peaks. The temple is one of the four sacred Char Dham pilgrimage sites, accessible only via a challenging 16 km mountain trek.",
        photos: [
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1598091383021-15ddea10925d?q=80&w=800&auto=format&fit=crop"
        ],
        entryFee: 0,
        budget: 6500,
        rating: 4.9,
        distance: 450,
        bestTime: "May to June, September to October",
        lat: "30.7352",
        lng: "79.0669",
        weather: "Cold (-2°C to 12°C)",
        popularity: "Extremely High (Spiritual Peak)",
        isHiddenGem: false,
        
        // Temple Explorer details
        openingHours: "6:00 AM - 3:00 PM, 5:00 PM - 8:30 PM (Closed in Winters)",
        history: "Believed to be originally built by the Pandavas of Mahabharata. Adi Shankara reconstructed the current structure in the 8th century.",
        festivals: "Badri-Kedar Utsav (June), Shravani Annakoot",
        
        // Trekking details
        difficulty: "Difficult / Strenuous",
        altitude: "3,583 m (11,755 ft)",
        fitness: "High cardiovascular endurance needed. Mandatory medical check-ups at base.",
        season: "Summer (May-June) & Autumn (Sep-Oct)",
        guideAvailability: "Guides and Ponies available at Sonprayag base",
        
        // Travel Info
        nearbyAttractions: "Bhairav Temple, Vasuki Tal, Gaurikund",
        travelTips: "Carry warm thermals, rain ponchos, and high-traction trekking boots. Pre-register for Char Dham Yatra online.",
        safetyTips: "Take frequent acclimatization breaks. If suffering from altitude sickness, report immediately to local medical posts.",
        
        hotels: {
            budget: "GMVN Tourist Bungalow (₹800/night)",
            mid: "Hotel Kedar River Retreat (₹3,000/night)",
            luxury: "Kedarnath Luxury Swiss Camps (₹7,500/night)"
        }
    },
    {
        id: "dest-vaishnodevi",
        name: "Vaishno Devi Temple",
        state: "Jammu & Kashmir",
        district: "Reasi",
        category: "Temple",
        description: "Vaishno Devi is a holy cave temple dedicated to the Hindu Mother Goddess Vaishno Devi. Nestled in the Trikuta Mountains at an altitude of 1,560 meters (5,200 ft), this shrine attracts millions of devotees annually. The pilgrimage involves a 12 km trek from the base town of Katra, which can be done on foot, pony, or battery-operated carts.",
        photos: [
            "https://images.unsplash.com/photo-1626014903708-333e61448888?q=80&w=800&auto=format&fit=crop"
        ],
        entryFee: 0,
        budget: 5000,
        rating: 4.8,
        distance: 650,
        bestTime: "Year-round (March to October preferred)",
        lat: "33.0301",
        lng: "74.9490",
        weather: "Cool (8°C - 20°C)",
        popularity: "Very High",
        isHiddenGem: false,
        
        openingHours: "Open 24 Hours",
        history: "A centuries-old natural cave sanctuary where the Goddess is worshipped in the form of three natural rock formations (Pindies).",
        festivals: "Navratri Melas (March & October)",
        
        difficulty: "Moderate",
        altitude: "1,560 m (5,200 ft)",
        fitness: "Moderate fitness. Paths are fully paved and well-lit with shelter sheds.",
        season: "Year-Round",
        guideAvailability: "Ponies, Porters, and Helipad services available at Katra",
        
        nearbyAttractions: "Bhairon Ghati, Ardhkuwari Cave, Banganga",
        travelTips: "Collect your mandatory Yatra Parcha slip before trekking. Carry lightweight jackets for evening walks.",
        safetyTips: "Stick to the main paved path. Avoid short-cuts through steep steps to save joints.",
        
        hotels: {
            budget: "Shrine Board Dormitories (₹200/night)",
            mid: "Hotel Rama Trident Katra (₹2,500/night)",
            luxury: "The White Hotels Katra (₹6,000/night)"
        }
    },
    {
        id: "dest-goabeaches",
        name: "Goa Beaches",
        state: "Goa",
        district: "North & South Goa",
        category: "Beach",
        description: "Goa is India's pocket-sized paradise, famous for its golden sand beaches, vibrant nightlife, 17th-century Portuguese cathedrals, and lush spice plantations. From water sports like parasailing and jet-skiing at Baga Beach, to pristine sunset views at Palolem Beach, Goa is a perfect blend of adventure and tropical relaxation.",
        photos: [
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=800&auto=format&fit=crop"
        ],
        entryFee: 0,
        budget: 9000,
        rating: 4.7,
        distance: 1900,
        bestTime: "November to February",
        lat: "15.2993",
        lng: "74.1240",
        weather: "Warm Coastal (24°C - 32°C)",
        popularity: "High (Adventure & Party)",
        isHiddenGem: false,
        
        openingHours: "Public Access (24 Hours)",
        history: "A former Portuguese colony annexed by India in 1961, exhibiting a highly unique Luso-Indian hybrid culture.",
        festivals: "Goa Carnival (February), Sunburn Festival (December)",
        
        nearbyAttractions: "Dudhsagar Waterfalls, Aguada Fort, Basilica of Bom Jesus",
        travelTips: "Rent a scooter at just ₹400/day for cheap commuting. Try local Konkani fish curry at shacks.",
        safetyTips: "Do not swim past safety flags. Strictly avoid driving scooters under the influence of alcohol.",
        
        hotels: {
            budget: "Zostel Hostel Goa (₹800/night)",
            mid: "Lemon Tree Amarante Beach Resort (₹5,000/night)",
            luxury: "Taj Exotica Resort & Spa Goa (₹18,000/night)"
        }
    },
    {
        id: "dest-valleyofflowers",
        name: "Valley of Flowers",
        state: "Uttarakhand",
        district: "Chamoli",
        category: "Hidden Gem",
        description: "The Valley of Flowers is a spectacular high-altitude UNESCO World Heritage site situated in the Western Himalayas. Renowned for its meadows of endemic alpine flowers and outstanding natural beauty, this floral paradise is home to rare animals including the Asiatic black bear, snow leopard, and blue sheep. It is accessible only via a scenic 13 km mountain trek starting from Govindghat.",
        photos: [
            "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=800&auto=format&fit=crop"
        ],
        entryFee: 150,
        budget: 5800,
        rating: 4.9,
        distance: 510,
        bestTime: "July to September (Monsoon Bloom)",
        lat: "30.7280",
        lng: "79.6053",
        weather: "Cool Monsoon (10°C - 17°C)",
        popularity: "Moderate",
        isHiddenGem: true,
        
        openingHours: "7:00 AM - 5:00 PM (Last entry at 2:00 PM)",
        history: "Accidentally discovered in 1931 by British mountaineer Frank S. Smythe, who got lost while returning from a Kamet expedition.",
        festivals: "Nanda Devi Raj Jat Yatra (Decadal)",
        
        difficulty: "Moderate",
        altitude: "3,658 m (12,000 ft)",
        fitness: "Good knees and stamina needed. Path has steep rock stairs and stream crossings.",
        season: "Monsoon Months (July to mid-September)",
        guideAvailability: "Local certified naturalists available at Ghangaria base",
        
        nearbyAttractions: "Hemkund Sahib Gurudwara, Badrinath Temple",
        travelTips: "Start trekking from Ghangaria early at 6 AM. It is a plastic-free zone, so avoid littering.",
        safetyTips: "Valley closes at 5 PM. Night camping is strictly prohibited to protect local wildlife.",
        
        hotels: {
            budget: "Ghangaria Dorms (₹600/night)",
            mid: "Hotel Kuber Annex Ghangaria (₹3,000/night)",
            luxury: "Char Dham Camp Joshimath (₹8,000/night)"
        }
    },
    {
        id: "dest-manali",
        name: "Manali Trek",
        state: "Himachal Pradesh",
        district: "Kullu",
        category: "Trek",
        description: "Manali is a high-altitude Himalayan resort town in Himachal Pradesh, serving as the gateway to adventure treks like Solang Valley, Hampta Pass, and Beas Kund. Surrounded by pine forests and towering peaks, Manali offers excellent snow skiing, paragliding, river rafting, and camping opportunities for mountain enthusiasts.",
        photos: [
            "https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=800&auto=format&fit=crop"
        ],
        entryFee: 0,
        budget: 7000,
        rating: 4.7,
        distance: 535,
        bestTime: "October to June",
        lat: "32.2396",
        lng: "77.1887",
        weather: "Cold Snow (0°C - 15°C)",
        popularity: "High (Adventure Trek)",
        isHiddenGem: false,
        
        openingHours: "Public Access (24 Hours)",
        history: "Named after the sage Manu, who is believed to have stepped off his ark in Manali to recreate human life after a great flood.",
        festivals: "Winter Carnival Manali (January)",
        
        difficulty: "Easy to Moderate",
        altitude: "2,050 m (6,725 ft)",
        fitness: "Basic fitness for valley walks. High stamina needed for Hampta Pass.",
        season: "Summer & Winter",
        guideAvailability: "Vast mountaineering agencies available in Old Manali",
        
        nearbyAttractions: "Hadimba Temple, Solang Valley, Rohtang Pass",
        travelTips: "Book paragliding and adventure guides only from licensed local Himachali operators.",
        safetyTips: "Check real-time weather reports and landslide alerts before crossing high-altitude passes like Rohtang.",
        
        hotels: {
            budget: "The Madpackers Manali (₹600/night)",
            mid: "Solang Valley Resort (₹4,500/night)",
            luxury: "Span Resort & Spa (₹16,000/night)"
        }
    },
    {
        id: "dest-hampi",
        name: "Hampi Ruins",
        state: "Karnataka",
        district: "Vijayanagara",
        category: "Monument",
        description: "Hampi is a UNESCO World Heritage Site situated in east-central Karnataka. It was the capital of the historically wealthy Vijayanagara Empire in the 14th century. Surrounded by a surreal boulder-strewn landscape and the Tungabhadra River, Hampi is an open-air museum boasting 1,600+ surviving monuments, monolithic statues, and intricately carved temples.",
        photos: [
            "https://images.unsplash.com/photo-1600100397990-a4b3d702330a?q=80&w=800&auto=format&fit=crop"
        ],
        entryFee: 40,
        budget: 4800,
        rating: 4.8,
        distance: 1800,
        bestTime: "October to February",
        lat: "15.3350",
        lng: "76.4600",
        weather: "Dry Warm (22°C - 35°C)",
        popularity: "High (UNESCO Heritage)",
        isHiddenGem: false,
        
        openingHours: "8:30 AM - 5:30 PM",
        history: "Flourished in the 14th century. Described by travelers as one of the largest and most prosperous cities in the medieval world before being sacked in 1565.",
        festivals: "Hampi Utsav (November)",
        
        nearbyAttractions: "Virupaksha Temple, Stone Chariot, Lotus Mahal",
        travelTips: "Rent a bicycle to explore the vast ruins easily. Catch a beautiful sunset from Hemakuta Hill.",
        safetyTips: "Carry plenty of water and wear wide-brimmed hats; there is minimal shade among the ruins.",
        
        hotels: {
            budget: "Hampi Banana Guest House (₹1,200/night)",
            mid: "Heritage Resort Hampi (₹4,500/night)",
            luxury: "Evolve Back Kamlapur Palace (₹24,000/night)"
        }
    },
    {
        id: "dest-ajanta",
        name: "Ajanta Caves",
        state: "Maharashtra",
        district: "Aurangabad",
        category: "Monument",
        description: "Ajanta Caves are a series of 30 rock-cut Buddhist cave monuments dating from the 2nd century BCE to about 480 CE. Nestled in a scenic U-shaped ravine, these caves contain some of the finest masterpieces of ancient Indian art, particularly detailed frescoes showing the Jataka tales and past lives of the Buddha.",
        photos: [
            "https://images.unsplash.com/photo-1590050752117-238cb061295a?q=80&w=800&auto=format&fit=crop"
        ],
        entryFee: 40,
        budget: 5200,
        rating: 4.7,
        distance: 1200,
        bestTime: "June to March (Monsoon makes canyon spectacular)",
        lat: "20.5519",
        lng: "75.7031",
        weather: "Humid Warm (20°C - 32°C)",
        popularity: "High",
        isHiddenGem: false,
        
        openingHours: "9:00 AM - 5:00 PM (Closed on Mondays)",
        history: "Carved out of a basalt cliff. They were abandoned around 480 CE and lay forgotten under thick jungle until discovered in 1819 by a British officer, John Smith.",
        festivals: "Ajanta Ellora Festival (October)",
        
        nearbyAttractions: "Ellora Caves, Kailash Temple, Bibi Ka Maqbara",
        travelTips: "Flash photography is strictly prohibited inside the dark caves to prevent decay of the ancient frescoes.",
        safetyTips: "Watch out for steep rock stairs inside and outside cave pathways.",
        
        hotels: {
            budget: "MTDC Ajanta Resort (₹1,500/night)",
            mid: "Hotel Windsor Aurangabad (₹3,000/night)",
            luxury: "Welcomhotel by ITC Aurangabad (₹7,500/night)"
        }
    },
    {
        id: "dest-munnar",
        name: "Munnar Tea Gardens",
        state: "Kerala",
        district: "Idukki",
        category: "Hill Station",
        description: "Munnar is a gorgeous hill station situated in the Western Ghats of Kerala. Blessed with rolling hills covered in lush emerald green tea plantations, misty valleys, and cascading waterfalls, Munnar is a nature lover's sanctuary, featuring Eravikulam National Park—home to the endangered Nilgiri Tahr.",
        photos: [
            "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=800&auto=format&fit=crop"
        ],
        entryFee: 0,
        budget: 6800,
        rating: 4.8,
        distance: 2500,
        bestTime: "September to May",
        lat: "10.0889",
        lng: "77.0595",
        weather: "Cool Foggy (15°C - 25°C)",
        popularity: "High",
        isHiddenGem: false,
        
        openingHours: "Public Access (24 Hours)",
        history: "Developed by British tea planters in the late 19th century, Munnar boasts some of the world's highest tea cultivation plots.",
        festivals: "Neelakurinji Bloom (once in 12 years)",
        
        nearbyAttractions: "Anamudi Peak, Mattupetty Dam, Lakkam Waterfalls",
        travelTips: "Visit the Tata Tea Museum to learn the art of orthodox leaf processing. Try freshly plucked cardamom tea.",
        safetyTips: "Drive slowly along mountain curves during early morning hours due to heavy fog blankets.",
        
        hotels: {
            budget: "Munnar Youth Hostel (₹500/night)",
            mid: "Tall Trees Resort Munnar (₹4,800/night)",
            luxury: "Fragrant Nature Munnar (₹12,000/night)"
        }
    },
    {
        id: "dest-ziro",
        name: "Ziro Valley",
        state: "Arunachal Pradesh",
        district: "Lower Subansiri",
        category: "Hidden Gem",
        description: "Ziro Valley is a breathtaking valley tucked in the misty foothills of Arunachal Pradesh. Home to the unique, hospitable Apatani tribe, Ziro is characterized by lush pine-covered hills, terraced rice paddies, and a rich, sustainable agrarian culture. The valley gained worldwide fame for its outdoor indie Ziro Music Festival.",
        photos: [
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop"
        ],
        entryFee: 0,
        budget: 8500,
        rating: 4.8,
        distance: 2100,
        bestTime: "March to October (Ziro Music Festival in September)",
        lat: "27.6333",
        lng: "93.8333",
        weather: "Foggy Cool (12°C - 22°C)",
        popularity: "Moderate (Offbeat / Cult)",
        isHiddenGem: true,
        
        openingHours: "Public Access (24 Hours)",
        history: "Maintained for centuries by the Apatanis, whose unique wet rice-fish agricultural practices are currently nominated for UNESCO status.",
        festivals: "Ziro Festival of Music (September), Myoko Festival (March)",
        
        nearbyAttractions: "Talie Wildlife Sanctuary, Tarin Fish Farm",
        travelTips: "An Inner Line Permit (ILP) is legally required for Indian citizens entering Arunachal Pradesh. Secure it online beforehand.",
        safetyTips: "Local cellular connectivity can be weak. Download offline navigation maps and bring extra paper cash.",
        
        hotels: {
            budget: "Ziro homestay Apatani (₹1,000/night)",
            mid: "Hotel Blue Pine Ziro (₹3,000/night)",
            luxury: "Ziro Valley Resort Camps (₹6,500/night)"
        }
    },
    {
        id: "dest-goldentemple",
        name: "Golden Temple",
        state: "Punjab",
        district: "Amritsar",
        category: "Temple",
        description: "The Harmandir Sahib, colloquially known as the Golden Temple, is the preeminent spiritual shrine of Sikhism. Crafted from copper and gold foil and surrounded by an expansive sacred pool (Sarovar), the temple is a beautiful testament to human brotherhood and equality. Its Guru ka Langar serves free nutritious hot meals to 100,000+ visitors every single day, regardless of caste or creed.",
        photos: [
            "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?q=80&w=800&auto=format&fit=crop"
        ],
        entryFee: 0,
        budget: 3500,
        rating: 4.9,
        distance: 450,
        bestTime: "October to March",
        lat: "31.6200",
        lng: "74.8765",
        weather: "Sunny Cool (12°C - 28°C)",
        popularity: "Very High",
        isHiddenGem: false,
        
        openingHours: "Open 24 Hours",
        history: "Founded in 1577 by Guru Ram Das, the fourth Sikh Guru. The temple dome was covered in gold foil by Maharaja Ranjit Singh in 1830.",
        festivals: "Vaisakhi, Bandi Chhor Divas (Diwali)",
        
        nearbyAttractions: "Jallianwala Bagh, Wagah Border Ceremony",
        travelTips: "Wash your hands and feet at the entrance pools, cover your head with a scarf (provided free), and walk clockwise around the Sarovar.",
        safetyTips: "Keep your leather goods, shoes, and cigarettes outside the premises. Respect local spiritual guidelines.",
        
        hotels: {
            budget: "Golden Temple Sarai Rooms (Free / Donation)",
            mid: "Hotel Golden Tulip Amritsar (₹3,500/night)",
            luxury: "Taj Swarna Amritsar (₹8,000/night)"
        }
    },
    {
        id: "dest-jaisalmer",
        name: "Jaisalmer Fort",
        state: "Rajasthan",
        district: "Jaisalmer",
        category: "Monument",
        description: "Rising like a massive sandcastle from the Thar Desert, the Jaisalmer Fort is a breathtaking medieval hill fort made of yellow sandstone. Known as the 'Sonal Quila' (Golden Fort), it is one of the very few living forts in the world, with a quarter of the city's population still residing inside its colossal historic bastions, temple shrines, and Havelis.",
        photos: [
            "https://images.unsplash.com/photo-1596422846543-75c6fc18a593?q=80&w=800&auto=format&fit=crop"
        ],
        entryFee: 50,
        budget: 5500,
        rating: 4.8,
        distance: 800,
        bestTime: "November to February",
        lat: "26.9116",
        lng: "70.9130",
        weather: "Dry Cool Night (12°C - 30°C)",
        popularity: "High",
        isHiddenGem: false,
        
        openingHours: "9:00 AM - 6:00 PM",
        history: "Built in 1156 AD by the Rajput ruler Rawal Jaisal, serving as a critical trading post on the Silk Road caravans.",
        festivals: "Desert Festival Jaisalmer (February)",
        
        nearbyAttractions: "Sam Sand Dunes, Patwon Ki Haveli, Gadisar Lake",
        travelTips: "Stay in a traditional desert camp and experience Rajasthani folk dancing and camel safaris under the stars.",
        safetyTips: "Drink only bottled mineral water. Apply plenty of sunscreen during morning excursions.",
        
        hotels: {
            budget: "Jaisalmer Desert Hostel (₹500/night)",
            mid: "Fort Rajwada Jaisalmer (₹4,500/night)",
            luxury: "Suryagarh Jaisalmer (₹15,000/night)"
        }
    }
];

// --- EMERGENCY TELEPHONE INDEX (STATE WISE) ---
const stateEmergencies = {
    "Uttarakhand": { hospital: "AIIMS Rishikesh (0135-2462927)", police: "112 / Rudraprayag Police (01364-233202)", helpline: "1364 (Char Dham Helpline)" },
    "Uttar Pradesh": { hospital: "District Hospital Agra (0562-2460249)", police: "112 / Agra City (0562-2260226)", helpline: "1860-180-1364" },
    "Jammu & Kashmir": { hospital: "Katra Community Center (01991-232044)", police: "100 / Katra Station (01991-232022)", helpline: "01991-234053 (Shrine Board)" },
    "Goa": { hospital: "Goa Medical College Bambolim (0832-2458700)", police: "100 / Calangute Police (0832-2278284)", helpline: "1363 (Tourist Info)" },
    "Himachal Pradesh": { hospital: "Lady Willingdon Hospital Manali (01902-252379)", police: "112 / Manali Police (01902-252326)", helpline: "01902-253531" },
    "Karnataka": { hospital: "Hampi Community Health Center (08394-241259)", police: "112 / Hospet Police (08394-222433)", helpline: "104 (Karnataka Health)" },
    "Maharashtra": { hospital: "Aurangabad Govt Hospital (0240-2402412)", police: "112 / Aurangabad Rural (0240-2380533)", helpline: "1912 (Tourist Desk)" },
    "Kerala": { hospital: "Tata General Hospital Munnar (04865-230270)", police: "112 / Munnar Police (04865-230321)", helpline: "1800-425-4747" },
    "Arunachal Pradesh": { hospital: "Ziro General Hospital (03788-224250)", police: "100 / Ziro Police (03788-224222)", helpline: "0360-2212571" },
    "Punjab": { hospital: "Amritsar Civil Hospital (0183-2213031)", police: "112 / Amritsar City (0183-2225054)", helpline: "181 (Punjab Police Help)" }
};

// --- APP STATE INITIALIZATION ---
let destinations = [];
let wishlist = [];
let reviews = [];
let stories = [];
let currentTab = 'home';
let userPoints = 100;
let comparedDestinations = []; // IDs of compared places (max 3)

// --- BOOTSTRAP APPLICATION ---
window.onload = function () {
    // 1. Check local storage for existing database
    const localDests = localStorage.getItem('bt_destinations');
    if (localDests) {
        destinations = JSON.parse(localDests);
    } else {
        destinations = [...defaultDestinations];
        localStorage.setItem('bt_destinations', JSON.stringify(destinations));
    }

    // 2. Load Wishlist
    const localWish = localStorage.getItem('bt_wishlist');
    if (localWish) {
        wishlist = JSON.parse(localWish);
    }

    // 3. Load Stories
    const localStories = localStorage.getItem('bt_stories');
    if (localStories) {
        stories = JSON.parse(localStories);
    } else {
        stories = [
            {
                username: "Satish Pandey",
                title: "Valley of Flowers Monsoon Magic",
                desc: "I trekked to the Valley of Flowers in late July. The entire alpine basin was literally blanketed in vibrant pink and purple orchids. The trek is challenging but highly rewarding. Stayed at GMVN Ghangaria, which had basic but clean bedding. Local guides helped identify rare orchid species. Acclimatization is key!",
                photo: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop",
                date: "2026-05-30"
            },
            {
                username: "Priyanjali Sen",
                title: "Sunrise at Taj Mahal",
                desc: "Purchased tickets online for ₹50 at midnight. Entered precisely at 5:50 AM as the East Gate opened. Standing before the pristine white marble during sunrise is a soul-stirring sight. Early morning is also cold and quiet, allowing you to walk slowly without tourists crowding your frame.",
                photo: "https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=600&auto=format&fit=crop",
                date: "2026-06-01"
            }
        ];
        localStorage.setItem('bt_stories', JSON.stringify(stories));
    }

    // 4. Load Reviews
    const localReviews = localStorage.getItem('bt_reviews');
    if (localReviews) {
        reviews = JSON.parse(localReviews);
    } else {
        reviews = [
            { id: "rev-1", destId: "dest-tajmahal", username: "Amit Sharma", rating: 5, comment: "Exquisite visual symmetry. Extremely clean grounds. Highly recommend early mornings!" },
            { id: "rev-2", destId: "dest-tajmahal", username: "Jessica M.", rating: 4, comment: "Absolutely breathtaking. Buy tickets online beforehand. Touts inside are persistent." },
            { id: "rev-3", destId: "dest-kedarnath", username: "Rohan Verma", rating: 5, comment: "The 16km trek is tough but the divine energy of the temple is beyond words." },
            { id: "rev-4", destId: "dest-valleyofflowers", username: "Nisha Patel", rating: 5, comment: "An absolute floral paradise! Best monsoon experience." }
        ];
        localStorage.setItem('bt_reviews', JSON.stringify(reviews));
    }

    // 5. Load points
    const localPoints = localStorage.getItem('bt_points');
    if (localPoints) {
        userPoints = parseInt(localPoints);
    }

    // 6. Draw elements
    renderHomeView();
    renderDestinationsView();
    renderTempleView();
    renderTrekkingView();
    renderCommunityView();
    renderAdminView();
    populateSelectDropdowns();
    updateGamificationPanel();
    syncTheme();
    cycleHeroBackground();
};

// =========================================================================
// THEME & ROUTING ENGINE
// =========================================================================
function toggleTheme() {
    const doc = document.documentElement;
    const currentTheme = doc.getAttribute('data-theme');
    const targetTheme = currentTheme === 'light' ? 'dark' : 'light';
    doc.setAttribute('data-theme', targetTheme);
    localStorage.setItem('bt_theme', targetTheme);
    
    // Toggle button emoji
    const btn = document.getElementById('theme-btn');
    btn.innerHTML = targetTheme === 'light' ? '🌙' : '☀️';
}

function syncTheme() {
    const savedTheme = localStorage.getItem('bt_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    document.getElementById('theme-btn').innerHTML = savedTheme === 'light' ? '🌙' : '☀️';
}

function toggleMobileMenu() {
    const menu = document.getElementById('nav-links');
    menu.classList.toggle('mobile-active');
}

function switchTab(tabName) {
    currentTab = tabName;
    
    // Hide all tab views
    const views = document.querySelectorAll('.tab-view');
    views.forEach(v => v.classList.remove('active-view'));
    
    // Show selected view
    const targetView = document.getElementById(`view-${tabName}`);
    if (targetView) {
        targetView.classList.add('active-view');
    }
    
    // Update active nav link
    const links = document.querySelectorAll('.nav-item-link');
    links.forEach(l => {
        l.classList.remove('active');
        if (l.getAttribute('href') === `#${tabName}`) {
            l.classList.add('active');
        }
    });

    // Close mobile menu if open
    document.getElementById('nav-links').classList.remove('mobile-active');
    
    // Acclimate scroll position
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Hero background auto-fade carousel
function cycleHeroBackground() {
    let activeIndex = 0;
    const slides = document.querySelectorAll('#hero-carousel .hero-bg-slide');
    if (slides.length === 0) return;
    
    setInterval(() => {
        slides[activeIndex].classList.remove('active-slide');
        activeIndex = (activeIndex + 1) % slides.length;
        slides[activeIndex].classList.add('active-slide');
    }, 5000);
}

// =========================================================================
// DATA INJECTION MODULES
// =========================================================================

// Dropdown loaders
function populateSelectDropdowns() {
    const stateFilter = document.getElementById('filter-state');
    const plannerState = document.getElementById('ai-state');
    const plannerDest = document.getElementById('route-dest');
    const seoDest = document.getElementById('seo-select-dest');
    
    // Gather unique states
    const statesSet = new Set(destinations.map(d => d.state));
    
    // Clear and build State filters
    if (stateFilter) {
        stateFilter.innerHTML = '<option value="">All States</option>';
        [...statesSet].sort().forEach(s => {
            stateFilter.innerHTML += `<option value="${s}">${s}</option>`;
        });
    }

    if (plannerState) {
        plannerState.innerHTML = '';
        [...statesSet].sort().forEach(s => {
            plannerState.innerHTML += `<option value="${s}">${s}</option>`;
        });
    }
    
    // Clear and build Target destinations
    if (plannerDest) {
        plannerDest.innerHTML = '';
        destinations.sort((a,b)=>a.name.localeCompare(b.name)).forEach(d => {
            plannerDest.innerHTML += `<option value="${d.id}">${d.name} (${d.state})</option>`;
        });
    }

    if (seoDest) {
        seoDest.innerHTML = '<option value="">-- Pick Destination --</option>';
        destinations.sort((a,b)=>a.name.localeCompare(b.name)).forEach(d => {
            seoDest.innerHTML += `<option value="${d.id}">${d.name}</option>`;
        });
    }
}

// Quick Search
function handleHomeSearch(e) {
    if (e.key === 'Enter') {
        triggerMainSearch();
    }
}

function fillSearch(val) {
    const inp = document.getElementById('main-search-input');
    if (inp) {
        inp.value = val;
        triggerMainSearch();
    }
}

function triggerMainSearch() {
    const query = document.getElementById('main-search-input').value.trim();
    if (!query) return;
    
    // Direct routing to destinations tab
    switchTab('destinations');
    
    const searchFilter = document.getElementById('filter-search');
    if (searchFilter) {
        searchFilter.value = query;
        applyFilters();
    }
}

// Category lists builder
function renderHomeView() {
    const catGrid = document.getElementById('home-categories-grid');
    if (!catGrid) return;
    
    const categoriesList = [
        { name: "Temples", code: "Temple", icon: "🕌", desc: "Spiritual retreats" },
        { name: "Trekking Trails", code: "Trek", icon: "🧗", desc: "Mountain ridges" },
        { name: "Hill Stations", code: "Hill Station", icon: "🏔️", desc: "Misty pine cliffs" },
        { name: "Historical Sites", code: "Monument", icon: "👑", desc: "Forts and legacy" },
        { name: "Beaches", code: "Beach", icon: "🏖️", desc: "Sandy coastlines" },
        { name: "Wildlife Parks", code: "National Park", icon: "🐅", desc: "Jungles & reserves" }
    ];

    catGrid.innerHTML = '';
    categoriesList.forEach(c => {
        // Count destinations
        const cnt = destinations.filter(d => d.category === c.code || (c.code === 'Trek' && d.difficulty)).length;
        
        catGrid.innerHTML += `
            <div class="category-card glass-panel glass-panel-hover" onclick="filterByCategory('${c.code}')">
                <div class="category-icon-wrap flex-center">${c.icon}</div>
                <h3>${c.name}</h3>
                <span>${cnt} Destinations</span>
            </div>
        `;
    });

    // Populate Featured
    const featuredGrid = document.getElementById('featured-destinations-grid');
    if (featuredGrid) {
        featuredGrid.innerHTML = '';
        destinations.filter(d => !d.isHiddenGem).slice(0, 3).forEach(d => {
            featuredGrid.innerHTML += buildDestinationCard(d);
        });
    }

    // Populate Hidden Gems
    const gemsGrid = document.getElementById('hidden-gems-grid');
    if (gemsGrid) {
        gemsGrid.innerHTML = '';
        destinations.filter(d => d.isHiddenGem).slice(0, 3).forEach(d => {
            gemsGrid.innerHTML += buildDestinationCard(d);
        });
    }
}

// Helper card rendering
function buildDestinationCard(d) {
    const isWished = wishlist.includes(d.id);
    const badgeCategory = d.category === 'Temple' ? 'badge-gold' : d.category === 'Trek' ? 'badge-blue' : d.category === 'Hidden Gem' ? 'badge-green' : 'badge-saffron';
    
    return `
        <div class="dest-card glass-panel glass-panel-hover" id="card-${d.id}">
            <div class="dest-img-wrap">
                <img class="dest-img" src="${d.photos[0]}" alt="${d.name}">
                <div class="dest-card-badges">
                    <span class="badge ${badgeCategory}">${d.category}</span>
                    ${d.isHiddenGem ? '<span class="badge badge-green">✨ Hidden Gem</span>' : ''}
                </div>
                <button class="wishlist-toggle-btn flex-center ${isWished ? 'wished' : ''}" onclick="toggleWishlist('${d.id}', event)" title="Add to Wishlist">
                    ❤️
                </button>
            </div>
            
            <div class="dest-card-content">
                <div>
                    <div class="dest-card-meta">
                        📍 <span>${d.district}, ${d.state}</span>
                    </div>
                    <h3 class="dest-card-title">${d.name}</h3>
                    <p class="dest-card-desc">${d.description}</p>
                </div>
                
                <div>
                    <div class="dest-card-details-grid">
                        <div class="dest-card-detail-item">
                            <strong>Best Season:</strong><br>
                            <span>${d.bestTime.split('(')[0].trim()}</span>
                        </div>
                        <div class="dest-card-detail-item">
                            <strong>Est. Budget:</strong><br>
                            <span>₹${d.budget.toLocaleString('en-IN')}</span>
                        </div>
                        <div class="dest-card-detail-item">
                            <strong>Rating:</strong><br>
                            <span class="text-gold">⭐ ${d.rating} / 5</span>
                        </div>
                        <div class="dest-card-detail-item">
                            <strong>Distance:</strong><br>
                            <span>${d.distance} km from Delhi</span>
                        </div>
                    </div>
                    
                    <div class="dest-card-actions">
                        <button class="btn btn-primary" onclick="openDetailModal('${d.id}')">Explore details</button>
                        <button class="btn btn-secondary btn-icon flex-center" onclick="toggleCompare('${d.id}')" title="Compare side-by-side">🔄</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function filterByCategory(catCode) {
    switchTab('destinations');
    const filterCat = document.getElementById('filter-category');
    if (filterCat) {
        filterCat.value = catCode;
        applyFilters();
    }
}

// Destinations View
function renderDestinationsView() {
    const grid = document.getElementById('all-destinations-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    destinations.forEach(d => {
        grid.innerHTML += buildDestinationCard(d);
    });
}

// Apply Smart Filters
function applyFilters() {
    const query = document.getElementById('filter-search').value.toLowerCase();
    const stateVal = document.getElementById('filter-state').value;
    const catVal = document.getElementById('filter-category').value;
    const budgetVal = document.getElementById('filter-budget').value;
    
    const grid = document.getElementById('all-destinations-grid');
    if (!grid) return;
    
    const filtered = destinations.filter(d => {
        const matchesQuery = d.name.toLowerCase().includes(query) || d.district.toLowerCase().includes(query) || d.description.toLowerCase().includes(query);
        const matchesState = !stateVal || d.state === stateVal;
        const matchesCat = !catVal || d.category === catVal || (catVal === 'Trek' && d.difficulty) || (catVal === 'Temple' && d.openingHours);
        
        let matchesBudget = true;
        if (budgetVal) {
            matchesBudget = d.budget <= parseInt(budgetVal);
        }
        
        return matchesQuery && matchesState && matchesCat && matchesBudget;
    });
    
    grid.innerHTML = '';
    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: span 3; text-align:center; padding: 4rem 1rem; color:var(--text-muted);">
                <h3>🚩 No matching destinations found</h3>
                <p>Try refining your keyword search or adjusting the budget sliders.</p>
            </div>
        `;
    } else {
        filtered.forEach(d => {
            grid.innerHTML += buildDestinationCard(d);
        });
    }
}

// Temple Explorer Tab View
function renderTempleView() {
    const grid = document.getElementById('temple-explorer-grid');
    if (!grid) return;
    
    // Filter out only spiritual places (temples / pilgrimages)
    const templeList = destinations.filter(d => d.category === 'Temple' || d.openingHours);
    
    grid.innerHTML = '';
    templeList.forEach(t => {
        grid.innerHTML += `
            <div class="dest-card glass-panel glass-panel-hover">
                <div class="dest-img-wrap">
                    <img class="dest-img" src="${t.photos[0]}" alt="${t.name}">
                    <span class="badge badge-gold" style="position:absolute; top:12px; left:12px;">🕌 Ancient Temple</span>
                </div>
                <div class="dest-card-content">
                    <div>
                        <div class="dest-card-meta">🕉️ <span>${t.district}, ${t.state}</span></div>
                        <h3 class="dest-card-title">${t.name}</h3>
                        <p class="dest-card-desc" style="-webkit-line-clamp: 3;"><strong>History:</strong> ${t.history || t.description}</p>
                        
                        <div style="background:var(--bg-surface); padding:10px; border-radius:var(--radius-sm); font-size:0.8rem; border:1px solid var(--border-glass); margin-bottom: 1rem;">
                            <strong>Darshan Hours:</strong> ${t.openingHours || 'Sunrise to Sunset'}<br>
                            <strong>Key Festival:</strong> ${t.festivals || 'Navratri Melas'}
                        </div>
                    </div>
                    <div class="dest-card-actions">
                        <button class="btn btn-primary" onclick="openDetailModal('${t.id}')">Explore Details</button>
                    </div>
                </div>
            </div>
        `;
    });
}

// Trekking Hub Tab View
function renderTrekkingView() {
    const grid = document.getElementById('trekking-hub-grid');
    if (!grid) return;
    
    // Filter only trekking places
    const trekList = destinations.filter(d => d.category === 'Trek' || d.difficulty);
    
    grid.innerHTML = '';
    trekList.forEach(t => {
        grid.innerHTML += `
            <div class="dest-card glass-panel glass-panel-hover">
                <div class="dest-img-wrap">
                    <img class="dest-img" src="${t.photos[0]}" alt="${t.name}">
                    <span class="badge badge-blue" style="position:absolute; top:12px; left:12px;">🏔️ Trekking Route</span>
                </div>
                <div class="dest-card-content">
                    <div>
                        <div class="dest-card-meta">🧗 <span>${t.district}, ${t.state}</span></div>
                        <h3 class="dest-card-title">${t.name}</h3>
                        <p class="dest-card-desc" style="-webkit-line-clamp:3;">${t.description}</p>
                        
                        <div style="background:var(--bg-surface); padding:10px; border-radius:var(--radius-sm); font-size:0.8rem; border:1px solid var(--border-glass); margin-bottom: 1rem; display:grid; grid-template-columns: 1fr 1fr; gap:6px;">
                            <div><strong>Difficulty:</strong> ${t.difficulty || 'Moderate'}</div>
                            <div><strong>Max Altitude:</strong> ${t.altitude || '3,000m'}</div>
                            <div><strong>Fitness:</strong> ${t.fitness ? t.fitness.substring(0,25) + '...' : 'Good fitness'}</div>
                            <div><strong>Guides:</strong> ${t.guideAvailability || 'Local guides'}</div>
                        </div>
                    </div>
                    <div class="dest-card-actions">
                        <button class="btn btn-primary" onclick="openDetailModal('${t.id}')">Explore Details</button>
                    </div>
                </div>
            </div>
        `;
    });
}

// =========================================================================
// MAP STATE FILTER INTERACTION
// =========================================================================
const stateMetadata = {
    "Jammu & Kashmir": { region: "Himalayas", desc: "A majestic alpine landscape featuring serene valleys, sprawling tulip farms, and ancient high-altitude shrines like Vaishno Devi.", festival: "Amarnath Yatra / Tulips", gem: "Gurez Valley" },
    "Himachal Pradesh": { region: "Himalayas", desc: "Renowned for its snowy valleys, dangerous mountain passes, and adventure trails like Solang Valley, Rohtang, and Spiti.", festival: "Kullu Dussehra", gem: "Kalpa Village" },
    "Uttarakhand": { region: "Himalayas", desc: "Known as 'Devbhumi' (Land of the Gods). Nestles sacred Char Dham temples and pristine meadows like Valley of Flowers.", festival: "Kumbh Mela / Badri-Kedar", gem: "Valley of Flowers" },
    "Punjab": { region: "North-Central", desc: "Rich cultural granary of India, hosting Amritsar's golden spiritual shrine Harmandir Sahib and warm heritage farms.", festival: "Vaisakhi Harvest", gem: "Qila Mubarak" },
    "Uttar Pradesh": { region: "Heritage Heartland", desc: "Deep cultural epicentre boasting Taj Mahal's timeless architecture, ancient Varanasi ghats, and majestic royal palaces.", festival: "Taj Mahotsav", gem: "Bateshwar Shrines" },
    "Rajasthan": { region: "Desert Forts", desc: "Land of vibrant sandy deserts, floating lake palaces, and towering sandstone fortress complexes like Jaisalmer.", festival: "Jaisalmer Desert Festival", gem: "Khichan Sanctuary" },
    "Gujarat": { region: "Western Plains", desc: "Coastal heritage center housing massive salt flats at Rann of Kutch, and ancient maritime ports.", festival: "Rann Utsav / Garba", gem: "Polo Forest" },
    "Maharashtra": { region: "Deccan Plateau", desc: "Comprises basalt rock-cut murals like Ajanta Caves, towering Sahyadri forts, and busy coastal shorelines.", festival: "Ganesh Chaturthi", gem: "Sandhan Valley" },
    "Goa": { region: "Coastal West", desc: "India's pocket tropical paradise, famous for its golden sand beaches, 17th-century cathedrals, and coastal shacks.", festival: "Goa Carnival / Sunburn", gem: "Chorao Island" },
    "Karnataka": { region: "Deccan Peninsula", desc: "Map of architectural stone ruins at Hampi, dense sandalwood forests, and tech-driven silicon gardens.", festival: "Mysore Dasara", gem: "Gokarna Beaches" },
    "Kerala": { region: "Tropical South", desc: "Often referred to as 'God's Own Country'. Known for tranquil mist tea gardens at Munnar, and peaceful backwaters.", festival: "Onam Boat Races", gem: "Marari Beach" },
    "Tamil Nadu": { region: "Coromandel Coast", desc: "Guardian of majestic Dravidian temple towers, Carnatic music schools, and clean beach horizons.", festival: "Pongal Harvest", gem: "Chettinad Mansions" },
    "Meghalaya": { region: "Northeast Hills", desc: "Misty highlands containing Asia's cleanest village Mawlynnong, and beautiful living root bridges.", festival: "Wangala Harvest", gem: "Mawlynnong Village" }
};

let activeStateSelection = "";

function selectState(stateName) {
    activeStateSelection = stateName;
    
    // Highlight active paths
    const paths = document.querySelectorAll('#india-svg-map .state-path');
    paths.forEach(p => {
        p.classList.remove('selected-state');
    });
    
    // Find matching SVG element
    const matchingSvg = Array.from(paths).find(p => p.getAttribute('title').includes(stateName));
    if (matchingSvg) {
        matchingSvg.classList.add('selected-state');
    }
    
    // Draw data details
    const stateMeta = stateMetadata[stateName] || { region: "Incredible India", desc: "A breathtaking tourist hotspot full of history, natural vegetation, local festivals, and sacred shrines.", festival: "Local Melas", gem: "Offbeat Hamlets" };
    
    document.getElementById('map-state-name').innerText = `📍 ${stateName}`;
    document.getElementById('map-state-region').innerText = stateMeta.region;
    document.getElementById('map-state-desc').innerText = stateMeta.desc;
    
    document.getElementById('map-state-festival').innerText = stateMeta.festival;
    document.getElementById('map-state-gem').innerText = stateMeta.gem;
    
    document.getElementById('state-meta-box').style.display = 'grid';
    document.getElementById('state-action-box').style.display = 'flex';
}

function viewStateDestinations() {
    if (!activeStateSelection) return;
    switchTab('destinations');
    const filterState = document.getElementById('filter-state');
    if (filterState) {
        filterState.value = activeStateSelection;
        applyFilters();
    }
}

function viewStateHelplines() {
    if (!activeStateSelection) return;
    
    const emergencyInfo = stateEmergencies[activeStateSelection];
    if (!emergencyInfo) {
        alert(`Emergency contacts for ${activeStateSelection} can be reached at national emergency line 112.`);
        return;
    }
    
    alert(`🚨 Emergency Help Desk for ${activeStateSelection}:\n\n` +
          `🏥 Hospital: ${emergencyInfo.hospital}\n` +
          `🚓 Police: ${emergencyInfo.police}\n` +
          `📞 Tourist Desk: ${emergencyInfo.helpline}`);
}

// =========================================================================
// COMPARISON ENGINE
// =========================================================================
function toggleCompare(destId) {
    const dest = destinations.find(d => d.id === destId);
    if (!dest) return;
    
    const idx = comparedDestinations.indexOf(destId);
    if (idx !== -1) {
        // Remove
        comparedDestinations.splice(idx, 1);
    } else {
        // Add (max 3)
        if (comparedDestinations.length >= 3) {
            alert("You can compare a maximum of 3 destinations side-by-side.");
            return;
        }
        comparedDestinations.push(destId);
    }
    
    updateComparisonWidget();
}

function updateComparisonWidget() {
    const drawer = document.getElementById('comparison-drawer-widget');
    const slotsWrap = document.getElementById('compare-slots-container');
    const countBadge = document.getElementById('compare-count-badge');
    const compareActionBtn = document.getElementById('compare-action-btn');
    
    if (comparedDestinations.length > 0) {
        drawer.classList.add('active-drawer');
    } else {
        drawer.classList.remove('active-drawer');
    }
    
    countBadge.innerText = comparedDestinations.length;
    
    // Draw slots
    slotsWrap.innerHTML = '';
    for (let i = 0; i < 3; i++) {
        const destId = comparedDestinations[i];
        if (destId) {
            const d = destinations.find(x => x.id === destId);
            slotsWrap.innerHTML += `
                <div class="compare-slot filled">
                    <img class="compare-slot-img" src="${d.photos[0]}" alt="${d.name}">
                    <div class="compare-slot-info">
                        <div class="compare-slot-title">${d.name}</div>
                        <div class="compare-slot-state">${d.state}</div>
                    </div>
                    <button class="remove-compare-btn flex-center" onclick="toggleCompare('${d.id}')">✕</button>
                </div>
            `;
        } else {
            slotsWrap.innerHTML += `
                <div class="compare-slot" style="color:var(--text-muted); font-size:0.8rem;">
                    Empty Slot (Add Place)
                </div>
            `;
        }
    }
    
    compareActionBtn.disabled = comparedDestinations.length < 2;
}

function clearComparison() {
    comparedDestinations = [];
    updateComparisonWidget();
}

function showComparisonModal() {
    if (comparedDestinations.length < 2) return;
    
    const modal = document.getElementById('compare-results-modal');
    const table = document.getElementById('compare-table-element');
    
    // Compile details
    const list = comparedDestinations.map(id => destinations.find(d => d.id === id));
    
    table.innerHTML = `
        <thead>
            <tr>
                <th>Parameters</th>
                ${list.map(d => `<th>${d.name}</th>`).join('')}
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>State / District</td>
                ${list.map(d => `<td>${d.state} (${d.district})</td>`).join('')}
            </tr>
            <tr>
                <td>Category</td>
                ${list.map(d => `<td><span class="badge badge-saffron">${d.category}</span></td>`).join('')}
            </tr>
            <tr>
                <td>Est. Total Cost</td>
                ${list.map(d => `<td style="font-weight:700;" class="text-saffron">₹${d.budget.toLocaleString('en-IN')}</td>`).join('')}
            </tr>
            <tr>
                <td>Avg Rating</td>
                ${list.map(d => `<td class="text-gold">⭐ ${d.rating} / 5</td>`).join('')}
            </tr>
            <tr>
                <td>Distance (from Delhi)</td>
                ${list.map(d => `<td>${d.distance} km</td>`).join('')}
            </tr>
            <tr>
                <td>Best Time to Visit</td>
                ${list.map(d => `<td>${d.bestTime}</td>`).join('')}
            </tr>
            <tr>
                <td>Weather Pattern</td>
                ${list.map(d => `<td>${d.weather || 'Variable'}</td>`).join('')}
            </tr>
            <tr>
                <td>Popularity Index</td>
                ${list.map(d => `<td>${d.popularity || 'Moderate'}</td>`).join('')}
            </tr>
        </tbody>
    `;
    
    modal.style.display = 'flex';
}

function closeComparisonModal() {
    document.getElementById('compare-results-modal').style.display = 'none';
}

// =========================================================================
// DETAIL MODAL OVERLAY GENERATOR (Cost sliders, reviews, slides)
// =========================================================================
let currentActiveCarouselIndex = 0;
let currentModalDestId = "";

function openDetailModal(destId) {
    const dest = destinations.find(d => d.id === destId);
    if (!dest) return;
    
    currentModalDestId = destId;
    currentActiveCarouselIndex = 0;
    
    const overlay = document.getElementById('detail-card-modal');
    const content = document.getElementById('detail-modal-inner-content');
    
    // Extract reviews
    const destReviews = reviews.filter(r => r.destId === destId);
    
    content.innerHTML = `
        <button class="close-modal-btn flex-center" onclick="closeDetailModal()">✕</button>
        
        <!-- Sliding gallery -->
        <div class="modal-header-hero">
            <div class="modal-carousel-container">
                ${dest.photos.map((p, idx) => `
                    <div class="modal-carousel-slide ${idx === 0 ? 'active-slide' : ''}" style="background-image: url('${p}');"></div>
                `).join('')}
            </div>
            ${dest.photos.length > 1 ? `
                <button class="carousel-btn carousel-prev flex-center" onclick="shiftCarousel(-1)">◀</button>
                <button class="carousel-btn carousel-next flex-center" onclick="shiftCarousel(1)">▶</button>
            ` : ''}
            
            <div class="modal-header-details">
                <span class="badge badge-saffron" style="margin-bottom:8px;">${dest.category}</span>
                <h1 style="font-size:2.4rem; margin-bottom:5px;">${dest.name}</h1>
                <p style="margin: 0; font-size: 0.95rem; opacity:0.85;">📍 ${dest.district}, ${dest.state} | Latitude: ${dest.lat || '20.00'} &deg;N, Longitude: ${dest.lng || '78.00'} &deg;E</p>
            </div>
        </div>
        
        <div class="modal-body">
            <div class="modal-grid">
                
                <!-- Left: Description and Travel details -->
                <div>
                    <h3 style="margin-bottom:10px;">Destination Overview</h3>
                    <p style="color:var(--text-muted); line-height:1.7; margin-bottom:1.5rem;">${dest.description}</p>
                    
                    ${dest.openingHours ? `
                        <div class="glass-panel" style="padding:1.2rem; margin-bottom:1.5rem;">
                            <h4 class="text-saffron" style="margin-bottom:8px;">🕉️ Temple Explorer Guide</h4>
                            <p style="font-size:0.9rem; margin-bottom:5px;"><strong>Darshan Hours:</strong> ${dest.openingHours}</p>
                            <p style="font-size:0.9rem; margin-bottom:5px;"><strong>Ancient History:</strong> ${dest.history}</p>
                            <p style="font-size:0.9rem;"><strong>Key Festival:</strong> ${dest.festivals}</p>
                        </div>
                    ` : ''}

                    ${dest.difficulty ? `
                        <div class="glass-panel" style="padding:1.2rem; margin-bottom:1.5rem;">
                            <h4 class="text-green" style="margin-bottom:8px;">🧗 Mountain Trekking Hub</h4>
                            <p style="font-size:0.9rem; margin-bottom:5px;"><strong>Difficulty Profile:</strong> ${dest.difficulty}</p>
                            <p style="font-size:0.9rem; margin-bottom:5px;"><strong>Peak Altitude:</strong> ${dest.altitude}</p>
                            <p style="font-size:0.9rem; margin-bottom:5px;"><strong>Required Fitness:</strong> ${dest.fitness}</p>
                            <p style="font-size:0.9rem;"><strong>Guide availability:</strong> ${dest.guideAvailability}</p>
                        </div>
                    ` : ''}

                    <h3 style="margin-bottom:10px;">Travel Recommendations</h3>
                    <div style="margin-bottom:1.5rem;">
                        <p style="font-size:0.9rem; margin-bottom:8px;"><strong>Best Season:</strong> ${dest.bestTime}</p>
                        <p style="font-size:0.9rem; margin-bottom:8px;"><strong>Weather Forecast:</strong> ${dest.weather || 'Normal (18°C - 30°C)'}</p>
                        <p style="font-size:0.9rem; margin-bottom:8px;"><strong>Nearby Hotspots:</strong> ${dest.nearbyAttractions || 'Local viewpoints and temples'}</p>
                    </div>

                    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:1.2rem; margin-bottom: 2rem;">
                        <div class="glass-panel" style="padding:1.2rem; border-left:3px solid var(--accent-saffron);">
                            <h4 class="text-saffron" style="font-size:0.9rem; margin-bottom:5px;">💡 Essential Travel Tips</h4>
                            <p style="font-size:0.8rem; color:var(--text-muted);">${dest.travelTips || 'Plan clothing according to temperatures.'}</p>
                        </div>
                        <div class="glass-panel" style="padding:1.2rem; border-left:3px solid #ef4444;">
                            <h4 style="color:#ef4444; font-size:0.9rem; margin-bottom:5px;">⚠️ Safety Guidelines</h4>
                            <p style="font-size:0.8rem; color:var(--text-muted);">${dest.safetyTips || 'Carry basic medical supplies.'}</p>
                        </div>
                    </div>

                    <!-- Interactive Location Map Mock -->
                    <h3 style="margin-bottom:10px;">📍 Location Navigation</h3>
                    <div class="mock-map-canvas" style="height: 220px; margin-bottom:2rem;">
                        <svg>
                            <!-- Grid background -->
                            <defs>
                                <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
                                </pattern>
                            </defs>
                            <rect width="100%" height="100%" fill="url(#mapGrid)" />
                            
                            <!-- Drawing contour lines -->
                            <path d="M 50 120 Q 150 180 250 110 T 450 160" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="2" />
                            <path d="M 10 20 Q 200 80 320 20 T 520 80" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="2" />
                            
                            <!-- Coordinates markers -->
                            <circle cx="280" cy="110" r="14" fill="rgba(255, 103, 31, 0.15)" />
                            <circle cx="280" cy="110" r="6" fill="var(--accent-saffron)" />
                            
                            <text x="295" y="114" fill="white" font-size="11" font-weight="700">${dest.name}</text>
                            <text x="295" y="128" fill="var(--text-muted)" font-size="9">${dest.lat || '20.00'}&deg;N, ${dest.lng || '78.00'}&deg;E</text>
                            
                            <!-- Controls overlay -->
                            <rect x="10" y="10" width="130" height="45" rx="5" fill="rgba(6,7,11,0.8)" stroke="rgba(255,255,255,0.1)" />
                            <text x="20" y="26" fill="white" font-size="9" font-weight="700">GPS ACCURACY</text>
                            <text x="20" y="38" fill="var(--accent-green)" font-size="10" font-weight="800">🟢 ACTIVE (3m)</text>
                        </svg>
                    </div>

                    <!-- Reviews board -->
                    <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border-glass); padding-bottom:6px; margin-bottom:1rem;">
                        <h3>User Reviews (${destReviews.length})</h3>
                        <span class="text-gold" style="font-weight:700;">★ ${dest.rating} / 5</span>
                    </div>

                    <!-- Review Form -->
                    <div class="glass-panel" style="padding:1.2rem; margin-bottom:1.5rem;">
                        <h4 style="margin-bottom:10px;">Post a Yatri Review</h4>
                        <div class="form-group">
                            <label>Star Rating</label>
                            <div class="review-rating-selector" id="modal-rating-selector">
                                <span class="active" onclick="setModalReviewRating(1)">★</span>
                                <span class="active" onclick="setModalReviewRating(2)">★</span>
                                <span class="active" onclick="setModalReviewRating(3)">★</span>
                                <span class="active" onclick="setModalReviewRating(4)">★</span>
                                <span class="active" onclick="setModalReviewRating(5)">★</span>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="modal-rev-username">Your Name</label>
                            <input type="text" id="modal-rev-username" class="filter-input" value="Satish Pandey">
                        </div>
                        <div class="form-group">
                            <label for="modal-rev-text">Review Comment</label>
                            <textarea id="modal-rev-text" rows="3" class="filter-input" placeholder="Share your transport tips or safety advices..."></textarea>
                        </div>
                        <button class="btn btn-primary" onclick="submitModalReview()">Post Review</button>
                    </div>

                    <div class="review-list" id="modal-reviews-list">
                        ${destReviews.map(r => `
                            <div class="review-item">
                                <div class="review-item-header">
                                    <strong>${r.username}</strong>
                                    <span class="text-gold">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span>
                                </div>
                                <p style="font-size:0.85rem; color:var(--text-muted);">${r.comment}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Right: Travel Cost Calculator and Hotels -->
                <div>
                    <div class="calculator-box glass-panel" style="position: sticky; top: 10px;">
                        <h3 class="text-saffron" style="margin-bottom:1.2rem;">💰 Travel Cost Calculator</h3>
                        <p style="font-size:0.8rem; color:var(--text-muted); margin-bottom:1.5rem;">Move sliders to customize transport patterns, hotel choices, and budget days.</p>
                        
                        <div class="calculator-sliders">
                            <!-- Transport level -->
                            <div class="slider-group">
                                <label>
                                    <span>Transport Type</span>
                                    <span id="label-calc-transport" class="text-gold">Train (₹1,500)</span>
                                </label>
                                <input type="range" min="1" max="3" value="2" class="slider-input" id="slide-calc-transport" oninput="calculateModalCosts()">
                            </div>
                            
                            <!-- Hotel tier -->
                            <div class="slider-group">
                                <label>
                                    <span>Hotel Accommodation</span>
                                    <span id="label-calc-hotel" class="text-gold">Mid-range (₹2,500/night)</span>
                                </label>
                                <input type="range" min="1" max="3" value="2" class="slider-input" id="slide-calc-hotel" oninput="calculateModalCosts()">
                            </div>

                            <!-- Duration slider -->
                            <div class="slider-group">
                                <label>
                                    <span>Duration (Days)</span>
                                    <span id="label-calc-days" class="text-gold">3 Days</span>
                                </label>
                                <input type="range" min="1" max="10" value="3" class="slider-input" id="slide-calc-days" oninput="calculateModalCosts()">
                            </div>
                        </div>

                        <!-- Budget display summary -->
                        <div class="calc-row">
                            <span>Entry Fee:</span>
                            <span id="calc-out-entry">₹${dest.entryFee}</span>
                        </div>
                        <div class="calc-row">
                            <span>Est. Transport Fare:</span>
                            <span id="calc-out-transport">₹1,500</span>
                        </div>
                        <div class="calc-row">
                            <span>Hotel Accommodation:</span>
                            <span id="calc-out-hotel">₹7,500</span>
                        </div>
                        <div class="calc-row">
                            <span>Food & Local Guides:</span>
                            <span id="calc-out-food">₹3,000</span>
                        </div>
                        <div class="calc-total">
                            <span>Total Budget:</span>
                            <span id="calc-out-total">₹12,050</span>
                        </div>
                    </div>

                    <!-- Recommended Accommodation -->
                    <h3 style="margin-top:2rem; margin-bottom:10px;">Recommended Hotels</h3>
                    <div style="display:flex; flex-direction:column; gap:10px;">
                        <div class="glass-panel" style="padding:10px 14px;">
                            <span class="badge badge-green" style="margin-bottom:4px;">Budget Option</span>
                            <h4 style="font-size:0.95rem;">${dest.hotels.budget.split('(')[0].trim()}</h4>
                            <p style="font-size:0.8rem; color:var(--text-muted);">${dest.hotels.budget.split('(')[1]?.replace(')','') || '₹800/night'}</p>
                        </div>
                        <div class="glass-panel" style="padding:10px 14px;">
                            <span class="badge badge-blue" style="margin-bottom:4px;">Mid-Range choice</span>
                            <h4 style="font-size:0.95rem;">${dest.hotels.mid.split('(')[0].trim()}</h4>
                            <p style="font-size:0.8rem; color:var(--text-muted);">${dest.hotels.mid.split('(')[1]?.replace(')','') || '₹3,000/night'}</p>
                        </div>
                        <div class="glass-panel" style="padding:10px 14px;">
                            <span class="badge badge-gold" style="margin-bottom:4px;">Luxury Premium</span>
                            <h4 style="font-size:0.95rem;">${dest.hotels.luxury.split('(')[0].trim()}</h4>
                            <p style="font-size:0.8rem; color:var(--text-muted);">${dest.hotels.luxury.split('(')[1]?.replace(')','') || '₹15,000/night'}</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    `;
    
    overlay.style.display = 'flex';
    
    // Trigger initial calculation
    calculateModalCosts();
}

function closeDetailModal() {
    document.getElementById('detail-card-modal').style.display = 'none';
}

function shiftCarousel(direction) {
    const slides = document.querySelectorAll('#detail-modal-inner-content .modal-carousel-slide');
    if (slides.length <= 1) return;
    
    slides[currentActiveCarouselIndex].classList.remove('active-slide');
    currentActiveCarouselIndex = (currentActiveCarouselIndex + direction + slides.length) % slides.length;
    slides[currentActiveCarouselIndex].classList.add('active-slide');
}

// Sliders mathematical calculator
function calculateModalCosts() {
    const dest = destinations.find(d => d.id === currentModalDestId);
    if (!dest) return;
    
    const transportTier = parseInt(document.getElementById('slide-calc-transport').value);
    const hotelTier = parseInt(document.getElementById('slide-calc-hotel').value);
    const days = parseInt(document.getElementById('slide-calc-days').value);
    
    // Define values
    let transportCost = 0;
    let transportLabel = "";
    if (transportTier === 1) {
        transportCost = Math.round(dest.distance * 1.5); // Bus
        transportLabel = `Regular Bus (₹${transportCost})`;
    } else if (transportTier === 2) {
        transportCost = Math.round(dest.distance * 2.5); // Train
        transportLabel = `Train sleeper/AC (₹${transportCost})`;
    } else {
        transportCost = Math.round(dest.distance * 6.5) + 3000; // Flight + Cab
        transportLabel = `Flight/Cab Premium (₹${transportCost})`;
    }
    
    let hotelCostPerNight = 0;
    let hotelLabel = "";
    if (hotelTier === 1) {
        hotelCostPerNight = 600;
        hotelLabel = `Budget Lodge (₹${hotelCostPerNight}/night)`;
    } else if (hotelTier === 2) {
        hotelCostPerNight = 2500;
        hotelLabel = `Mid-range Hotel (₹${hotelCostPerNight}/night)`;
    } else {
        hotelCostPerNight = 8000;
        hotelLabel = `Luxury Resort (₹${hotelCostPerNight}/night)`;
    }
    
    // Compute totals
    const hotelTotal = hotelCostPerNight * days;
    const foodTotal = 800 * days;
    const entryTotal = dest.entryFee;
    const grandTotal = transportCost + hotelTotal + foodTotal + entryTotal;
    
    // Draw in UI
    document.getElementById('label-calc-transport').innerText = transportLabel;
    document.getElementById('label-calc-hotel').innerText = hotelLabel;
    document.getElementById('label-calc-days').innerText = `${days} Days`;
    
    document.getElementById('calc-out-transport').innerText = `₹${transportCost.toLocaleString('en-IN')}`;
    document.getElementById('calc-out-hotel').innerText = `₹${hotelTotal.toLocaleString('en-IN')}`;
    document.getElementById('calc-out-food').innerText = `₹${foodTotal.toLocaleString('en-IN')}`;
    document.getElementById('calc-out-total').innerText = `₹${grandTotal.toLocaleString('en-IN')}`;
}

// Add review from modal
let activeModalReviewRating = 5;
function setModalReviewRating(rating) {
    activeModalReviewRating = rating;
    const stars = document.querySelectorAll('#modal-rating-selector span');
    stars.forEach((s, idx) => {
        if (idx < rating) {
            s.classList.add('active');
        } else {
            s.classList.remove('active');
        }
    });
}

function submitModalReview() {
    const user = document.getElementById('modal-rev-username').value.trim();
    const comment = document.getElementById('modal-rev-text').value.trim();
    
    if (!user || !comment) {
        alert("Please fill in both your name and comment.");
        return;
    }
    
    // Add review
    const newRev = {
        id: `rev-${Date.now()}`,
        destId: currentModalDestId,
        username: user,
        rating: activeModalReviewRating,
        comment: comment
    };
    
    reviews.push(newRev);
    localStorage.setItem('bt_reviews', JSON.stringify(reviews));
    
    // Gain XP Points
    addUserPoints(30, "badge-temple");
    
    // Redraw comments list in modal
    const list = reviews.filter(r => r.destId === currentModalDestId);
    const container = document.getElementById('modal-reviews-list');
    container.innerHTML = list.map(r => `
        <div class="review-item">
            <div class="review-item-header">
                <strong>${r.username}</strong>
                <span class="text-gold">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span>
            </div>
            <p style="font-size:0.85rem; color:var(--text-muted);">${r.comment}</p>
        </div>
    `).join('');
    
    // Reset review box
    document.getElementById('modal-rev-text').value = "";
    
    // Refresh admin views and main databases
    renderAdminView();
    alert("Thank you! Your yatri review has been saved successfully.");
}

// =========================================================================
// AI TRAVEL PLANNER & MOCK ROUTER ENGINE
// =========================================================================
function generateAiItinerary() {
    const targetState = document.getElementById('ai-state').value;
    const days = parseInt(document.getElementById('ai-days').value);
    const maxBudget = parseInt(document.getElementById('ai-budget').value);
    
    const targetDestId = document.getElementById('route-dest').value;
    const origin = document.getElementById('route-origin').value;
    
    const originNames = { Delhi: "New Delhi", Mumbai: "Mumbai", Bangalore: "Bangalore", Kolkata: "Kolkata" };
    const dest = destinations.find(d => d.id === targetDestId);
    
    if (days < 1 || days > 10) {
        alert("Please enter a duration between 1 and 10 days.");
        return;
    }
    
    // Calculate distance scaling from origin
    let scaleFactor = 1.0;
    if (origin === 'Mumbai') scaleFactor = 1.6;
    else if (origin === 'Bangalore') scaleFactor = 2.4;
    else if (origin === 'Kolkata') scaleFactor = 1.8;
    
    const calculatedDistance = Math.round(dest.distance * scaleFactor);
    const calculatedTravelTimeHours = Math.round(calculatedDistance / 45);
    
    // Define day itineraries rule base
    let itinerariesPool = [
        "Arrive at destination early morning. Check in at comfortable local homestay. Walk slowly around local temples and capture sunset viewpoints.",
        "Embark on main mountain trek or heritage monument exploration. Hire local certified guides to understand deep history and local cultures.",
        "Visit nearby waterfalls, nature valleys, and buy handmade woodcrafts/tea leaves from local bazaar. Return journey starts evening."
    ];
    
    if (days > 3) {
        itinerariesPool.push("Travel to nearby offbeat villages. Participate in local organic farming and explore secret rivers/caves.");
        itinerariesPool.push("Attend spiritual early morning prayers/darshans. Walk through dense pine tree forests and enjoy riverside hot lunch picnics.");
    }
    
    // Generate expenses dynamically
    const perDayHotel = maxBudget > 15000 ? 4000 : maxBudget > 8000 ? 2000 : 8000/days > 800 ? 800 : 500;
    const perDayFood = maxBudget > 15000 ? 1500 : 800;
    const transportFare = Math.round(calculatedDistance * 3.5);
    
    const totalEst = Math.round((perDayHotel + perDayFood) * days + transportFare + dest.entryFee);
    
    // Draw results
    document.getElementById('ai-intro-pane').style.display = 'none';
    const itPanel = document.getElementById('ai-itinerary-pane');
    itPanel.style.display = 'block';
    
    document.getElementById('itinerary-title').innerText = `✨ Custom ${targetState} Itinerary`;
    document.getElementById('itinerary-subtitle').innerText = `Itinerary planned from ${originNames[origin]} to ${dest.name} for ${days} days`;
    document.getElementById('itinerary-total-cost').innerText = `Est: ₹${totalEst.toLocaleString('en-IN')}`;
    
    document.getElementById('route-start-name').innerText = originNames[origin];
    document.getElementById('route-end-name').innerText = dest.name;
    document.getElementById('route-distance').innerText = `${calculatedDistance} km`;
    document.getElementById('route-time').innerText = `${calculatedTravelTimeHours} hrs via highway`;
    
    document.getElementById('svg-map-origin-label').textContent = originNames[origin];
    document.getElementById('svg-map-dest-label').textContent = dest.name;
    
    // Draw day boxes
    const daysBox = document.getElementById('itinerary-days-container');
    daysBox.innerHTML = '';
    
    for (let dIdx = 1; dIdx <= days; dIdx++) {
        const text = itinerariesPool[(dIdx - 1) % itinerariesPool.length];
        daysBox.innerHTML += `
            <div class="itinerary-day-box">
                <div class="itinerary-day-title">📆 Day ${dIdx}: Explore local landscapes</div>
                <div class="itinerary-day-content">
                    <p style="font-size:0.9rem; color:var(--text-muted);">${text}</p>
                    <div style="display:flex; gap:10px; margin-top:8px;">
                        <span class="badge badge-green" style="font-size:0.7rem;">🏨 Stay: ₹${perDayHotel}/night</span>
                        <span class="badge badge-saffron" style="font-size:0.7rem;">🍱 Meals: ₹${perDayFood}/day</span>
                    </div>
                </div>
            </div>
        `;
    }
    
    // Add points
    addUserPoints(50, "badge-trek");
}

// =========================================================================
// WISHLIST & GAMIFICATION MANAGER
// =========================================================================
function toggleWishlist(destId, e) {
    if (e) {
        e.stopPropagation(); // Avoid triggering card explore modal
    }
    
    const idx = wishlist.indexOf(destId);
    let wishes = true;
    
    if (idx !== -1) {
        wishlist.splice(idx, 1);
        wishes = false;
    } else {
        wishlist.push(destId);
    }
    
    localStorage.setItem('bt_wishlist', JSON.stringify(wishlist));
    
    // Refresh card wishlist icons
    const allCards = document.querySelectorAll(`[id="card-${destId}"]`);
    allCards.forEach(c => {
        const btn = c.querySelector('.wishlist-toggle-btn');
        if (wishes) {
            btn.classList.add('wished');
        } else {
            btn.classList.remove('wished');
        }
    });

    if (wishes) {
        // Evaluate Gamification points
        const dest = destinations.find(x => x.id === destId);
        if (dest.isHiddenGem) {
            addUserPoints(40, "badge-pioneer");
        } else if (dest.category === 'Temple') {
            addUserPoints(30, "badge-temple");
        } else if (dest.category === 'Monument') {
            addUserPoints(30, "badge-heritage");
        } else {
            addUserPoints(20);
        }
    }
}

function addUserPoints(points, badgeIdToUnlock) {
    userPoints += points;
    localStorage.setItem('bt_points', userPoints.toString());
    
    updateGamificationPanel();
    
    if (badgeIdToUnlock) {
        const b = document.getElementById(badgeIdToUnlock);
        if (b && !b.classList.contains('unlocked')) {
            b.classList.add('unlocked');
            alert(`🎉 Badge Unlocked!\nYou earned the "${b.getAttribute('title').split(':')[0]}" badge for your travel activities!`);
        }
    }
}

function updateGamificationPanel() {
    const shield = document.getElementById('user-level');
    const title = document.getElementById('level-title');
    const pointsSpan = document.getElementById('user-points');
    const countBadge = document.getElementById('badge-count');
    
    if (!shield) return;
    
    // Scale levels
    let lvl = 1;
    let lvlName = "Explorer Novice";
    
    if (userPoints >= 500) {
        lvl = 5;
        lvlName = "Grand Bharat Yatri";
    } else if (userPoints >= 350) {
        lvl = 4;
        lvlName = "Trekking Master";
    } else if (userPoints >= 250) {
        lvl = 3;
        lvlName = "Heritage Hunter";
    } else if (userPoints >= 150) {
        lvl = 2;
        lvlName = "Spiritual Seeker";
    }
    
    shield.innerText = lvl;
    title.innerText = lvlName;
    pointsSpan.innerText = userPoints;
    
    // Count active badges
    const activeBadges = document.querySelectorAll('.achievement-badge.unlocked').length;
    countBadge.innerText = activeBadges;
}

// =========================================================================
// COMMUNITY STORY STREAM
// =========================================================================
let currentBase64UploadImage = "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=600&auto=format&fit=crop";

function previewUploadImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function (event) {
        const img = document.getElementById('upload-preview');
        img.src = event.target.result;
        img.style.display = 'block';
        currentBase64UploadImage = event.target.result;
    };
    reader.readAsDataURL(file);
}

function submitCommunityStory() {
    const user = document.getElementById('story-username').value.trim();
    const title = document.getElementById('story-title').value.trim();
    const desc = document.getElementById('story-desc').value.trim();
    
    if (!user || !title || !desc) {
        alert("Please fill out all story details (Name, Title, and Description).");
        return;
    }
    
    const newStory = {
        username: user,
        title: title,
        desc: desc,
        photo: currentBase64UploadImage,
        date: new Date().toISOString().split('T')[0]
    };
    
    stories.unshift(newStory); // Add to top
    localStorage.setItem('bt_stories', JSON.stringify(stories));
    
    // Award XP points
    addUserPoints(60, "badge-trek");
    
    // Reset Form
    document.getElementById('story-title').value = "";
    document.getElementById('story-desc').value = "";
    document.getElementById('story-img-file').value = "";
    document.getElementById('upload-preview').style.display = 'none';
    currentBase64UploadImage = "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=600&auto=format&fit=crop";
    
    renderCommunityView();
    alert("Excellent! Your Incredible India travel story has been published to the community feed.");
}

function renderCommunityView() {
    const feed = document.getElementById('community-stories-container');
    if (!feed) return;
    
    feed.innerHTML = '';
    stories.forEach(s => {
        feed.innerHTML += `
            <div class="story-card glass-panel">
                <div class="story-header">
                    <div class="story-avatar flex-center">${s.username.substring(0,2).toUpperCase()}</div>
                    <div class="story-meta">
                        <h4>${s.username}</h4>
                        <span>Traveler Since 2026 | Posted on ${s.date}</span>
                    </div>
                </div>
                <h3 style="margin-bottom:8px; font-size:1.3rem;" class="text-saffron">${s.title}</h3>
                <p style="color:var(--text-muted); font-size:0.9rem; line-height:1.6;">${s.desc}</p>
                <img class="story-image" src="${s.photo}" alt="${s.title}">
            </div>
        `;
    });
}

// =========================================================================
// ADMIN CRUD CONTROLLER
// =========================================================================
let currentActiveAdminPane = 'stats';

function switchAdminPane(paneId) {
    currentActiveAdminPane = paneId;
    
    // Hide all panes
    const panes = document.querySelectorAll('.admin-pane');
    panes.forEach(p => p.classList.remove('active-pane'));
    
    // Show active pane
    document.getElementById(`admin-pane-${paneId}`).classList.add('active-pane');
    
    // Toggle active link
    const menuLinks = document.querySelectorAll('.admin-menu-link');
    menuLinks.forEach(l => {
        l.classList.remove('active');
        if (l.innerText.toLowerCase().includes(paneId.replace('-',' '))) {
            l.classList.add('active');
        }
    });
}

function renderAdminView() {
    // 1. Stats Counter
    const destCount = document.getElementById('stat-count-destinations');
    const revCount = document.getElementById('stat-count-reviews');
    const stCount = document.getElementById('stat-count-stories');
    
    if (destCount) destCount.innerText = destinations.length;
    if (revCount) revCount.innerText = reviews.length;
    if (stCount) stCount.innerText = stories.length;
    
    // 2. Load Places DB Table
    const placesTbody = document.getElementById('admin-manage-places-tbody');
    if (placesTbody) {
        placesTbody.innerHTML = '';
        destinations.forEach(d => {
            placesTbody.innerHTML += `
                <tr>
                    <td style="font-weight:700;">${d.name}</td>
                    <td>${d.state}</td>
                    <td><span class="badge badge-saffron">${d.category}</span></td>
                    <td style="font-weight:700;">₹${d.budget.toLocaleString('en-IN')}</td>
                    <td style="text-align: right;">
                        <button class="btn btn-secondary" style="padding:4px 8px; font-size:0.8rem;" onclick="adminEditPlace('${d.id}')">Edit</button>
                        <button class="btn btn-primary" style="padding:4px 8px; font-size:0.8rem; background:rgba(239, 68, 68, 0.15); border:1px solid #ef4444; color:#ef4444;" onclick="adminDeletePlace('${d.id}')">Delete</button>
                    </td>
                </tr>
            `;
        });
    }
    
    // 3. Load Reviews DB Table
    const reviewsTbody = document.getElementById('admin-manage-reviews-tbody');
    if (reviewsTbody) {
        reviewsTbody.innerHTML = '';
        reviews.forEach(r => {
            const dest = destinations.find(x => x.id === r.destId) || { name: "General" };
            reviewsTbody.innerHTML += `
                <tr>
                    <strong><td>${r.username}</td></strong>
                    <td>${dest.name}</td>
                    <td class="text-gold">${'★'.repeat(r.rating)}</td>
                    <td style="color:var(--text-muted); font-size:0.85rem;">${r.comment}</td>
                    <td style="text-align:right;">
                        <button class="btn btn-primary" style="padding:4px 8px; font-size:0.8rem; background:rgba(239, 68, 68, 0.15); border:1px solid #ef4444; color:#ef4444;" onclick="adminDeleteReview('${r.id}')">Delete</button>
                    </td>
                </tr>
            `;
        });
    }
}

// Add New Place
function handleAdminAddPlace(e) {
    e.preventDefault();
    
    const name = document.getElementById('adm-name').value.trim();
    const state = document.getElementById('adm-state').value.trim();
    const district = document.getElementById('adm-district').value.trim();
    const category = document.getElementById('adm-category').value;
    const desc = document.getElementById('adm-desc').value.trim();
    const photo = document.getElementById('adm-photo').value.trim();
    const besttime = document.getElementById('adm-besttime').value.trim() || "October to March";
    const entryfee = parseInt(document.getElementById('adm-entryfee').value || 0);
    const budget = parseInt(document.getElementById('adm-budget').value || 4000);
    const lat = document.getElementById('adm-lat').value.trim() || "20.00";
    const lng = document.getElementById('adm-lng').value.trim() || "78.00";
    
    const newPlace = {
        id: `dest-${Date.now()}`,
        name: name,
        state: state,
        district: district || state,
        category: category,
        description: desc,
        photos: [photo],
        entryFee: entryfee,
        budget: budget,
        rating: 5.0,
        distance: 400, // mock distance
        bestTime: besttime,
        lat: lat,
        lng: lng,
        weather: "Sunny (18°C - 32°C)",
        popularity: "Moderate",
        isHiddenGem: category === 'Hidden Gem',
        
        openingHours: category === 'Temple' ? '6:00 AM - 8:00 PM' : null,
        history: category === 'Temple' ? 'Historical shrine' : null,
        festivals: category === 'Temple' ? 'Maha Shivratri' : null,
        
        difficulty: category === 'Trek' ? 'Moderate' : null,
        altitude: category === 'Trek' ? '2,800m' : null,
        fitness: category === 'Trek' ? 'Good stamina' : null,
        season: category === 'Trek' ? 'Summer & Autumn' : null,
        guideAvailability: category === 'Trek' ? 'Local guides' : null,
        
        hotels: {
            budget: "Tourist Lodge (₹800/night)",
            mid: "Comfort Resort (₹3,000/night)",
            luxury: "Premium Palace (₹8,000/night)"
        }
    };
    
    destinations.push(newPlace);
    localStorage.setItem('bt_destinations', JSON.stringify(destinations));
    
    // Reset Form
    document.getElementById('admin-add-place-form').reset();
    
    // Refresh databases
    renderHomeView();
    renderDestinationsView();
    renderTempleView();
    renderTrekkingView();
    populateSelectDropdowns();
    renderAdminView();
    
    alert(`Successfully registered "${name}" into the Bharat Tourism Explorer database!`);
    switchAdminPane('manage-places');
}

// Edit Place (Fill form)
function adminEditPlace(id) {
    const d = destinations.find(x => x.id === id);
    if (!d) return;
    
    // Alert info
    alert(`Loading editing parameters for "${d.name}"...\nModify using the "Add Destination" tab, it will overwrite.`);
    
    switchAdminPane('add-place');
    
    document.getElementById('adm-name').value = d.name;
    document.getElementById('adm-state').value = d.state;
    document.getElementById('adm-district').value = d.district;
    document.getElementById('adm-category').value = d.category;
    document.getElementById('adm-desc').value = d.description;
    document.getElementById('adm-photo').value = d.photos[0];
    document.getElementById('adm-besttime').value = d.bestTime;
    document.getElementById('adm-entryfee').value = d.entryFee;
    document.getElementById('adm-budget').value = d.budget;
    document.getElementById('adm-lat').value = d.lat || "";
    document.getElementById('adm-lng').value = d.lng || "";
    
    // Delete old item to allow overwrite
    destinations = destinations.filter(x => x.id !== id);
}

// Delete Place
function adminDeletePlace(id) {
    if (!confirm("Are you absolutely sure you want to delete this tourist place from the platform database? This action is permanent!")) return;
    
    destinations = destinations.filter(d => d.id !== id);
    localStorage.setItem('bt_destinations', JSON.stringify(destinations));
    
    renderHomeView();
    renderDestinationsView();
    renderTempleView();
    renderTrekkingView();
    populateSelectDropdowns();
    renderAdminView();
}

// Delete Review
function adminDeleteReview(id) {
    if (!confirm("Delete this user review?")) return;
    
    reviews = reviews.filter(r => r.id !== id);
    localStorage.setItem('bt_reviews', JSON.stringify(reviews));
    renderAdminView();
}

// =========================================================================
// SEO & SCHEMA MARKUP GENERATOR
// =========================================================================
function generateSchemaMarkup() {
    const destId = document.getElementById('seo-select-dest').value;
    const output = document.getElementById('seo-schema-output');
    
    if (!destId) {
        output.innerText = "// Pick a destination to generate structured JSON-LD schema markup.";
        return;
    }
    
    const d = destinations.find(x => x.id === destId);
    
    const schema = {
        "@context": "https://schema.org",
        "@type": "TouristAttraction",
        "name": d.name,
        "description": d.description,
        "touristType": d.category,
        "address": {
            "@type": "PostalAddress",
            "addressLocality": d.district,
            "addressRegion": d.state,
            "addressCountry": "IN"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": d.lat || "20.00",
            "longitude": d.lng || "78.00"
        },
        "image": d.photos[0],
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": d.rating.toString(),
            "bestRating": "5",
            "worstRating": "1",
            "ratingCount": "120"
        }
    };
    
    output.innerText = JSON.stringify(schema, null, 4);
}

// =========================================================================
// ABOUT & CONTACT US INQUIRIES
// =========================================================================
function handleContactSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('cnt-name').value.trim();
    const email = document.getElementById('cnt-email').value.trim();
    const msg = document.getElementById('cnt-msg').value.trim();
    
    if (!name || !email || !msg) {
        alert("Please fill in all contact parameters.");
        return;
    }
    
    // Simulate API posting
    alert(`Dhanyavad ${name}!\n\nYour message regarding Bharat Tourism Explorer has been routed successfully.\nOur founder Satish Pandey will respond back to ${email} within 24 hours.`);
    
    // Reset Form
    document.getElementById('cnt-name').value = "";
    document.getElementById('cnt-email').value = "";
    document.getElementById('cnt-msg').value = "";
    
    // Award points
    addUserPoints(20);
}
