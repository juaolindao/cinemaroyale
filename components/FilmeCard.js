import React from 'react';
import { View, Text } from 'react-native';
export default function FilmeCard({filme}) {return <View style={{padding:20,backgroundColor:filme.fundo,borderRadius:12,marginBottom:16}}><Text style={{color:filme.cor,fontSize:28,fontWeight:'bold'}}>{filme.titulo}</Text><Text style={{color:'#ddd'}}>{filme.ano} · {filme.diretor}</Text><Text style={{color:'#ddd',marginTop:12}}>{filme.sinopse}</Text></View>}
