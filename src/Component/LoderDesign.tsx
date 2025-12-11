import { StyleSheet, View, Dimensions } from 'react-native'
import React from 'react'
import Lottie from 'lottie-react-native';

export default function LoderDesign({ state }:{state:boolean}) {
    const { width, height } = Dimensions.get("window")
    return (
        <View style={[styles.activityIndicatorWrapper, { display: state ? 'flex' : "none", zIndex: 11, backgroundColor: 'rgba(128, 128, 128, 0.5)', position: 'absolute', height: height, width: width, }]}>
            <Lottie source={require('../lottie/xBossLoder.json')} autoPlay loop style={{ width: "30%" }} />
        </View>
    )
}

const styles = StyleSheet.create({
    modalBackground: {
        flex: 1,
        alignItems: "center",
        flexDirection: 'column',
        justifyContent: 'space-around',
        backgroundColor: "rgba(0,0,0,0.5)"
    },
    activityIndicatorWrapper: {
        // backgroundColor: "#FFFFFF",
        // borderRadius: 10,
        display: "flex",
        alignItems: 'center',
        justifyContent: "space-around"
    }
})