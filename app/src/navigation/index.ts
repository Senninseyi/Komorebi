import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { RouteProp } from '@react-navigation/native';
import BookshelfScreen from './screens/Bookshelf';
import ReaderScreen from './screens/Reader';
import MangaListScreen from './screens/MangaList';
import type { StackParamList } from './types/navigation';

type BookshelfStack = {
  screen: typeof BookshelfScreen;
};

type ReaderStack = {
  screen: typeof ReaderScreen;
};

type MangaListStack = {
  screens: {
    bookshelf: typeof BookshelfScreen;
    reader: typeof ReaderScreen;
  };
};

const BookshelfStackNav = () => (
  <NavigationContainer>
    <MangaListStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#000' },
        headerTintColor: '#fff',
      }}
    >
      <MangaListStack.Screen name="bookshelf" component={BookshelfScreen} />
      <MangaListStack.Screen name="reader" component={ReaderScreen} />
    </MangaListStack.Navigator>
  </NavigationContainer>
);

export default BookshelfStackNav;

export type { StackParamList };