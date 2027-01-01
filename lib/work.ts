import data from "./work.json";

export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

export type PhotoSection = {
  id: string;
  title: string;
  intro: string;
  rows: Photo[][];
};

export type Film = {
  title: string;
  cover: Photo;
  href: string;
  credit?: string;
};

export type Strip = { id: string; label: string; pos: string; image: Photo };
export type Service = { title: string; text: string };

// All content lives in work.json. Add, remove or reorder photos and films there.
export const strips: Strip[] = data.strips;
export const photoSections: PhotoSection[] = data.photo;
export const films: Film[] = data.video;
export const services: Service[] = data.services;
