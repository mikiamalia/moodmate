import { View, Text, StyleSheet, FlatList, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import AnimatedGradient from '../components/AnimatedGradient';
import MoodCard from '../components/MoodCard';
import { moodsData } from '../data/moods';

const { width } = Dimensions.get('window');
const numColumns = 2;
const cardSpacing = 16;
const cardWidth = (width - cardSpacing * (numColumns + 1)) / numColumns;

export default function HomeScreen() {
  const router = useRouter();

  const handleMoodSelect = (moodId: string) => {
    router.push({
      pathname: '/suggestion',
      params: { moodId },
    });
  };

  return (
    <AnimatedGradient colors={['#E6E6FA', '#FFF8DC', '#E6E6FA']}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Moodmate</Text>
          <Text style={styles.subtitle}>How are you feeling today?</Text>
        </View>

        <FlatList
          data={moodsData}
          keyExtractor={(item) => item.id}
          numColumns={numColumns}
          contentContainerStyle={styles.gridContainer}
          columnWrapperStyle={styles.row}
          renderItem={({ item }) => (
            <View style={[styles.cardWrapper, { width: cardWidth }]}>
              <MoodCard
                icon={item.icon}
                label={item.label}
                onPress={() => handleMoodSelect(item.id)}
              />
            </View>
          )}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </AnimatedGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 48,
    fontWeight: '700',
    color: '#4B0082',
    marginBottom: 12,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 20,
    color: '#5F5F5F',
    fontWeight: '400',
    letterSpacing: 0.5,
  },
  gridContainer: {
    paddingHorizontal: cardSpacing,
    paddingBottom: 40,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: cardSpacing,
  },
  cardWrapper: {
    marginHorizontal: cardSpacing / 2,
  },
});
