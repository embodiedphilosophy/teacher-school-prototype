// Photos are added here as they are sourced (Unsplash first, Pexels as backup).
// Every photograph on the site must have an entry: file, photographer, source URL, licence.
export type PhotoCredit = { file: string; photographer: string; source: string; license: string };
export const photoCredits: PhotoCredit[] = [
  { file: "home/hero", photographer: "Dillon Wanner", source: "https://unsplash.com/photos/a-group-of-people-sitting-in-a-circle-in-a-room-ciqbTWuGgBI", license: "Unsplash License" },
  { file: "home/problem", photographer: "Oleg Sergeichik", source: "https://unsplash.com/photos/grayscale-photography-of-people-riding-train-pUYzNpizW00", license: "Unsplash License" },
  { file: "home/mentorship", photographer: "Luke Southern", source: "https://unsplash.com/photos/person-writing-on-white-paper-ftQrm7D1Rw0", license: "Unsplash License" },
  { file: "mentorship/hero", photographer: "Ben Moreland", source: "https://unsplash.com/photos/two-men-having-conversation-on-table-uR4ICNvIVvM", license: "Unsplash License" },
  { file: "mentorship/assisting", photographer: "Christian Harb", source: "https://unsplash.com/photos/yoga-instructor-assisting-student-in-class-BEiiwpLNwck", license: "Unsplash License" },
  { file: "london/warehouse", photographer: "LISK OBE", source: "https://unsplash.com/photos/sunlight-streams-into-an-empty-industrial-warehouse-interior-rFz557LepB4", license: "Unsplash License" },
  { file: "london/rooftops", photographer: "T (@tanyabarrow)", source: "https://unsplash.com/photos/roofs-with-chimneys-seen-through-window-panes-8OGtb_sh44g", license: "Unsplash License" },
  { file: "curriculum/paperbacks", photographer: "Ivett M", source: "https://unsplash.com/photos/stack-of-old-worn-books-YFnonwz5cdQ", license: "Unsplash License" },
  { file: "curriculum/annotated", photographer: "Nathan Dumlao", source: "https://unsplash.com/photos/white-printer-paper-on-brown-wooden-table-dYFkDEt0FDs", license: "Unsplash License" },
  { file: "curriculum/manuscript", photographer: "Prakash Patel", source: "https://www.pexels.com/photo/hands-of-a-person-examining-old-pages-15235034/", license: "Pexels License" },
  { file: "curriculum/bookstore", photographer: "Roman (@rm_reins)", source: "https://unsplash.com/photos/person-sitting-between-bookshelves-in-a-cozy-bookstore-lo0nf-odTtM", license: "Unsplash License" },
  { file: "departments/philosophy", photographer: "Fernando Hernandez", source: "https://unsplash.com/photos/cafe-latte-on-table-tVugl_rtvHA", license: "Unsplash License" },
  { file: "departments/asana", photographer: "chisato morino", source: "https://unsplash.com/photos/sunlight-streams-through-a-window-onto-a-wooden-floor-ug5tPfDwCM0", license: "Unsplash License" },
  { file: "departments/movement-science", photographer: "Mathew Schwartz", source: "https://unsplash.com/photos/greyscale-photography-of-skeleton-8rj4sz9YLCI", license: "Unsplash License" },
  { file: "departments/breath", photographer: "Olegs Jonins", source: "https://unsplash.com/photos/japanese-room-with-cushions-on-the-floor-YG65N1UBWRA", license: "Unsplash License" },
  { file: "departments/pedagogy", photographer: "Jeswin Thomas", source: "https://unsplash.com/photos/woman-in-white-and-red-polka-dot-long-sleeve-shirt-2Q3Ivd-HsaM", license: "Unsplash License" },
  { file: "departments/therapeutics", photographer: "Samantha Sheppard", source: "https://unsplash.com/photos/a-yoga-mat-with-two-blocks-on-top-of-it-b8Q5fHBsyik", license: "Unsplash License" },
  { file: "departments/sanskrit", photographer: "Uday Ahir", source: "https://www.pexels.com/photo/close-up-of-hand-holding-ancient-sanskrit-text-37994572/", license: "Pexels License" },
  { file: "faculty/jacob-kyle", photographer: "Embodied Philosophy archive", source: "Supplied by Jacob Kyle", license: "Used with permission" },
  { file: "faculty/nikki-vilella", photographer: "Embodied Philosophy archive", source: "Supplied by Embodied Philosophy", license: "Used with permission" },
  { file: "faculty/lauren-haythe", photographer: "Supplied by Jacob Kyle", source: "Supplied by Jacob Kyle", license: "Used with permission" },
  { file: "manifesto/hero", photographer: "Austin (@austin_7792)", source: "https://unsplash.com/photos/a-group-of-people-sitting-in-front-of-a-blackboard-N8Z8s3n3qBk", license: "Unsplash License" },
];
