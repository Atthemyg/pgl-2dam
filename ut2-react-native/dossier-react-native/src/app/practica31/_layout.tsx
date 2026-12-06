import { Stack } from 'expo-router';

export default function Practica31Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Práctica 31' }} />
      <Stack.Screen name="PaginaWeb" options={{ title: 'Página web' }} />
      <Stack.Screen name="Noticias" options={{ title: 'Noticias RSS' }} />
      <Stack.Screen name="Noticia" options={{ title: 'Noticia' }} />
    </Stack>
  );
}