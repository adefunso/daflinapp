import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Share,
  Alert,
  Dimensions,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { GlassCard } from '../components/GlassCard';
import { Typography } from '../components/Typography';
import { storage } from '../utils/storage';
import { affirmations, getRandomAffirmation } from '../constants/affirmations';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { MainTabParamList, Affirmation } from '../types';
import Animated, { 
  useAnimatedStyle, 
  withSpring, 
  withRepeat,
  withSequence,
  useSharedValue,
  FadeIn,
  SlideInDown,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

type HomeScreenProps = {
  navigation: BottomTabNavigationProp<MainTabParamList, 'Home'>;
};

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { theme, isDarkMode, toggleTheme } = useTheme();
  const [dailyAffirmation, setDailyAffirmation] = useState<Affirmation | null>(null);
  const [favorites, setFavorites] = useState<Affirmation[]>([]);
  const [greeting, setGreeting] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');
  
  const scale = useSharedValue(1);

  useEffect(() => {
    loadInitialData();
    updateGreeting();
  }, []);

  useEffect(() => {
    // Subtle animation for the card
    scale.value = withRepeat(
      withSequence(
        withSpring(1.02, { damping: 10 }),
        withSpring(1, { damping: 10 })
      ),
      -1,
      true
    );
  }, []);

  const loadInitialData = async (): Promise<void> => {
    await Promise.all([
      loadDailyAffirmation(),
      loadFavorites(),
    ]);
  };

  const updateGreeting = (): void => {
    const hour = new Date().getHours();
    let greetingText = 'morning';
    if (hour >= 12 && hour < 17) greetingText = 'afternoon';
    if (hour >= 17) greetingText = 'evening';
    setGreeting(greetingText);

    const date = new Date();
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      month: 'long', 
      day: 'numeric' 
    };
    setCurrentDate(date.toLocaleDateString(undefined, options));
  };

  const loadDailyAffirmation = async (): Promise<void> => {
    try {
      const stored = await storage.getDailyAffirmation();
      const today = new Date().toDateString();

      if (stored && stored.date === today && stored.affirmation) {
        setDailyAffirmation(stored.affirmation);
      } else {
        const newAffirmation = getRandomAffirmation();
        await storage.setDailyAffirmation(newAffirmation);
        setDailyAffirmation(newAffirmation);
      }
    } catch (error) {
      console.error('Error loading daily affirmation:', error);
      setDailyAffirmation(getRandomAffirmation());
    }
  };

  const loadFavorites = async (): Promise<void> => {
    try {
      const favs = await storage.getFavorites();
      setFavorites(favs);
    } catch (error) {
      console.error('Error loading favorites:', error);
      setFavorites([]);
    }
  };

  const toggleFavorite = async (affirmation: Affirmation): Promise<void> => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      const isFavorite = favorites.some(fav => fav.id === affirmation.id);
      
      if (isFavorite) {
        const updated = await storage.removeFavorite(affirmation.id);
        setFavorites(updated);
      } else {
        const updated = await storage.addFavorite(affirmation);
        setFavorites(updated);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
      Alert.alert('Error', 'Could not update favorites.');
    }
  };

  const shareAffirmation = async (affirmation: Affirmation): Promise<void> => {
    try {
      await Share.share({
        message: `"${affirmation.text}"\n\n- ${affirmation.author}\n\nShared from Daflin`,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const refreshDailyAffirmation = useCallback(async (): Promise<void> => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const newAffirmation = getRandomAffirmation();
    await storage.setDailyAffirmation(newAffirmation);
    setDailyAffirmation(newAffirmation);
  }, []);

  const isFavorite = (affirmation: Affirmation | null): boolean => {
    if (!affirmation) return false;
    return favorites.some(fav => fav.id === affirmation.id);
  };

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  if (!dailyAffirmation) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.loadingContainer}>
          <Typography variant="body">Loading...</Typography>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <Animated.View 
          entering={SlideInDown.delay(100).springify()}
          style={styles.header}
        >
          <View>
            <Typography variant="caption" color="tertiary" style={styles.dateText}>
              {currentDate}
            </Typography>
            <Typography variant="h3" weight="semibold" style={styles.greeting}>
              Good {greeting}
            </Typography>
          </View>
          
          <TouchableOpacity
            onPress={toggleTheme}
            style={[styles.themeButton, { backgroundColor: theme.surface }]}
          >
            <Typography variant="body">
              {isDarkMode ? '☀️' : '🌙'}
            </Typography>
          </TouchableOpacity>
        </Animated.View>

        {/* Daily Affirmation */}
        <Animated.View entering={FadeIn.delay(200)} style={cardStyle}>
          <GlassCard elevation="medium" style={styles.dailyCard}>
            <LinearGradient
              colors={[theme.secondary, theme.primary]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradientHeader}
            >
              <Typography variant="caption" color="primary" style={styles.dailyLabel}>
                AFFIRMATION OF THE DAY
              </Typography>
            </LinearGradient>
            
            <View style={styles.quoteContainer}>
              <Typography variant="h4" weight="medium" style={styles.quoteMark}>
                "
              </Typography>
              <Typography variant="body" style={styles.affirmationText}>
                {dailyAffirmation.text}
              </Typography>
              <Typography variant="h4" weight="medium" style={[styles.quoteMark, styles.quoteMarkEnd]}>
                "
              </Typography>
            </View>
            
            <View style={styles.affirmationFooter}>
              <View>
                <Typography variant="label" color="secondary" weight="medium">
                  {dailyAffirmation.category}
                </Typography>
                <Typography variant="caption" color="tertiary">
                  {dailyAffirmation.author}
                </Typography>
              </View>
              
              <View style={styles.actionButtons}>
                <TouchableOpacity
                  onPress={() => toggleFavorite(dailyAffirmation)}
                  style={styles.actionButton}
                >
                  <Typography variant="body">
                    {isFavorite(dailyAffirmation) ? '❤️' : '🤍'}
                  </Typography>
                </TouchableOpacity>
                
                <TouchableOpacity
                  onPress={() => shareAffirmation(dailyAffirmation)}
                  style={styles.actionButton}
                >
                  <Typography variant="body">📤</Typography>
                </TouchableOpacity>
                
                <TouchableOpacity
                  onPress={refreshDailyAffirmation}
                  style={styles.actionButton}
                >
                  <Typography variant="body">🔄</Typography>
                </TouchableOpacity>
              </View>
            </View>
          </GlassCard>
        </Animated.View>

        {/* Stats */}
        <Animated.View entering={FadeIn.delay(300)} style={styles.statsContainer}>
          <GlassCard style={styles.statCard} elevation="low">
            <Typography variant="h2" weight="bold" color="accent">
              {favorites.length}
            </Typography>
            <Typography variant="caption" color="secondary">
              Saved
            </Typography>
          </GlassCard>
          
          <GlassCard style={styles.statCard} elevation="low">
            <Typography variant="h2" weight="bold" color="accent">
              {affirmations.length}
            </Typography>
            <Typography variant="caption" color="secondary">
              Total
            </Typography>
          </GlassCard>
          
          <GlassCard style={styles.statCard} elevation="low">
            <Typography variant="h2" weight="bold" color="accent">
              {Math.floor(affirmations.length / 7)}
            </Typography>
            <Typography variant="caption" color="secondary">
              Weeks
            </Typography>
          </GlassCard>
        </Animated.View>

        {/* Quick Actions */}
        <Animated.View entering={FadeIn.delay(400)} style={styles.quickActions}>
          <Typography variant="h4" weight="semibold" style={styles.sectionTitle}>
            Explore
          </Typography>
          
          <View style={styles.actionGrid}>
            <TouchableOpacity
              style={[styles.actionItem, { backgroundColor: theme.surface }]}
              onPress={() => navigation.navigate('Explore')}
            >
              <Typography variant="h2" style={styles.actionIcon}>✨</Typography>
              <Typography variant="label" weight="medium">
                All
              </Typography>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.actionItem, { backgroundColor: theme.surface }]}
              onPress={() => navigation.navigate('Explore', { category: 'Gratitude' })}
            >
              <Typography variant="h2" style={styles.actionIcon}>🙏</Typography>
              <Typography variant="label" weight="medium">
                Gratitude
              </Typography>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.actionItem, { backgroundColor: theme.surface }]}
              onPress={() => navigation.navigate('Explore', { category: 'Confidence' })}
            >
              <Typography variant="h2" style={styles.actionIcon}>💪</Typography>
              <Typography variant="label" weight="medium">
                Confidence
              </Typography>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.actionItem, { backgroundColor: theme.surface }]}
              onPress={() => navigation.navigate('Saved')}
            >
              <Typography variant="h2" style={styles.actionIcon}>❤️</Typography>
              <Typography variant="label" weight="medium">
                Saved
              </Typography>
              {favorites.length > 0 && (
                <View style={[styles.badge, { backgroundColor: theme.secondary }]}>
                  <Typography variant="caption" color="primary" style={styles.badgeText}>
                    {favorites.length}
                  </Typography>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Categories */}
        <Animated.View entering={FadeIn.delay(500)} style={styles.categoriesSection}>
          <Typography variant="h4" weight="semibold" style={styles.sectionTitle}>
            Categories
          </Typography>
          
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesScroll}
          >
            {['Empowerment', 'Gratitude', 'Confidence', 'Peace', 'Self-Love', 'Success', 'Growth'].map(
              (category, index) => (
                <TouchableOpacity
                  key={index}
                  style={[styles.categoryChip, { backgroundColor: theme.surface }]}
                  onPress={() => navigation.navigate('Explore', { category })}
                >
                  <Typography variant="label" color="secondary">
                    {category}
                  </Typography>
                </TouchableOpacity>
              )
            )}
          </ScrollView>
        </Animated.View>

        {/* Footer */}
        <View style={styles.footer}>
          <Typography variant="caption" color="tertiary">
            Designed by Bytestudio
          </Typography>
          <Typography variant="caption" color="tertiary">
            v1.0.0
          </Typography>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  dateText: {
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  greeting: {
    marginBottom: 8,
  },
  themeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dailyCard: {
    marginHorizontal: 20,
    marginBottom: 24,
    overflow: 'hidden',
  },
  gradientHeader: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginHorizontal: -20,
    marginTop: -20,
    marginBottom: 16,
  },
  dailyLabel: {
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  quoteContainer: {
    position: 'relative',
    paddingHorizontal: 8,
  },
  quoteMark: {
    position: 'absolute',
    fontSize: 60,
    opacity: 0.2,
    top: -20,
    left: -8,
  },
  quoteMarkEnd: {
    top: 'auto',
    bottom: -40,
    right: -8,
    left: 'auto',
  },
  affirmationText: {
    lineHeight: 28,
    textAlign: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  affirmationFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 20,
  },
  actionButton: {
    padding: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 32,
    gap: 12,
  },
  statCard: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
  },
  quickActions: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionItem: {
    flex: 1,
    minWidth: (width - 60) / 2,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    position: 'relative',
  },
  actionIcon: {
    marginBottom: 8,
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
  },
  categoriesSection: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  categoriesScroll: {
    flexDirection: 'row',
  },
  categoryChip: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 30,
    marginRight: 12,
  },
  footer: {
    alignItems: 'center',
    paddingTop: 32,
    gap: 4,
  },
});