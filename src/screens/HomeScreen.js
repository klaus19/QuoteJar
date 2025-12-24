import {
  View,
  ActivityIndicator,
  StyleSheet,
  Pressable,
  Text,
} from "react-native";
import { useEffect, useState } from "react";
import QuoteCard from "../components/QuoteCard";
import { fetchRandomQuote } from "../services/quoteService";
import AppActionBar from "../components/AppActionBar";



export default function HomeScreen() {
  const [quote, setQuote] = useState(null);

  // Loading states
  const [initialLoading, setInitialLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadQuote = async () => {
    // Prevent multiple requests
    if (refreshing) return;

    // Decide which loader to show
    if (!quote) {
      setInitialLoading(true);
    } else {
      setRefreshing(true);
    }

    try {
      const data = await fetchRandomQuote();
      setQuote(data);
    } catch (e) {
      console.log("Error fetching quote", e);
    } finally {
      setInitialLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadQuote();
  }, []);

  // Full screen loader ONLY on first load
  if (initialLoading && !quote) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppActionBar
      title="Daily Quotes"
      rightLabel="❤️"
      onRightPress={() => {
        console.log("Favorites pressed");
      }}
    />
      {/* Quote Card */}
      <QuoteCard quote={quote} onSwipe={loadQuote} />

      {/* New Quote Button */}
      <Pressable
        style={[
          styles.button,
          refreshing && styles.buttonDisabled,
        ]}
        onPress={loadQuote}
        disabled={refreshing}
      >
        {refreshing ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>New Quote</Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#F2F2F7",
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F2F2F7",
  },
  button: {
    marginTop: 24,
    alignSelf: "center",
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "#007AFF",
    borderRadius: 12,
    minWidth: 140,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
