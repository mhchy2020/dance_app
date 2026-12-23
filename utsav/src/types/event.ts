import { ImageSourcePropType } from "react-native";

export type events = {
  id: string;
  title: string;
  description: string;
  location: string;
  event_date: string;
  start_time: string;
  image?: ImageSourcePropType;
};

export type highlights = {
  id: string;
  title: string;
  description: string;
  location: string;
  event_date: string;
  image?: ImageSourcePropType;
};

export type highlightForm = {
  title: string;
  eventDate: string;
  location: string;
  description: string;
  images: string[];
};

export type eventForm = {
  id?: string;
  title: string;
  event_date: string;
  start_time: string;
  location: string;
  description: string;
  images: string[];
};
