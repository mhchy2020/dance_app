export const format = {
  Date: (eventDate: string) => {
    const [day, month, year] = eventDate.split("-");

    const formattedDate = new Date(
      Number(year),
      Number(month) - 1,
      Number(day),
    );
    return formattedDate.toLocaleDateString("en-AU", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
  },

  Time: (eventTime: string) => {
    const [hours, minutes] = eventTime.split(":");
    const hour = Number(hours);
    const period = hour >= 12 ? "PM" : "AM";
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minutes} ${period}`;
  },
  DateFormatOne: (eventDate: string) => {
    const [day, month, year] = eventDate.split("-");

    const formattedDate = new Date(
      Number(year),
      Number(month) - 1,
      Number(day),
    );
    return formattedDate.toLocaleDateString("en-AU", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  },
};
