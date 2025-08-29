import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';

const handleContactPress = async () => {
  const url = 'mailto:colinjeremiahbernard@gmail.com?subject=Portfolio%20Contact&body=Hi%20Colin%20I%20saw%20your%20profile%20and...';
  const supported = await Linking.canOpenURL(url);
    if(supported) {
      Linking.openURL(url);
    } else {
      console.warn('Email client not available');
    }
};

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>Colin Dev</Text>
      <Text style={styles.email}>stephensoncolin903@yahoo.com</Text>

      
      <View style={styles.section}>
         <Text style={styles.label}>Skills:</Text>
         <Text style={styles.value}>Node.js: ★★★★☆ 🏆</Text>
         <Text style={styles.value}>TypeScript: ★★★★★ ⚡</Text>
         <Text style={styles.value}>React Native: ★★★★★ 🎁</Text>
         <Text style={styles.value}>PHP: ★★★★★ 🦜</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>LinkedIn:</Text>
        <TouchableOpacity 
            onPress={() => Linking.openURL('https://www.linkedin.com/in/colinjeremiahbernard/')}>
        <Text style={styles.value}>linkedin.com/in/colindev</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>GitHub:</Text>
        <TouchableOpacity onPress={() => Linking.openURL('https://github.com/colinjeremiahbernard')}>
        <Text style={styles.value}>github.com/colindev</Text>
        </TouchableOpacity>
      </View>


      <TouchableOpacity 
         style={styles.contactButton} onPress={handleContactPress}>
         <Text style={styles.contactText}>Chat</Text>
      </TouchableOpacity>


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'aqua',
    alignItems: 'center',
    paddingTop: 10,
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color:'purple'
    
  },
  name: {
    fontSize: 35,
    fontWeight: '600',
    color:'brown'
  },
  email: {
    fontSize: 16,
    color: 'green',
    marginBottom: 10,
 },
  section: {
    width: '80%',
    marginBottom: 10,
    padding: 10,
    backgroundColor: '#ffffffaa',
    borderRadius: 8,
  },
  label: {
    fontWeight: 'bold',
    fontSize: 16,
    color:'brown'
  },
  value: {
    fontSize: 16,
    marginTop: 4,
  },
  contactButton: {

  marginTop: 20,
  backgroundColor: 'purple',
  paddingVertical: 10,
  paddingHorizontal: 20,
  borderRadius: 10,
},
contactText: {
  color: 'yellow',
  fontWeight: 'bold',
  fontSize: 25,
},
});



