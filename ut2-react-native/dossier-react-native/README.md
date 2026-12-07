# Dossier de React Native con Expo y Android Studio

**Atteneri Bravo Barroso** · 2.º DAM · Programación multimedia y dispositivos móviles

En este repositorio voy recogiendo las prácticas del bloque de React Native. Todas viven en **un único proyecto Expo** (`dossier-react-native`). Cada ejercicio queda accesible desde un índice en la pantalla principal. Por cada práctica explico qué he hecho y si me ha surgido algún problema. 

La pantalla principal es un índice con una tarjeta por práctica. Las capturas de este README son del emulador de Android Studio y de la versión web de Expo en el navegador.

## Estado del dossier

Las 40 prácticas están hechas, y cada una tiene su apartado con la explicación y sus capturas. Los problemas que me he encontrado los cuento en la práctica donde han aparecido.

| Práctica | Contenido | Ruta | Estado |
|---|---|---|---|
| 1 | Hola mundo | `/practica01` | Completada |
| 2 | Contador con dos botones | `/practica02` | Completada |
| 3 | `InicioScreen` y estilos separados | `/practica03` | Completada |
| 4 | Tres cajas | `/practica04` | Completada |
| 5 | Modificar `flex` dinámicamente | `/practica05` | Completada |
| 6 | Sustituir los botones | `/practica06` | Completada |
| 7 | Nombre y estilos personalizados | `/practica07` | Completada |
| 8 | Círculos dinámicos | `/practica08` | Completada |
| 9 | Distribución, alineación e imágenes | `/practica09` | Completada |
| 9.1 | Imagen aleatoria | `/practica09` | Completada |
| 10 | Calculadora | `/practica10` | Completada |
| 11 | Hook personalizado para la calculadora | `/practica11` | Completada |
| 12 | Color aleatorio con confirmación | `/practica12` | Completada |
| 13 | Introducir el color | `/practica13` | Completada |
| 14 | Borde activado por Switch | `/practica14` | Completada |
| 15 | Completar el formulario | `/practica15` | Completada |
| 16 | Lista de productos | `/practica16` | Completada |
| 17 | Tarjetas para calcular el IMC | `/practica17` | Completada |
| 18 | Diario de emociones | `/practica18` | Completada |
| 19 | Insertar emoticonos en el texto | `/practica19` | Completada |
| 20 | Primer Stack | `/practica20` | Completada |
| 21 | Stack con tres pantallas | `/practica21` | Completada |
| 22 | Personalizar la cabecera | `/practica22` | Completada |
| 23 | Lista de tareas (Context) | `/practica23` | Completada |
| 24 | Drawer con tareas y «About» | `/practica24/tareas` | Completada |
| 25 | Personalización y orientación del Drawer | `/practica25` | Completada |
| 26 | Aplicación de mascotas | `/practica26/gatos` | Completada |
| 27 | Tabs combinadas con Stack | `/practica27/viajes` | Completada |
| 28 | Aplicación Pokémon (PokeAPI) | `/practica28` | Completada |
| 29 | Localización del dispositivo | `/practica29` | Completada |
| 30 | Historial de ubicaciones (AsyncStorage) | `/practica30` | Completada |
| 31 | Contenido web y noticias (WebView y RSS) | `/practica31` | Completada |
| 32 | Guardar personas (SQLite) | `/practica32` | Completada |
| 33 | Recuperar personas | `/practica33` | Completada |
| 34 | Tienda de productos | `/practica34` | Completada |
| 35 | Crear categorías | `/practica35` | Completada |
| 36 | Asignar categorías a productos | `/practica36` | Completada |
| 37 | Mostrar las categorías | `/practica37` | Completada |
| 38 | Propietarios y casas (N:M) | `/practica38` | Completada |
| 39 | Eliminar asociaciones | `/practica39` | Completada |
| 40 | Guardado transaccional | `/practica40` | Completada |

## Cómo ejecutar el proyecto

```bash
npm install
npx expo start
```

Con el emulador de Android encendido pulso **`a`** en la terminal.

### Dependencias que he añadido a la plantilla

| Biblioteca | Para qué |
|---|---|
| `expo-router` (`expo-router/drawer`) y `@react-navigation/drawer` | Stack, Drawer y Tabs |
| `react-native-gesture-handler`, `react-native-reanimated`, `react-native-worklets` | Los necesita el Drawer |
| `@expo/vector-icons` | Iconos |
| `expo-location` | Práctica 29 y 30 (ubicación) |
| `@react-native-async-storage/async-storage` | Práctica 30 (historial) |
| `react-native-webview` | Práctica 31 (WebView) |
| `fast-xml-parser` | Práctica 31 (procesar el RSS) |
| `expo-sqlite` | Prácticas 32 a 40 (base de datos) |


---

## Configuración

### Herramientas

Para trabajar he necesitado Node.js (versión LTS), Visual Studio Code, Git con mi cuenta de GitHub y Android Studio con su emulador. Una vez arrancado el emulador desde el Device Manager, compruebo que lo detecta el sistema con:

```bash
adb devices
```

Debe aparecer un dispositivo en estado `device`.

### Crear el proyecto

Desde la carpeta donde guardo mis proyectos ejecuto:

```bash
npx create-expo-app@latest dossier-react-native --template default
cd dossier-react-native
code .
npx expo start
```

La plantilla instala Expo, TypeScript y Expo Router. Con el emulador ya encendido, pulso **`a`** en la terminal del servidor para que se abra la app. Si no arranca, reviso `adb devices` y reinicio el servidor.

Como la plantilla inicial trae pantallas de ejemplo, las he limpiado dejando solo `src/app/_layout.tsx` y `src/app/index.tsx`. A partir de aquí todas mis rutas cuelgan de `src/app/`.

### Archivos principales

| Archivo / carpeta | Para qué sirve |
|---|---|
| `package.json` | Scripts y dependencias del proyecto |
| `app.json` | Configuración de Expo |
| `tsconfig.json` | Configuración de TypeScript |
| `assets/` | Imágenes y otros recursos |
| `src/app/` | Rutas de navegación (Expo Router) |

---

### Práctica 1. Hola mundo

Una pantalla que muestra «¡Hola mundo! Soy Atteneri». Uso un `View` como contenedor y un `Text` para el mensaje. El contenedor ocupa toda la pantalla (`flex: 1`), está centrado en ambos ejes y tiene fondo rosa.

```tsx
import { StyleSheet, Text, View } from 'react-native';

export default function Index() {
  return (
    <View style={styles.pantalla}>
      <Text>¡Hola mundo! Soy Atteneri</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    alignItems: 'center',
    backgroundColor: 'lightpink',
    flex: 1,
    justifyContent: 'center',
  },
});
```

![](./imagenes/practica1.png)

---

### Práctica 2. Contador con dos botones

Una pantalla con un contador. El número vive en un estado (`contador`, con `useState(0)`) y se muestra en un `Text`. Debajo hay dos botones: «Incrementar» suma 1 con `setContador(contador + 1)` y «Decrementar» resta 1 con `setContador(contador - 1)`. Ambos comparten el mismo estado, así que al pulsar cualquiera React vuelve a pintar el número.

Para el aspecto uso `StyleSheet.create()`: fondo de pantalla de color, y el número con borde de color y esquinas redondeadas (`borderWidth` y `borderRadius`). Esos estilos van en el `Text` del número y en el `View` contenedor, porque el `Button` nativo no admite ese tipo de estilos: a los botones solo les cambio el color con su propiedad `color`.

![](./imagenes/practica2.png)


### Práctica 3. `InicioScreen` y estilos separados

1. Creé `src/screens/InicioScreen.tsx` con el contador de la práctica 2 y sus estilos en `StyleSheet.create()`.
2. En `src/app/index.tsx` importo y muestro `<InicioScreen />`.
3. Moví el «Hola mundo» a `src/screens/HolaMundoScreen.tsx` para no perderlo.

```tsx
// src/app/index.tsx (provisional, hasta tener el índice de prácticas)
import InicioScreen from '../screens/InicioScreen';

export default function Index() {
  return <InicioScreen />;
}
```

Comprobé que no hay errores de importación y que el contador sigue funcionando igual.

![](./imagenes/practica3.png)

---

### Práctica 4. Tres cajas

Una pantalla `TresCajasScreen` con el texto «Contenedor Principal» y un `View` escenario con `flex: 1`. Dentro coloco tres componentes `Caja` de 100 × 100. Para no repetir código, la caja es un componente reutilizable (`src/components/Caja.tsx`) que recibe por props su nombre (`nombre`) y su color de fondo (`bg`):

```tsx
type Props = { nombre: string; bg?: string };

export default function Caja({ nombre, bg = 'green' }: Props) {
  return (
    <View style={[styles.caja, { backgroundColor: bg }]}>
      <Text>{nombre}</Text>
    </View>
  );
}
```

La pantalla usa la misma caja tres veces y solo cambia el color:

```tsx
<Caja nombre="" bg="#7f624e" />
<Caja nombre="" bg="#769ed1" />
<Caja nombre="" bg="#346417" />
```

El tamaño (`width: 100`, `height: 100`) está en el estilo de `Caja`, y el color se combina con él en un array de estilos (`[styles.caja, { backgroundColor: bg }]`).

Al empezar, esta pantalla se llamaba `PrincipalScreen`, como pide el enunciado, y la fui ampliando en las prácticas siguientes. Después la moví a `src/screens/TresCajasScreen.tsx` para dejar cada práctica en su propio archivo y no perder las versiones anteriores. Es la que carga ahora la ruta `/practica04`.

![](./imagenes/practica4.png)

---

### Práctica 5. Modificar `flex` dinámicamente

Cada caja tiene su propio estado (`valorFlex1`, `valorFlex2` y `valorFlex3`), que empieza en 1, y dos botones (− y +). El valor se muestra en la caja y se aplica como `flex` a esa misma caja, así que el espacio se reorganiza al pulsar. Al restar uso `Math.max(0, n - 1)` para que nunca baje de cero.

```tsx
const [valorFlex1, setValorFlex1] = useState(1);
// +: setValorFlex1(n => n + 1)
// −: setValorFlex1(n => Math.max(0, n - 1))
```

![](./imagenes/practica5.png)

---

### Práctica 6. Sustituir los botones

Parto de la práctica 5 y sustituyo sus botones. El de `flex + 1` es un `TouchableHighlight` que muestra una alerta y sube el valor; el de `flex - 1` es un `TouchableOpacity` que lo baja. A ambos les di un aspecto propio con estilos.

![](./imagenes/practica6.png)

---

### Práctica 7. Nombre y estilos personalizados

Cada caja muestra su nombre (Caja A, B y C) y tiene su propio estilo, que se combina con el estilo base de las cajas (`[styles.caja, styles.cajaB, { flex: valorFlex2 }]`). La Caja B tiene un borde grueso azul oscuro y las esquinas muy redondeadas, y la Caja C un borde blanco discontinuo con las esquinas poco redondeadas.

![](./imagenes/practica7.png)

---

### Práctica 8. Círculos dinámicos

Parto de un escenario vacío. Un botón añade un círculo con un color generado; otros dos botones alternan `wrap`/`nowrap` y `row`/`column`. Los tres controles son `TouchableOpacity` personalizados. Para que ningún canal RGB pase de 255 limito el cálculo con `Math.min(255, valor)`.

![](./imagenes/practica8.png)

---

### Práctica 9. Distribución, alineación e imágenes

Una pantalla con un campo de texto para escribir un valor válido de `justifyContent`, botones para cambiar `alignItems` y tres imágenes (al menos una cargada con `require`). Uso `flexWrap: 'nowrap'` para ver bien el efecto de las alineaciones y muestro en pantalla cuál está activa.

![](./imagenes/practica9.png)

![](./imagenes/practica9-1.png)

---

### Práctica 9.1. Imagen aleatoria

Con una colección de imágenes locales, un botón elige una al azar con `Math.floor(Math.random() * imagenes.length)` y guarda el índice con `useState`.

![](./imagenes/practica9.1.png)

![](./imagenes/practica9.1-1.png)

---

### Práctica 10. Calculadora

Una calculadora con pantalla de resultado y filas de teclas numéricas y de operaciones, distribuidas con Flexbox. El resultado se guarda en un estado. Cada tecla es un componente reutilizable (`TeclaCalculadora.tsx`) basado en `TouchableOpacity`, y la interfaz está en `CalculadoraScreen.tsx`. No uso `eval` para calcular.

![](./imagenes/practica10.png)

---

## Estructura de carpetas

Después de las primeras prácticas organizo el proyecto de esta manera, y solo creo carpetas cuando las necesito:

```text
src/
├── app/                         # Rutas de Expo Router
│   ├── _layout.tsx              # Stack raíz
│   ├── index.tsx                # Índice general de prácticas
│   ├── practica01/              # Una carpeta por práctica
│   │   ├── _layout.tsx
│   │   └── index.tsx
│   ├── practica02/ ... practica40/
│   └── ...
├── screens/                     # Pantallas con la implementación
├── components/                  # Componentes reutilizables
├── hooks/                       # Hooks personalizados (useCalculadora)
├── api/                         # Peticiones HTTP (pokemon.ts, rss.ts)
├── db/                          # SQLite y consultas
└── constants/                   # Datos y estilos compartidos
assets/                          # Imágenes y recursos
imagenes/                        # Capturas de este README
```

Los archivos de `src/app/` son **rutas de Expo Router**. Cada práctica tiene su propia carpeta con un `_layout.tsx` y sus rutas. En muchas, el `index.tsx` solo exporta la pantalla implementada en `src/screens/`, por ejemplo:

```tsx
// src/app/practica01/index.tsx
export { default } from '../../screens/HolaMundoScreen';
```

Para las prácticas con varias pantallas (Stack, Drawer o Tabs) esa carpeta contiene además sus propias subrutas.

### Índice de prácticas


Índice inicial:

![](./imagenes/practica10-1.png)

Para no perder las prácticas anteriores, `src/app/index.tsx` es ahora un índice con una tarjeta por práctica. Genero las 40 tarjetas con un `map` y cada una es un `Link` a su ruta. Las prácticas 24, 26 y 27 abren una subruta distinta (`/practica24/tareas`, `/practica26/gatos` y `/practica27/viajes`) porque empiezan directamente en su pantalla principal:

```tsx
const practicas = Array.from({ length: 40 }, (_, i) => i + 1);

{practicas.map((numero) => (
  <Link
    key={numero}
    href={
      numero === 24 ? '/practica24/tareas'
      : numero === 26 ? '/practica26/gatos'
      : numero === 27 ? '/practica27/viajes'
      : (`/practica${String(numero).padStart(2, '0')}` as any)
    }
    asChild
  >
    <Pressable style={styles.card}>
      <Text>Práctica {numero}</Text>
    </Pressable>
  </Link>
))}
```

En `src/app/_layout.tsx` declaro un `Stack` con una pantalla por práctica y la cabecera oculta, para que cada una use la suya.

---

### Práctica 11. Hook personalizado para la calculadora

La pantalla de la calculadora mezclaba el JSX con todo el estado y la lógica, así que saco lo que no es interfaz a un hook propio: `src/hooks/useCalculadora.ts`. Allí dejo los estados (`pantalla`, `valorAnterior`, `operador` y `esperandoNuevoNumero`) y las funciones (`limpiarTodo`, `pulsarNumero`, `pulsarPunto`, `cambiarSigno`, `calcularPorcentaje`, `seleccionarOperador` y `calcularIgual`). La pantalla solo llama al hook y usa lo que este devuelve:

```tsx
const {
  pantalla, limpiarTodo, pulsarNumero, pulsarPunto,
  cambiarSigno, calcularPorcentaje, seleccionarOperador, calcularIgual,
} = useCalculadora();
```

Si intento dividir entre cero, el hook muestra una alerta en lugar de dejar que aparezca `Infinity`. Comprobé que la calculadora sigue funcionando igual que antes de moverlo todo.

![](./imagenes/practica11.png)

---

### Práctica 12. Color aleatorio con confirmación

Una pantalla con el botón «Cambiar de color». Guardo una lista de siete colores y, al pulsar, elijo uno al azar con `Math.random()`. Una alerta me dice cuál se propone: si acepto, cambia el fondo (el estado `colorPreferido` empieza en verde); si cancelo, se queda el anterior.

Quería también pedir el color escribiéndolo, pero `Alert.prompt()` solo existe en iOS, así que en Android no me sirve. Lo resuelvo en la práctica 13 con un diálogo propio hecho con `Modal` y `TextInput`, que funciona en Expo sin instalar ningún paquete nativo.

![](./imagenes/practica12.png)

![](./imagenes/practica12-1.png)

---

### Práctica 13. Introducir el color

Repito la práctica 12, pero ahora el color lo escribo yo en el diálogo. Antes de aplicarlo compruebo que sea válido: o está en mi lista de nombres permitidos, o es un código hexadecimal de 3 o 6 cifras (lo compruebo con una expresión regular). Si no lo es, salta una alerta «Color no válido» y el diálogo se queda abierto. Si cancelo, no cambio nada.

![](./imagenes/practica13.png)

![](./imagenes/practica13-1.png)

![](./imagenes/practica13-2.png)

---

### Práctica 14. Borde activado por Switch

Una pantalla con un `Switch` cuyo indicador es marrón cuando está desactivado y naranja cuando está activado. Al activarlo aparece un borde rojo alrededor de la pantalla, y al desactivarlo desaparece. Lo consigo con un estilo condicional en el contenedor (`activo && styles.bordeActivo`) y un texto que dice si está «Activado» o «Desactivado».

![](./imagenes/practica14.png)

![](./imagenes/practica14-1.png)

---

### Práctica 15. Completar el formulario

Un formulario de persona con cuatro campos: `nombre` y `edad` (dos `TextInput`) y `casado` y `jubilado` (dos `Switch`). Todo el formulario vive en un único estado con forma de objeto (`DatosPersona`); la edad se guarda como texto y solo se convierte a número al validar, y una función genérica `cambiarCampo` actualiza cualquiera de los cuatro campos. Al enviar valido el nombre y que la edad sea un entero no negativo; si algo falla, sale una alerta de error, y si todo está bien, otra alerta y un resumen en pantalla con los cuatro campos.

![](./imagenes/practica15.png)

![](./imagenes/practica15-1.png)

---

### Práctica 16. Lista de productos

Una `FlatList` con ocho productos. Cada elemento muestra **nombre, precio y stock**. No pongo separador entre elementos; en su lugar uso `index` dentro de `renderItem` para alternar el color de fondo entre posiciones pares e impares. La cabecera dice «Lista Productos», está centrada y tiene un tamaño de letra mayor.

![](./imagenes/practica16.png)

---

### Práctica 17. Tarjetas para calcular el IMC

Creo el componente `CardPersona.tsx`, que recibe un `id` y guarda en estado local el nombre, la altura y el peso. Calcula el IMC (peso en kg dividido entre la altura en metros al cuadrado). Acepto la coma como separador decimal y, si falta un dato o es cero o negativo, muestra `--`, así que nunca divido entre cero.

La pantalla contenedora tiene un botón «+» que añade tarjetas. Esta guarda un array de identificadores en estado y pinta una tarjeta por cada uno con una clave estable (`keyExtractor`). Cada tarjeta lleva sus propios campos, y para eliminarla llama a una función que recibe por props (`onEliminar`) y que filtra ese id del array del padre.

![](./imagenes/practica17.png)

---

### Práctica 18. Diario de emociones

Una pantalla con un `TextInput`, un botón y una zona donde se van mostrando las entradas del diario. Cada entrada guarda el texto escrito, la fecha y la hora (con segundos) y un icono de emoción: si el texto incluye `:-)` sale un icono sonriente, si incluye `:-(` uno triste, y si no incluye ninguno, un icono neutro. Las entradas viven en un array de estado, y añado la nueva al principio para que las anteriores no desaparezcan. Si el campo está vacío no añado nada, y al guardar cierro el teclado.

![](./imagenes/practica18.png)

---

### Práctica 19. Insertar emoticonos en el texto

Otra pantalla con cuatro iconos de emociones encima de un `TextInput`. Al pulsar uno, añado su secuencia de texto (`:-)`, `:-(`, `:-D` o `:-O`) al final del contenido con ``setTexto(actual => `${actual} ${secuencia}`)``, y así el campo sigue siendo controlado. Añadí además un botón para borrar todo el texto.

![](./imagenes/practica19.png)

---

### Práctica 20. Primer Stack

Creo una pantalla **HomeScreen** que permite navegar a una segunda pantalla (`Profile`) y volver. Las dos rutas están en `src/app/practica20/` (`index.tsx` y `Profile.tsx`) y exportan `HomeScreen` y `ProfileScreen` de `src/screens/`.

Al abrir el ejercicio, la cabecera muestra el título que elegí; al pulsar el botón se abre la siguiente pantalla; y la acción de volver regresa al origen. No convertí `src/app/index.tsx` en HomeScreen para no romper el índice.

El enunciado propone colocar esta práctica en `src/app/stack/p20/`. Yo he seguido mi propia estructura, que uso en todo el dossier: una carpeta `src/app/practicaNN/` por práctica, accesible desde el índice general. Así todas las prácticas están organizadas igual, con la misma ruta (`/practica20`) y sin mezclar tipos de navegación.

![](./imagenes/practica20-1.png)

![](./imagenes/practica20.png)

---

### Práctica 21. Stack con tres pantallas

Monto tres pantallas con botones para navegar entre ellas. En la primera escribo un nombre de usuario y puedo abrir la segunda o la tercera; al ir a la tercera le envío ese nombre con `router.push()` y ella lo recupera con `useLocalSearchParams()` y lo muestra. La cabecera del Stack va en azul oscuro con el título en blanco. También probé el botón de regreso de Android y la cabecera del navegador.

![Pantalla 1: escribo el nombre de usuario](./imagenes/practica21.png)

![Pantalla 2](./imagenes/practica21-1.png)

![Pantalla 3: recibe el nombre](./imagenes/practica21-2.png)

![Pantalla 3: otra comprobación](./imagenes/practica21-3.png)

---

### Práctica 22. Personalizar la cabecera

Creo un Stack de dos pantallas y personalizo la cabecera: fondo `#216c76`, título en blanco y centrado, mi nombre como título y el botón visual de regreso oculto. Después comparo qué pasa al volver: sin flecha, sigo pudiendo regresar con el botón de la pantalla (`router.back()`) o con el gesto de Android.

![](./imagenes/practica22.png)

![](./imagenes/practica22-1.png)

---

### Práctica 23. Lista de tareas

Construyo dos pantallas: el listado (`FlatList`) y la de edición/creación. Se pueden **añadir, marcar como completadas, editar y eliminar** tareas. Las completadas se ven con el texto tachado y un icono distinto (✅ en lugar de ⬜). Para editar paso el `id` de la tarea como parámetro de ruta; si entro desde «Nueva Tarea» no hay `id` y la pantalla crea una tarea con el siguiente identificador libre. Si el texto está vacío, no guardo.

El estado vive en un Context en el `_layout.tsx` de la práctica 23, así no se pierde al moverme entre las dos pantallas.

![](./imagenes/practica23.png)

![](./imagenes/practica23-1.png)

![](./imagenes/practica23-2.png)

---

### Práctica 24. Drawer con tareas y «About»

El Drawer tiene una opción que lleva a un Stack con la pantalla de tareas y su edición, y otra opción **About** con mi información personal (nombre y curso). Reutilizo el contexto y la interfaz de la práctica 23 sin borrar aquella práctica: la pantalla de la lista mira en qué ruta está (`practica23`, `practica24` o `practica25`) para saber a qué carpeta navegar.

![Pantalla About](./imagenes/practica24.png)

![Lista de tareas con el botón del menú](./imagenes/practica24-1.png)

![Drawer abierto](./imagenes/practica24-2.png)

---

### Práctica 25. Personalización y orientación del Drawer

#### Que la app gire con el teléfono

Al probar el Drawer quise girar el emulador y la app no se movía. En Expo, si `app.json` tiene `"orientation": "portrait"`, la app ignora el giro físico del teléfono, y la plantilla lo trae así.

1. Abro el archivo `app.json` en la raíz de mi proyecto.
2. Busco la línea `"orientation": "portrait"` y la cambio por `"default"`:

```json
"orientation": "default",
```

3. Guardo y recargo la app (si no lo coge, paro el servidor y vuelvo a lanzar `npx expo start`) y giro el emulador otra vez.

Con `"default"` la app admite tanto vertical como horizontal; si quisiera fijarla en un solo modo usaría `"portrait"` o `"landscape"`.

---

Parto de la práctica 24 y **giro el emulador de Android Studio** para ver si el menú sigue visible al cambiar la orientación. Cambio el color de fondo del menú lateral (`#e0f2f1`) y fijo la anchura en **200** con `drawerStyle: { width: 200 }`.

Después pruebo la opción `drawerContent` y comparo el menú con y sin ella. En cuanto sustituyo el contenido predeterminado por uno mío, el Drawer deja de generar solo la lista de enlaces a las pantallas, y lo único que aparece es lo que dibujo yo. Por eso dibujo yo el contenido (un título «Práctica 25» y un subtítulo) y añado cada enlace a mano con `props.navigation.navigate(...)`: «Tareas» y «About». Si prefiriera conservar los enlaces automáticos, tendría que pintar `DrawerItemList` con las propiedades que recibe `drawerContent`.

Además, el Drawer cambia de tipo según el ancho de la ventana (`drawerType: width >= 768 ? 'permanent' : 'front'`), así que en horizontal el menú se queda fijo en vez de ocultarse. Para ver este giro necesito haber cambiado `orientation` en `app.json` a `"default"`.

![Drawer en vertical](./imagenes/practica25.png)

![Drawer en horizontal: el menú queda fijo](./imagenes/practica25-1.png)

---

### Práctica 26. Aplicación de mascotas

Un Drawer con dos opciones, **Gatos** y **Perros**, y una lista de mascotas en cada una. Al pulsar una mascota se abre su ficha de detalle (especie, raza, edad y descripción). Como las rutas de detalle se montan con un identificador, no necesito un archivo por mascota: basta con `[id].tsx`.

**Cómo lo he organizado:**

- Los datos están en `src/constants/mascotas.ts`: un tipo `Mascota`, ocho mascotas (cuatro gatos y cuatro perros) y dos funciones, `mascotasPorEspecie()` y `buscarMascota(id)`.
- `src/app/practica26/_layout.tsx` define el Drawer y sustituye su contenido por uno propio (`drawerContent`) con una imagen, el título «Mascotas» y las dos opciones. Como en la práctica 25, al reemplazar el contenido predeterminado tengo que pintar yo los enlaces con `props.navigation.navigate(...)`.
- Cada opción es una carpeta con su propio Stack (`gatos/` y `perros/`): `index.tsx` es la lista y `[id].tsx` el detalle. En la cabecera de la lista añado un botón de menú que abre el Drawer con `navigation.toggleDrawer()`, porque el Stack tapa la cabecera del Drawer.
- La lista es una `FlatList` con el componente `MascotaCard` (`src/components/`). El detalle usa `MascotaDetalle`. Ambas pantallas (`ListaMascotasScreen` y `DetalleMascotaScreen`) están en `src/screens/` y las comparten gatos y perros: solo cambia la propiedad `especie`.
- En el detalle recupero el identificador con `useLocalSearchParams()`, busco la mascota y le pongo su nombre como título de la cabecera con `Stack.Screen`. Si el identificador no existe, muestro «Mascota no encontrada».
- Los gatos van en morado y los perros en azul (`colorEspecie`), con iconos `cat` y `dog` de `MaterialCommunityIcons`.

Desde el índice general se entra por `/practica26/gatos`.

![Lista de gatos](./imagenes/practica26.png)

![Detalle de un gato](./imagenes/practica26-1.png)

![Lista de perros](./imagenes/practica26-2.png)

![Detalle de un perro](./imagenes/practica26-3.png)

---

### Práctica 27. Tabs combinadas con Stack

Una navegación con dos pestañas, **Viajes** y **About**. Dentro de «Viajes» hay un Stack: una lista de cuatro viajes (Lisboa, Roma, Praga y Ámsterdam) y una pantalla de detalle con destino, país, duración, precio y descripción. Desde el detalle vuelvo con un botón o con la cabecera, y la pestaña About no se toca.

**Cómo lo he organizado:**

- El layout raíz usa `Tabs` con `headerShown: false`, porque la cabecera la pone el Stack de la pestaña «Viajes». Cada pestaña tiene su icono de `Ionicons` y cambia entre la versión rellena y la de contorno según esté seleccionada (`focused`).
- Los datos de los viajes están en `src/constants/viajes.ts`, con la función `buscarViaje(id)`.
- La lista navega con `router.push('/practica27/viajes/' + id)` y el detalle recibe el `id` con `useLocalSearchParams()`.

Desde el índice se abre con `/practica27/viajes`.

![Lista de viajes](./imagenes/practica27.png)

![Detalle de un viaje](./imagenes/practica27-1.png)

![Pestaña About](./imagenes/practica27-2.png)

---

### Práctica 28. Aplicación Pokémon

Una app que consulta **PokeAPI**. La pantalla principal muestra una cuadrícula de dos columnas con los 40 primeros Pokémon (imagen, número y nombre); al pulsar uno se abre su detalle con peso, altura, tipos y varios sprites.

**Cómo lo he organizado:**

- `src/api/pokemon.ts` concentra las peticiones con `fetch`: `cargarPokemons()` pide `/pokemon?limit=40` y `cargarPokemon(nombre)` pide `/pokemon/{nombre}`. En ambas compruebo `respuesta.ok` y lanzo un error si falla. La imagen la construyo a partir del identificador, que saco de la URL que devuelve la lista.
- `PokemonCard.tsx` es la tarjeta reutilizable. La lista (`index.tsx`) usa `FlatList` con `numColumns={2}`.
- La ruta de detalle es `[nombre].tsx` y recibe el nombre con `useLocalSearchParams()`.
- Las dos pantallas gestionan **tres estados** con `useState`: *cargando* (un `ActivityIndicator`), *error* (mensaje y botón «Reintentar») y *sin resultados* (`ListEmptyComponent`). Si el error es un `TypeError`, que es lo que lanza `fetch` cuando no hay red, muestro un mensaje de error de conexión.

Esta práctica necesita conexión a internet.

![Lista de Pokémon](./imagenes/practica28.png)

![Detalle de un Pokémon](./imagenes/practica28-1.png)

---

### Práctica 29. Localización del dispositivo

Una pantalla con dos botones: **Solicitar permiso** y **Obtener ubicación**. Al obtenerla muestro latitud y longitud. Si el permiso se rechaza o no se puede leer la posición, aparece un mensaje de error en rojo.

**Cómo lo he organizado:**

- Instalé la biblioteca con `npx expo install expo-location`.
- Separé la lógica de la interfaz. `src/app/practica29/Localizacion.tsx` guarda los estados (`permiso`, `coordenadas`, `mensaje`, `error` y `cargando`) y llama a `Location.requestForegroundPermissionsAsync()` y `Location.getCurrentPositionAsync()`. `src/screens/LocalizacionScreen.tsx` solo dibuja la pantalla con lo que recibe por props.
- Si pulso «Obtener ubicación» sin haber concedido antes el permiso, la función lo pide primero. Solo uso el permiso en primer plano, no pido ubicación en segundo plano.
- `index.tsx` es una pantalla de entrada con un botón que lleva a `/practica29/Localizacion`.

Estas capturas las hice desde el navegador con Expo web: se ve el aviso de permiso de ubicación de Chrome.

![Pantalla de entrada](./imagenes/practica29.png)

![Aviso de permiso de ubicación](./imagenes/practica29-1.png)

![Permiso concedido](./imagenes/practica29-2.png)

![Coordenadas obtenidas](./imagenes/practica29-3.png)

---

### Práctica 30. Historial de ubicaciones

Amplío la práctica 29 con **AsyncStorage**. El botón «Obtener ubicación» pide el permiso si hace falta, lee la posición y la guarda con latitud, longitud y *timestamp*. Debajo aparece un mensaje que confirma qué posición se ha guardado. El botón **«Historial»** lee la lista completa y la muestra en pantalla.

**Cómo lo he organizado:**

- Instalé `npx expo install @react-native-async-storage/async-storage`.
- Todo el historial está guardado como un array JSON bajo una sola clave (`historial_ubicaciones`). Para añadir una posición: leo el array con `getItem` y lo convierto con `JSON.parse`, añado la nueva con `push` y vuelvo a guardar la lista completa con `setItem`. Así no sustituyo el historial por la última ubicación.
- `leerHistorial()` devuelve un array vacío si todavía no hay nada guardado.
- Si el historial ya está visible cuando guardo una posición nueva, se actualiza al momento.
- Esta práctica no reutiliza `LocalizacionScreen` de la 29 para no romperla. En este caso `src/app/practica30/Localizacion.tsx` hace las dos cosas: la lógica del permiso y del almacenamiento y la interfaz del historial. En cambio, en la 29 `Localizacion.tsx` solo tiene la lógica y `LocalizacionScreen.tsx` solo la interfaz.

La captura muestra el historial en el navegador. Los datos de AsyncStorage persisten entre ejecuciones de la aplicación.

![Historial de ubicaciones](./imagenes/practica30.png)

---

### Práctica 31. Contenido web y noticias

Tres pantallas dentro de un Stack: una **página web** cargada en una `WebView`, una **lista de noticias RSS** y la **noticia** abierta en otra `WebView`.

**Cómo lo he organizado:**

- Instalé `npx expo install react-native-webview` y `npm install fast-xml-parser` para convertir el XML del RSS en objetos.
- `PaginaWebScreen` carga `https://reactnative.dev/` con `startInLoadingState` y un indicador de carga.
- `src/api/rss.ts` descarga la fuente con `fetch`, la lee como texto y la procesa con `XMLParser`. De cada `item` me quedo con título, enlace y fecha, y descarto los que no tienen enlace. Con la opción `isArray` me aseguro de que `item` siempre sea una lista, aunque la fuente traiga una sola noticia.
- Uso la fuente pública de **BBC Mundo** (`https://feeds.bbci.co.uk/mundo/rss.xml`). Si dejara de responder, solo habría que cambiar la constante `URL_RSS`.
- `NoticiasScreen` muestra títulos y enlaces en una `FlatList`, con estado de carga y mensaje de error. Al pulsar una noticia navego con `router.push` y le paso la URL y el título como parámetros. `NoticiaScreen` los recibe con `useLocalSearchParams()` y abre la página en una `WebView`.
- Las pantallas están en `src/screens/`, y los archivos `PaginaWeb.tsx`, `Noticias.tsx` y `Noticia.tsx` de `src/app/practica31/` solo las exportan como rutas.

Necesita conexión a internet.

![Página web en WebView](./imagenes/practica31-1.png)

![Lista de noticias RSS](./imagenes/practica31.png)

![Noticia abierta en WebView](./imagenes/practica31-2.png)

---

## Bases de datos con SQLite

Para las prácticas de bases de datos uso `expo-sqlite` (instalado con `npx expo install expo-sqlite`, y añadido como plugin en `app.json`). Todo el acceso a datos está en `src/db/`, separado de las pantallas.

- `database.ts` abre `dossier.db` una sola vez y reutiliza la conexión. Al abrirla ejecuto `PRAGMA foreign_keys = ON`.
- Las tablas se crean con `CREATE TABLE IF NOT EXISTS`, y guardo la promesa de preparación para no repetir la creación cada vez que entro en una pantalla.
- Los datos que escribe el usuario siempre van como parámetros (`?`) en `runAsync`, `getFirstAsync` y `getAllAsync`, nunca concatenados en la sentencia SQL.

Para poder ver la base de datos en el navegador (Expo web) he creado el archivo `metro.config.js` en la raíz del proyecto. Añade `wasm` a las extensiones de recursos y, en el servidor de desarrollo, envía las cabeceras `Cross-Origin-Embedder-Policy: credentialless` y `Cross-Origin-Opener-Policy: same-origin`, que `expo-sqlite` necesita en la web:

```js
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

config.resolver.assetExts.push('wasm');

config.server.enhanceMiddleware = (middleware) => {
  return (req, res, next) => {
    res.setHeader('Cross-Origin-Embedder-Policy', 'credentialless');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
    middleware(req, res, next);
  };
};

module.exports = config;
```

---

### Práctica 32. Guardar personas

Un formulario con un campo de nombre que guarda personas en la tabla `personas`. Debajo se muestra cuántas hay guardadas.

`crearTablaPersonas()` crea la tabla si no existe (`id` autoincremental y `nombre`), así que al volver a entrar en la pantalla no se duplica nada. Para comprobarlo imprimo por consola la lista de tablas con `listarTablas()`. Guardo con `runAsync('INSERT INTO personas (nombre) VALUES (?)', nombre)` y recojo el identificador con `lastInsertRowId`, que enseño en el mensaje de confirmación. No dejo guardar un nombre vacío, y el formulario no se activa hasta que la tabla está lista.

![Guardar personas](./imagenes/practica32.png)

---

### Práctica 33. Recuperar personas

Amplío la práctica 32 para que la pantalla también **liste** lo guardado. `listarPersonas()` usa `getAllAsync<Persona>('SELECT id, nombre FROM personas ORDER BY id')` y los datos se muestran en una `FlatList` con el identificador como `keyExtractor`. Después de cada alta vuelvo a consultar la base para que la lista se actualice, y además se puede refrescar arrastrando hacia abajo (`onRefresh`). Si no hay registros, aparece «Todavía no hay personas guardadas».

![Personas guardadas](./imagenes/practica33.png)

---

### Práctica 34. Tienda de productos

Una tienda con dos pestañas:

- **Añadir:** formulario con `nombre`, `precio`, `stock` y un `Switch` de `descontinuado`. Valido que el nombre no esté vacío, que el precio sea un número mayor o igual que 0 (acepto la coma decimal) y que el stock sea un entero no negativo. El booleano se guarda como `0` o `1`.
- **Consultar:** lista de productos con filtros por parte del nombre, precio mínimo, precio máximo y un `Switch` para ordenar por nombre de forma ascendente. La lista se vuelve a consultar cada vez que cambia un filtro o cuando entro en la pestaña (`useFocusEffect`).

La consulta la construyo en `buscarProductos()` con `SELECT` parametrizado. Solo añado a `WHERE` las condiciones de los filtros rellenados: `nombre LIKE ?` (con `%texto%`), `precio >= ?` y `precio <= ?`. Los valores van en un array de parámetros, y el orden (`ORDER BY nombre ASC` o `ORDER BY id`) lo elijo yo desde el código según el `Switch`, nunca con texto escrito por el usuario.

![Añadir producto](./imagenes/practica34.png)

![Consultar productos](./imagenes/practica34-1.png)

![Consultar con filtros](./imagenes/practica34-2.png)

![Consultar ordenado por nombre](./imagenes/practica34-3.png)

---

### Práctica 35. Crear categorías

Añado a la tienda de la práctica 34 una tercera pestaña, **Categorías**, para registrarlas. `insertarCategoria()` guarda el nombre en la tabla `categorias`, que tiene `nombre TEXT NOT NULL UNIQUE`, y la lista de categorías se recupera con `SELECT ... ORDER BY nombre`. Si intento guardar una categoría repetida, la base de datos lanza un error `UNIQUE` y lo traduzco a «La categoría … ya existe».

![Pestaña Categorías](./imagenes/practica35.png)

---

### Práctica 36. Asignar categorías a productos

Modifico el formulario de alta de productos para elegir una categoría ya guardada, que se selecciona entre unas etiquetas pulsables, y guardar su referencia en `productos.categoria_id`. No dejo guardar el producto sin categoría.

La tabla `productos` ya existía desde la práctica 34 y no podía borrarla. Lo resuelvo con una migración controlada en `prepararTiendaConCategorias()`: consulto `PRAGMA table_info(productos)` y, solo si falta la columna, ejecuto `ALTER TABLE productos ADD COLUMN categoria_id INTEGER REFERENCES categorias(id)`. Así se conservan los productos anteriores.

La consulta de la pestaña «Consultar» pasa a usar un `LEFT JOIN` con `categorias` para mostrar también el nombre de la categoría. Las pestañas y los filtros de la práctica 34 siguen funcionando igual.

![Añadir producto con categoría](./imagenes/practica36.png)

![Consultar con categoría](./imagenes/practica36-1.png)

---

### Práctica 37. Mostrar las categorías

Añado una pestaña **Listado** con todas las categorías en una `FlatList`. Debajo de cada una aparecen sus productos con el precio y el número de productos de la categoría. `listarCategoriasConProductos()` hace una sola consulta con `LEFT JOIN` entre `categorias` y `productos` y después agrupo las filas por categoría en TypeScript. Con `LEFT JOIN` también salen las categorías que todavía no tienen ningún producto («Sin productos en esta categoría»). Mientras desarrollaba, mostraba además los datos con `JSON.stringify()`; lo dejé controlado con la constante `MODO_DEPURACION`. Los formularios anteriores no los cambié.

![Listado de categorías con sus productos](./imagenes/practica37.png)

![Listado con más productos](./imagenes/practica37-1.png)

---

### Práctica 38. Propietarios y casas

Una relación **N:M**: un propietario puede tener varias casas y una casa puede tener varios propietarios. La app tiene cuatro pestañas:

1. **Propietarios:** alta y lista.
2. **Casas:** alta con referencia catastral y dirección.
3. **Asociar:** elijo un propietario y una casa entre etiquetas pulsables y guardo la asociación.
4. **Listado:** `FlatList` de propietarios con sus casas.

**Cómo lo he resuelto:**

- Tres tablas: `propietarios`, `casas` (con `referencia_catastral` como clave primaria) y la intermedia `propietarios_casas`, con clave primaria compuesta `(propietario_id, casa_ref)` y dos claves externas. La clave compuesta impide guardar dos veces la misma asociación.
- Cada asociación es una fila de la tabla intermedia, en lugar de guardar una lista de casas en una celda.
- `obtenerCasasDePropietario(id)` recupera las casas de un propietario con un `JOIN`, y `listarPropietariosConCasas()` la usa para montar el listado.
- Capturo los errores de SQLite y los traduzco: `UNIQUE` en una casa repetida o en una asociación que ya existe, y `FOREIGN KEY` cuando el propietario o la casa no existen.
- El listado muestra la información relacionada y, mientras depuraba, también `JSON.stringify()` (de nuevo con `MODO_DEPURACION`).
- Los estilos compartidos de las pestañas están en `src/constants/estilosPropietariosCasas.ts`.

![Propietario guardado](./imagenes/practica38.png)

![Listado antes de asociar: el propietario aún no tiene casas](./imagenes/practica38-1.png)

![Casa guardada](./imagenes/practica38-2.png)

![Asociar propietario y casa](./imagenes/practica38-3.png)

![Listado después de asociar: el propietario ya tiene su casa](./imagenes/practica38-4.png)

---

### Práctica 39. Eliminar asociaciones

Sobre la práctica 38 añado una quinta pestaña, **Eliminar**, con un campo para el identificador del propietario y otro para la referencia catastral de la casa. Debajo muestro las asociaciones actuales, y al pulsar una rellena los dos campos.

La función devuelve `resultado.changes`. Si es 0, aviso de que esa asociación no existe y no se ha borrado nada. Si se borra, el mensaje indica que el propietario y la casa siguen guardados, porque solo se elimina la fila de la tabla intermedia. Valido que el identificador sea un entero positivo y que la referencia no esté vacía. Comprobé que las demás asociaciones permanecen intactas.

![Antes de eliminar: una asociación](./imagenes/practica39.png)

![Después de eliminar: la asociación ya no aparece](./imagenes/practica39-1.png)

---

### Práctica 40. Guardado transaccional

Sobre la práctica 39 añado una sexta pestaña, **Transacción**, con dos botones: un caso correcto y otro que produce un error controlado.

La función de acceso a datos es `saveAtOnce(casas: Casa[])`, en `src/db/guardadoTransaccional.ts`. Comprueba que hay casas y que ninguna tiene campos vacíos, y después guarda todas dentro de `db.withExclusiveTransactionAsync(async tx => { ... })`, ejecutando los `INSERT` con `tx.runAsync`. Si falla uno, se lanza el error y la transacción no se confirma: o se guardan todas, o ninguna. Cuando el fallo es una clave primaria repetida, lo convierto en un mensaje claro («La referencia catastral … está repetida»).

- **Caso correcto:** guarda tres casas con referencias nuevas (`TRX-…`). En la captura, la lista pasa de 1 casa a 4.
- **Caso con error:** intenta guardar tres casas donde la tercera repite la referencia de la primera. La transacción se cancela y la lista se queda en 4 casas, así que no se ha guardado ni siquiera la primera.

![Caso correcto: 1 casa antes y 4 después](./imagenes/practica40.png)

![Caso con error: sigue habiendo 4 casas](./imagenes/practica40-1.png)

---

## Comprobación final

Antes de entregar abro el proyecto y recorro el índice de prácticas para comprobar que todas siguen accesibles. Esto es lo que depende de algo externo:

- **Internet:** las prácticas 28 (PokeAPI) y 31 (página web y RSS), además de las imágenes remotas de alguna práctica anterior.
- **Permisos:** las prácticas 29 y 30 piden el permiso de ubicación en primer plano. Si se rechaza, la app lo avisa.
- **Persistencia:** la práctica 30 guarda en AsyncStorage y las prácticas 32 a 40 en SQLite (`dossier.db`), así que los datos se conservan entre ejecuciones.
- **Orientación:** para probar el giro del Drawer (prácticas 24 y 25) `app.json` tiene `"orientation": "default"`.

## Documentación consultada

- [Expo: crear un proyecto](https://docs.expo.dev/get-started/create-a-project/)
- [Expo: configurar el entorno Android](https://docs.expo.dev/get-started/set-up-your-environment/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [Expo Router: Drawer](https://docs.expo.dev/router/advanced/drawer/)
- [Expo SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/)
- [React Native: componentes y estilos](https://reactnative.dev/docs/components-and-apis)