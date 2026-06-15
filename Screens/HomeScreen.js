import React from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, SafeAreaView, StatusBar
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../Constants/colors';
import { useCards } from '../Context/CardsContext';

export default function HomeScreen({ navigation }) {
  const { cards } = useCards();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={COLORS.primary} barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.headerIcon}>
            <MaterialIcons name="school" size={22} color={COLORS.white} />
          </View>
          <Text style={styles.headerTitle}>FlashCard Quiz</Text>
        </View>
        <Text style={styles.headerSubtitle}>
          Practice cards, track progress & review fast.
        </Text>
      </View>

      {/* Stats Card */}
      <View style={styles.statsCard}>
        <View style={styles.statsBadge}>
          <MaterialIcons name="style" size={24} color={COLORS.primary} />
        </View>
        <View style={styles.statsTextBlock}>
          <Text style={styles.statsLabel}>Total Flashcards</Text>
          <Text style={styles.statsNumber}>{cards.length}</Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => navigation.navigate('Quiz')}
          activeOpacity={0.85}
        >
          <MaterialIcons name="play-arrow" size={20} color="#fff" />
          <Text style={styles.primaryBtnText}>Start Quiz</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => navigation.navigate('ManageCards')}
          activeOpacity={0.85}
        >
          <MaterialIcons name="edit" size={20} color={COLORS.primary} />
          <Text style={styles.secondaryBtnText}>Manage Cards</Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={styles.footerWrap}>
        <MaterialIcons name="auto-awesome" size={14} color={COLORS.grey} />
        <Text style={styles.footer}>Clean flashcards for smarter reviewing.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  // --- Header ---
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: 20,
    paddingBottom: 48,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  headerSubtitle: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400',
    paddingLeft: 52,
  },

  // --- Stats Card ---
  statsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    marginHorizontal: 16,
    marginTop: -28,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.lightGrey,
  },
  statsBadge: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: COLORS.primary + '12',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  statsTextBlock: {
    flex: 1,
  },
  statsLabel: {
    color: COLORS.grey,
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 4,
    letterSpacing: 0.2,
  },
  statsNumber: {
    color: COLORS.black,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
  },

  // --- Buttons ---
  buttonContainer: {
    marginHorizontal: 16,
    marginTop: 28,
    gap: 12,
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 14,
    gap: 8,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 3,
  },
  primaryBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryBtn: {
    backgroundColor: COLORS.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 14,
    gap: 8,
    borderWidth: 1,
    borderColor: COLORS.lightGrey,
  },
  secondaryBtnText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '700',
  },

  // --- Footer ---
  footerWrap: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 24,
    gap: 6,
  },
  footer: {
    color: COLORS.grey,
    fontSize: 13,
    fontWeight: '400',
  },
});