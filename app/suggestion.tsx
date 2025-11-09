import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import AnimatedGradient from '../components/AnimatedGradient';
import ParticleEffect from '../components/ParticleEffect';
import { TeaCard, PlaylistCard, QuoteCard } from '../components/SuggestionCards';
import { moodsData } from '../data/moods';

export default function SuggestionScreen() {
  const router = useRouter();
  const { moodId } = useLocalSearchParams<{ moodId: string }>();

  const moodData = moodsData.find((mood) => mood.id === moodId);

  if (!moodData) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Mood not found</Text>
      </View>
    );
  }

  return (
    <AnimatedGradient colors={moodData.gradient}>
      <StatusBar style="light" />
      <ParticleEffect />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </Pressable>

        <View style={styles.header}>
          <Text style={styles.title}>Your {moodData.label} Experience</Text>
          <Text style={styles.subtitle}>
            We&apos;ve curated these just for your current mood
          </Text>
        </View>

        <View style={styles.cardsContainer}>
          <TeaCard tea={moodData.tea} delay={200} />
          <PlaylistCard playlist={moodData.playlist} delay={400} />
          <QuoteCard quote={moodData.quote} delay={600} />
        </View>
      </ScrollView>
    </AnimatedGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingTop: 60,
    paddingBottom: 40,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E6E6FA',
  },
  errorText: {
    fontSize: 20,
    color: '#4B0082',
  },
  backButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginLeft: 20,
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  backButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 12,
    textAlign: 'center',
    letterSpacing: 1,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '400',
    textAlign: 'center',
    opacity: 0.9,
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0, 0, 0, 0.15)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  cardsContainer: {
    zIndex: 1,
  },
});
