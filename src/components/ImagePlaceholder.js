import React from 'react';
import { Text, View } from 'react-native';
import { colors } from '../theme';

export default function ImagePlaceholder({ style }) {
  return (
    <View
      accessible
      accessibilityLabel="Preview image. No photo available."
      style={[
        { width: '100%', height: 132, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primarySoft },
        style,
      ]}
    >
      <Text style={{ color: colors.primary, fontSize: 16, fontWeight: '700' }}>Preview image</Text>
      <Text style={{ color: colors.muted, fontSize: 13, marginTop: 4 }}>No photo available</Text>
    </View>
  );
}
