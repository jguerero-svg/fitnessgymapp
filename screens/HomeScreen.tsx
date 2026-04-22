import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const [searchQuery, setSearchQuery] = useState('');

  const isDark = colorScheme === 'dark';
  const backgroundColor = isDark ? Colors.dark.background : Colors.light.background;
  const textColor = isDark ? Colors.dark.text : Colors.light.text;
  const tintColor = isDark ? Colors.dark.tint : Colors.light.tint;
  const borderColor = isDark ? '#333' : '#e0e0e0';

  // Alert handlers
  const handleJoinPress = () => {
    Alert.alert(
      'Join Our Gym',
      'Are you ready to start your fitness journey?',
      [
        { text: 'Cancel', onPress: () => {}, style: 'cancel' },
        { text: 'Sign Up Now', onPress: () => Alert.alert('Success', 'Welcome to TITAN!'), style: 'default' },
      ],
    );
  };

  const handleSearchPress = () => {
    if (searchQuery.trim()) {
      Alert.alert('Search', `Searching for: ${searchQuery}`);
    } else {
      Alert.alert('Search', 'Please enter a class name or instructor');
    }
  };

  const handleBenefitsPress = () => {
    Alert.alert(
      'Premium Benefits',
      '✓ Personal Training Sessions\n✓ Nutrition Counseling\n✓ Group Classes Included\n✓ 24-Hour Access\n✓ Sauna & Steam Room',
      [{ text: 'Got it!', onPress: () => {} }],
    );
  };

  const handleBookTrainer = (trainerName: string) => {
    Alert.alert(
      'Book Trainer',
      `Book a session with ${trainerName}?`,
      [
        { text: 'Cancel', onPress: () => {}, style: 'cancel' },
        { text: 'Book Session', onPress: () => Alert.alert('Success', `Session booked with ${trainerName}!`), style: 'default' },
      ],
    );
  };

  // Data for class schedule
  const classSchedule = [
    { id: 1, name: 'Morning Yoga', time: '6:00 AM', instructor: 'Sarah' },
    { id: 2, name: 'Strength Training', time: '9:00 AM', instructor: 'Mike' },
    { id: 3, name: 'Cardio Blast', time: '5:00 PM', instructor: 'Jessica' },
  ];

  // Data for personal trainers
  const personalTrainers = [
    { id: 1, name: 'Coach Alex', specialty: 'Strength & Conditioning', rating: '⭐ 4.9' },
    { id: 2, name: 'Coach Maria', specialty: 'Weight Loss & HIIT', rating: '⭐ 4.8' },
    { id: 3, name: 'Coach David', specialty: 'Bodybuilding & Recovery', rating: '⭐ 4.9' },
  ];

  // Data for member benefits
  const memberBenefits = ['Personal Training', 'Group Classes', '24/7 Access', 'Nutrition Coaching', 'Progress Tracking'];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor }]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Header Section */}
      <View style={[styles.headerSection, { backgroundColor: tintColor }]}>
        <View style={styles.headerContent}>
          <Text style={styles.logoIcon}>⚡</Text>
          <Text style={styles.gymName}>TITAN</Text>
        </View>
        <Text style={styles.welcomeMessage}>Welcome Back, Champion!</Text>
      </View>

      {/* Search Bar Section */}
      <View style={styles.searchContainer}>
        <TextInput
          style={[
            styles.searchInput,
            {
              backgroundColor: isDark ? '#222' : '#f0f0f0',
              color: textColor,
              borderColor,
            },
          ]}
          placeholder="Search classes..."
          placeholderTextColor={isDark ? '#999' : '#999'}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <TouchableOpacity
          style={[styles.searchButton, { backgroundColor: tintColor }]}
          onPress={handleSearchPress}
        >
          <Text style={styles.searchButtonText}>🔍</Text>
        </TouchableOpacity>
      </View>

      {/* Featured Workout Section */}
      <View style={[styles.section, { borderColor }]}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>Today's Featured Workout</Text>
        <View style={[styles.workoutCard, { backgroundColor: isDark ? '#1a1a1a' : '#f9f9f9', borderColor }]}>
          <Text style={[styles.workoutName, { color: textColor }]}>Full Body HIIT Blast</Text>
          <Text style={[styles.workoutDetails, { color: isDark ? '#aaa' : '#666' }]}>
            🕐 7:00 PM - 7:45 PM • 💪 Advanced • 👤 Coach Marcus
          </Text>
          <Text style={[styles.workoutDescription, { color: isDark ? '#bbb' : '#555' }]}>
            High-intensity interval training designed to maximize calorie burn and build lean muscle. Perfect for all
            fitness levels.
          </Text>
          <TouchableOpacity
            style={[styles.bookButton, { backgroundColor: tintColor }]}
            onPress={() => Alert.alert('Booking', 'Class booked successfully! See you tonight!')}
          >
            <Text style={styles.buttonText}>Book Now</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Class Schedule Section */}
      <View style={[styles.section, { borderColor }]}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>Today's Classes</Text>
        {classSchedule.map((item, index) => (
          <View key={item.id} style={[styles.scheduleItem, { borderColor }, index !== classSchedule.length - 1 && { borderBottomWidth: 1 } ]}>
            <View style={styles.scheduleInfo}>
              <Text style={[styles.className, { color: textColor }]}>{item.name}</Text>
              <Text style={[styles.scheduleDetails, { color: isDark ? '#999' : '#888' }]}>
                {item.time} • {item.instructor}
              </Text>
            </View>
            <TouchableOpacity
              style={[styles.smallButton, { backgroundColor: tintColor }]}
              onPress={() => Alert.alert('Enrollment', `Enrolled in ${item.name}!`)}
            >
              <Text style={styles.smallButtonText}>Join</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* Personal Training Section */}
      <View style={[styles.section, { borderColor }]}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>Personal Coaching & Training</Text>
        {personalTrainers.map((trainer, index) => (
          <View key={trainer.id} style={[styles.trainerCard, { backgroundColor: isDark ? '#1a1a1a' : '#f9f9f9', borderColor }, index !== personalTrainers.length - 1 && { borderBottomWidth: 1, marginBottom: 12 }]}>
            <View style={styles.trainerHeader}>
              <Text style={[styles.trainerName, { color: textColor }]}>{trainer.name}</Text>
              <Text style={[styles.trainerRating, { color: tintColor }]}>{trainer.rating}</Text>
            </View>
            <Text style={[styles.trainerSpecialty, { color: isDark ? '#aaa' : '#666' }]}>
              {trainer.specialty}
            </Text>
            <TouchableOpacity
              style={[styles.bookTrainerButton, { backgroundColor: tintColor }]}
              onPress={() => handleBookTrainer(trainer.name)}
            >
              <Text style={styles.buttonText}>Book Session</Text>
            </TouchableOpacity>
          </View>
        ))}
        <TouchableOpacity
          style={[styles.viewAllButton, { borderColor: tintColor }]}
          onPress={() => Alert.alert('All Trainers', 'View detailed profiles of all our certified personal trainers and nutrition coaches')}
        >
          <Text style={[styles.viewAllButtonText, { color: tintColor }]}>View All Trainers</Text>
        </TouchableOpacity>
      </View>

      {/* Member Benefits Section */}
      <View style={[styles.section, { borderColor }]}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>Member Benefits</Text>
        <TouchableOpacity onPress={handleBenefitsPress} activeOpacity={0.7}>
          <View style={[styles.benefitsCard, { backgroundColor: isDark ? '#1a1a1a' : '#f0f5ff', borderColor }]}>
            {memberBenefits.map((benefit, index) => (
              <View key={index} style={styles.benefitRow}>
                <Text style={[styles.benefitIcon, { color: tintColor }]}>✓</Text>
                <Text style={[styles.benefitText, { color: textColor }]}>{benefit}</Text>
              </View>
            ))}
            <Text style={[styles.tapHint, { color: isDark ? '#888' : '#999' }]}>Tap to see all benefits</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* CTA Section */}
      <View style={styles.ctaSection}>
        <TouchableOpacity
          style={[styles.primaryButton, { backgroundColor: tintColor }]}
          onPress={handleJoinPress}
        >
          <Text style={styles.buttonText}>Join Now</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.secondaryButton,
            {
              borderColor: tintColor,
              backgroundColor: isDark ? '#222' : '#fff',
            },
          ]}
          onPress={() => Alert.alert('Membership', 'Learn more about our premium plans')}
        >
          <Text style={[styles.secondaryButtonText, { color: tintColor }]}>View Plans</Text>
        </TouchableOpacity>
      </View>

      {/* Footer Spacing */}
      <View style={styles.footerSpacing} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 30,
  },

  // Header
  headerSection: {
    paddingHorizontal: 20,
    paddingVertical: 30,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 25,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  logoIcon: {
    fontSize: 40,
    fontWeight: '700',
  },
  gymName: {
    fontSize: 32,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 0,
  },
  welcomeMessage: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.95,
  },

  // Search
  searchContainer: {
    marginHorizontal: 20,
    marginBottom: 25,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
  },
  searchButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchButtonText: {
    fontSize: 20,
  },

  // Sections
  section: {
    marginHorizontal: 20,
    marginBottom: 25,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },

  // Featured Workout
  workoutCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  workoutName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  workoutDetails: {
    fontSize: 14,
    marginBottom: 12,
  },
  workoutDescription: {
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 16,
  },
  bookButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },

  // Class Schedule
  scheduleItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  scheduleInfo: {
    flex: 1,
  },
  className: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  scheduleDetails: {
    fontSize: 13,
  },
  smallButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginLeft: 12,
  },
  smallButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },

  // Member Benefits
  benefitsCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  benefitIcon: {
    fontSize: 18,
    marginRight: 12,
    fontWeight: '700',
  },
  benefitText: {
    fontSize: 15,
    fontWeight: '500',
  },
  tapHint: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
    fontStyle: 'italic',
  },

  // CTA Buttons
  ctaSection: {
    marginHorizontal: 20,
    gap: 12,
    marginBottom: 20,
  },
  primaryButton: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButton: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },

  // Personal Training
  trainerCard: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
  },
  trainerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  trainerName: {
    fontSize: 16,
    fontWeight: '700',
  },
  trainerRating: {
    fontSize: 14,
    fontWeight: '600',
  },
  trainerSpecialty: {
    fontSize: 13,
    marginBottom: 10,
  },
  bookTrainerButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  viewAllButton: {
    marginTop: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
  },
  viewAllButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },

  // Footer
  footerSpacing: {
    height: 20,
  },
});
