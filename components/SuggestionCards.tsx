import { useEffect } from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withSpring,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import type { TeaSuggestion, PlaylistSuggestion, Quote } from '../data/moods';

interface TeaCardProps {
  tea: TeaSuggestion;
  delay?: number;
}

export function TeaCard({ tea, delay = 0 }: TeaCardProps) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(30);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(1, { duration: 600, easing: Easing.out(Easing.ease) }));
    translateY.value = withDelay(delay, withSpring(0, { damping: 15, stiffness: 100 }));
  }, [delay, opacity, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[styles.card, animatedStyle]}>
      <Image source={tea.image} style={styles.teaImage} resizeMode="cover" />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{tea.name}</Text>
        <Text style={styles.cardDescription}>{tea.note}</Text>
      </View>
    </Animated.View>
  );
}

interface PlaylistCardProps {
  playlist: PlaylistSuggestion;
  delay?: number;
}

export function PlaylistCard({ playlist, delay = 0 }: PlaylistCardProps) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(30);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(1, { duration: 600, easing: Easing.out(Easing.ease) }));
    translateY.value = withDelay(delay, withSpring(0, { damping: 15, stiffness: 100 }));
  }, [delay, opacity, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[styles.card, animatedStyle]}>
      <Image source={playlist.coverArt} style={styles.playlistImage} resizeMode="cover" />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{playlist.title}</Text>
        <Text style={styles.cardDescription}>
          Find this mood on your favorite music streaming service
        </Text>
      </View>
    </Animated.View>
  );
}

interface QuoteCardProps {
  quote: Quote;
  delay?: number;
}

export function QuoteCard({ quote, delay = 0 }: QuoteCardProps) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(30);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(1, { duration: 600, easing: Easing.out(Easing.ease) }));
    translateY.value = withDelay(delay, withSpring(0, { damping: 15, stiffness: 100 }));
  }, [delay, opacity, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[styles.card, styles.quoteCard, animatedStyle]}>
      <Text style={styles.quoteText}>&ldquo;{quote.text}&rdquo;</Text>
      <Text style={styles.quoteAuthor}>— {quote.author}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 20,
    marginHorizontal: 20,
    marginVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
    overflow: 'hidden',
  },
  teaImage: {
    width: '100%',
    height: 200,
  },
  playlistImage: {
    width: '100%',
    height: 200,
  },
  cardContent: {
    padding: 20,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#4B0082',
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  cardDescription: {
    fontSize: 16,
    lineHeight: 24,
    color: '#5F5F5F',
    letterSpacing: 0.3,
  },
  quoteCard: {
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 180,
  },
  quoteText: {
    fontSize: 20,
    lineHeight: 32,
    fontStyle: 'italic',
    color: '#4B0082',
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: 0.5,
  },
  quoteAuthor: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8FBC8F',
    letterSpacing: 0.5,
  },
});
