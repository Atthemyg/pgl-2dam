import { Drawer } from 'expo-router/drawer';

export default function DrawerLayout() {
  return (
    <Drawer>
      <Drawer.Screen
        name="index"
        options={{ title: 'Inicio', drawerLabel: 'Inicio' }}
      />
      <Drawer.Screen
        name="about"
        options={{ title: 'Acerca de', drawerLabel: 'Acerca de' }}
      />
    </Drawer>
  );
}
