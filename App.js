import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import Letreiro from './components/Letreiro';
import Trilha from './components/Trilha';
import Catalogo from './components/Catalogo';
export default function App(){return <ScrollView style={styles.page} contentContainerStyle={styles.content}><Letreiro/><Trilha/><Catalogo/></ScrollView>}
const styles=StyleSheet.create({page:{flex:1,backgroundColor:'#080808'},content:{alignItems:'center',flexGrow:1}});
