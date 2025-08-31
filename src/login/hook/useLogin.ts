import { useState } from "react";
/* NAVIGATION */
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { RootStackParamList } from "../../main_navigation/Navigation";

export default function useLogin() {
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    /* ACTIVE LOADING */
    const [loading_login, setLoading_login] = useState(false);
    const [loading_register, setLoading_register] = useState(false);
    const [checked, setChecked] = useState(false);
    /* FORM VALIDATION */
    const [inputs, setInputs] = useState({
        username: '',
        password: '',
    });

    /* CHECK AGREE (TERMS & CONDITIONS) */
    const [check_agree, setCheck_agree] = useState(false);

    const handleLogin = () => {
        setLoading_login(true);
        setTimeout(() => setLoading_login(false), 1000);
    };

    const handleRegister = () => {
        setLoading_register(true);
        setTimeout(() => {
            setLoading_register(false);
          /*   navigation.navigate('SignUp'); */
        }, 1000);

    };

    return {
        inputs,
        setInputs,
        loading_login,
        checked,
        setChecked,
        check_agree,
        setCheck_agree,
        loading_register,
        handleLogin,
        handleRegister
    };
}