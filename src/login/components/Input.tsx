import React, { useEffect, useState, useRef } from "react";
import {
    View,
    KeyboardTypeOptions,
    TextInput,
    TouchableWithoutFeedback,
    StyleSheet,
    Animated,
    Pressable,
} from "react-native";
/* ICONS */
import { Ionicons } from "@expo/vector-icons";
//THEMES
import { COLORS, FONTS } from "../../Themes/Theme";

type KeyBoardType = KeyboardTypeOptions | "password" | "visible-password";

interface InputProps {
    label: string;
    type_input?: KeyBoardType;
    value?: string;
    onChangeText: (text: string) => void;
};


export default function Input({
    label = '',
    value = '',
    type_input,
    onChangeText,
}: InputProps) {

    const [isFocused, setIsFocused] = useState(false);
    const animatedLabel = useRef(new Animated.Value(value ? 1 : 0)).current;

    // PASSWORD
    const [showpassword, setShowPassword] = useState(false);
    // TEXT

    useEffect(() => {
        Animated.timing(animatedLabel, {
            toValue: isFocused || value ? 1 : 0,
            duration: 200,
            useNativeDriver: false,
        }).start();
    }, [isFocused, value]);


    const labelStyle = {
        position: "absolute" as const,
        left: 20,
        top: animatedLabel.interpolate({
            inputRange: [-0.25, 1],
            outputRange: [15, 0],
        }),
        fontSize: animatedLabel.interpolate({
            inputRange: [0, 1],
            outputRange: [16, 12],
        }),
        color: COLORS.night,
    };

    return (
        <>
            <View focusable={true} style={styles.container_input}>
                <TouchableWithoutFeedback onPress={() => setIsFocused(true)}>
                    <Animated.Text style={[FONTS.p4, labelStyle]}>
                        {label}
                    </Animated.Text>
                </TouchableWithoutFeedback>
                <TextInput
                    value={value}
                    secureTextEntry={type_input === "password" || (type_input === "visible-password" && !showpassword)}
                    style={styles.input}
                    // email-address: name-phone-pad: numeric: visible-password
                    cursorColor={COLORS.obsidian}
                    placeholderTextColor={COLORS.obsidian}
                    keyboardAppearance="dark" // only in IOS   
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    onChangeText={onChangeText}
                />

                {type_input === "visible-password" && (
                    <>
                        <Pressable style={styles.icon} onPress={() => setShowPassword(!showpassword)}>
                            <Ionicons name={showpassword ? "eye" : "eye-off-outline"} size={25} color={COLORS.night} />
                        </Pressable>
                    </>
                )}
                {type_input === "default" && value.length > 0 && (
                    <Pressable style={styles.icon} onPress={() => onChangeText("")}>
                        <Ionicons name="close-circle-outline" size={25} color={COLORS.night} />
                    </Pressable>
                )}
            </View>
        </>
    );
};

const styles = StyleSheet.create({
    container_input: {
        height: 60,
        flexDirection: 'row',
        width: '100%',
        borderRadius: 10,
        backgroundColor: COLORS.snow,
        justifyContent: 'flex-start',
        borderColor: COLORS.obsidian,
        borderWidth: 3.8,
        alignItems: 'flex-start',
        marginTop: 20,
        marginBottom: 35,
    },
    input: {
        color: COLORS.obsidian,
        ...FONTS.p4,
        width: "100%",
        marginLeft: 5,
        top: 10.5,
    },
    icon: {
        position: 'absolute',
        right: 10,
        top: 16.5,
    }
});