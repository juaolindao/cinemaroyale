import React from 'react';
import { View, Text } from 'react-native';
import FilmeCard from './FilmeCard';
import Drive from './filmes/Drive';
import PulpFiction from './filmes/PulpFiction';
import AOrigem from './filmes/AOrigem';
export default function Catalogo(){return <View style={{width:'100%',padding:20}}><Text style={{color:'#D4AF37',fontSize:28,marginBottom:20}}>Seleção cinematográfica</Text>{[Drive,PulpFiction,AOrigem].map(filme=><FilmeCard key={filme.id} filme={filme}/>)}</View>}
