import { apiRequest } from "@/api/client";
import { COLORS } from "@/constants/color";
import { images } from "@/data/sliderImages";
import { format } from "@/utils/format";
import { tokenStorage } from "@/utils/getToken";
import Ionicons from "@react-native-vector-icons/ionicons";
import { router } from "expo-router";
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

type props = {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string | undefined;
  image: keyof typeof images;
};

export default function EventCard({
  id,
  title,
  date,
  time,
  location,
  image,
}: props) {
  // const handleGetEvent = async (eventId: string) => {
  //   router.push("/upcomingEvents");
  //   // try {
  //   //   const result = await apiRequest(`/events/${eventId}`);
  //   //   console.log(result);
  //   // } catch (err) {
  //   //   console.log("ERROR", err);
  //   // }
  // };

  // const deleteEvent = async (eventId: string) => {
  //   try {
  //     const accessToken = await tokenStorage.getAccessToken();

  //     const result = await apiRequest(`/events/${eventId}`, {
  //       method: "DELETE",
  //       token: accessToken,
  //     });
  //   } catch (err) {
  //     console.log("ERROR", err);
  //   }
  // };

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: "row" }}>
        <Image source={images[image]} style={styles.imageContainer} />
        <View style={styles.eventDetails}>
          <View style={{ flexDirection: "row", gap: 12 }}>
            <View style={styles.dateTimeContainer}>
              <Ionicons
                name="calendar-outline"
                size={15}
                color={COLORS.primary}
              />
              <Text style={styles.date}>{format.Date(date)}</Text>
            </View>

            <View style={styles.dateTimeContainer}>
              <Ionicons name="time-outline" size={15} color={COLORS.primary} />
              <Text style={styles.date}>{format.Time(time)}</Text>
            </View>
          </View>

          <Text numberOfLines={2} ellipsizeMode="tail" style={styles.title}>
            {title}
          </Text>
          <Text style={styles.location}>{location}</Text>
        </View>
        <Pressable
          onPress={() => router.push(`/event/${id}`)}
          style={{ alignSelf: "center" }}
        >
          <Ionicons
            name="arrow-forward-outline"
            size={24}
            color={COLORS.primary}
            style={{
              transform: [{ rotate: "315deg" }],
            }}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: 30,
    padding: 10,
    elevation: 4,
  },
  imageContainer: {
    height: 100,
    width: 100,
    resizeMode: "cover",
    borderRadius: 20,
  },
  eventDetails: {
    flex: 1,
    paddingHorizontal: 10,
    justifyContent: "center",
    gap: 2,
  },
  dateTimeContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 3,
  },
  date: {
    fontFamily: "gantariBold",
    fontSize: 15,
    color: COLORS.primary,
  },
  title: {
    fontFamily: "gantariBold",
    fontSize: 20,
    color: "#24164A",
  },
  location: {
    fontFamily: "gantariRegular",
    color: "#8d8b8b",
  },
});
