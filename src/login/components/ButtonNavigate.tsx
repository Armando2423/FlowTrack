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
/* STYLES */
import { COLORS, FONTS } from '../../Themes/Theme';

interface ButtonProps {
    text: string;
    onPress: (event: GestureResponderEvent) => void;
    loading?: boolean;
    style?: ViewStyle;
    textStyle?: TextStyle;
}

export default function ButtonNavigateRE({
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
                <Text style={[styles.text, textStyle]}>{String(text)}</Text> 
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: COLORS.terciary,
        height: 55,
        borderColor: COLORS.snow,
        borderWidth: 2.5,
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