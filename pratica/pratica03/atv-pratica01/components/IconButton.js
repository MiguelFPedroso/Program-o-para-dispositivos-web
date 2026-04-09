import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
export default function IconButton({ icon, size, color, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1 })}>
      <View style={{ padding: 6, borderRadius: 8 }}>
        <Ionicons name={icon} size={size} color={color} />
      </View>
    </Pressable>
  );
}
