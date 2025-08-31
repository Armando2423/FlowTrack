import React from "react";
import {
    View,
    Text,
    Keyboard,
    TouchableWithoutFeedback,
    TouchableOpacity,
    SafeAreaView,
    Pressable,
    StyleSheet,
} from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from "@react-native-async-storage/async-storage";
// COMPONENTS
import Input from "./components/Input";
import Button from "./components/Button";
import ButtonNavigate from './components/ButtonNavigate';
// ICONS
import { FontAwesome5 } from '@expo/vector-icons';
// HOOK
import useLogin from "./hook/useLogin";
// THEMES
import { COLORS, FONTS } from "../Themes/Theme";

export default function Login() {

    const { inputs,
        setInputs,
        loading_login,
        checked,
        setChecked,
        check_agree,
        setCheck_agree,
        loading_register,
        handleLogin,
        handleRegister
    } = useLogin();

    return (
        <>
            <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
                <SafeAreaView style={styles.container}>
                    <LinearGradient
                        colors={[COLORS.main_color, COLORS.secondary]} // aquí pones tus colores
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.box} >
                    </LinearGradient>
                    <View style={styles.form}>
                        <View style={styles.header}>
                            <Text style={styles.fontTitule}>FlowTrack</Text>
                        </View>
                        <Input
                            label="Nombre de usuario..."
                            type_input="default"
                            value={inputs.username}
                            onChangeText={(text) => setInputs({ ...inputs, username: text })}
                        />
                        <Input
                            label="Contraseña..."
                            type_input="visible-password"
                            value={inputs.password}
                            onChangeText={(text) => setInputs({ ...inputs, password: text })}
                        />
                        <View style={styles.ctn_remember}>
                            <TouchableOpacity style={styles.btn}>
                                <FontAwesome5 name="check" size={15} color={COLORS.night} />
                            </TouchableOpacity>
                            <Pressable style={styles.btnColum}>
                                <Text style={styles.fontRemember}>Recordar contraseña</Text>
                                <View style={styles.line} />
                            </Pressable>
                        </View>
                        <Button
                            text="Iniciar sesión"
                            loading={loading_login}
                            onPress={handleLogin}
                        />
                        <View style={styles.ctn_txt}>
                            <Text style={styles.fontTxt}>¿No tienes cuenta en FlowTrack?</Text>
                        </View>
                        <ButtonNavigate
                            text="Crear cuenta"
                            loading={loading_register}
                            onPress={handleRegister}
                        />
                    </View>
                </SafeAreaView>
            </TouchableWithoutFeedback>
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: COLORS.snow,
        justifyContent: 'center',
    },
    box: {
        width: '98%',
        height: '90%',
        borderRadius: 20,
        alignItems: 'center',
    },
    form: {
        position: 'absolute',
        top: '7.5%',
        height: '85%',
        padding: 20,
        borderRadius: 20,
        width: '90%',
        backgroundColor: COLORS.snow
    },
    header: {
        marginBottom: 40,
        marginTop: 15,
    },
    fontTitule: {
        ...FONTS.titule_son,
        textAlign: 'center',
        color: COLORS.night
    },
    ctn_remember: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 25,
        marginLeft: 15,
        marginBottom: 80,
    },
    btn: {
        alignItems: 'center',
        justifyContent: 'center',
        borderColor: COLORS.night,
        borderWidth: 2.5,
        padding: 5,
        marginRight: '15%',
    },
    btnColum: {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
    },
    fontRemember: {
        ...FONTS.p0,
        color: COLORS.night,
        marginBottom: 5,
    },
    line: {
        height: 2.25,
        width: '100%',
        backgroundColor: COLORS.night,
    },
    ctn_txt: {
        alignItems: 'center',
        marginTop: 65,
        marginLeft: 15,
        marginBottom: 30,
    },
    fontTxt: {
        ...FONTS.p0,
        color: COLORS.night,
        textAlign: 'center',
    },
});
