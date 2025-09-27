// src/screens/HomeScreen.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';

const HomeScreen: React.FC = () => {
  const { signOut, token, userEmail } = useAuth();

  return (
    <View style={styles.root}>
      <View style={styles.content}>
        <Text style={styles.greeting}>
          Hello {userEmail || 'User'} 👋
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Your token</Text>
          <Text style={styles.cardBody}>
            {token ? token : 'No token stored'}
          </Text>
        </View>
      </View>

      {/* Logout button pinned at bottom with extra margin */}
      <TouchableOpacity style={styles.logout} onPress={() => signOut()}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
      <View style={{ height: 16 }} /> 
    </View>
  );
};

const BG = '#FFF5F7';       // light pink background (same family as login)
const ACCENT = '#FF6B6B';   // pinkish red accent (same as login)

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BG,
    padding: 20,
    justifyContent: 'space-between', // pushes logout down
  },
  content: {
    flexGrow: 1,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 18,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 3,
  },
  cardTitle: { fontWeight: '700', marginBottom: 8, color: '#111827' },
  cardBody: { color: '#374151' },
  logout: {
    backgroundColor: ACCENT,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  logoutText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});

export default HomeScreen;