import React, { JSX } from 'react';
import {
    Pressable,
    Text,
    ActivityIndicator,
    StyleSheet,
    GestureResponderEvent,
    ViewStyle,
    TextStyle,
} from 'react-native';

import { COLORS, FONTS } from '../../Themes/Theme';

interface ButtonProps {
    text: string;
    onPress: (event: GestureResponderEvent) => void;
    loading?: boolean;
    style?: ViewStyle;
    textStyle?: TextStyle;
}

export default function Button({
    text = '',
    onPress,
    loading = false,
    style,
    textStyle,
}: ButtonProps): JSX.Element {
    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [
                styles.button,
                style,
            ]}
        >
            {loading ? (
                <ActivityIndicator size={35} color={COLORS.snow} />
            ) : (
                <Text style={[styles.text, textStyle]}>{String(text)}</Text> // ✅ siempre dentro de <Text>
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: COLORS.main_color,
        height: 55,
        width: '100%',
        borderRadius: 30,   
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: COLORS.snow,
        ...FONTS.p6,

    },
});