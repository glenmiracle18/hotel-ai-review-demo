// Mock review data - in a real implementation, this would come from your database
export const MOCK_REVIEWS = [
  // Excellent Reviews (5 stars)
  {
    id: '1',
    content: 'The breakfast was absolutely amazing! They had a wide variety of options including fresh fruits, pastries, and hot dishes. The staff was very attentive and refilled everything quickly.',
    hotel: 'Grand Palace Hotel',
    rating: 5,
    date: '2024-01-15',
  },
  {
    id: '2',
    content: 'This place exceeded all expectations! The spa services were phenomenal, the infinity pool overlooked the ocean, and the concierge arranged a perfect sunset dinner. Pure luxury from start to finish.',
    hotel: 'Ocean View Resort',
    rating: 5,
    date: '2024-01-18',
  },
  {
    id: '3',
    content: 'Customer service here is top-notch. The front desk staff went above and beyond to help us with directions and restaurant recommendations. They even upgraded our room without us asking!',
    hotel: 'City Center Inn',
    rating: 5,
    date: '2024-01-22',
  },
  {
    id: '4',
    content: 'The WiFi was incredibly fast - perfect for my business meetings. The business center was well-equipped and the meeting rooms were professional. Great for corporate travel.',
    hotel: 'Downtown Suites',
    rating: 5,
    date: '2024-01-25',
  },
  {
    id: '5',
    content: 'Impeccably clean rooms with daily housekeeping that was thorough and respectful. The bathroom was spotless, towels were always fresh, and they even left little chocolate mints.',
    hotel: 'Riverside Boutique',
    rating: 5,
    date: '2024-01-28',
  },
  
  // Good Reviews (4 stars)
  {
    id: '6',
    content: 'Great location and friendly staff. The breakfast had good variety and quality. Clean rooms and excellent housekeeping service. Only complaint was the pool area got crowded.',
    hotel: 'Riverside Boutique',
    rating: 4,
    date: '2024-02-01',
  },
  {
    id: '7',
    content: 'The room was spacious and comfortable. Air conditioning worked perfectly, which was a relief in the summer heat. The gym was well-maintained with modern equipment.',
    hotel: 'Grand Palace Hotel',
    rating: 4,
    date: '2024-02-03',
  },
  {
    id: '8',
    content: 'Valet parking was convenient and the staff was careful with our car. The restaurant had delicious food, though service was a bit slow during peak hours.',
    hotel: 'Mountain Lodge',
    rating: 4,
    date: '2024-02-05',
  },
  {
    id: '9',
    content: 'The WiFi was reliable throughout our stay, which was essential for remote work. The lobby area was comfortable with plenty of seating and charging stations.',
    hotel: 'City Center Inn',
    rating: 4,
    date: '2024-02-08',
  },
  
  // Average Reviews (3 stars)
  {
    id: '10',
    content: 'Room service was excellent, but the breakfast buffet was disappointing. Limited options and everything seemed to sit out too long. Mixed experience overall.',
    hotel: 'Ocean View Resort',
    rating: 3,
    date: '2024-02-10',
  },
  {
    id: '11',
    content: 'The room was okay but showing its age. The carpet had some stains and the bathroom fixtures need updating. Location was convenient though.',
    hotel: 'Downtown Suites',
    rating: 3,
    date: '2024-02-12',
  },
  {
    id: '12',
    content: 'Check-in took forever - we waited 30 minutes even though we arrived after 4pm. The front desk seemed understaffed. Room was clean once we finally got in.',
    hotel: 'Mountain Lodge',
    rating: 3,
    date: '2024-02-15',
  },
  {
    id: '13',
    content: 'The WiFi kept dropping out, which was frustrating for work. They tried to fix it but the issue persisted throughout our stay. Otherwise decent hotel.',
    hotel: 'City Center Inn',
    rating: 3,
    date: '2024-02-18',
  },
  
  // Poor Reviews (2 stars)
  {
    id: '14',
    content: 'The breakfast was terrible - cold eggs, stale pastries, and the coffee was awful. Would not recommend staying here if breakfast is important to you.',
    hotel: 'Mountain Lodge',
    rating: 2,
    date: '2024-02-20',
  },
  {
    id: '15',
    content: 'Room was dirty when we checked in. Hair in the bathroom, unmade bed, and trash from previous guests. Housekeeping came to clean but we lost our first evening.',
    hotel: 'Downtown Suites',
    rating: 2,
    date: '2024-02-22',
  },
  {
    id: '16',
    content: 'No hot water for the first two days of our stay. Maintenance said they were working on it but took forever to fix. Very disappointing for the price.',
    hotel: 'Ocean View Resort',
    rating: 2,
    date: '2024-02-25',
  },
  {
    id: '17',
    content: 'The customer service was rude and unhelpful. When we had issues with our room, the front desk acted like it was our fault. Very unprofessional staff.',
    hotel: 'Grand Palace Hotel',
    rating: 2,
    date: '2024-02-28',
  },
  
  // Terrible Reviews (1 star)
  {
    id: '18',
    content: 'Absolutely awful experience. The room smelled like smoke despite being non-smoking. Bed was uncomfortable, WiFi didnt work, and the staff was completely unhelpful when we complained.',
    hotel: 'Downtown Suites',
    rating: 1,
    date: '2024-03-01',
  },
  {
    id: '19',
    content: 'Worst hotel stay ever! Construction noise started at 6 AM every day. No prior warning about ongoing renovations. Demanded a refund but they refused. Ruined our vacation.',
    hotel: 'Ocean View Resort',
    rating: 1,
    date: '2024-03-03',
  },
  {
    id: '20',
    content: 'Disgusting conditions. The bathroom had mold, the carpet was stained and smelly, and there were bugs in the room. Health department should investigate this place.',
    hotel: 'Mountain Lodge',
    rating: 1,
    date: '2024-03-05',
  },
  
  // Additional diverse reviews
  {
    id: '21',
    content: 'The pool area was fantastic with comfortable loungers and good service. Kids loved the water slides. Pool bar made great cocktails. Perfect for families.',
    hotel: 'Grand Palace Hotel',
    rating: 4,
    date: '2024-03-08',
  },
  {
    id: '22',
    content: 'Spa treatments were overpriced but high quality. The massage was relaxing and the facial left my skin glowing. Book in advance as they get busy.',
    hotel: 'Riverside Boutique',
    rating: 4,
    date: '2024-03-10',
  },
  {
    id: '23',
    content: 'Pet-friendly hotel that actually welcomes dogs! They provided a bed, bowls, and treats for our pup. Dog park nearby was convenient for walks.',
    hotel: 'City Center Inn',
    rating: 5,
    date: '2024-03-12',
  },
  {
    id: '24',
    content: 'The elevator was broken for two days and we were on the 8th floor. No apology or compensation offered. Really poor management response to the situation.',
    hotel: 'Downtown Suites',
    rating: 2,
    date: '2024-03-15',
  },
  {
    id: '25',
    content: 'Great value for money! Room was small but clean and functional. Perfect for business travelers who just need a place to sleep. Good location near metro.',
    hotel: 'City Center Inn',
    rating: 4,
    date: '2024-03-18',
  },
];