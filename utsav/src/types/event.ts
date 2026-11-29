import { ImageSourcePropType } from "react-native";

export type events = {
  id: string;
  title: string;
  description: string;
  location?: string;
  eventDate?: string;
  startTime?: string | undefined | null;
  image: ImageSourcePropType;
};
