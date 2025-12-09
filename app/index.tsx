import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/colors';
import { useState } from 'react';
export default function HomeScreen() {
    const [bpm, setBpm] = useState(120);
    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.text}>METRONOBIT</Text>
            <Text style={styles.subtext}>by Garpaks</Text>
            <Text style={styles.bpmStyle}>{bpm}</Text>
            <Text style={styles.bpmText}>BPM</Text>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: 40,
        gap: 15,
    },
    text: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.text,
        fontFamily: 'PressStart2P_400Regular',
    },
    subtext: {
        color: '#dfe6e9',
        fontSize: 15,
        fontFamily: 'PressStart2P_400Regular',
    },
    bpmStyle: {
        fontSize: 100,
        fontWeight: 'bold',
        color: Colors.text,
        marginTop: 40,
        fontFamily: 'PressStart2P_400Regular',
    },
    bpmText: {
        fontSize: 20,
        fontFamily: 'PressStart2P_400Regular',
        color: Colors.text,
        marginTop: 10,
    }
});