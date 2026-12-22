/**
 * Photography. Every file in /public/photos is a free-licensed photo from Pexels
 * (https://www.pexels.com/license/), converted to black and white, contrast
 * adjusted and resized for the web. Credits:
 *
 *  facility-court.jpg      Karl Solano, "Empty Dark Basketball Court"
 *                          https://www.pexels.com/photo/empty-dark-basketball-court-5549509/
 *  club-huddle.jpg         Laura Rincón, "Youth Soccer Team Huddle on Sports Field"
 *                          https://www.pexels.com/photo/youth-soccer-team-huddle-on-sports-field-28260829/
 *  college-stadium.jpg     Steve DiMatteo, "Aerial Shot of a Football Stadium with People"
 *                          https://www.pexels.com/photo/aerial-shot-of-a-football-stadium-with-people-8360389/
 *  high-school-lights.jpg  Caleb Lamb, "High School Football Game at Night"
 *                          https://www.pexels.com/photo/high-school-football-game-at-night-41026903/
 *  friday-night.jpg        Yura Forrat, "A People Playing American Football"
 *                          https://www.pexels.com/photo/a-people-playing-american-football-13345809/
 */
import type { StaticImageData } from "next/image";
import facilityCourt from "@/public/photos/facility-court.jpg";
import clubHuddle from "@/public/photos/club-huddle.jpg";
import collegeStadium from "@/public/photos/college-stadium.jpg";
import highSchoolLights from "@/public/photos/high-school-lights.jpg";
import fridayNight from "@/public/photos/friday-night.jpg";

export type Photo = { src: StaticImageData; alt: string; position?: string };

export const photos = {
  facility: { src: facilityCourt, alt: "An empty indoor basketball court under a peaked wooden roof", position: "50% 60%" },
  club: { src: clubHuddle, alt: "A youth soccer team in a huddle on the field", position: "50% 40%" },
  college: { src: collegeStadium, alt: "A packed college football stadium seen from the upper deck", position: "50% 55%" },
  highSchool: { src: highSchoolLights, alt: "High school football players under the stadium lights at night", position: "50% 70%" },
  fridayNight: { src: fridayNight, alt: "High school football players running a play during a night game", position: "62% 40%" },
} satisfies Record<string, Photo>;

/** One photo per audience page and homepage tile. */
export const audiencePhoto: Record<string, Photo> = {
  facilities: photos.facility,
  clubs: photos.club,
  universities: photos.college,
  "high-school": photos.highSchool,
  leagues: photos.fridayNight,
  camps: photos.club,
  clinics: photos.facility,
  tournaments: photos.fridayNight,
};
