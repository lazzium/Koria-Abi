import React from 'react';
import { View, Text } from 'react-native';

export function KoriaLogo({ size = 'md', variant = 'light', containerStyle = {} }) {
  const isLight = variant === 'light';
  
  const dims = size === 'lg' ? 80 : size === 'xl' ? 100 : size === 'sm' ? 32 : 48;
  const fontSize = size === 'lg' ? 32 : size === 'xl' ? 40 : size === 'sm' ? 14 : 16;
  
  return (
    <View style={[{
      width: dims,
      height: dims,
      backgroundColor: isLight ? '#134E4A' : variant === 'white' ? '#ffffff' : '#134E4A',
      borderRadius: dims / 4,
      justifyContent: 'center',
      alignItems: 'center'
    }, containerStyle]}>
      <Text style={{
        fontSize: fontSize,
        fontWeight: 'bold',
        color: isLight ? '#ffffff' : variant === 'white' ? '#134E4A' : '#ffffff'
      }}>K</Text>
    </View>
  )
}
