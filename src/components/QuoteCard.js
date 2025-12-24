import { Text, StyleSheet, Animated, Dimensions } from "react-native";
import { PanGestureHandler, State } from "react-native-gesture-handler";
import { useRef } from "react";

const SCREEN_WIDTH = Dimensions.get("window").width;

export default function QuoteCard({ quote, onSwipe }) {
  const translateX = useRef(new Animated.Value(0)).current;

  if (!quote) return null;

  const onGestureEvent = Animated.event(
    [{ nativeEvent: { translationX: translateX } }],
    { useNativeDriver: true }
  );

  const handleStateChange = ({ nativeEvent }) => {
    if (nativeEvent.state === State.END) {
      if (nativeEvent.translationX > 120) {
        swipeOut("right");
      } else if (nativeEvent.translationX < -120) {
        swipeOut("left");
      } else {
        reset();
      }
    }
  };

  const swipeOut = (direction) => {
    Animated.timing(translateX, {
      toValue: direction === "right" ? SCREEN_WIDTH : -SCREEN_WIDTH,
      duration: 250,
      useNativeDriver: true,
    }).start(() => {
      translateX.setValue(0);
      onSwipe();
    });
  };

  const reset = () => {
    Animated.spring(translateX, {
      toValue: 0,
      useNativeDriver: true,
    }).start();
  };

  return (
    <PanGestureHandler
      onGestureEvent={onGestureEvent}
      onHandlerStateChange={handleStateChange}
    >
      <Animated.View style={[styles.card, { transform: [{ translateX }] }]}>
        <Text style={styles.text}>"{quote.text}"</Text>
        <Text style={styles.author}>— {quote.author}</Text>
      </Animated.View>
    </PanGestureHandler>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 24,
    elevation: 5,
  },
  text: {
    fontSize: 22,
    textAlign: "center",
    marginBottom: 12,
  },
  author: {
    fontSize: 15,
    textAlign: "center",
    color: "#6B7280",
  },
});
