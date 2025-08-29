import React from 'react';
import { View, Image, StyleSheet,Text } from 'react-native';
import Photo from '../../assets/PhotoColin.jpg';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Image source={require('../../assets/PhotoColin.jpg')}
      style={styles.profilePic}/>
     <Text style={styles.name}> Colin Stephenson</Text>
     <Text style={styles.title}> Full Stack Developer</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container:{
     flex: 1, 
      justifyContent:'center', alignItems:'center',
      backgroundColor:'blue'
  },
  profilePic:{
    width: 300,
    height: 300,
    borderRadius:150,
    marginBottom:20,
    borderWidth: 3,
    borderColor:'brown'
  },
  name: {
    fontSize: 40,
    fontWeight:'bold',
    color:'green'
  },
  title: {
    fontSize: 20,
    color: 'yellow',
    marginTop: 5
  }
});

