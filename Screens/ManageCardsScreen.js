import React from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, SafeAreaView, FlatList, Alert
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../Constants/colors';
import { useCards } from '../Context/CardsContext';

export default function ManageCardsScreen({ navigation }) {
  const { cards, deleteCard } = useCards();

  const handleDelete = (id) => {
    Alert.alert(
      'Delete Card',
      'Are you sure you want to delete this card?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteCard(id) },
      ]
    );
  };

  const renderCard = ({ item, index }) => (
    <View style={styles.cardItem}>
      <View style={styles.cardNumber}>
        <Text style={styles.cardNumberText}>{index + 1}</Text>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.questionText} numberOfLines={1}>
          {item.question}
        </Text>
        <Text style={styles.answerText} numberOfLines={1}>
          {item.answer}
        </Text>
      </View>
      <View style={styles.cardActions}>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => navigation.navigate('AddEditCard', { card: item })}
        >
          <MaterialIcons name="edit" size={18} color={COLORS.primary} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionBtn, styles.deleteActionBtn]}
          onPress={() => handleDelete(item.id)}
        >
          <MaterialIcons name="delete-outline" size={18} color={COLORS.danger} />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Simple Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <MaterialIcons name="arrow-back" size={22} color={COLORS.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Manage Cards</Text>
        <TouchableOpacity
          style={styles.headerAction}
          onPress={() => navigation.navigate('AddEditCard', { card: null })}
        >
          <MaterialIcons name="add" size={22} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        {cards.length} {cards.length === 1 ? 'card' : 'cards'} in your deck
      </Text>

      {/* Cards List */}
      {cards.length === 0 ? (
        <View style={styles.emptyContainer}>
          <MaterialIcons name="style" size={48} color={COLORS.grey} />
          <Text style={styles.emptyTitle}>No cards yet</Text>
          <Text style={styles.emptySubText}>
            Create your first flashcard to start studying.
          </Text>
        </View>
      ) : (
        <FlatList
          data={cards}
          keyExtractor={(item) => item.id}
          renderItem={renderCard}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Add Button */}
      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => navigation.navigate('AddEditCard', { card: null })}
        activeOpacity={0.85}
      >
        <MaterialIcons name="add" size={20} color="#fff" />
        <Text style={styles.addBtnText}>Add New Card</Text>
      </TouchableOpacity>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.lightGrey,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.black,
    letterSpacing: -0.3,
  },
  headerAction: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.lightGrey,
  },

  // --- Subtitle ---
  subtitle: {
    fontSize: 14,
    color: COLORS.grey,
    paddingHorizontal: 16,
    marginBottom: 16,
    fontWeight: '500',
  },

  // --- List ---
  list: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },

  // --- Card Item ---
  cardItem: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.lightGrey,
  },
  cardNumber: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  cardNumberText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 13,
  },
  cardContent: {
    flex: 1,
    marginRight: 8,
  },
  questionText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.black,
    marginBottom: 3,
  },
  answerText: {
    fontSize: 13,
    color: COLORS.grey,
    fontWeight: '400',
  },
  cardActions: {
    flexDirection: 'row',
    gap: 6,
  },
  actionBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.lightGrey,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteActionBtn: {
    backgroundColor: '#FEE2E2',
  },

  // --- Empty State ---
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    marginTop: -40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.black,
    marginTop: 16,
    marginBottom: 6,
  },
  emptySubText: {
    fontSize: 14,
    color: COLORS.grey,
    textAlign: 'center',
    lineHeight: 20,
  },

  // --- Add Button ---
  addBtn: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 14,
    gap: 8,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 4,
  },
  addBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});