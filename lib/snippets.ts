export interface HotelSnippet {
  id: string;
  topic: string;
  response: string;
  category: string;
  usage_count: number;
  keywords: string[];
}

export const hotelSnippets: HotelSnippet[] = [
  {
    id: "noise-1",
    topic: "loud street noise",
    response: "We sincerely apologize for the noise disturbance during your stay. We understand how important a peaceful night's rest is, and we're taking immediate steps to address this issue. I'd be happy to move you to a quieter room away from street-facing windows, and we'll also provide you with complimentary earplugs and a white noise machine for tonight.",
    category: "room_issues",
    usage_count: 23,
    keywords: ["noise", "street", "loud", "sleep", "disturbance"]
  },
  {
    id: "ac-1", 
    topic: "no air conditioning",
    response: "I'm very sorry to hear about the air conditioning issue in your room. This is certainly not the level of comfort we strive to provide. Our maintenance team will be up immediately to inspect and repair the unit. In the meantime, I can arrange for a portable AC unit to be brought to your room within the next 30 minutes, and we'll also provide a complimentary room upgrade if one is available.",
    category: "room_issues",
    usage_count: 18,
    keywords: ["air conditioning", "AC", "hot", "temperature", "comfort"]
  },
  {
    id: "room-size-1",
    topic: "small room", 
    response: "Thank you for bringing this to our attention. I understand that room size is important for your comfort. While I cannot change the physical dimensions of your current room, I'd like to see if we have any larger accommodations available for the remainder of your stay. If not, I can offer you extended access to our common areas and a late checkout to help maximize your comfort.",
    category: "room_issues", 
    usage_count: 12,
    keywords: ["small", "room", "size", "cramped", "space"]
  },
  {
    id: "construction-1",
    topic: "construction noise",
    response: "We deeply apologize for the construction noise affecting your stay. We should have informed you of this ongoing work during booking. I can immediately relocate you to our quieter wing away from the construction area, provide a 25% discount on your current stay, and ensure you have priority booking for future visits at the pre-construction rate.",
    category: "external_factors",
    usage_count: 8,
    keywords: ["construction", "noise", "building", "work", "drilling"]
  },
  {
    id: "wifi-1",
    topic: "slow WiFi", 
    response: "I apologize for the poor internet connectivity. Reliable WiFi is essential, especially for our business travelers. I'm having our IT team boost the signal in your area immediately. I can also provide you with access to our dedicated business center with high-speed ethernet connections, and we'll credit your resort fee as compensation for this inconvenience.",
    category: "amenities",
    usage_count: 31,
    keywords: ["WiFi", "internet", "slow", "connection", "network"]
  },
  {
    id: "staff-1",
    topic: "rude staff",
    response: "I'm truly sorry you experienced unprofessional behavior from our team member. This is absolutely not reflective of our service standards or values. I will personally address this matter with the individual and their supervisor immediately. I'd also like to make this right by providing you with complimentary breakfast tomorrow and ensuring you have exceptional service for the remainder of your stay.",
    category: "service",
    usage_count: 15,
    keywords: ["rude", "staff", "unprofessional", "service", "attitude"]
  },
  {
    id: "dirty-1",
    topic: "dirty room",
    response: "This is completely unacceptable, and I sincerely apologize for the cleanliness issues in your room. Hygiene and cleanliness are our top priorities. I'm sending our housekeeping supervisor to re-clean your room immediately with our deep-cleaning protocol, or I can move you to a freshly cleaned room right now. We'll also waive tonight's room charge as our apology.",
    category: "housekeeping",
    usage_count: 27,
    keywords: ["dirty", "clean", "mess", "hygiene", "housekeeping"]
  },
  {
    id: "water-1",
    topic: "no hot water",
    response: "I'm very sorry about the hot water issue. This is a basic amenity that should always be available. Our maintenance team is checking the water heater for your floor immediately. I can move you to a room with confirmed hot water availability right now, and we'll provide complimentary spa access and room service breakfast as our apology for this inconvenience.",
    category: "room_issues",
    usage_count: 19,
    keywords: ["hot water", "shower", "cold", "temperature", "plumbing"]
  },
  {
    id: "checkin-1",
    topic: "long wait at check-in",
    response: "I sincerely apologize for the extended wait during check-in. Your time is valuable, and we should have had you in your room much sooner. To make up for this delay, I'm upgrading your room at no charge, providing complimentary valet parking, and you'll receive priority service at all our hotel amenities during your stay.",
    category: "front_desk",
    usage_count: 22,
    keywords: ["wait", "check-in", "delay", "front desk", "queue"]
  },
  {
    id: "bed-1", 
    topic: "uncomfortable bed",
    response: "I'm sorry the bed didn't provide the comfort you expected for a good night's rest. Quality sleep is essential for our guests. I can arrange for additional pillows, a mattress topper, or if available, move you to a room with our premium bedding collection. We'll also provide a late checkout so you can rest longer tomorrow morning.",
    category: "room_issues",
    usage_count: 16,
    keywords: ["bed", "uncomfortable", "mattress", "sleep", "pillows"]
  },
  {
    id: "pool-1",
    topic: "pool closed",
    response: "I apologize that our pool is temporarily closed for maintenance. I understand this may have been an important amenity for your stay. As compensation, I can provide you with complimentary access to our partner spa's pool facility just 5 minutes away, including transportation, or offer you a credit toward future dining at our restaurant.",
    category: "amenities",
    usage_count: 11,
    keywords: ["pool", "closed", "maintenance", "swimming", "amenity"]
  },
  {
    id: "price-1",
    topic: "overpriced",
    response: "I understand your concern about the value for your investment. We strive to provide exceptional experiences that justify our rates. I'd like to enhance your stay by including complimentary amenities such as WiFi, breakfast, and late checkout. I'll also make note of your feedback for our revenue management team to consider for future pricing decisions.",
    category: "pricing",
    usage_count: 9,
    keywords: ["expensive", "overpriced", "cost", "value", "money"]
  },
  {
    id: "parking-1",
    topic: "no parking available",
    response: "I apologize for the parking inconvenience. This is certainly frustrating when you're carrying luggage. I've contacted our partner parking garage two blocks away to secure you a spot at our expense, and our bellhop will assist with your luggage both ways. We'll also validate any parking fees you've incurred looking for a space.",
    category: "parking",
    usage_count: 14,
    keywords: ["parking", "space", "garage", "car", "vehicle"]
  },
  {
    id: "elevator-1",
    topic: "elevator broken",
    response: "I'm very sorry about the elevator being out of service. I understand this creates significant inconvenience, especially with luggage. Our maintenance team is working on repairs, and I can arrange for our staff to assist with your luggage whenever needed. If you're on a higher floor, I'd be happy to relocate you to a lower floor room for easier access.",
    category: "building_issues", 
    usage_count: 7,
    keywords: ["elevator", "broken", "stairs", "luggage", "access"]
  },
  {
    id: "breakfast-1",
    topic: "poor breakfast quality",
    response: "Thank you for the feedback about our breakfast service. Food quality is something we take very seriously. I'm sharing your specific concerns with our executive chef immediately. As an apology, I'd like to invite you to dine at our signature restaurant with a complimentary breakfast tomorrow, and we'll credit tonight's resort fee to your account.",
    category: "dining",
    usage_count: 13,
    keywords: ["breakfast", "food", "quality", "dining", "restaurant"]
  },
  {
    id: "walls-1",
    topic: "thin walls",
    response: "I apologize for the noise coming through the walls affecting your rest. Peaceful sleep is essential for our guests. I can relocate you to one of our corner rooms which tend to be quieter, or to a room away from high-traffic areas. I'll also provide you with a white noise machine and premium earplugs for your comfort.",
    category: "room_issues",
    usage_count: 10,
    keywords: ["thin walls", "noise", "neighbors", "privacy", "sound"]
  },
  {
    id: "gym-1",
    topic: "gym equipment broken",
    response: "I'm sorry to hear about the equipment issues in our fitness center. Maintaining our amenities in working order is crucial. I'm having maintenance check and repair the equipment immediately. In the meantime, I can provide you with complimentary day passes to the premium fitness center next door, and we'll ensure our equipment is fully functional for future visits.",
    category: "amenities",
    usage_count: 6,
    keywords: ["gym", "fitness", "equipment", "broken", "exercise"]
  },
  {
    id: "reservation-1",
    topic: "lost reservation",
    response: "I sincerely apologize for the confusion with your reservation. This should never happen, and I understand how stressful this must be. I'm personally ensuring you get accommodated immediately, even if it means upgrading you to our best available room. We'll honor your original rate and provide complimentary amenities as our apology for this unacceptable error.",
    category: "front_desk",
    usage_count: 5,
    keywords: ["reservation", "booking", "lost", "confirmation", "system"]
  },
  {
    id: "location-1",
    topic: "far from attractions",
    response: "I understand the location may not be as convenient as you expected for accessing local attractions. While we can't change our location, I'd like to enhance your experience by providing you with complimentary shuttle service to the main tourist areas, detailed local transportation information, and recommendations for hidden gems that are easily accessible from our location.",
    category: "location",
    usage_count: 8,
    keywords: ["location", "far", "attractions", "distance", "transportation"]
  },
  {
    id: "checkin-ready-1",
    topic: "room not ready at check-in",
    response: "I apologize that your room wasn't ready at the designated check-in time. This falls short of our service standards. I can offer you immediate access to our lounge area with complimentary refreshments while we expedite the room preparation. As compensation, we'll upgrade your room category and provide late checkout at no additional charge.",
    category: "front_desk", 
    usage_count: 17,
    keywords: ["room ready", "check-in", "delay", "cleaning", "preparation"]
  },
  {
    id: "service-1",
    topic: "no room service",
    response: "I apologize that room service wasn't available when you needed it. While our kitchen may have been closed, I want to ensure you're taken care of. I can arrange for complimentary delivery from one of our recommended local restaurants, or provide you with access to our 24-hour pantry with complimentary snacks and beverages.",
    category: "service",
    usage_count: 4,
    keywords: ["room service", "food", "delivery", "kitchen", "dining"]
  },
  {
    id: "lighting-1", 
    topic: "poor lighting in room",
    response: "Thank you for bringing the lighting issue to our attention. Proper lighting is important for comfort and functionality. I can have maintenance bring additional lamps to your room immediately, or if you prefer, I can move you to a room with better natural light and updated lighting fixtures. We'll also note this for our renovation planning.",
    category: "room_issues",
    usage_count: 3,
    keywords: ["lighting", "dark", "lamps", "bulbs", "visibility"]
  },
  {
    id: "housekeeping-1",
    topic: "housekeeping missed room", 
    response: "I sincerely apologize that housekeeping missed servicing your room today. This is not our standard, and I understand how inconvenient this must be. I'm sending our housekeeping supervisor to your room immediately to provide full service, and we'll ensure you receive priority housekeeping for the remainder of your stay. We'll also credit one night's resort fee as our apology.",
    category: "housekeeping",
    usage_count: 12,
    keywords: ["housekeeping", "missed", "cleaning", "service", "maintenance"]
  },
  {
    id: "minibar-1",
    topic: "expensive minibar",
    response: "I understand your concern about the minibar pricing. While our rates reflect the convenience and premium products offered, I'd like to provide you with complimentary access to our business center refreshments, and I can direct you to nearby convenience stores for more budget-friendly options. We'll also include complimentary bottled water for your room.",
    category: "pricing", 
    usage_count: 7,
    keywords: ["minibar", "expensive", "prices", "drinks", "snacks"]
  },
  {
    id: "toiletries-1",
    topic: "missing toiletries",
    response: "I apologize that the standard toiletries weren't provided in your room. This is a basic amenity that should always be available. I'm having housekeeping bring a complete set of premium toiletries to your room immediately, including extra towels and any specific items you need. We'll also ensure this doesn't happen for future guests.",
    category: "housekeeping",
    usage_count: 9, 
    keywords: ["toiletries", "amenities", "bathroom", "soap", "shampoo"]
  }
];

export function calculateSimilarity(text1: string, text2: string): number {
  // Simple word-based similarity calculation
  const words1 = text1.toLowerCase().split(/\s+/);
  const words2 = text2.toLowerCase().split(/\s+/);
  
  const intersection = words1.filter(word => words2.includes(word));
  const union = [...new Set([...words1, ...words2])];
  
  return intersection.length / union.length;
}