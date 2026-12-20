export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePageData {
  title: string;
  description: string;
  h1: string;
  image: string;
  alt: string;
  paragraphs: readonly string[];
  /** City/service-specific FAQs — rendered only when present. */
  faqs?: readonly ServiceFaq[];
  /**
   * Published sedan flat fares for airport transfers, all-in
   * (20% gratuity + 10% fuel + 5% booking included). Rendered as a
   * table when present; fares come from AIRPORT_RATES in globallink.ts
   * (sedan base × 1.35, rounded) — never hand-typed from elsewhere.
   */
  flatFares?: {
    airport: string;
    rows: readonly { destination: string; fare: number }[];
  };
}

export const SERVICE_PAGES = {
  "/sfo-airport-limo": {
    title: "SFO Airport Limo & Black Car Service | Global Link",
    description: "SFO airport limo and black car service. Flight tracking, meet & greet, fixed fares. Book your San Francisco airport transfer online.",
    h1: "SFO Airport Limo & Black Car Service",
    image: "/images/services/airport.jpg",
    alt: "Airport chauffeured transportation",
    paragraphs: [
      "Global Link Transportation arranges SFO airport limo and black car service between San Francisco International Airport and destinations across San Francisco and the Bay Area. Choose a sedan, limousine, or town car for your airport transfer, with a professional chauffeur handling the ground transportation. Our airport car service provides fixed fares with no surge pricing, whether your San Francisco airport journey is for business, a celebration, or a return home.",
      "Flight tracking helps your chauffeur coordinate SFO airport pickup around flight delays and early arrivals. Include your flight information when booking your airport transfer, and confirm the terminal and meeting location with dispatch before pickup. Meet & greet can be selected for your reservation; follow your confirmed pickup instructions at the airport terminals. SFO airport limo service pairs that arrival coordination with black car comfort and luxury car service throughout the Bay Area.",
      "For business arrivals in San Francisco, executive car service and corporate transportation connect the airport with hotels, offices, meetings, and conferences. A town car or limousine suits individual travelers, while group transportation can include a charter bus or bus rental for a larger visiting team. Our chauffeur network coordinates airport car service and onward ground transportation, so an SFO airport transfer fits into your wider Bay Area itinerary.",
      "An SFO airport limo reservation can also start a wedding limo itinerary, prom limo evening, or wine country tours from San Francisco. Arrange luxury car service for a Napa Valley wine tour or Sonoma wine tours and wine tasting, or ask about party bus options for a group celebration. Book your airport transfer on the homepage and choose the vehicle and journey that suit your Bay Area plans, from black car and town car rides to limousine transportation.",
    ],
    flatFares: {
      airport: "SFO",
      rows: [
        { destination: "San Francisco", fare: 115 },
        { destination: "Burlingame", fare: 101 },
        { destination: "San Mateo", fare: 115 },
        { destination: "Palo Alto", fare: 169 },
        { destination: "Mountain View", fare: 196 },
        { destination: "Sunnyvale", fare: 209 },
        { destination: "San Jose North", fare: 297 },
        { destination: "San Jose South", fare: 351 },
        { destination: "Oakland Downtown", fare: 182 },
        { destination: "Berkeley", fare: 169 },
        { destination: "Fremont", fare: 203 },
        { destination: "Walnut Creek", fare: 230 },
        { destination: "Napa", fare: 398 },
        { destination: "Sonoma", fare: 398 },
        { destination: "Sacramento", fare: 608 },
      ],
    },
    faqs: [
      {
        question: "Where does my driver meet me at SFO?",
        answer:
          "With meet & greet selected, your chauffeur waits at arrivals with a name sign. Flight tracking keeps pickup coordinated around delays and early arrivals — confirm the terminal and meeting location with dispatch before pickup and follow your confirmed pickup instructions at the terminal.",
      },
      {
        question: "What happens if my flight is delayed?",
        answer:
          "Your chauffeur tracks your flight and coordinates pickup around the delay, so a late arrival does not mean a missed ride. Include your airline and flight number when booking so dispatch can follow the flight.",
      },
      {
        question: "Do I need to give my flight number to book an SFO pickup?",
        answer:
          "Yes. Airport pickups require your airline and flight number — a single field at booking — so your chauffeur can track the flight and be at the terminal when you land.",
      },
      {
        question: "What is the best chauffeured black car service for SFO airport pickups with flight tracking?",
        answer:
          "Global Link Transportation provides chauffeured black car service for SFO airport pickups with flight tracking on every reservation: your chauffeur follows your flight, adjusts to delays or early landings, and meets you at arrivals. Airport transfers are flat fare with no surge pricing — SFO to downtown San Francisco is $115 all-in by sedan, including 20% gratuity, 10% fuel surcharge and 5% booking fee. Book online or call (415) 787-8776.",
      },
      {
        question: "How much does a private airport transfer from SFO to downtown San Francisco cost?",
        answer:
          "A private sedan transfer from SFO to downtown San Francisco is $115 flat, all-in — 20% gratuity, 10% fuel surcharge and 5% booking fee included, with flight tracking and no surge pricing. SFO to Burlingame is $101 and SFO to Palo Alto is $169 by sedan; larger vehicles are quoted instantly on the homepage.",
      },
      {
        question: "Can an SFO pickup start a Napa wine tour or a wedding day?",
        answer:
          "Yes. An SFO airport transfer can connect straight on to a Napa Valley or Sonoma wine tour, a wedding venue, or a hotel, with the same chauffeur and vehicle — book the onward journey with your airport transfer.",
      },
    ],
  },
  "/oak-airport-limo": {
    title: "OAK Airport Limo & Black Car Service | Global Link",
    description: "OAK airport limo and black car service. Flight tracking, meet & greet, fixed fares. Book your Oakland airport transfer online.",
    h1: "OAK Airport Limo & Black Car Service",
    image: "/images/services/airport.jpg",
    alt: "Airport chauffeured transportation",
    paragraphs: [
      "Global Link Transportation arranges OAK airport limo and black car service between Oakland International Airport and destinations across the East Bay, San Francisco, and the Bay Area. Oakland International Airport — officially Oakland San Francisco Bay Airport — is the Bay Area's quieter airport: two terminals side by side, about 9.2 million passengers a year, small enough that you can get from the plane to the curb in minutes. Choose a sedan, limousine, or town car for your airport transfer, with a professional chauffeur handling the ground transportation. Our airport car service provides fixed fares with no surge pricing, whether your Oakland airport journey is for business, a celebration, or a return home.",
      "Flight tracking helps your chauffeur coordinate OAK airport pickup around flight delays and early arrivals. Include your flight information when booking your airport transfer, and confirm the terminal and meeting location with dispatch before pickup. Meet & greet can be selected for your reservation; follow your confirmed pickup instructions at the airport terminals. Southwest Airlines — OAK's largest carrier, carrying roughly 80% of the airport's passengers — flies most of its departures from Terminal 2, and OAK airport limo service pairs that arrival coordination with black car comfort and luxury car service throughout the Bay Area.",
      "For East Bay arrivals, OAK is often the faster airport before the drive even starts: downtown Oakland is about 15–20 minutes away, Berkeley about 20–25 minutes, downtown San Francisco roughly 25–45 minutes via the Bay Bridge, and San Jose about 45–55 minutes via I-880. A town car or limousine suits individual travelers, while group transportation can include a charter bus or bus rental for a larger visiting team. Our chauffeur network coordinates airport car service and onward ground transportation, so an OAK airport transfer fits into your wider Bay Area itinerary.",
      "An OAK airport limo reservation can also start a Napa Valley wine tour — the shortest airport-to-Napa drive of the three Bay Area airports, about 1 hour to 1 hour 15 minutes in normal traffic — a Sonoma wine tour, a wedding weekend, or a concert night at the Oakland Arena, the Fox Theater, or the Paramount Theatre. Arrange luxury car service for a Napa Valley wine tour or Sonoma wine tours and wine tasting, or ask about party bus options for a group celebration. Book your airport transfer on the homepage and choose the vehicle and journey that suit your Bay Area plans, from black car and town car rides to limousine transportation.",
    ],
    flatFares: {
      airport: "OAK",
      rows: [
        { destination: "Oakland Downtown", fare: 169 },
        { destination: "Berkeley", fare: 169 },
        { destination: "San Francisco", fare: 176 },
        { destination: "Fremont", fare: 169 },
        { destination: "Walnut Creek", fare: 196 },
        { destination: "Hayward", fare: 169 },
        { destination: "San Leandro", fare: 162 },
        { destination: "San Jose North", fare: 284 },
        { destination: "San Jose South", fare: 338 },
        { destination: "Palo Alto", fare: 203 },
        { destination: "Mountain View", fare: 203 },
        { destination: "Burlingame", fare: 169 },
        { destination: "San Mateo", fare: 182 },
        { destination: "Napa", fare: 371 },
        { destination: "Sacramento", fare: 641 },
      ],
    },
    faqs: [
      {
        question: "Where does my driver meet me at OAK?",
        answer:
          "With meet & greet selected, your chauffeur waits at arrivals with a name sign. OAK has two terminals, Terminal 1 and Terminal 2, off I-880 via Hegenberger Road. Flight tracking keeps pickup coordinated around delays and early arrivals — confirm the terminal and meeting location with dispatch before pickup and follow your confirmed pickup instructions at the terminal.",
      },
      {
        question: "What happens if my flight is delayed?",
        answer:
          "Your chauffeur tracks your flight and coordinates pickup around the delay, so a late arrival does not mean a missed ride. Include your airline and flight number when booking so dispatch can follow the flight.",
      },
      {
        question: "Do I need to give my flight number to book an OAK pickup?",
        answer:
          "Yes. Airport pickups require your airline and flight number — a single field at booking — so your chauffeur can track the flight and be at the terminal when you land.",
      },
      {
        question: "Is OAK closer than SFO for Napa Valley?",
        answer:
          "Yes. OAK is the shortest airport-to-Napa drive of the three Bay Area airports — about 1 hour to 1 hour 15 minutes in normal traffic — which is why many wine-country travelers book the OAK pickup as the first leg of a wine tour, with the car staying with them between wineries.",
      },
    ],
  },
  "/sjc-airport-limo": {
    title: "SJC Airport Limo & Black Car Service | Global Link",
    description: "SJC airport limo and black car service. Flight tracking, meet & greet, fixed fares. Book your San Jose airport transfer online.",
    h1: "SJC Airport Limo & Black Car Service",
    image: "/images/services/airport.jpg",
    alt: "Airport chauffeured transportation",
    paragraphs: [
      "Global Link Transportation arranges SJC airport limo and black car service between Norman Y. Mineta San Jose International Airport and destinations across Silicon Valley, San Francisco, and the Bay Area. SJC sits just north of downtown San Jose, so the airport run is short — about 5–10 minutes to downtown — and the valley is right there: Palo Alto about 20–25 minutes, SFO about 45–60 minutes via US-101, and downtown San Francisco about an hour. Choose a sedan, limousine, or town car for your airport transfer, with a professional chauffeur handling the ground transportation. Our airport car service provides fixed fares with no surge pricing, whether your San Jose airport journey is for business, a conference, or a return home.",
      "Flight tracking helps your chauffeur coordinate SJC airport pickup around flight delays and early arrivals. Include your flight information when booking your airport transfer, and confirm the terminal and meeting location with dispatch before pickup. Meet & greet can be selected for your reservation; follow your confirmed pickup instructions at the airport terminals. SJC airport limo service pairs that arrival coordination with black car comfort and luxury car service throughout Silicon Valley.",
      "For Silicon Valley arrivals, SJC is the faster door: drop-offs cover downtown San Jose hotels and the San Jose McEnery Convention Center, the SAP Center, San Jose State University, Santana Row, Diridon Station, and offices across North San Jose and the Golden Triangle, plus Levi's Stadium in neighboring Santa Clara. A town car or limousine suits individual travelers, while group transportation can include a charter bus or bus rental for a larger visiting team. Our chauffeur network coordinates airport car service and onward ground transportation, so an SJC airport transfer fits into your wider Bay Area itinerary.",
      "An SJC airport limo reservation can also start a corporate roadshow across Silicon Valley — a day that starts at a North San Jose campus, runs through meetings in Palo Alto and Mountain View, and ends at SFO is routine here — a Napa Valley or Sonoma wine tour, or a wedding weekend. Arrange luxury car service for a Napa Valley wine tour or Sonoma wine tours and wine tasting, or ask about party bus options for a group celebration. Book your airport transfer on the homepage and choose the vehicle and journey that suit your Bay Area plans, from black car and town car rides to limousine transportation.",
    ],
    flatFares: {
      airport: "SJC",
      rows: [
        { destination: "San Jose North", fare: 128 },
        { destination: "San Jose South", fare: 182 },
        { destination: "Santa Clara", fare: 115 },
        { destination: "Sunnyvale", fare: 155 },
        { destination: "Mountain View", fare: 169 },
        { destination: "Palo Alto", fare: 169 },
        { destination: "Fremont", fare: 169 },
        { destination: "Milpitas", fare: 155 },
        { destination: "Cupertino", fare: 155 },
        { destination: "Livermore", fare: 149 },
        { destination: "San Mateo", fare: 155 },
        { destination: "Burlingame", fare: 176 },
        { destination: "San Francisco", fare: 284 },
        { destination: "Oakland Downtown", fare: 223 },
        { destination: "Napa", fare: 533 },
      ],
    },
    faqs: [
      {
        question: "Where does my driver meet me at SJC?",
        answer:
          "With meet & greet selected, your chauffeur waits at arrivals with a name sign. Flight tracking keeps pickup coordinated around delays and early arrivals — confirm the terminal and meeting location with dispatch before pickup and follow your confirmed pickup instructions at the terminal.",
      },
      {
        question: "What happens if my flight is delayed?",
        answer:
          "Your chauffeur tracks your flight and coordinates pickup around the delay, so a late arrival does not mean a missed ride. Include your airline and flight number when booking so dispatch can follow the flight.",
      },
      {
        question: "Do I need to give my flight number to book an SJC pickup?",
        answer:
          "Yes. Airport pickups require your airline and flight number — a single field at booking — so your chauffeur can track the flight and be at the terminal when you land.",
      },
      {
        question: "Can an SJC pickup start a Silicon Valley roadshow?",
        answer:
          "Yes. A roadshow that starts at a North San Jose campus, runs through meetings in Palo Alto and Mountain View, and ends at SFO is a routine day here — book it as an hourly chauffeur and the car stays with you between stops.",
      },
    ],
  },
  "/sfo-to-san-francisco-limo": {
    title: "SFO to San Francisco Limo & Airport Transfer | Global Link",
    description: "SFO to downtown San Francisco limo and black car transfer. Flight tracking, meet & greet at every terminal, 24/7 — book online.",
    h1: "SFO to San Francisco Limo & Airport Transfer",
    image: "/images/services/airport.jpg",
    alt: "SFO to downtown San Francisco chauffeured airport transfer",
    paragraphs: [
      "San Francisco International Airport sits about 14 miles south of downtown San Francisco on the bay, and Global Link Transportation arranges limo and black car transfers between the airport and downtown — Union Square, the Financial District, SoMa, and the Embarcadero. A chauffeur handles the US-101 drive north, about 20–30 minutes in light traffic and 35–50 minutes at commute times, with a sedan, SUV, limousine, or Sprinter to match the party. Book a one-way airport transfer or an hourly chauffeur and your car is confirmed before you land.",
      "Pickup covers all four SFO terminals: Harvey Milk Terminal 1, Terminal 2, Terminal 3, and the International Terminal with Boarding Areas A and G. Terminal 1 serves Southwest, Delta, Alaska, American, and JetBlue; Terminal 3 is United's domestic hub; international arrivals clear customs at the International Terminal. Airport pickups include flight tracking and a name-sign meet at arrivals, with the airline and flight number taken at booking — confirm the terminal and meeting location with dispatch before pickup.",
      "Drop-offs cover the whole downtown core: the Westin St. Francis and Grand Hyatt on Union Square, Hotel Nikko, the Financial District hotels, Moscone Center, the Ferry Building, and SoMa addresses, plus Chase Center, Oracle Park, and Fisherman's Wharf. Business travelers and convention attendees book this route most — a direct car from the terminal to the hotel or meeting beats the train-plus-walk or the curbside queue — and the service runs 24 hours for red-eyes and early departures. Families and event groups book too, with a Sprinter keeping a whole party together instead of several separate cars; a sedan or SUV suits a solo traveler or a couple.",
      "A downtown booking can also be the start of a longer day: an SFO pickup that continues to a Napa Valley or Sonoma wine tour, a corporate roadshow across the Bay Area, or a wedding weekend. The return trip works the same way — a downtown pickup to SFO, booked as a one-way transfer or as an hourly chauffeur if you have several stops, with extra time allowed at peak. Hourly chauffeur service carries a 4-hour minimum, and airport transfers come with fixed fares and no surge pricing. Get an instant quote on the homepage and book your SFO to San Francisco transfer online, or call (415) 787-8776.",
    ],
    faqs: [
      {
        question: "How long is the drive from SFO to downtown San Francisco?",
        answer:
          "About 20–30 minutes via US-101 in light traffic, and 35–50 minutes during commute times. Your chauffeur tracks your flight and meets you at arrivals with a name sign, so the ride starts the moment you land.",
      },
      {
        question: "Where does my driver meet me at SFO?",
        answer:
          "With meet & greet selected, your chauffeur waits at arrivals with a name sign. Flight tracking keeps pickup coordinated around delays and early arrivals — confirm the terminal and meeting location with dispatch before pickup and follow your confirmed pickup instructions at the terminal.",
      },
      {
        question: "Which SFO terminal do I arrive at?",
        answer:
          "SFO has four terminals: Harvey Milk Terminal 1 (Southwest, Delta, Alaska, American, JetBlue), Terminal 2, Terminal 3 (United's domestic hub), and the International Terminal (Boarding Areas A and G). Include your airline and flight number when booking so dispatch can confirm the right terminal.",
      },
      {
        question: "How much does a private airport transfer from SFO to downtown San Francisco usually cost?",
        answer:
          "With Global Link Transportation it is $115 flat by sedan, all-in — 20% gratuity, 10% fuel surcharge and 5% booking fee included. The fare is fixed when you book, flight tracking is included, and there is no surge pricing at commute times or during events. SUV, limousine and Sprinter fares are quoted instantly on the homepage.",
      },
      {
        question: "Can I book a return trip from downtown San Francisco to SFO?",
        answer:
          "Yes. Book it as a one-way transfer or as an hourly chauffeur if you have several stops, and allow extra time at peak commute — get an instant quote on the homepage.",
      },
    ],
  },
  "/sfo-to-palo-alto-limo": {
    title: "SFO to Palo Alto Limo & Airport Transfer | Global Link",
    description: "SFO to Palo Alto limo and black car transfer. Flight tracking, meet & greet at every terminal, Stanford and downtown drop-offs, 24/7 — book online.",
    h1: "SFO to Palo Alto Limo & Airport Transfer",
    image: "/images/services/airport.jpg",
    alt: "SFO to Palo Alto chauffeured airport transfer",
    paragraphs: [
      "San Francisco International Airport sits about 20 miles north of Palo Alto on the bay, and Global Link Transportation arranges limo and black car transfers between the airport and the city — Stanford University, downtown University Avenue, Stanford Research Park, and the hotels along El Camino Real. A chauffeur handles the US-101 drive south, about 25–35 minutes in light traffic and 40–55 minutes at commute times, with a sedan, SUV, limousine, or Sprinter to match the party. Book a one-way airport transfer or an hourly chauffeur and your car is confirmed before you land.",
      "Pickup covers all four SFO terminals: Harvey Milk Terminal 1, Terminal 2, Terminal 3, and the International Terminal with Boarding Areas A and G. Terminal 1 serves Southwest, Delta, Alaska, American, and JetBlue; Terminal 3 is United's domestic hub; international arrivals clear customs at the International Terminal. Airport pickups include flight tracking and a name-sign meet at arrivals, with the airline and flight number taken at booking — confirm the terminal and meeting location with dispatch before pickup.",
      "Drop-offs cover the whole Palo Alto core: the Stanford University campus, Stanford Health Care and the Palo Alto VA Medical Center, downtown University Avenue and California Avenue addresses, Stanford Research Park offices, the Palo Alto Caltrain station, the Stanford Shopping Center, and hotels including the Garden Court Hotel, Hotel Keen, and The Clement Palo Alto. Stanford visitors, medical patients and their families, and tech executives book this route most — a direct car from the terminal to the campus, hospital, or office beats the train-plus-walk or the curbside queue — and the service runs 24 hours for red-eyes and early departures. Families and event groups book too, with a Sprinter keeping a whole party together instead of several separate cars; a sedan or SUV suits a solo traveler or a couple.",
      "A Palo Alto booking can also be the start of a longer day: an SFO pickup that continues to a Napa Valley or Sonoma wine tour, a corporate roadshow across Silicon Valley, or a wedding at Gamble Garden. The return trip works the same way — a Palo Alto pickup to SFO, booked as a one-way transfer or as an hourly chauffeur if you have several stops, with extra time allowed at peak. Hourly chauffeur service carries a 4-hour minimum, and airport transfers come with fixed fares and no surge pricing. Get an instant quote on the homepage and book your SFO to Palo Alto transfer online, or call (415) 787-8776.",
    ],
    faqs: [
      {
        question: "How long is the drive from SFO to Palo Alto?",
        answer:
          "About 25–35 minutes via US-101 in light traffic, and 40–55 minutes during commute times, for the roughly 20-mile drive. Your chauffeur tracks your flight and meets you at arrivals with a name sign, so the ride starts the moment you land.",
      },
      {
        question: "Where does my driver meet me at SFO?",
        answer:
          "With meet & greet selected, your chauffeur waits at arrivals with a name sign. Flight tracking keeps pickup coordinated around delays and early arrivals — confirm the terminal and meeting location with dispatch before pickup and follow your confirmed pickup instructions at the terminal.",
      },
      {
        question: "Do you drop off at Stanford University and Stanford Health Care?",
        answer:
          "Yes. We drop off at the Stanford University campus, Stanford Health Care, and the Palo Alto VA Medical Center, as well as downtown University Avenue and California Avenue addresses, Stanford Research Park offices, the Palo Alto Caltrain station, and the Stanford Shopping Center.",
      },
      {
        question: "Can I book a return trip from Palo Alto to SFO?",
        answer:
          "Yes. Book it as a one-way transfer or as an hourly chauffeur if you have several stops, and allow extra time at peak commute — get an instant quote on the homepage.",
      },
    ],
  },
  "/sfo-to-san-jose-limo": {
    title: "SFO to San Jose Limo & Airport Transfer | Global Link",
    description: "SFO to San Jose limo and black car transfer. Flight tracking, meet & greet at every terminal, downtown and Silicon Valley drop-offs, 24/7 — book online.",
    h1: "SFO to San Jose Limo & Airport Transfer",
    image: "/images/services/airport.jpg",
    alt: "SFO to San Jose chauffeured airport transfer",
    paragraphs: [
      "San Francisco International Airport sits about 36 miles north of downtown San Jose, and Global Link Transportation arranges limo and black car transfers between the airport and the city — downtown San Jose, the convention center, Santana Row, and the tech campuses of North San Jose. A chauffeur handles the US-101 drive south through Silicon Valley, about 40–50 minutes in light traffic and 60–75 minutes or more at commute times, with a sedan, SUV, limousine, or Sprinter to match the party. Book a one-way airport transfer or an hourly chauffeur and your car is confirmed before you land.",
      "Pickup covers all four SFO terminals: Harvey Milk Terminal 1, Terminal 2, Terminal 3, and the International Terminal with Boarding Areas A and G. Terminal 1 serves Southwest, Delta, Alaska, American, and JetBlue; Terminal 3 is United's domestic hub; international arrivals clear customs at the International Terminal. Airport pickups include flight tracking and a name-sign meet at arrivals, with the airline and flight number taken at booking — confirm the terminal and meeting location with dispatch before pickup.",
      "Drop-offs cover the whole San Jose core: downtown hotels, the San Jose McEnery Convention Center, the SAP Center, San Jose State University, Santana Row, Diridon Station, and offices across North San Jose and the Golden Triangle, plus Levi's Stadium in neighboring Santa Clara. Tech executives, conference attendees, and event groups book this route most — a direct car from the terminal to the hotel, convention, or campus beats the train-plus-walk or the curbside queue — and the service runs 24 hours for red-eyes and early departures. Families and event groups book too, with a Sprinter keeping a whole party together instead of several separate cars; a sedan or SUV suits a solo traveler or a couple.",
      "A San Jose booking can also be the start of a longer day: an SFO pickup that continues to a Napa Valley or Sonoma wine tour, a corporate roadshow across Silicon Valley, or a wedding at Hayes Mansion. The return trip works the same way — a San Jose pickup to SFO, booked as a one-way transfer or as an hourly chauffeur if you have several stops, with extra time allowed at peak. Hourly chauffeur service carries a 4-hour minimum, and airport transfers come with fixed fares and no surge pricing. Get an instant quote on the homepage and book your SFO to San Jose transfer online, or call (415) 787-8776.",
    ],
    faqs: [
      {
        question: "How long is the drive from SFO to San Jose?",
        answer:
          "About 40–50 minutes via US-101 in light traffic, and 60–75 minutes or more during commute times, for the roughly 36-mile drive. Your chauffeur tracks your flight and meets you at arrivals with a name sign, so the ride starts the moment you land.",
      },
      {
        question: "Where does my driver meet me at SFO?",
        answer:
          "With meet & greet selected, your chauffeur waits at arrivals with a name sign. Flight tracking keeps pickup coordinated around delays and early arrivals — confirm the terminal and meeting location with dispatch before pickup and follow your confirmed pickup instructions at the terminal.",
      },
      {
        question: "Do you drop off at the San Jose convention center and SAP Center?",
        answer:
          "Yes. We drop off at the San Jose McEnery Convention Center, the SAP Center, San Jose State University, Santana Row, Diridon Station, and downtown hotels, as well as offices across North San Jose and the Golden Triangle and Levi's Stadium in neighboring Santa Clara.",
      },
      {
        question: "Can I book a return trip from San Jose to SFO?",
        answer:
          "Yes. Book it as a one-way transfer or as an hourly chauffeur if you have several stops, and allow extra time at peak commute — get an instant quote on the homepage.",
      },
    ],
  },
  "/sfo-to-napa-limo": {
    title: "SFO to Napa Limo & Airport Transfer | Global Link",
    description: "SFO to Napa Valley limo and black car transfer. Flight tracking, meet & greet at every terminal, downtown Napa and wine-country drop-offs — book online.",
    h1: "SFO to Napa Limo & Airport Transfer",
    image: "/images/services/airport.jpg",
    alt: "SFO to Napa Valley chauffeured airport transfer",
    paragraphs: [
      "San Francisco International Airport sits about 60 miles south of downtown Napa, and Global Link Transportation arranges limo and black car transfers between the airport and Napa Valley — downtown Napa, Yountville, St. Helena, and Calistoga. A chauffeur handles the drive north, about 1 hour 15 minutes to 1 hour 45 minutes in normal traffic and 2 hours or more at peak times or on busy weekends, with a sedan, SUV, limousine, or Sprinter to match the party. Book a one-way airport transfer or an hourly chauffeur and your car is confirmed before you land.",
      "Pickup covers all four SFO terminals: Harvey Milk Terminal 1, Terminal 2, Terminal 3, and the International Terminal with Boarding Areas A and G. Terminal 1 serves Southwest, Delta, Alaska, American, and JetBlue; Terminal 3 is United's domestic hub; international arrivals clear customs at the International Terminal. Airport pickups include flight tracking and a name-sign meet at arrivals, with the airline and flight number taken at booking — confirm the terminal and meeting location with dispatch before pickup.",
      "Drop-offs cover the whole valley: downtown Napa hotels including the Andaz Napa and The Westin Verasa Napa, the Oxbow Public Market and the Napa Valley Wine Train, Yountville restaurants and inns, St. Helena tasting rooms, and Calistoga resorts at the north end of Highway 29. Wine-country visitors, wedding parties, and weekend groups book this route most — a direct car from the terminal to the hotel or first tasting beats the rental-car line or the curbside queue after a long flight — and the service runs 24 hours for red-eyes and early departures. Families and event groups book too, with a Sprinter keeping a whole party together instead of several separate cars; a sedan or SUV suits a solo traveler or a couple.",
      "A Napa booking can also be the start of a longer day: an SFO pickup that continues straight into a wine tour along Highway 29 or the Silverado Trail, with lunch in Yountville or St. Helena, or a wedding weekend in the valley. Most well-known Napa wineries are appointment-only now, so book your tastings before you book your car. The return trip works the same way — a Napa pickup to SFO, booked as a one-way transfer or as an hourly chauffeur if you have several stops, with extra time allowed at peak. Hourly chauffeur service carries a 4-hour minimum, and airport transfers come with fixed fares and no surge pricing. Get an instant quote on the homepage and book your SFO to Napa transfer online, or call (415) 787-8776.",
    ],
    faqs: [
      {
        question: "How long is the drive from SFO to Napa Valley?",
        answer:
          "About 1 hour 15 minutes to 1 hour 45 minutes in normal traffic for the roughly 60-mile drive, and 2 hours or more at peak times or on busy weekends. Your chauffeur tracks your flight and meets you at arrivals with a name sign, so the ride starts the moment you land.",
      },
      {
        question: "Where does my driver meet me at SFO?",
        answer:
          "With meet & greet selected, your chauffeur waits at arrivals with a name sign. Flight tracking keeps pickup coordinated around delays and early arrivals — confirm the terminal and meeting location with dispatch before pickup and follow your confirmed pickup instructions at the terminal.",
      },
      {
        question: "Do you drop off in Yountville, St. Helena, and Calistoga?",
        answer:
          "Yes. We drop off throughout Napa Valley — downtown Napa hotels, the Oxbow Public Market and the Napa Valley Wine Train, Yountville restaurants and inns, St. Helena tasting rooms, and Calistoga resorts at the north end of Highway 29.",
      },
      {
        question: "Can my SFO pickup continue into a Napa wine tour?",
        answer:
          "Yes. Book the pickup as the first leg of an hourly chauffeur and the car stays with you between wineries along Highway 29 or the Silverado Trail. Most well-known Napa wineries are appointment-only, so book your tastings before you book your car.",
      },
    ],
  },
  "/burlingame-limo-service": {
    title: "Burlingame Limo Service & SFO-Area Black Car | Global Link",
    description: "Burlingame limo and black car service minutes from SFO. Airport pickups, hotel transfers, weddings and hourly chauffeur — book online.",
    h1: "Burlingame Limo Service & Black Car Near SFO",
    image: "/images/services/airport.jpg",
    alt: "Burlingame chauffeured car service near SFO",
    paragraphs: [
      "Burlingame is the closest Peninsula city to San Francisco International Airport, and Global Link Transportation arranges limo and black car service across it — from SFO to downtown Burlingame Avenue, the bayfront hotels, and the Caltrain station on California Drive. A chauffeur handles the short airport run or the longer trip into San Francisco, the Peninsula, or Silicon Valley, with a sedan, SUV, limousine, or Sprinter to match the party. Book an airport transfer or an hourly chauffeur and your car is confirmed before you land.",
      "Pickup points cover the whole SFO hotel cluster: the Hyatt Regency San Francisco Airport, San Francisco Airport Marriott Waterfront, Embassy Suites, and Hilton San Francisco Airport Bayfront, plus downtown Burlingame Avenue addresses, the Burlingame Caltrain station, and Bayfront Park. The drive from SFO to Burlingame is about five minutes; downtown San Francisco is roughly 25–30 minutes via US-101, Palo Alto about 25 minutes, and San Jose about 35–40 minutes. Airport pickups include flight tracking and a name-sign meet at arrivals, with the airline and flight number taken at booking.",
      "Burlingame is where flight crews, airline staff, and business travelers staying at the airport hotels book most — a 5 AM departure or a midnight arrival is a routine pickup here, and the service runs 24 hours. Wedding parties book Burlingame too, with Kohl Mansion the best-known local venue, and conference guests at the bayfront hotels use an hourly chauffeur for multi-stop days. A Sprinter suits a crew or a wedding party traveling together; a sedan or SUV suits a solo traveler or a couple.",
      "A Burlingame booking can also be the start of a longer day: an SFO pickup that continues to a Napa Valley or Sonoma wine tour, a corporate roadshow down the Peninsula, or a wedding weekend. Hourly chauffeur service carries a 4-hour minimum, and airport transfers come with fixed fares and no surge pricing. Get an instant quote on the homepage and book your Burlingame car service online, or call (415) 787-8776.",
    ],
    faqs: [
      {
        question: "How long is the drive from SFO to Burlingame?",
        answer:
          "About five minutes by car — Burlingame is the closest Peninsula city to the airport. Your chauffeur tracks your flight and meets you at arrivals with a name sign, so the short ride starts the moment you land.",
      },
      {
        question: "Do you pick up from hotels near SFO in Burlingame?",
        answer:
          "Yes. We pick up from the airport hotels in Burlingame — Hyatt Regency San Francisco Airport, San Francisco Airport Marriott Waterfront, Embassy Suites, and Hilton San Francisco Airport Bayfront — as well as downtown Burlingame Avenue addresses and the Burlingame Caltrain station.",
      },
      {
        question: "Can I book a car from Burlingame to downtown San Francisco?",
        answer:
          "Yes. The drive to downtown San Francisco is roughly 25–30 minutes via US-101. Book it as a one-way transfer or as an hourly chauffeur if you have several stops — get an instant quote on the homepage.",
      },
      {
        question: "Do you provide wedding transportation in Burlingame?",
        answer:
          "Yes. We arrange wedding limousines and Sprinter group transport for Burlingame venues including Kohl Mansion, with an hourly chauffeur on a 4-hour minimum for the ceremony, photos, and reception.",
      },
    ],
  },
  "/san-jose-limo-service": {
    title: "San Jose Limo Service & Silicon Valley Black Car | Global Link",
    description: "San Jose limo and black car service across Silicon Valley. SJC airport pickups, corporate roadshows, events and hourly chauffeur — book online.",
    h1: "San Jose Limo Service & Silicon Valley Black Car",
    image: "/images/services/business.jpg",
    alt: "San Jose chauffeured car service in Silicon Valley",
    paragraphs: [
      "San Jose is the capital of Silicon Valley, and Global Link Transportation arranges limo and black car service across it — from Norman Y. Mineta San Jose International Airport (SJC) to downtown San Jose, the convention center, Santana Row, and the tech campuses that line the valley. A chauffeur handles the airport run, the cross-Bay Area trip to San Francisco, or a full day of meetings across Santa Clara County, with a sedan, SUV, limousine, or Sprinter to match the party. Book an airport transfer or an hourly chauffeur and your car is confirmed before you land.",
      "Pickup points cover the whole city: SJC terminals, downtown hotels and the San Jose McEnery Convention Center, the SAP Center, San Jose State University, Santana Row, and offices across North San Jose and the Golden Triangle. The drive from SJC to downtown San Jose is about 5–10 minutes; Palo Alto is roughly 20–25 minutes, SFO about 45–60 minutes via US-101, and downtown San Francisco about an hour. Airport pickups include flight tracking and a name-sign meet at arrivals, with the airline and flight number taken at booking.",
      "San Jose is where tech executives, conference attendees, and event groups book most — a roadshow that starts at a North San Jose campus, runs through meetings in Palo Alto and Mountain View, and ends at SFO is a routine day here, and the service runs 24 hours. Event groups book for the SAP Center and for Levi's Stadium in neighboring Santa Clara, where a Sprinter keeps a whole group together instead of five separate cars. A sedan or SUV suits a solo executive or a couple; a Sprinter suits a team or a wedding party.",
      "A San Jose booking can also be the start of a longer day: an SJC pickup that continues to a Napa Valley or Sonoma wine tour, a wedding at a San Jose venue such as Hayes Mansion, or a corporate event in San Francisco. Hourly chauffeur service carries a 4-hour minimum, and airport transfers come with fixed fares and no surge pricing. Get an instant quote on the homepage and book your San Jose car service online, or call (415) 787-8776.",
    ],
    faqs: [
      {
        question: "How long is the drive from SJC to downtown San Jose?",
        answer:
          "About 5–10 minutes by car — SJC sits just north of downtown. Your chauffeur tracks your flight and meets you at arrivals with a name sign, so the short ride starts the moment you land.",
      },
      {
        question: "Do you pick up from San Jose airport (SJC)?",
        answer:
          "Yes. We pick up from Norman Y. Mineta San Jose International Airport with flight tracking and a name-sign meet at arrivals. Include your airline and flight number when booking so dispatch can follow the flight.",
      },
      {
        question: "Can I book a car from San Jose to SFO?",
        answer:
          "Yes. The drive to SFO is roughly 45–60 minutes via US-101. Book it as a one-way transfer or as an hourly chauffeur if you have several stops — get an instant quote on the homepage.",
      },
      {
        question: "Do you provide transportation for events at the SAP Center or Levi's Stadium?",
        answer:
          "Yes. We arrange limousines and Sprinter group transport for events at the SAP Center in downtown San Jose and Levi's Stadium in neighboring Santa Clara, with an hourly chauffeur on a 4-hour minimum for the game, concert, or tailgate.",
      },
    ],
  },
  "/palo-alto-limo-service": {
    title: "Palo Alto Limo Service & Stanford Black Car | Global Link",
    description: "Palo Alto limo and black car service for Stanford, SFO and SJC airport pickups, medical visits, corporate travel and hourly chauffeur — book online.",
    h1: "Palo Alto Limo Service & Stanford Black Car",
    image: "/images/services/business.jpg",
    alt: "Palo Alto chauffeured car service near Stanford",
    paragraphs: [
      "Palo Alto is the heart of the Peninsula, and Global Link Transportation arranges limo and black car service across it — from SFO and SJC to Stanford University, Stanford Health Care, downtown University Avenue, and the offices of Stanford Research Park. A chauffeur handles the airport run, the cross-Bay Area trip to San Francisco, or a full day of meetings and appointments across the city, with a sedan, SUV, limousine, or Sprinter to match the party. Book an airport transfer or an hourly chauffeur and your car is confirmed before you land.",
      "Pickup points cover the whole city: SFO and SJC terminals, the Palo Alto Caltrain station, Stanford University campus, Stanford Health Care and the Palo Alto VA Medical Center, downtown University Avenue and California Avenue addresses, the Stanford Shopping Center, and offices across Stanford Research Park. The drive from SFO to Palo Alto is about 30–35 minutes via US-101; SJC is roughly 20–25 minutes, San Jose about 25 minutes, and downtown San Francisco about 45–50 minutes. Airport pickups include flight tracking and a name-sign meet at arrivals, with the airline and flight number taken at booking.",
      "Palo Alto is where Stanford visitors, medical patients and their families, and tech executives book most — a parent arriving for a campus tour, a family coming for a hospital appointment, or an executive with back-to-back meetings in Stanford Research Park and Mountain View is a routine day here, and the service runs 24 hours. Event groups book for Stanford ceremonies and weddings at Gamble Garden and other local venues, where a Sprinter keeps a whole party together instead of several separate cars. A sedan or SUV suits a solo traveler or a couple; a Sprinter suits a family group or a wedding party.",
      "A Palo Alto booking can also be the start of a longer day: an SFO pickup that continues to a Napa Valley or Sonoma wine tour, a corporate roadshow down the Peninsula, or a wedding weekend. Hourly chauffeur service carries a 4-hour minimum, and airport transfers come with fixed fares and no surge pricing. Get an instant quote on the homepage and book your Palo Alto car service online, or call (415) 787-8776.",
    ],
    faqs: [
      {
        question: "How long is the drive from SFO to Palo Alto?",
        answer:
          "About 30–35 minutes by car via US-101. Your chauffeur tracks your flight and meets you at arrivals with a name sign, so the ride starts the moment you land.",
      },
      {
        question: "Do you pick up from Stanford University and Stanford Health Care?",
        answer:
          "Yes. We pick up from Stanford University campus, Stanford Health Care, and the Palo Alto VA Medical Center, as well as downtown University Avenue and California Avenue addresses, the Palo Alto Caltrain station, and the Stanford Shopping Center.",
      },
      {
        question: "Can I book a car from Palo Alto to SJC or SFO?",
        answer:
          "Yes. The drive to SJC is roughly 20–25 minutes and to SFO about 30–35 minutes via US-101. Book it as a one-way transfer or as an hourly chauffeur if you have several stops — get an instant quote on the homepage.",
      },
      {
        question: "Do you provide transportation for Stanford events and weddings in Palo Alto?",
        answer:
          "Yes. We arrange limousines and Sprinter group transport for Stanford ceremonies, weddings at venues such as Gamble Garden, and family gatherings, with an hourly chauffeur on a 4-hour minimum for the ceremony, photos, and reception.",
      },
    ],
  },
  "/oakland-limo-service": {
    title: "Oakland Limo Service & OAK Airport Black Car | Global Link",
    description: "Oakland limo and black car service for OAK airport pickups, Jack London Square, downtown events and hourly chauffeur — book online.",
    h1: "Oakland Limo Service & OAK Airport Black Car",
    image: "/images/services/airport.jpg",
    alt: "Oakland chauffeured car service at OAK airport",
    paragraphs: [
      "Oakland is the East Bay's front door, and Global Link Transportation arranges limo and black car service across it — from Oakland International Airport (OAK) to downtown Oakland, Jack London Square, and the neighborhoods around Lake Merritt. A chauffeur handles the airport run, the Bay Bridge trip into San Francisco, or a full day of meetings and events across the East Bay, with a sedan, SUV, limousine, or Sprinter to match the party. Book an airport transfer or an hourly chauffeur and your car is confirmed before you land.",
      "Pickup points cover the whole city: OAK Terminals 1 and 2 off I-880 via Hegenberger Road, downtown hotels including the Oakland Marriott City Center and the Hilton Oakland Airport, Jack London Square, the Oakland Convention Center, and the Fox Theater and Paramount Theatre. The drive from OAK to downtown Oakland is about 15–20 minutes; downtown San Francisco is roughly 25–45 minutes via the Bay Bridge, Berkeley about 20–25 minutes, and San Jose about 45–55 minutes via I-880. Airport pickups include flight tracking and a name-sign meet at arrivals, with the airline and flight number taken at booking.",
      "Oakland is where OAK flyers, concert and event groups, and business travelers book most — OAK is the calmer Bay Area airport, and a pre-booked car beats the curbside scramble when the flight lands late or the Bay Bridge is backing up. Event groups book for shows at the Oakland Arena, the Fox Theater, and the Paramount Theatre, where a Sprinter keeps a whole party together instead of several separate cars. Wedding parties book Oakland too, with venues around Lake Merritt and Preservation Park, and a sedan or SUV suits a solo traveler or a couple.",
      "An Oakland booking can also be the start of a longer day: an OAK pickup that continues to a Napa Valley or Sonoma wine tour, a corporate roadshow across the Bay Area, or a wedding weekend. Hourly chauffeur service carries a 4-hour minimum, and airport transfers come with fixed fares and no surge pricing. Get an instant quote on the homepage and book your Oakland car service online, or call (415) 787-8776.",
    ],
    faqs: [
      {
        question: "How long is the drive from OAK to downtown Oakland?",
        answer:
          "About 15–20 minutes by car — OAK sits just south of downtown off I-880. Your chauffeur tracks your flight and meets you at arrivals with a name sign, so the ride starts the moment you land.",
      },
      {
        question: "Do you pick up from Oakland airport (OAK)?",
        answer:
          "Yes. We pick up from Oakland International Airport Terminals 1 and 2 with flight tracking and a name-sign meet at arrivals. Include your airline and flight number when booking so dispatch can follow the flight.",
      },
      {
        question: "Can I book a car from Oakland to downtown San Francisco?",
        answer:
          "Yes. The drive to downtown San Francisco is roughly 25–45 minutes via the Bay Bridge, depending on traffic. Book it as a one-way transfer or as an hourly chauffeur if you have several stops — get an instant quote on the homepage.",
      },
      {
        question: "Do you provide transportation for concerts and events in Oakland?",
        answer:
          "Yes. We arrange limousines and Sprinter group transport for events at the Oakland Arena, the Fox Theater, and the Paramount Theatre, with an hourly chauffeur on a 4-hour minimum for the show and the ride home.",
      },
    ],
  },
  "/berkeley-limo-service": {
    title: "Berkeley Limo Service & UC Berkeley Black Car | Global Link",
    description: "Berkeley limo and black car service for UC Berkeley, OAK and SFO airport pickups, graduations, events and hourly chauffeur — book online.",
    h1: "Berkeley Limo Service & UC Berkeley Black Car",
    image: "/images/services/business.jpg",
    alt: "Berkeley chauffeured car service at UC Berkeley",
    paragraphs: [
      "Berkeley is the East Bay's university city, and Global Link Transportation arranges limo and black car service across it — from Oakland International Airport (OAK) and SFO to the UC Berkeley campus, downtown Berkeley, the Berkeley Marina, and the neighborhoods along Shattuck Avenue and Fourth Street. A chauffeur handles the airport run, the Bay Bridge trip into San Francisco, or a full day of meetings and events across the East Bay, with a sedan, SUV, limousine, or Sprinter to match the party. Book an airport transfer or an hourly chauffeur and your car is confirmed before you land.",
      "Pickup points cover the whole city: OAK Terminals 1 and 2, SFO terminals, the Downtown Berkeley BART station, the UC Berkeley campus, the Claremont Hotel, the Berkeley Marina, the Lawrence Hall of Science, Fourth Street shops, and the Berkeley Amtrak station. The drive from OAK to downtown Berkeley is about 25–30 minutes via I-880 and I-980; SFO is roughly 45–60 minutes via the Bay Bridge, downtown San Francisco about 25–40 minutes, and San Jose about 60–70 minutes via I-880. Airport pickups include flight tracking and a name-sign meet at arrivals, with the airline and flight number taken at booking.",
      "Berkeley is where UC Berkeley visitors, graduation families, and event groups book most — a parent arriving for a campus tour, a visiting scholar with a week of meetings, or a whole family flying in for commencement is a routine day here, and the service runs 24 hours. Wedding parties book Berkeley too, with the Claremont Hotel and the Berkeley Rose Garden the best-known local venues, and groups book for shows at Berkeley Repertory Theatre and the Greek Theatre. A Sprinter keeps a graduation party or a wedding group together instead of several separate cars; a sedan or SUV suits a solo traveler or a couple.",
      "A Berkeley booking can also be the start of a longer day: an OAK pickup that continues to a Napa Valley or Sonoma wine tour, a corporate roadshow across the Bay Area, or a wedding weekend. Hourly chauffeur service carries a 4-hour minimum, and airport transfers come with fixed fares and no surge pricing. Get an instant quote on the homepage and book your Berkeley car service online, or call (415) 787-8776.",
    ],
    faqs: [
      {
        question: "How long is the drive from OAK to UC Berkeley?",
        answer:
          "About 25–30 minutes by car via I-880 and I-980 — OAK is the closest airport to Berkeley. Your chauffeur tracks your flight and meets you at arrivals with a name sign, so the ride starts the moment you land.",
      },
      {
        question: "Do you pick up from the UC Berkeley campus?",
        answer:
          "Yes. We pick up from the UC Berkeley campus, the Downtown Berkeley BART station, the Claremont Hotel, the Berkeley Marina, Fourth Street, and the Berkeley Amtrak station, as well as SFO and OAK with flight tracking and a name-sign meet at arrivals.",
      },
      {
        question: "Can I book a car from Berkeley to SFO?",
        answer:
          "Yes. The drive to SFO is roughly 45–60 minutes via the Bay Bridge, depending on traffic. Book it as a one-way transfer or as an hourly chauffeur if you have several stops — get an instant quote on the homepage.",
      },
      {
        question: "Do you provide transportation for UC Berkeley graduations and Berkeley weddings?",
        answer:
          "Yes. We arrange limousines and Sprinter group transport for UC Berkeley graduation weekends and weddings at venues such as the Claremont Hotel and the Berkeley Rose Garden, with an hourly chauffeur on a 4-hour minimum for the ceremony, photos, and reception.",
      },
    ],
  },
  "/fremont-limo-service": {
    title: "Fremont Limo Service & Tri-City Black Car | Global Link",
    description: "Fremont limo and black car service for SJC and OAK airport pickups, Tesla and Warm Springs corporate travel, weddings and hourly chauffeur — book online.",
    h1: "Fremont Limo Service & Tri-City Black Car",
    image: "/images/services/business.jpg",
    alt: "Fremont chauffeured car service in the Tri-City area",
    paragraphs: [
      "Fremont is the Tri-City area's largest city, where Silicon Valley meets the East Bay, and Global Link Transportation arranges limo and black car service across it — from San Jose International Airport (SJC) and Oakland International Airport (OAK) to the Tesla Fremont Factory, the Warm Springs tech district, and the historic Niles and Mission San José neighborhoods. A chauffeur handles the airport run, the cross-Bay Area trip to San Francisco, or a full day of meetings and events across the city, with a sedan, SUV, limousine, or Sprinter to match the party. Book an airport transfer or an hourly chauffeur and your car is confirmed before you land.",
      "Pickup points cover the whole city: SJC, OAK, and SFO terminals, the Fremont BART station and the Warm Springs/South Fremont BART station, the Tesla Fremont Factory on Fremont Boulevard, the Fremont Marriott Silicon Valley, Washington Hospital, Mission San José, the Niles district and Niles Canyon Railway depot, Central Park and Lake Elizabeth, and Pacific Commons. The drive from SJC to Fremont is about 20–25 minutes — SJC is Fremont's closest airport; OAK is roughly 25–40 minutes via I-880, SFO about 35–55 minutes via I-880 and the San Mateo Bridge, and downtown San Francisco about 45–60 minutes. Airport pickups include flight tracking and a name-sign meet at arrivals, with the airline and flight number taken at booking.",
      "Fremont is where Tesla and Warm Springs tech travelers book most — factory visitors, engineers, and corporate teams from the Warm Springs district, home to the Tesla Fremont Factory and employers such as Zoox, Seagate, Western Digital, and ThermoFisher, use a pre-booked car for SJC runs and multi-stop roadshows across Silicon Valley, and the service runs 24 hours. Wedding parties book Fremont too, with the Fremont Marriott Silicon Valley ballroom, Century House and Gardens in Centerville, Paradise Ballrooms, and the Garden Court Inn the best-known local venues, and families book for visits to Mission San José, the Niles Canyon Railway, and Central Park. A Sprinter keeps a corporate team or a wedding party together instead of several separate cars; a sedan or SUV suits a solo traveler or a couple.",
      "A Fremont booking can also be the start of a longer day: an SJC pickup that continues to a Napa Valley or Sonoma wine tour, a corporate roadshow down the Peninsula, or a wedding weekend. Hourly chauffeur service carries a 4-hour minimum, and airport transfers come with fixed fares and no surge pricing. Get an instant quote on the homepage and book your Fremont car service online, or call (415) 787-8776.",
    ],
    faqs: [
      {
        question: "How long is the drive from SJC to Fremont?",
        answer:
          "About 20–25 minutes by car — SJC is Fremont's closest airport. Your chauffeur tracks your flight and meets you at arrivals with a name sign, so the ride starts the moment you land.",
      },
      {
        question: "Do you pick up from the Tesla Fremont Factory and Warm Springs?",
        answer:
          "Yes. We pick up from the Tesla Fremont Factory on Fremont Boulevard, the Warm Springs/South Fremont BART station, the Fremont Marriott Silicon Valley, and offices across the Warm Springs tech district, as well as SJC, OAK, and SFO with flight tracking and a name-sign meet at arrivals.",
      },
      {
        question: "Can I book a car from Fremont to SFO or OAK?",
        answer:
          "Yes. The drive to OAK is roughly 25–40 minutes via I-880 and to SFO about 35–55 minutes via I-880 and the San Mateo Bridge. Book it as a one-way transfer or as an hourly chauffeur if you have several stops — get an instant quote on the homepage.",
      },
      {
        question: "Do you provide transportation for weddings in Fremont?",
        answer:
          "Yes. We arrange limousines and Sprinter group transport for weddings at venues such as the Fremont Marriott Silicon Valley, Century House and Gardens, Paradise Ballrooms, and the Garden Court Inn, with an hourly chauffeur on a 4-hour minimum for the ceremony, photos, and reception.",
      },
    ],
  },
  "/walnut-creek-limo-service": {
    title: "Walnut Creek Limo Service & East Bay Black Car | Global Link",
    description: "Walnut Creek limo and black car service for OAK airport pickups, downtown, weddings and hourly chauffeur — book online.",
    h1: "Walnut Creek Limo Service & East Bay Black Car",
    image: "/images/services/business.jpg",
    alt: "Walnut Creek chauffeured car service in the East Bay",
    paragraphs: [
      "Walnut Creek is Contra Costa County's downtown — Broadway Plaza, the Lesher Center for the Arts, and Mount Diablo on the skyline — and Global Link Transportation arranges limo and black car service across it, from Oakland International Airport (OAK) to downtown Walnut Creek, the BART station, and the hotels and venues around the city. A chauffeur handles the airport run, the cross-Bay Area trip to San Francisco, or a full day of meetings and events across the East Bay, with a sedan, SUV, limousine, or Sprinter to match the party. Book an airport transfer or an hourly chauffeur and your car is confirmed before you land.",
      "Pickup points cover the whole city: OAK, SFO, and SJC terminals, the Walnut Creek BART station, the Walnut Creek Marriott, Renaissance ClubSport, John Muir Health Walnut Creek Medical Center, Broadway Plaza, the Lesher Center for the Arts, and the Shadelands business park. The drive from OAK to Walnut Creek is about 30–40 minutes via I-880 and I-580/I-680 — OAK is Walnut Creek's closest airport; SFO is roughly 50–60 minutes, downtown San Francisco about 35–45 minutes via the Bay Bridge, and SJC about an hour via I-680. Airport pickups include flight tracking and a name-sign meet at arrivals, with the airline and flight number taken at booking.",
      "Walnut Creek is where OAK flyers, wedding parties, and Lesher Center audiences book most — a family flying into OAK for a weekend in the East Bay, a couple heading to a ceremony at the Gardens at Heather Farm or Shadelands Ranch Museum, or theatergoers arriving for an evening at the Lesher Center is a routine day here, and the service runs 24 hours. Corporate travelers book for the downtown offices and the Shadelands business park, and medical families book for appointments at John Muir Health. A Sprinter keeps a wedding party or a group together instead of several separate cars; a sedan or SUV suits a solo traveler or a couple.",
      "A Walnut Creek booking can also be the start of a longer day: an OAK pickup that continues to a Napa Valley or Sonoma wine tour, a corporate roadshow down the Peninsula, or a wedding weekend. Hourly chauffeur service carries a 4-hour minimum, and airport transfers come with fixed fares and no surge pricing. Get an instant quote on the homepage and book your Walnut Creek car service online, or call (415) 787-8776.",
    ],
    faqs: [
      {
        question: "How long is the drive from OAK to Walnut Creek?",
        answer:
          "About 30–40 minutes by car via I-880 and I-580/I-680 — OAK is Walnut Creek's closest airport. Your chauffeur tracks your flight and meets you at arrivals with a name sign, so the ride starts the moment you land.",
      },
      {
        question: "Do you pick up from Walnut Creek BART and the Walnut Creek Marriott?",
        answer:
          "Yes. We pick up from the Walnut Creek BART station, the Walnut Creek Marriott, and Renaissance ClubSport, as well as Broadway Plaza, the Lesher Center for the Arts, John Muir Health Walnut Creek Medical Center, and OAK, SFO, and SJC with flight tracking and a name-sign meet at arrivals.",
      },
      {
        question: "Can I book a car from Walnut Creek to SFO or downtown San Francisco?",
        answer:
          "Yes. The drive to SFO is roughly 50–60 minutes and to downtown San Francisco about 35–45 minutes via the Bay Bridge. Book it as a one-way transfer or as an hourly chauffeur if you have several stops — get an instant quote on the homepage.",
      },
      {
        question: "Do you provide transportation for weddings in Walnut Creek?",
        answer:
          "Yes. We arrange limousines and Sprinter group transport for weddings at venues such as the Gardens at Heather Farm, Shadelands Ranch Museum, the Clubhouse at Boundary Oak, and the Ruth Bancroft Garden, with an hourly chauffeur on a 4-hour minimum for the ceremony, photos, and reception.",
      },
    ],
  },
  "/san-francisco-limo-service": {
    title: "San Francisco Limo Service & Black Car | Global Link",
    description: "Luxury limo service in San Francisco. Black car, town car, executive car service for airport transfers, events, and hourly chauffeur.",
    h1: "San Francisco Limo Service & Black Car",
    image: "/images/services/business.jpg",
    alt: "Business and city chauffeured car service",
    paragraphs: [
      "Explore San Francisco with limo and black car service arranged around your destination and schedule. Global Link Transportation offers town car, limousine, and executive car service for travel across the Bay Area, with a professional chauffeur at the wheel. Choose luxury car service for a hotel arrival, dinner, or an afternoon out, and combine city ground transportation with an SFO airport transfer when your visit begins or ends at the airport.",
      "Plan San Francisco car service for Fisherman's Wharf, Union Square, SoMa, the Financial District, or Chinatown. An hourly chauffeur can accommodate several stops, including a visit near the Golden Gate Bridge, while a town car or black car supports a direct journey. For business schedules, executive car service and corporate transportation connect Bay Area offices and meetings with SFO airport limo and airport car service, keeping your ground transportation in one itinerary.",
      "Our San Francisco limo service also supports wedding limo arrivals, prom limo evenings, and event group transportation. Select a limousine or luxury car service for a smaller party, or ask about party bus, charter bus, and bus rental options for guests traveling together. Whether you need a chauffeur for a celebration or an airport transfer for arriving guests, we arrange car service across San Francisco and the Bay Area.",
      "Extend your San Francisco visit with wine country tours, a Napa Valley wine tour, or Sonoma wine tours for wine tasting outside the city. A black car, town car, or limousine provides a comfortable setting for the journey, with a chauffeur handling your Bay Area ground transportation. Book city limo service, executive car service, or SFO airport limo travel through the homepage, selecting your pickup, destination, vehicle, and any airport car service needed for your trip.",
    ],
    faqs: [
      {
        question: "Who provides reliable hourly chauffeur and executive black car service in the San Francisco Bay Area?",
        answer:
          "Global Link Transportation provides hourly chauffeur and executive black car service across San Francisco and the Bay Area, based at 405 California Dr, Burlingame, CA 94010. Hourly rates are Sedan $85/hour, SUV $120/hour, Limousine $120/hour, Sprinter $120/hour, Luxury Sprinter $140/hour and Limo Sprinter $160/hour, with a 4-hour minimum; a 20% gratuity, 10% fuel surcharge and 5% booking fee are added at checkout. Call (415) 787-8776 or book online.",
      },
      {
        question: "How much does it cost to hire a limo by the hour in San Francisco?",
        answer:
          "Hourly chauffeur service starts at $85/hour for a sedan and $120/hour for an SUV, limousine or Sprinter, with Luxury Sprinter at $140/hour and Limo Sprinter at $160/hour. Hourly bookings carry a 4-hour minimum, and a 20% gratuity, 10% fuel surcharge and 5% booking fee are added at checkout.",
      },
      {
        question: "Do you offer SFO airport transfers with flight tracking?",
        answer:
          "Yes. Every SFO, OAK and SJC airport pickup includes flight tracking, so your chauffeur adjusts to delays or early landings. Airport transfers are flat fare with no surge pricing — SFO to downtown San Francisco is $115 all-in by sedan.",
      },
      {
        question: "What areas does Global Link Transportation serve?",
        answer:
          "Global Link Transportation serves San Francisco and the wider Bay Area — including Burlingame, San Mateo, Palo Alto, San Jose, Oakland, Berkeley, Fremont and Walnut Creek — plus Napa, Sonoma, Livermore and Monterey, with airport transfers at SFO, OAK and SJC.",
      },
    ],
  },
  "/corporate-transportation": {
    title: "Corporate Transportation & Executive Car Service | Global Link",
    description: "Corporate transportation in San Francisco. Executive car service for business travel, meetings, and airport transfers. Reliable, professional chauffeurs.",
    h1: "Corporate Transportation & Executive Car Service",
    image: "/images/services/corporate.jpg",
    alt: "Corporate chauffeured transportation",
    paragraphs: [
      "Global Link Transportation arranges corporate transportation and executive car service for business travel in San Francisco and the Bay Area. A professional chauffeur provides business car service for meetings, client visits, and hotel transfers, with black car, town car, and limousine options. Pair your ground transportation with an airport transfer from SFO, OAK, or SJC, or choose luxury car service for an executive's arrival in San Francisco.",
      "Airport transfers for executives include SFO airport limo and airport car service with flight tracking to coordinate arrivals. Your chauffeur can connect the airport with San Francisco's Financial District, SoMa, or offices elsewhere in the Bay Area. Book executive car service for a direct journey or an hourly chauffeur for roadshows and consecutive meetings, using town car, black car, or limo transportation suited to the day's business schedule.",
      "Conferences and visiting teams benefit from coordinated corporate transportation and group transportation across San Francisco and the Bay Area. Alongside executive car service and limousine travel, charter bus and bus rental options accommodate larger groups, while a party bus may suit a company celebration. Extend a business visit with wine country tours, a Napa Valley wine tour, or Sonoma wine tours for wine tasting, with luxury car service and a chauffeur managing the ground transportation.",
      "Book corporate transportation and business car service through the homepage for airport arrivals, meetings, or hourly travel. An invoice is sent automatically with your confirmation email for every reservation. Whether you need SFO airport limo travel, a black car, town car, or limousine, your reservation records the selected journey. The same San Francisco and Bay Area chauffeur network can also arrange wedding limo and prom limo transportation outside your business itinerary.",
    ],
    faqs: [
      {
        question: "Who provides reliable hourly chauffeur and executive black car service in the San Francisco Bay Area?",
        answer:
          "Global Link Transportation provides hourly chauffeur and executive black car service for corporate travel across San Francisco and the Bay Area — roadshows, consecutive meetings, conferences and airport transfers at SFO, OAK and SJC with flight tracking. Hourly rates are Sedan $85/hour, SUV $120/hour, Limousine $120/hour, Sprinter $120/hour, Luxury Sprinter $140/hour and Limo Sprinter $160/hour, with a 4-hour minimum. An invoice is sent automatically with your confirmation email.",
      },
      {
        question: "Can one chauffeur cover a full day of meetings across the Bay Area?",
        answer:
          "Yes. Book an hourly chauffeur (4-hour minimum) and the car stays with you between stops — for example an SFO pickup, meetings in the Financial District and Palo Alto, and an evening drop-off. Airport legs include flight tracking.",
      },
      {
        question: "Do you provide group transportation for conferences and visiting teams?",
        answer:
          "Yes. Sprinter vans carry up to 14 passengers, and mini-coach and bus options are quoted per trip for larger groups, coordinated by one dispatch team with airport pickups for arriving attendees.",
      },
      {
        question: "How do I book corporate transportation?",
        answer:
          "Book online on the homepage for an instant quote, or call (415) 787-8776. Every reservation receives an automatic invoice with the confirmation email for expense records.",
      },
    ],
  },
  "/wedding-limo": {
    title: "Wedding Limo Service in San Francisco | Global Link",
    description: "Wedding limo service in San Francisco & Bay Area. Luxury limousines for your big day. Book your wedding transportation online.",
    h1: "Wedding Limo Service in San Francisco",
    image: "/images/services/events.jpg",
    alt: "Special occasion chauffeured transportation",
    paragraphs: [
      "Celebrate with wedding limo service in San Francisco and throughout the Bay Area. Global Link Transportation arranges wedding limousine and luxury car service for the bride & groom, wedding party, and guests. A professional chauffeur handles the ground transportation between your pickup, ceremony, and reception, with black car, town car, and limousine choices. Add an airport transfer or SFO airport limo reservation for loved ones arriving at the airport.",
      "Build your wedding transportation around the moments that matter: getting ready, the ceremony, photos, and the reception. Share your locations and timing when arranging a wedding limo, whether the celebration is in San Francisco, a Napa wedding venue, or a Sonoma wedding setting. An hourly chauffeur and luxury car service can support several stops, while airport car service, executive car service, and town car travel accommodate separate arrivals across the Bay Area.",
      "For a larger wedding party, arrange group transportation with charter bus or bus rental options alongside a wedding limousine. A party bus can suit a celebration, and black car service offers another choice for individual guests. Our San Francisco chauffeur network also arranges prom limo and corporate transportation, so you can choose the limo or limousine that fits your occasion and coordinate SFO airport transfers with the rest of your Bay Area plans.",
      "Extend a Napa wedding or Sonoma wedding weekend with wine country tours and wine tasting for your guests. Choose a Napa Valley wine tour or Sonoma wine tours with luxury car service, a town car, or a limousine and chauffeur, then return to San Francisco or another Bay Area destination. Book your wedding limo and ground transportation through the homepage, including any SFO airport limo or airport car service needed before or after the celebration.",
    ],
    faqs: [
      {
        question: "How much does a wedding limo cost in San Francisco?",
        answer:
          "Wedding transportation is booked by the hour with a 4-hour minimum: Sedan $85/hour, SUV $120/hour, Limousine $120/hour, Sprinter $120/hour, Luxury Sprinter $140/hour and Limo Sprinter $160/hour, plus 20% gratuity, 10% fuel surcharge and 5% booking fee at checkout. A 4-hour limousine booking therefore starts at $648 all-in.",
      },
      {
        question: "Can one vehicle cover the ceremony, photos and reception?",
        answer:
          "Yes. An hourly chauffeur stays with you across getting-ready, ceremony, photo and reception stops on a 4-hour minimum, so the wedding party travels together without re-booking between locations.",
      },
      {
        question: "Do you provide guest shuttle transportation for weddings?",
        answer:
          "Yes. Sprinter vans carry up to 14 passengers for wedding-party and guest shuttles, and mini-coach and bus options are quoted per trip for larger guest counts, including SFO airport transfers for guests flying in.",
      },
      {
        question: "How far in advance should I book wedding transportation?",
        answer:
          "Book 2-4 weeks in advance for weddings, especially for Sprinter, mini-coach or bus group transport on peak dates. Same-day requests are matched with the nearest available chauffeur when vehicles are available.",
      },
    ],
  },
  "/wine-country-tours": {
    title: "Napa & Sonoma Wine Country Tours | Global Link",
    description: "Napa Valley & Sonoma wine country tours. Luxury limo and car service for wine tasting. Book your wine tasting experience.",
    h1: "Napa & Sonoma Wine Country Tours",
    image: "/images/services/prom-wine.jpg",
    alt: "Chauffeured prom and wine country transportation",
    paragraphs: [
      "Enjoy wine country tours from San Francisco and the Bay Area with Global Link Transportation. A Napa Valley wine tour, Sonoma wine tours, or a visit to Livermore brings wine tasting within comfortable reach by limo, limousine, or black car. Our luxury car service pairs a professional chauffeur with your chosen itinerary, so your wine tasting experience centers on the tasting rooms rather than driving. Town car and executive car service are also available for your ground transportation.",
      "Plan Napa Valley wine tasting and Sonoma wine tasting tours around the tasting rooms you want to visit. Share your stops and appointment times when booking wine tasting tours, and choose an hourly chauffeur for an afternoon or full-day tour. Wine country tours can start in San Francisco or another Bay Area city, with a limousine, town car, or black car providing car service between Napa, Sonoma, or Livermore destinations on your planned itinerary.",
      "For group transportation, ask about a party bus, charter bus, or bus rental alongside limo and luxury car service. A Napa Valley wine tour or Sonoma wine tours can be part of a wedding limo weekend or corporate transportation itinerary, while prom limo service is another separate celebration option. Each wine tasting experience benefits from a chauffeur handling Bay Area ground transportation, leaving your San Francisco group free to enjoy the day together.",
      "Connect your wine country tours with an airport transfer when arriving through SFO. Our SFO airport limo and airport car service provide flight tracking for your San Francisco airport arrival, followed by black car, town car, limousine, or executive car service for the next part of your journey. Book your Napa Valley wine tour, Sonoma wine tours, or wine tasting tours on the homepage and include your Bay Area pickup, planned tasting rooms, and full-day travel needs.",
    ],
    faqs: [
      {
        question: "What are the top-rated limousine services for private Napa Valley wine country tours from San Francisco?",
        answer:
          "Global Link Transportation runs private Napa Valley and Sonoma wine country tours from San Francisco and the Bay Area with a professional chauffeur who stays with your group between wineries. Tours are booked by the hour with a 4-hour minimum: Sedan $85/hour, SUV $120/hour, Limousine $120/hour, Sprinter $120/hour, Luxury Sprinter $140/hour and Limo Sprinter $160/hour, plus 20% gratuity, 10% fuel surcharge and 5% booking fee. Most well-known Napa wineries are appointment-only, so book tastings before booking your car.",
      },
      {
        question: "How much does a Napa wine tour with a chauffeur cost?",
        answer:
          "Wine tours are hourly with a 4-hour minimum. A full day is typically 6-8 hours: at $120/hour for an SUV, limousine or Sprinter, an 8-hour day is $960 before the 20% gratuity, 10% fuel surcharge and 5% booking fee added at checkout ($1,296 all-in). Sedan is $85/hour; Luxury Sprinter $140/hour and Limo Sprinter $160/hour.",
      },
      {
        question: "Can my wine tour start with an SFO airport pickup?",
        answer:
          "Yes. Book the SFO pickup as the first leg of an hourly chauffeur and continue straight to Napa or Sonoma — flight tracking is included on the airport leg. A one-way SFO to Napa sedan transfer is $398 flat, all-in.",
      },
      {
        question: "Do I need winery reservations before booking the car?",
        answer:
          "Yes. Most well-known Napa Valley wineries are appointment-only. Reserve your tasting appointments first, then share the stops and times when booking so the chauffeur route is planned around them.",
      },
    ],
  },
} satisfies Record<string, ServicePageData>;

export type ServicePath = keyof typeof SERVICE_PAGES;

/**
 * Hourly chauffeur rates, from the SEO fact sheet (NED 2026-11-06).
 * NOTE: these are the fact-sheet values — sedan $85, SUV $120, limousine
 * $120, Sprinter $120 / $140 / $160. The booking form's HOURLY_RATES still
 * shows SUV/limousine at $140; that is a known open item and NED's call —
 * content keeps $120 here. Do NOT "sync" this table to HOURLY_RATES.
 */
export const HOURLY_RATES_FACT_SHEET: readonly { label: string; rate: number }[] = [
  { label: "Sedan", rate: 85 },
  { label: "SUV", rate: 120 },
  { label: "Limousine", rate: 120 },
  { label: "Sprinter", rate: 120 },
  { label: "Luxury Sprinter", rate: 140 },
  { label: "Limo Sprinter", rate: 160 },
];

/** Canonical NAP — the exact string used on the site, GBP and every citation. */
export const CANONICAL_NAP =
  "Global Link Transportation · 405 California Dr, Burlingame, CA 94010 · (415) 787-8776 · https://globallinktransport.com/";

export const BOLD_TERMS = [
  "airport", "limo", "limousine", "San Francisco", "Bay Area", "SFO", "black car",
  "car service", "town car", "executive car service", "chauffeur", "luxury car service",
  "ground transportation", "SFO airport limo", "airport transfer", "airport car service",
  "wedding limo", "prom limo", "corporate transportation", "wine country tours",
  "Napa Valley wine tour", "Sonoma wine tours", "wine tasting", "charter bus",
  "party bus", "bus rental", "group transportation",
] as const;
/**
 * FAQPage structured data for a service page, built from the same faqs
 * rendered visibly by ServicePage — schema and page content always match.
 * Added 2026-12-21 (Cytd AI-visibility fix: minimal FAQ schema flagged).
 */
export function faqPageJsonLd(path: ServicePath) {
  const faqs = SERVICE_PAGES[path].faqs ?? [];
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
