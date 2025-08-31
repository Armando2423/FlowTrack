import { Dimensions, TextStyle } from "react-native";
const { height, width } = Dimensions.get('window');

export interface Colors_theme {
    night: string;
    snow: string;
    light: string;
    main_color: string;
    primary: string; 
    secondary: string;
    terciary: string;
    gray: string;
    transparent: string;
    modal_open: string; // WHEN OPENING MODAL (BACKGROUND)
    obsidian: string; // FOR MODAL TERMS & CONDITIONS
    purple_heart: string; // FOR THE UNDERLINE
    darkGray: string; // FOR THE MODAL
    lightGray: string; // FOR THE SECOND MODAL
}

export const COLORS: Colors_theme = {
    night: '#040406',
    snow: '#d7ecebff',
    light: '#E7E8E2',
    main_color: '#001552',
    primary: '#091A25',
    secondary: '#FF5404',
    terciary: '#027D4E',
    modal_open: 'rgba(0, 0, 0, 0.46)',
    obsidian: '#08100C',
    purple_heart: '#7442C8',
    gray: '#B4B19A',
    transparent: 'rgba(0, 0, 0, 0)',
    darkGray: '#292929',
    lightGray: '#757575',
};


export interface Fonts_theme_size {
    titule_sps: number; // JUST USE IN THE TITULE (SPLASH SCREEN)
    titule_father: number; // JUST USE IN THE TITULE (LOGIN)
    titule_son: number; // USR IN SIGNUP SCREENS
    titule_profile: number; // JUST USE IN THE TITULE (WHEN VISITI HIS PROFILE) ['user, 'user2'],
    titule_modals: number; // WHEN OPENING MODALS
    p0: number; // TEXT FOR  EXPLAIN THE INTERFACE (little) like a terms & conditions
    p1: number; // TEXT FOR  EXPLAIN THE INTERFACE (big)
    p2: number; // TEXT FOR  THE BTNS (big)
    p4: number; // TEXT FOR  THE INPUTS (medium)
    p5: number; // TEXT FOR USER_NAME 
    p6: number; // TEXT FOR BUTTONS
    // DIMENSIONS
    width: number;
    height: number;
};

export const SIZES: Fonts_theme_size = {
    titule_sps: 52,
    titule_father: 48,
    titule_son: 42,
    titule_profile: 38.5,
    titule_modals: 18.5,
    p0: 18,
    p1: 14,
    p2: 16,
    p4: 15.5,
    p5: 18,
    p6: 20.5,
    // DIMENSIONS
    width: width,
    height: height,
};

export interface Font_theme {
    [key: string]: TextStyle;
}

export const FONTS: Font_theme = {
    titule_sps: {fontFamily: 'Italian-Regular', fontSize: SIZES.titule_sps, lineHeight: 60},
    titule_father: { fontFamily: 'LeagueSpartan-Light', fontSize: SIZES.titule_father, lineHeight: 46.5 },
    titule_son: { fontFamily: 'LeagueSpartan-Regular', fontSize: SIZES.titule_son, lineHeight: 50 },
    titule_profile: { fontFamily: 'LeagueSpartan-Medium', fontSize: SIZES.titule_profile, lineHeight: 42.5 },
    titule_modals: { fontFamily: 'LeagueSpartan-Bold', fontSize: SIZES.titule_profile, lineHeight: 30.5 },
    p0: { fontFamily: 'LeagueSpartan-Bold', fontSize: SIZES.p0, lineHeight: 22.5 },
    p1: { fontFamily: 'LeagueSpartan-Bold', fontSize: SIZES.p1, lineHeight: 30.5 },
    p2: { fontFamily: 'Satoshi-Medium', fontSize: SIZES.p2, lineHeight: 22.5 },
    p4: { fontFamily: 'Satoshi-Medium', fontSize: SIZES.p4, lineHeight: 28.5 },
    p5: { fontFamily: 'Satoshi-Medium', fontSize: SIZES.p5, lineHeight: 22.5 },
    p6: { fontFamily: 'LeagueSpartan-Regular', fontSize: SIZES.p6, lineHeight: 25.5 },
};

const Themes = { COLORS, SIZES, FONTS };
export default Themes;