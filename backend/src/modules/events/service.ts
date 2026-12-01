import { eventRepository } from "./repository.ts";

export type eventDetails = {
  title: string;
  eventDate: string;
  startTime?: string;
  location: string;
  description: string;
  is_highlight?: boolean;
  images?: string[];
};

export const eventService = {
  createEvent: async (eventDetails: eventDetails) => {
    console.log(eventDetails);
    const result = await eventRepository.createEvent(eventDetails);
    return result;
  },
};
