import { FontAwesome, Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    Image,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function App() {
  // Estados do app
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Atualiza o horário a cada segundo
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Função para alternar o tema
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Função para alternar modo anônimo
  const toggleAnonymous = () => {
    setIsAnonymous(!isAnonymous);
  };

  // Cores para os temas
  const colors = {
    light: {
      background: '#F5F5F5',
      card: '#FFFFFF',
      text: '#333333',
      secondaryText: '#666666',
      button: '#007AFF',
    },
    dark: {
      background: '#121212',
      card: '#1E1E1E',
      text: '#FFFFFF',
      secondaryText: '#CCCCCC',
      button: '#0A84FF',
    }
  };

  const theme = isDarkMode ? colors.dark : colors.light;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      
      <View style={styles.content}>
        {/* Cabeçalho com título */}
        <Text style={[styles.title, { color: theme.text }]}>
          Meu Perfil
        </Text>

        {/* Card do perfil */}
        <View style={[styles.profileCard, { backgroundColor: theme.card }]}>
          {/* Foto de perfil */}
          <Image
            source={{ 
              uri: 'https://i.pinimg.com/736x/ac/75/5d/ac755d0d1de7ae8f45df634eca4c4144.jpg'
            }}
            style={styles.profileImage}
          />
          
          {/* Nome e profissão */}
          <Text style={[styles.name, { color: theme.text }]}>
            {isAnonymous ? 'Usuário Anônimo 😎' : 'Carlos Silva'}
          </Text>
          
          <Text style={[styles.profession, { color: theme.secondaryText }]}>
            {isAnonymous ? 'Profissão Oculta' : 'Desenvolvedor Mobile'}
          </Text>

          {/* Informações adicionais */}
          <View style={styles.infoContainer}>
            <View style={styles.infoItem}>
              <Ionicons name="mail" size={16} color={theme.secondaryText} />
              <Text style={[styles.infoText, { color: theme.secondaryText }]}>
                {isAnonymous ? 'email@oculto.com' : 'carlos@email.com'}
              </Text>
            </View>
            
            <View style={styles.infoItem}>
              <FontAwesome name="map-marker" size={16} color={theme.secondaryText} />
              <Text style={[styles.infoText, { color: theme.secondaryText }]}>
                Recife, PE
              </Text>
            </View>
          </View>
        </View>

        {/* Data e hora atual */}
        <View style={[styles.timeCard, { backgroundColor: theme.card }]}>
          <Ionicons name="time" size={20} color={theme.secondaryText} />
          <Text style={[styles.timeText, { color: theme.text }]}>
            {currentTime.toLocaleDateString('pt-BR', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </Text>
          <Text style={[styles.timeText, { color: theme.text }]}>
            {currentTime.toLocaleTimeString('pt-BR')}
          </Text>
        </View>

        {/* Botões de ação */}
        <View style={styles.buttonsContainer}>
          <TouchableOpacity 
            style={[styles.button, { backgroundColor: theme.button }]}
            onPress={toggleTheme}
          >
            <Ionicons 
              name={isDarkMode ? "sunny" : "moon"} 
              size={20} 
              color="#FFFFFF" 
            />
            <Text style={styles.buttonText}>
              {isDarkMode ? 'Tema Claro' : 'Tema Escuro'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, { backgroundColor: theme.button }]}
            onPress={toggleAnonymous}
          >
            <Ionicons 
              name={isAnonymous ? "eye-off" : "eye"} 
              size={20} 
              color="#FFFFFF" 
            />
            <Text style={styles.buttonText}>
              {isAnonymous ? 'Modo Normal' : 'Modo Anônimo'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  profileCard: {
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    marginBottom: 20,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#007AFF',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  profession: {
    fontSize: 16,
    marginBottom: 15,
  },
  infoContainer: {
    width: '100%',
    marginTop: 10,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoText: {
    marginLeft: 8,
    fontSize: 14,
  },
  timeCard: {
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2.22,
    elevation: 3,
  },
  timeText: {
    fontSize: 14,
    marginTop: 5,
    textAlign: 'center',
  },
  buttonsContainer: {
    gap: 12,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    gap: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});