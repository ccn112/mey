import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';
import styled from 'styled-components/native';
import Icon from 'react-native-vector-icons/Ionicons';

const Container = styled.View`
  flex: 1;
  background: #f8f9fb;
  justify-content: center;
  align-items: center;
`;
const Card = styled.View`
  width: 90%;
  background: #fff;
  border-radius: 24px;
  padding: 32px 24px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.06);
  elevation: 4;
`;
const Title = styled.Text`
  font-size: 28px;
  font-weight: 700;
  color: #222;
  margin-bottom: 16px;
  text-align: center;
`;
const Input = styled.TextInput`
  background: #f2f3f7;
  border-radius: 12px;
  padding: 14px 16px;
  margin-bottom: 16px;
  font-size: 16px;
`;
const Button = styled.TouchableOpacity`
  background: #0057ff;
  border-radius: 16px;
  padding: 16px;
  align-items: center;
  margin-top: 8px;
`;
const ButtonText = styled.Text`
  color: #fff;
  font-size: 18px;
  font-weight: 600;
`;

export default function LoginScreen({ navigation }: any) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [secure, setSecure] = useState(true);

  return (
    <Container>
      <Card>
        <Title>Đăng nhập</Title>
        <Input
          placeholder="Tên đăng nhập"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          autoCorrect={false}
        />
        <View style={{ position: 'relative' }}>
          <Input
            placeholder="Mật khẩu"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={secure}
            style={{ paddingRight: 48 }}
          />
          <TouchableOpacity
            style={{ position: 'absolute', right: 12, top: 12 }}
            onPress={() => setSecure(!secure)}
          >
            <Icon name={secure ? 'eye-off-outline' : 'eye-outline'} size={22} color="#888" />
          </TouchableOpacity>
        </View>
        <Button onPress={() => navigation.replace('MainTabs')}>
          <ButtonText>Đăng nhập</ButtonText>
        </Button>
      </Card>
    </Container>
  );
}
