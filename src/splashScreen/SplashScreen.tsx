import React from 'react';
import {
    View,
    Text,
    StyleSheet,
} from 'react-native';
// HOOK
/* import useSplashScreen from './hook/useSplashScreen'; */
// ICONS
import { MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
// THEMES
import { COLORS, FONTS } from '../Themes/Theme';

export default function SplashScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.containerHeader}>
                <FontAwesome5 name="coins" size={50} color={COLORS.main_color} />
                <Text style={styles.fontTitule}>FlowTrack</Text>

            </View>
            <View style={styles.lineY} />
            <View style={stylesLinesGraficsY.lineY0} />
            <View style={stylesLinesGraficsY.lineY1} />
            <View style={stylesLinesGraficsY.lineY2} />
            <View style={stylesLinesGraficsY.lineY3} />
            <View style={stylesLinesGraficsY.lineY4} />
            <View style={stylesLinesGraficsY.lineY5} />
            <View style={stylesLinesGraficsY.lineY6} />
            <View style={stylesLinesGraficsY.lineY7} />
            <View style={stylesLinesGraficsY.lineY8} />
            <View style={stylesLinesGraficsY.lineY9} />
            <View style={stylesLinesGraficsY.lineY10} />
            <View style={stylesLinesGraficsY.lineY11} />
            <View style={stylesLinesGraficsY.lineY12} />
            <View style={stylesLinesGraficsY.lineY13} />
            <View style={stylesLinesGraficsY.lineY14} />
            <View style={stylesLinesGraficsY.lineY15} />
            <View style={stylesLinesGraficsY.lineY16} />
            <View style={stylesLinesGraficsY.lineY17} />
            <View style={stylesLinesGraficsY.lineY18} />
            <View style={stylesLinesGraficsY.lineY19} />
            <View style={styles.lineX} />
            <View style={stylesLinesGraficsX.lineX0} />
            <View style={stylesLinesGraficsX.lineX1} />
            <View style={stylesLinesGraficsX.lineX2} />
            <View style={stylesLinesGraficsX.lineX3} />
            <View style={stylesLinesGraficsX.lineX4} />
            <View style={stylesLinesGraficsX.lineX5} />
            <View style={stylesLinesGraficsX.lineX6} />
            <View style={stylesLinesGraficsX.lineX7} />
            <View style={stylesLinesGraficsX.lineX8} />
            <View style={stylesLinesGraficsX.lineX9} />
            <View style={stylesLinesGraficsX.lineX10} />
            <View style={stylesLinesGraficsX.lineX12} />
            <View style={stylesLinesGraficsX.lineX13} />
            <View style={stylesLinesGraficsX.lineX14} />
            <View style={stylesLinesGraficsX.lineX15} />
            <View style={stylesLinesGraficsX.lineX16} />
            <View style={stylesLinesGraficsX.lineX17} />
            <View style={stylesLinesGraficsX.lineX18} />
            <View style={stylesLinesGraficsX.lineX19} />
            <View style={stylesLinesGraficsX.lineX20} />


            // 0
            <View style={styles.ctn_graffic0}>
                <MaterialCommunityIcons
                    name="check-decagram"
                    size={20}
                    color={COLORS.main_color}
                    style={styles.icon}
                />
                <Text style={styles.font0}>Sencillo</Text>
            </View>
            <View style={styles.graffic0} />
            // 1
            <View style={styles.ctn_graffic1}>
                <MaterialCommunityIcons
                    name="check-decagram"
                    size={20}
                    color={COLORS.main_color}
                    style={styles.icon}
                />
                <Text style={styles.font0}>Ahorro</Text>
            </View>
            <View style={styles.graffic1} />
             // 3
            <View style={styles.ctn_graffic2}>
                <MaterialCommunityIcons
                    name="check-decagram"
                    size={20}
                    color={COLORS.main_color}
                    style={styles.icon}
                />
                <Text style={styles.font0}>Seguro</Text>
            </View>
            <View style={styles.graffic02} />
             // 4
            <View style={styles.ctn_graffic3}>
                <MaterialCommunityIcons
                    name="check-decagram"
                    size={20}
                    color={COLORS.main_color}
                    style={styles.icon}
                />
                <Text style={styles.font0}>Inversión</Text>
            </View>
            <View style={styles.graffic03} />

        </View>
    );
}
const stylesLinesGraficsY = StyleSheet.create({
    lineY0: {
        position: 'absolute',
        bottom: '26%',
        left: '16%',
        width: 1.5,
        height: '54.25%',
        backgroundColor: COLORS.main_color
    },
    lineY1: {
        position: 'absolute',
        bottom: '26%',
        left: '20%',
        width: 1.5,
        height: '54.25%',
        backgroundColor: COLORS.main_color
    },
    lineY2: {
        position: 'absolute',
        bottom: '26%',
        left: '24%',
        width: 1.5,
        height: '54.25%',
        backgroundColor: COLORS.main_color
    },
    lineY3: {
        position: 'absolute',
        bottom: '26%',
        left: '28%',
        width: 1.5,
        height: '54.25%',
        backgroundColor: COLORS.main_color
    },
    lineY4: {
        position: 'absolute',
        bottom: '26%',
        left: '32%',
        width: 1.5,
        height: '54.25%',
        backgroundColor: COLORS.main_color
    },
    lineY5: {
        position: 'absolute',
        bottom: '26%',
        left: '36%',
        width: 1.5,
        height: '54.25%',
        backgroundColor: COLORS.main_color
    },
    lineY6: {
        position: 'absolute',
        bottom: '26%',
        left: '40%',
        width: 1.5,
        height: '54.25%',
        backgroundColor: COLORS.main_color
    },
    lineY7: {
        position: 'absolute',
        bottom: '26%',
        left: '44%',
        width: 1.5,
        height: '54.25%',
        backgroundColor: COLORS.main_color
    },
    lineY8: {
        position: 'absolute',
        bottom: '26%',
        left: '48%',
        width: 1.5,
        height: '54.25%',
        backgroundColor: COLORS.main_color
    },
    lineY9: {
        position: 'absolute',
        bottom: '26%',
        left: '52%',
        width: 1.5,
        height: '54.25%',
        backgroundColor: COLORS.main_color
    },
    lineY10: {
        position: 'absolute',
        bottom: '26%',
        left: '56%',
        width: 1.5,
        height: '54.25%',
        backgroundColor: COLORS.main_color
    },
    lineY11: {
        position: 'absolute',
        bottom: '26%',
        left: '60%',
        width: 1.5,
        height: '54.25%',
        backgroundColor: COLORS.main_color
    },
    lineY12: {
        position: 'absolute',
        bottom: '26%',
        left: '64%',
        width: 1.5,
        height: '54.25%',
        backgroundColor: COLORS.main_color
    },
    lineY13: {
        position: 'absolute',
        bottom: '26%',
        left: '68%',
        width: 1.5,
        height: '54.25%',
        backgroundColor: COLORS.main_color
    },
    lineY14: {
        position: 'absolute',
        bottom: '26%',
        left: '72%',
        width: 1.5,
        height: '54.25%',
        backgroundColor: COLORS.main_color
    },
    lineY15: {
        position: 'absolute',
        bottom: '26%',
        left: '76%',
        width: 1.5,
        height: '54.25%',
        backgroundColor: COLORS.main_color
    },
    lineY16: {
        position: 'absolute',
        bottom: '26%',
        left: '80%',
        width: 1.5,
        height: '54.25%',
        backgroundColor: COLORS.main_color
    },
    lineY17: {
        position: 'absolute',
        bottom: '26%',
        left: '84%',
        width: 1.5,
        height: '54.25%',
        backgroundColor: COLORS.main_color
    },
    lineY18: {
        position: 'absolute',
        bottom: '26%',
        left: '88%',
        width: 1.5,
        height: '54.25%',
        backgroundColor: COLORS.main_color
    },
    lineY19: {
        position: 'absolute',
        bottom: '26%',
        left: '92%',
        width: 1.5,
        height: '54.25%',
        backgroundColor: COLORS.main_color
    },
});

const stylesLinesGraficsX = StyleSheet.create({
    lineX0: {
        position: 'absolute',
        bottom: '28.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },
    lineX1: {
        position: 'absolute',
        bottom: '31.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },
    lineX2: {
        position: 'absolute',
        bottom: '34.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },
    lineX3: {
        position: 'absolute',
        bottom: '37.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },
    lineX4: {
        position: 'absolute',
        bottom: '40.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },
    lineX5: {
        position: 'absolute',
        bottom: '43.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },
    lineX6: {
        position: 'absolute',
        bottom: '46.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },
    lineX7: {
        position: 'absolute',
        bottom: '49.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },
    lineX8: {
        position: 'absolute',
        bottom: '52.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },
    lineX9: {
        position: 'absolute',
        bottom: '55.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },
    lineX10: {
        position: 'absolute',
        bottom: '58.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },
    lineX11: {
        position: 'absolute',
        bottom: '61.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },
    lineX12: {
        position: 'absolute',
        bottom: '64.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },
    lineX13: {
        position: 'absolute',
        bottom: '67.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },
    lineX14: {
        position: 'absolute',
        bottom: '70.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },
    lineX15: {
        position: 'absolute',
        bottom: '73.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },
    lineX16: {
        position: 'absolute',
        bottom: '76.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },
    lineX17: {
        position: 'absolute',
        bottom: '79.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },
    lineX18: {
        position: 'absolute',
        bottom: '55.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },
    lineX19: {
        position: 'absolute',
        bottom: '58.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },
    lineX20: {
        position: 'absolute',
        bottom: '61.5%',
        left: '12.5%',
        width: '80%',
        height: 1.5,
        backgroundColor: COLORS.main_color
    },

});

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: COLORS.snow,
        justifyContent: 'center',
    },
    containerHeader: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        position: 'absolute',
        top: '10%',
        backgroundColor: COLORS.transparent,
        borderColor: COLORS.primary,
    },
    fontTitule: {
        ...FONTS.titule_sps,
        marginLeft: 15,
        color: COLORS.main_color,
    },
    lineY: {
        position: 'absolute',
        top: '20%',
        left: '12%',
        width: 5.5,
        height: '60%',
        backgroundColor: COLORS.main_color
    },
    lineX: {
        position: 'absolute',
        bottom: '25.5%',
        left: '2.5%',
        width: '90%',
        height: 5.5,
        backgroundColor: COLORS.main_color
    },
    graffic0: {
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        position: 'absolute',
        bottom: '26%',
        left: '16.5%',
        height: 120,
        width: 65,
        backgroundColor: COLORS.primary
    },
    ctn_graffic0: {
        alignItems: 'center',
        flexDirection: 'row',
        position: 'absolute',
        bottom: '17.5%',
        left: '14.5%',
        transform: [{ rotate: '-90deg' }],
    },
    icon: {
        right: 15
    },
    font0: {
        ...FONTS.p0,
        color: COLORS.night,

    },
    ctn_graffic1: {
        alignItems: 'center',
        flexDirection: 'row',
        position: 'absolute',
        bottom: '17.5%',
        left: '33.5%',
        transform: [{ rotate: '-90deg' }],
    },
    graffic1: {
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        position: 'absolute',
        bottom: '26%',
        left: '36.5%',
        height: 220,
        width: 65,
        backgroundColor: COLORS.secondary
    },
    ctn_graffic2: {
        alignItems: 'center',
        flexDirection: 'row',
        position: 'absolute',
        bottom: '17.5%',
        left: '53.5%',
        transform: [{ rotate: '-90deg' }],
    },
    graffic02: {
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        position: 'absolute',
        bottom: '26%',
        left: '56.5%',
        height: 320,
        width: 65,
        backgroundColor: COLORS.main_color
    },
    ctn_graffic3: {
        alignItems: 'center',
        flexDirection: 'row',
        position: 'absolute',
        bottom: '17.5%',
        left: '70.5%',
        transform: [{ rotate: '-90deg' }],
    },
    graffic03: {
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        position: 'absolute',
        bottom: '26%',
        left: '76.5%',
        height: 420,
        width: 65,
        backgroundColor: COLORS.terciary
    },
});