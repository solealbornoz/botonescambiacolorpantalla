import React, { useState } from 'react';
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const COLORS = [
  { name: 'Azul', color: '#1E3AFF' },
  { name: 'Rosa', color: '#FFC0CB' },
  { name: 'Violeta', color: '#6A1B9A' },
  { name: 'Rojo', color: '#FF1A1A' },
];

export default function HomeScreen() {
  const [bgColor, setBgColor] = useState('#FFFFFF');

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <StatusBar barStyle="dark-content" backgroundColor={bgColor} />
      <View style={styles.rowTop}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: COLORS[0].color }]}
          onPress={() => setBgColor(COLORS[0].color)}
        >
          <Text style={styles.buttonText}>Color {COLORS[0].name}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: COLORS[1].color }]}
          onPress={() => setBgColor(COLORS[1].color)}
        >
          <Text style={[styles.buttonText, { color: '#333' }]}>Color {COLORS[1].name}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.bottomArea}>
        <View style={styles.rowBottom}>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: COLORS[2].color }]}
            onPress={() => setBgColor(COLORS[2].color)}
          >
            <Text style={styles.buttonText}>Color {COLORS[2].name}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: COLORS[3].color }]}
            onPress={() => setBgColor(COLORS[3].color)}
          >
            <Text style={styles.buttonText}>Color {COLORS[3].name}</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.resetButton}
          onPress={() => setBgColor('#FFFFFF')}
        >
          <Text style={styles.resetText}>Reiniciar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 60,
    width: '100%',
  },
  rowTop: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    marginTop: 0,
  },
  bottomArea: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 10,
  },
  rowBottom: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    marginBottom: 30,
  },
  button: {
    paddingVertical: 24,
    paddingHorizontal: 18,
    borderRadius: 12,
    minWidth: 120,
    alignItems: 'center',
    marginBottom: 0,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  resetButton: {
    backgroundColor: '#333',
    paddingVertical: 16,
    paddingHorizontal: 60,
    borderRadius: 12,
    alignSelf: 'center',
  },
  resetText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
