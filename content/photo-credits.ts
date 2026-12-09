// Photos are added here as they are sourced (Unsplash first, Pexels as backup).
// Every photograph on the site must have an entry: file, photographer, source URL, licence.
export type PhotoCredit = { file: string; photographer: string; source: string; license: string };
export const photoCredits: PhotoCredit[] = [
  { file: "home/hero", photographer: "Dillon Wanner", source: "https://unsplash.com/photos/a-group-of-people-sitting-in-a-circle-in-a-room-ciqbTWuGgBI", license: "Unsplash License" },
  { file: "home/problem", photographer: "Oleg Sergeichik", source: "https://unsplash.com/photos/grayscale-photography-of-people-riding-train-pUYzNpizW00", license: "Unsplash License" },
  { file: "home/mentorship", photographer: "Luke Southern", source: "https://unsplash.com/photos/person-writing-on-white-paper-ftQrm7D1Rw0", license: "Unsplash License" },
];
