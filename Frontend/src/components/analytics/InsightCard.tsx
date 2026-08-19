import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Card from '../common/Card';
import { colors, space, type } from '@/theme';

export default function InsightCard({ insight, index }: { insight: string; index: number }) {
  return (
    <Card style={styles.card}>
      <View style={styles.markerCol}>
        <Text style={styles.marker}>{String(index + 1).padStart(2, '0')}</Text>
      </View>
      <Text style={styles.text}>{insight}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', gap: space.md, marginBottom: space.md, alignItems: 'flex-start' },
  markerCol: { paddingTop: 1 },
  marker: { fontFamily: 'IBMPlexMono_500Medium', fontSize: 12, color: colors.teal },
  text: { ...type.body, color: colors.textPrimary, flex: 1 },
});
