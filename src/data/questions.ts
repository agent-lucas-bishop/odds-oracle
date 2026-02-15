export interface Question {
  id: number;
  text: string;
  probability: number; // as percentage
  category: 'casino' | 'everyday' | 'sports' | 'science' | 'absurd';
  source?: string;
}

export const questions: Question[] = [
  // Casino
  { id: 1, text: "Being dealt a natural blackjack (ace + 10-value)", probability: 4.827, category: 'casino' },
  { id: 2, text: "Rolling snake eyes (two ones)", probability: 2.778, category: 'casino' },
  { id: 3, text: "Getting a royal flush in 5-card poker", probability: 0.000154, category: 'casino' },
  { id: 4, text: "Flopping a flush in Texas Hold'em (suited hole cards)", probability: 0.842, category: 'casino' },
  { id: 5, text: "Hitting a single number on a roulette wheel (American)", probability: 2.632, category: 'casino' },
  { id: 6, text: "Getting dealt pocket aces in Texas Hold'em", probability: 0.452, category: 'casino' },
  { id: 7, text: "Busting on the first hit in blackjack (starting at 12+)", probability: 31.0, category: 'casino' },
  { id: 8, text: "Rolling a 7 with two dice", probability: 16.667, category: 'casino' },
  { id: 9, text: "Getting a full house in 5-card poker", probability: 0.144, category: 'casino' },
  { id: 10, text: "Winning a single hand of baccarat (player bet)", probability: 44.62, category: 'casino' },
  { id: 11, text: "Getting dealt a pair in 5-card poker", probability: 42.26, category: 'casino' },
  { id: 12, text: "Hitting the jackpot on a typical slot machine", probability: 0.00001, category: 'casino' },
  { id: 13, text: "Dealer busting in blackjack", probability: 28.36, category: 'casino' },
  { id: 14, text: "Flopping a set (pocket pair hitting trips)", probability: 11.76, category: 'casino' },

  // Everyday
  { id: 15, text: "Getting struck by lightning in a given year", probability: 0.0000822, category: 'everyday' },
  { id: 16, text: "Being born on February 29th", probability: 0.0684, category: 'everyday' },
  { id: 17, text: "A coin landing heads 10 times in a row", probability: 0.0977, category: 'everyday' },
  { id: 18, text: "Finding a four-leaf clover on your first try", probability: 0.01, category: 'everyday' },
  { id: 19, text: "Being left-handed", probability: 10.0, category: 'everyday' },
  { id: 20, text: "Having your birthday on the same day as a stranger you meet", probability: 0.274, category: 'everyday' },
  { id: 21, text: "Being born with extra fingers or toes", probability: 0.2, category: 'everyday' },
  { id: 22, text: "Getting a perfect score on the SAT", probability: 0.047, category: 'everyday' },
  { id: 23, text: "Dying in a car accident in a given year (US)", probability: 0.0114, category: 'everyday' },
  { id: 24, text: "Being audited by the IRS in a given year", probability: 0.4, category: 'everyday' },
  { id: 25, text: "A vending machine killing you in a given year", probability: 0.0000004, category: 'everyday' },
  { id: 26, text: "Having identical twins", probability: 0.35, category: 'everyday' },
  { id: 27, text: "Guessing a 4-digit PIN on the first try", probability: 0.01, category: 'everyday' },
  { id: 28, text: "Two people in a group of 23 sharing a birthday", probability: 50.73, category: 'everyday' },
  { id: 29, text: "Getting a hole-in-one (amateur golfer)", probability: 0.0083, category: 'everyday' },

  // Sports
  { id: 30, text: "A perfect March Madness bracket", probability: 0.00000000000000001, category: 'sports' },
  { id: 31, text: "A no-hitter in a single MLB game", probability: 0.071, category: 'sports' },
  { id: 32, text: "Bowling a perfect 300 game", probability: 0.00069, category: 'sports' },
  { id: 33, text: "An NFL team going undefeated in regular season (16 games)", probability: 0.3, category: 'sports' },
  { id: 34, text: "A hockey goalie getting a shutout in a game", probability: 7.5, category: 'sports' },
  { id: 35, text: "Making an NBA half-court shot", probability: 2.0, category: 'sports' },
  { id: 36, text: "A golfer making an albatross (double eagle)", probability: 0.000167, category: 'sports' },
  { id: 37, text: "Scoring a hat trick in a single soccer match (any player)", probability: 1.5, category: 'sports' },
  { id: 38, text: "An NBA player shooting 100% from the field (10+ attempts)", probability: 0.05, category: 'sports' },

  // Science
  { id: 39, text: "Earth being hit by a civilization-ending asteroid this year", probability: 0.00001, category: 'science' },
  { id: 40, text: "A radioactive atom of Carbon-14 decaying in a given year", probability: 0.0121, category: 'science' },
  { id: 41, text: "Having blue eyes (globally)", probability: 8.0, category: 'science' },
  { id: 42, text: "A human-caused extinction-level pandemic in the next decade", probability: 0.1, category: 'science' },
  { id: 43, text: "A meteorite landing within 1 mile of you this year", probability: 0.00000071, category: 'science' },
  { id: 44, text: "Being born with heterochromia (different-colored eyes)", probability: 0.06, category: 'science' },
  { id: 45, text: "Having type O+ blood", probability: 37.4, category: 'science' },
  { id: 46, text: "A gene mutation occurring per nucleotide per generation", probability: 0.00000001, category: 'science' },

  // Absurd
  { id: 47, text: "Winning the Powerball jackpot with one ticket", probability: 0.000000342, category: 'absurd' },
  { id: 48, text: "Being killed by a shark in a given year (US)", probability: 0.0000011, category: 'absurd' },
  { id: 49, text: "Becoming president of the United States", probability: 0.00003, category: 'absurd' },
  { id: 50, text: "Being struck by a meteorite", probability: 0.0000001, category: 'absurd' },
  { id: 51, text: "Dying from a bee sting in a given year", probability: 0.0000065, category: 'absurd' },
  { id: 52, text: "Becoming a billionaire (US)", probability: 0.00025, category: 'absurd' },
  { id: 53, text: "Being attacked by a bear in Yellowstone", probability: 0.000037, category: 'absurd' },
  { id: 54, text: "Shuffling a deck into perfect order", probability: 1.24e-66, category: 'absurd' },
  { id: 55, text: "Flipping heads 20 times in a row", probability: 0.0000954, category: 'absurd' },
  { id: 56, text: "Being dealt the same poker hand twice in a row", probability: 0.0000385, category: 'absurd' },
  { id: 57, text: "A monkey typing 'hello' randomly on a keyboard", probability: 0.0000000827, category: 'absurd' },
  { id: 58, text: "Finding a pearl in an oyster", probability: 0.01, category: 'absurd' },
  { id: 59, text: "Dying from falling out of bed in a given year", probability: 0.000057, category: 'absurd' },
  { id: 60, text: "Being bitten by a venomous snake in the US per year", probability: 0.00076, category: 'absurd' },
];

export function getRandomQuestions(count: number): Question[] {
  const shuffled = [...questions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
