import { User } from "./user";

export type apiResponse<T> = {
  data: T;
  success: boolean;
};

export type LoginData = {
  user: User;
  accessToken: string;
  refreshToken: string;
};

export type RegisterData = {
  message: string;
  tokens: {
    accessToken: string;
    refreshToken: string;
  };
  user: User;
};

export type refreshData = {
  accessToken: string;
  refreshToken: string;
};

export type userProfileData = {
  user: User;
};

export type eventsData = {
  id: string;
  title: string;
  event_date: string;
  start_time: string;
  location: string;
  description: string;
  images?: [];
};

export type LoginResponse = apiResponse<LoginData>;
export type RegisterResponse = apiResponse<RegisterData>;
export type refreshResponse = apiResponse<refreshData>;
export type userProfileResponse = apiResponse<userProfileData>;
export type getEventsResponse = apiResponse<eventsData[]>;
