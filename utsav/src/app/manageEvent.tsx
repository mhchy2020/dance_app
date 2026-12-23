import { apiRequest } from "@/api/client";
import { deleteEvent, getEvents } from "@/api/services/events.api";
import { COLORS } from "@/constants/color";
import { images } from "@/data/sliderImages";
import { format } from "@/utils/format";
import { tokenStorage } from "@/utils/getToken";
import Ionicons from "@react-native-vector-icons/ionicons";
import {
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { router } from "expo-router";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ManageEvents() {
  const insets = useSafeAreaInsets();

  const queryClient = useQueryClient();

  const deleteEventMutation = useMutation({
    mutationFn: deleteEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["events"],
      });
    },
    onError: (error) => {
      console.log("Trouble deleting the event", error);
    },
  });

  const handleDeleteEvent = async (eventId: string) => {
    try {
      const result = await deleteEventMutation.mutateAsync(eventId);
      console.log(result);
    } catch (err) {
      console.log("Error deleting the query", err);
    }
  };

  const eventsQuery = useQuery({
    queryKey: ["events", "upcoming"],
    queryFn: getEvents,
    select: (result) => result.data,
  });

  return (
    <ScrollView
      style={{ flex: 1, marginTop: insets.top }}
      contentContainerStyle={{
        paddingBottom: 20,
        paddingHorizontal: 10,
        gap: 20,
      }}
    >
      <Pressable onPress={() => router.back()} style={{ paddingVertical: 10 }}>
        <Ionicons name="arrow-back-outline" color={COLORS.primary} size={30} />
      </Pressable>
      <View style={{ gap: 5 }}>
        <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
          <Ionicons
            name="shield-checkmark-outline"
            color={COLORS.primary}
            size={15}
          />
          <Text style={styles.headerSecondary}>ADMIN/EVENTS</Text>
        </View>
        <Text style={styles.primaryHdr}>YOUR EVENTS.</Text>
        <Text style={styles.secondaryHdr}>Every event ready to manage.</Text>
      </View>
      <Pressable
        style={styles.newEventBtn}
        onPress={() => router.push("/newEvent")}
      >
        <Ionicons name="add" size={24} color={"#fff"} />
        <Text style={styles.newEventText}>Add new event</Text>
      </Pressable>

      {eventsQuery.data?.map((e) => (
        <View key={e.id} style={styles.eventCard}>
          <View style={{ flexDirection: "row" }}>
            <Image source={images["ballerina"]} style={styles.imageContainer} />
            <View style={styles.eventDetails}>
              <View style={{ flexDirection: "row", gap: 12 }}>
                <View style={styles.dateTimeContainer}>
                  <Ionicons
                    name="calendar-outline"
                    size={15}
                    color={COLORS.primary}
                  />
                  <Text style={styles.date}>{format.Date(e.event_date)}</Text>
                </View>

                <View style={styles.dateTimeContainer}>
                  <Ionicons
                    name="time-outline"
                    size={15}
                    color={COLORS.primary}
                  />
                  <Text style={styles.date}>{format.Time(e.start_time)}</Text>
                </View>
              </View>

              <Text numberOfLines={2} ellipsizeMode="tail" style={styles.title}>
                {e.title}
              </Text>
              <Text style={styles.location}>{e.location}</Text>
            </View>
          </View>
          <View style={styles.btnContainer}>
            <Pressable
              style={styles.button}
              onPress={() =>
                router.push({
                  pathname: "/newEvent",
                  params: {
                    event: JSON.stringify(e),
                  },
                })
              }
            >
              <Text
                style={{ color: COLORS.primary, fontFamily: "gantariBold" }}
              >
                Edit event
              </Text>
            </Pressable>

            <Pressable
              style={[styles.button, { borderColor: "#fecdd3" }]}
              onPress={() => handleDeleteEvent(e.id)}
            >
              <Text style={{ color: "#be123c", fontFamily: "gantariBold" }}>
                Delete event
              </Text>
            </Pressable>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  primaryHdr: {
    fontFamily: "gantariExtraBold",
    fontSize: 35,
    lineHeight: 30,
  },
  secondaryHdr: {
    fontFamily: "gantariRegular",
    fontSize: 15,
    color: "#6a6767",
  },
  headerSecondary: {
    color: COLORS.textPrimary,
    fontFamily: "gantariRegular",
    fontSize: 10,
    letterSpacing: 1,
  },
  eventCard: {
    borderRadius: 20,
    backgroundColor: "#ebebeb",
    padding: 10,
    gap: 10,
  },
  newEventBtn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    height: 50,
    paddingHorizontal: 10,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
  },
  newEventText: {
    fontFamily: "gantariRegular",
    fontSize: 17,
    letterSpacing: 0.5,
    color: "#fff",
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
  btnContainer: {
    flexDirection: "row",
    gap: 10,
  },
  button: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.primary,
    padding: 10,
    justifyContent: "center",
    alignItems: "center",
  },
});
