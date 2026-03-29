import React from 'react';
import { View, Text, ScrollView, StyleSheet, Dimensions } from 'react-native';
import styled from 'styled-components/native';

const { width } = Dimensions.get('window');

const Container = styled.View`
  flex: 1;
  background: #f8f9fb;
`;
const Header = styled.View`
  padding: 18px 0 8px 0;
  background: #fff;
  border-bottom-left-radius: 24px;
  border-bottom-right-radius: 24px;
  align-items: center;
  elevation: 4;
`;
const HeaderText = styled.Text`
  font-size: 22px;
  font-weight: 700;
  color: #222;
`;
const TabBar = styled.View`
  flex-direction: row;
  justify-content: center;
  margin: 12px 0 0 0;
`;
const Tab = styled.TouchableOpacity<{active: boolean}>`
  background: ${({active}) => active ? '#0057ff' : '#f2f3f7'};
  padding: 8px 18px;
  border-radius: 16px;
  margin: 0 6px;
`;
const TabText = styled.Text<{active: boolean}>`
  color: ${({active}) => active ? '#fff' : '#0057ff'};
  font-weight: 600;
`;

const data = [
  // ... (Bạn sẽ thêm dữ liệu bảng hàng ở đây, có thể lấy mẫu từ ảnh)
];

export default function ProductTableScreen() {
  // State cho tab, data, ...
  return (
    <Container>
      <Header>
        <HeaderText>Bảng hàng MeyPearl</HeaderText>
        <TabBar>
          <Tab active={true}><TabText active={true}>Tất cả</TabText></Tab>
          <Tab active={false}><TabText active={false}>Tòa R1</TabText></Tab>
          <Tab active={false}><TabText active={false}>Tòa R2</TabText></Tab>
          <Tab active={false}><TabText active={false}>Tòa R3</TabText></Tab>
        </TabBar>
      </Header>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {/* Render bảng hàng ở đây */}
        <View style={{ height: 600, justifyContent: 'center', alignItems: 'center' }}>
          <Text>Demo bảng hàng (table) sẽ render ở đây...</Text>
        </View>
      </ScrollView>
    </Container>
  );
}
