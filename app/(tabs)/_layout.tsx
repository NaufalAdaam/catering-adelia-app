import { StyleSheet, Text, View } from 'react-native'
import { Redirect, Slot } from 'expo-router'

export default function _layout(){
    const isAuthhenticated = false;

    if (!isAuthhenticated) return <Redirect href="/sign-in" />

    return <Slot/>
}

