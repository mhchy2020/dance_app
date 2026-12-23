import { getEventsResponse } from "@/types/apiResponse";
import { apiRequest } from "../client";
import { tokenStorage } from "@/utils/getToken";
import { eventForm } from "@/types/event";

export const getEvents = async () => {
  const result = await apiRequest<getEventsResponse>(
    "/events?is_highlight=false",
    {
      method: "GET",
    },
  );
  return result;
};

export const getHighlights = async () => {
  const result = await apiRequest<getEventsResponse>(
    "/events?is_highlight=true",
    {
      method: "GET",
    },
  );
  return result;
};

export const createEvent = async (eventDetails: eventForm) => {
  const accessToken = await tokenStorage.getAccessToken();
  return await apiRequest("/events/", {
    method: "POST",
    body: eventDetails,
    token: accessToken,
  });
};

export const deleteEvent = async (eventId: string) => {
  const accessToken = await tokenStorage.getAccessToken();
  const result = await apiRequest(`/events/${eventId}`, {
    method: "DELETE",
    token: accessToken,
  });
  return result;
};

export const updateEvent = async ({
  updatedEventDetails,
  eventId,
}: {
  updatedEventDetails: Partial<eventForm>;
  eventId: string | undefined;
}) => {
  console.log(updatedEventDetails);
  const accessToken = await tokenStorage.getAccessToken();
  return await apiRequest(`/events/${eventId}`, {
    method: "PATCH",
    body: updatedEventDetails,
    token: accessToken,
  });
};
