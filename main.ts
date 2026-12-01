// Entry for make.fun's "One-Star Reviews of Planet Earth" bounty:
// the funniest one-line 1-star review of Planet Earth, under 160
// characters. Candidates considered: "Great views, terrible
// landlords. The Wi-Fi drops in the woods and the weather has no
// refund policy." (two complaints, but "terrible landlords" is vague
// and the Wi-Fi gag is common), "Came for the beaches, stayed for
// the existential dread. Gravity works, everything else is 'coming
// soon'." (the dread line is good, but "coming soon" is a stock
// closer), "The 'free trial' of being alive auto-renewed into taxes.
// No unsubscribe button anywhere." (sharp and specific, but it
// reviews being alive, not the planet itself), and "Beautiful planet,
// zero stars for management. Asked for rain, got a flood; asked for
// sun, got a drought." (strong, but it says "zero stars" while the
// review itself is one star). The winner keeps the one-star frame
// honest and reviews the planet as a product with a management team:
// rain and sun both arrive wrong, and customer service has ignored
// complaints for 4.5 billion years - a specific, surprising
// complaint no other entry will phrase the same way. It reads like a
// real review of a real product. Running the program prints the
// review, and nothing else.

/** The funniest one-line 1-star review of Planet Earth. */
function earthReview(): string {
  // One line, 125 characters: the weather is wrong and management never replies.
  const line =
    "One star. Asked for rain, got a flood; asked for sun, got a drought. Management has ignored complaints for 4.5 billion years.";
  return line;
}

console.log(earthReview());
