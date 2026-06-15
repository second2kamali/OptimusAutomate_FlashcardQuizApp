import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, SafeAreaView
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../Constants/colors';
import { useCards } from '../Context/CardsContext';

export default function QuizScreen({ navigation }) {
  const { cards } = useCards();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  if (cards.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No flashcards available.</Text>
          <Text style={styles.emptySubText}>Add cards first to start quizzing.</Text>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backBtnText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const currentCard = cards[currentIndex];

  const handleNext = () => {
    setShowAnswer(false);
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    setShowAnswer(false);
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>← Back</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Quiz Mode</Text>
          <Text style={styles.headerSubtitle}>{currentIndex + 1} of {cards.length} cards</Text>
        </View>
        <View style={styles.emptySpace} />
      </View>

      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, {
          width: `${((currentIndex + 1) / cards.length) * 100}%`
        }]} />
      </View>

      <View style={styles.cardContainer}>
        <View style={[styles.card, showAnswer && styles.cardFlipped]}>
          <View style={styles.cardLabelRow}>
            <MaterialIcons
              name={showAnswer ? 'lightbulb' : 'help-outline'}
              size={20}
              color={showAnswer ? COLORS.textLight : COLORS.grey}
              style={styles.cardLabelIcon}
            />
            <Text style={[styles.cardLabel, showAnswer && styles.cardLabelLight]}>
              {showAnswer ? 'Answer' : 'Question'}
            </Text>
          </View>
          <Text style={[styles.cardText, showAnswer && styles.cardTextLight]}>
            {showAnswer ? currentCard.answer : currentCard.question}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.showAnswerBtn, showAnswer && styles.showAnswerBtnActive]}
        onPress={() => setShowAnswer(!showAnswer)}
      >
        <MaterialIcons
          name={showAnswer ? 'keyboard-backspace' : 'visibility'}
          size={20}
          color={showAnswer ? COLORS.white : COLORS.black}
          style={styles.showAnswerIcon}
        />
        <Text style={styles.showAnswerBtnText}>
          {showAnswer ? 'Show Question' : 'Show Answer'}
        </Text>
      </TouchableOpacity>

      <View style={styles.navButtons}>
        <TouchableOpacity style={[styles.navBtn, styles.navBtnSecondary]} onPress={handlePrev}>
          <Text style={styles.navBtnText}>Previous</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navBtn, styles.navBtnPrimary]} onPress={handleNext}>
          <Text style={styles.navBtnText}>Next</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 18,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGrey,
  },
  backArrow: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '700',
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    color: COLORS.black,
    fontSize: 20,
    fontWeight: '800',
  },
  headerSubtitle: {
    color: COLORS.grey,
    fontSize: 13,
    marginTop: 4,
  },
  emptySpace: {
    width: 52,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: COLORS.lightGrey,
    marginHorizontal: 20,
    marginTop: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  progressBar: {
    height: 8,
    backgroundColor: COLORS.secondary,
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 28,
  },
  card: {
    backgroundColor: COLORS.surface,
    width: '100%',
    minHeight: 300,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 28,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
  },
  cardFlipped: {
    backgroundColor: COLORS.primary,
  },
  cardLabel: {
    fontSize: 15,
    color: COLORS.grey,
    marginBottom: 16,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  cardLabelLight: {
    color: COLORS.textLight,
  },
  cardText: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.black,
    textAlign: 'center',
    lineHeight: 34,
  },
  cardTextLight: {
    color: COLORS.textLight,
  },
  cardLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardLabelIcon: {
    marginRight: 10,
  },
  showAnswerBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    marginHorizontal: 24,
    paddingVertical: 18,
    borderRadius: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.lightGrey,
  },
  showAnswerBtnActive: {
    backgroundColor: COLORS.secondary,
    borderColor: COLORS.secondary,
  },
  showAnswerBtnText: {
    color: COLORS.black,
    fontSize: 16,
    fontWeight: '700',
  },
  showAnswerIcon: {
    marginRight: 10,
  },
  navButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 24,
    marginBottom: 30,
    gap: 16,
  },
  navBtn: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 3,
  },
  navBtnPrimary: {
    backgroundColor: COLORS.primary,
  },
  navBtnSecondary: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.lightGrey,
  },
  navBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  emptyText: {
    fontSize: 22,
    color: COLORS.black,
    fontWeight: '700',
    marginBottom: 10,
    textAlign: 'center',
  },
  emptySubText: {
    fontSize: 15,
    color: COLORS.grey,
    textAlign: 'center',
    marginBottom: 24,
  },
  backBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 16,
  },
  backBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
});