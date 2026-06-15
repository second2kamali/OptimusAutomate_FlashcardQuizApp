import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, SafeAreaView, Alert, KeyboardAvoidingView, Platform
} from 'react-native';
import { COLORS } from '../Constants/colors';
import { useCards } from '../Context/CardsContext';

export default function AddEditScreen({ navigation, route }) {
  const { addCard, editCard } = useCards();
  const editingCard = route.params?.card || null;

  const [question, setQuestion] = useState(editingCard ? editingCard.question : '');
  const [answer, setAnswer] = useState(editingCard ? editingCard.answer : '');

  const handleSave = () => {
    if (!question.trim() || !answer.trim()) {
      Alert.alert('Error', 'Please fill in both question and answer.');
      return;
    }
    if (editingCard) {
      editCard(editingCard.id, question.trim(), answer.trim());
    } else {
      addCard(question.trim(), answer.trim());
    }
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backArrow}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {editingCard ? 'Edit Card' : 'Add Card'}
          </Text>
          <View style={styles.headerPlaceholder} />
        </View>

        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Question</Text>
          <TextInput
            style={styles.input}
            placeholder="Type the question here..."
            placeholderTextColor={COLORS.grey}
            value={question}
            onChangeText={setQuestion}
            multiline
          />

          <Text style={styles.sectionTitle}>Answer</Text>
          <TextInput
            style={styles.input}
            placeholder="Type the answer here..."
            placeholderTextColor={COLORS.grey}
            value={answer}
            onChangeText={setAnswer}
            multiline
          />

          <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
            <Text style={styles.saveBtnText}>
              {editingCard ? 'Update Card' : 'Save Card'}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGrey,
  },
  backArrow: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '700',
  },
  headerTitle: {
    color: COLORS.black,
    fontSize: 19,
    fontWeight: '800',
  },
  headerPlaceholder: {
    width: 52,
  },
  formCard: {
    margin: 20,
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: 22,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: 10,
    marginTop: 16,
  },
  input: {
    backgroundColor: COLORS.background,
    borderRadius: 18,
    padding: 18,
    fontSize: 16,
    color: COLORS.text,
    minHeight: 110,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: COLORS.lightGrey,
  },
  saveBtn: {
    backgroundColor: COLORS.primary,
    marginTop: 28,
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: 'center',
    elevation: 4,
  },
  saveBtnText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '800',
  },
});