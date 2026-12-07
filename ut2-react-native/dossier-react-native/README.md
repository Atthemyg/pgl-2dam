# Dossier de React Native con Expo y Android Studio

**Atteneri Bravo Barroso** · 2.º DAM · Programación Multimedia y Dispositivos Móviles

En este repositorio voy recogiendo las prácticas del bloque de React Native. Todas viven en **un único proyecto Expo** (`dossier-react-native`). No borro las anteriores al avanzar: cada ejercicio queda accesible desde un índice en la pantalla principal. Por cada práctica explico qué he hecho, qué problemas me han salido y en qué estado está.

> **PENDIENTE:** completar los comandos y revisar las capturas de cada práctica.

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

## Práctica 1. Hola mundo

Una pantalla en `src/app/index.tsx` que muestra «¡Hola mundo! Soy Atteneri». Uso un `View` como contenedor y un `Text` para el mensaje. El contenedor ocupa toda la pantalla (`flex: 1`), está centrado en ambos ejes y tiene fondo rosa.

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

## Componentes básicos y layout

### `View`, `Text` y `Button`

Lo que he entendido de estos tres componentes:

- `View` es la caja que agrupa a otros componentes.
- `Text` es el único sitio donde puede ir texto; no se puede escribir una cadena suelta dentro de un `View`.
- `Button` es el botón nativo. Solo admite `title`, `onPress`, `color` y `accessibilityLabel`, así que personalizarlo es limitado.

Los tres se importan de `react-native`, también cuando se usa Expo, porque Expo no sustituye a React Native sino que lo complementa.

Para que la pantalla cambie al interactuar uso `useState`. Al pulsar el botón se actualiza el estado y React vuelve a pintar el componente solo; no hay que tocar el texto a mano.

![](./imagenes/practica1-1.png)

### Práctica 2. Contador con dos botones

He ampliado el contador anterior con un segundo botón que resta 1. Ambos comparten el mismo estado `contador`: uno llama a `setContador(n => n + 1)` y el otro a `setContador(n => n - 1)`. Además he cambiado el color del borde y del fondo y he redondeado las esquinas con `borderRadius`. Esos estilos van en el `View` contenedor, porque el `Button` nativo no deja personalizarse de esa forma.

![](./imagenes/practica2.png)

### Separar pantallas, componentes y estilos

Hasta aquí todo estaba en un solo archivo. Ahora separo el código en:

- `src/screens/` → pantallas completas.
- `src/components/` → piezas reutilizables.
- `src/app/` → solo los archivos de ruta que enlazan con las pantallas.

Los estilos los agrupo con `StyleSheet.create()` para no llenar el JSX de objetos repetidos. Los atajos de código (*snippets*) dependen de la extensión de VS Code que se instale; no son un comando de Expo.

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

### Layout con Flexbox

React Native distribuye los elementos con Flexbox, pero con diferencias respecto al CSS del navegador:

- La dirección por defecto es **columna** (`flexDirection: 'column'`).
- No hace falta escribir `display: 'flex'`.
- Las medidas son números sin `px`.

`flex: 1` hace que un contenedor ocupe el espacio libre; `flexDirection: 'row'` coloca a los hijos en horizontal.

Para probarlo creé un componente `Caja` que recibe un nombre y un color de fondo opcional (verde si no se indica):

```tsx
// src/components/Caja.tsx
type Props = { nombre: string; bg?: string };

export default function Caja({ nombre, bg = 'green' }: Props) {
  return (
    <View style={[styles.caja, { backgroundColor: bg }]}>
      <Text>{nombre}</Text>
    </View>
  );
}
```

Con `style={[styles.caja, { backgroundColor: bg }]}` mezclo el estilo base con el valor que llega por props.

![](./imagenes/practica3-1.png)

### Práctica 4. Tres cajas

Una pantalla `PrincipalScreen` con el texto «Contenedor Principal» y un `View` escenario con `flex: 1`. Dentro coloco tres `Caja` de 100 × 100, cada una con un color distinto pasado por props.

![](./imagenes/practica4.png)

---

### Reparto del espacio con `flex`

`flex` decide cómo se reparten el espacio libre los elementos hermanos. Si dos hijos tienen `flex: 1`, se lo reparten a partes iguales; si uno tiene `flex: 2`, recibe el doble que el otro.

Ojo: si la caja tiene `height: 100` fijo, esa altura limita el efecto de `flex`. Por eso para la práctica siguiente usé una variante de la caja sin altura fija.

![](./imagenes/practica4-1.png)

### Práctica 5. Modificar `flex` dinámicamente

Cada caja tiene su propio estado `valorFlex` y dos botones (+ y −). El valor se muestra en la caja y se aplica como `flex` en su contenedor, así que el espacio se reorganiza al pulsar. Al restar uso `Math.max(0, n - 1)` para que nunca baje de cero.

```tsx
const [valorFlex, setValorFlex] = useState(0);
// +: setValorFlex(n => n + 1)
// −: setValorFlex(n => Math.max(0, n - 1))
```

![](./imagenes/practica5.png)

---

### `TouchableOpacity` y `TouchableHighlight`

El `Button` nativo se personaliza poco, así que React Native ofrece componentes táctiles que envuelven cualquier interfaz:

- `TouchableOpacity` baja la opacidad mientras se pulsa.
- `TouchableHighlight` muestra un color de resaltado (`underlayColor`).

Los dos usan `onPress`. Existe también `Pressable`, más moderno, pero aquí uso estos dos para ver sus diferencias.

![](./imagenes/practica5-1.png)

### Práctica 6. Sustituir los botones

En la práctica 5 cambié los botones. El de `flex + 1` es un `TouchableHighlight` que muestra una alerta y sube el valor; el de `flex - 1` es un `TouchableOpacity` que lo baja. A ambos les di un aspecto propio con estilos.

![](./imagenes/practica6.png)

---

### Estilos recibidos por props

Para que quien use `Caja` pueda personalizarla, añado una prop `style` de tipo `StyleProp<ViewStyle>` y la combino con el estilo por defecto: `[styles.porDefecto, style]`. Cuando una propiedad está en los dos, gana la del segundo. Así reutilizo el mismo componente sin duplicar código.

![](./imagenes/practica6-1.png)

### Práctica 7. Nombre y estilos personalizados

Cada caja muestra su nombre (Caja A, B y C) y acepta estilos por props. La Caja B tiene las esquinas redondeadas y un borde distinto al resto.

![](./imagenes/practica7.png)

---

### `flexWrap` y `flexDirection`

- `flexWrap: 'wrap'` hace que los hijos salten a la siguiente línea cuando no caben (por defecto es `'nowrap'`).
- `flexDirection` admite `row`, `column`, `row-reverse` y `column-reverse`.

Cuando genero elementos con `map`, cada uno necesita una `key` estable.

![](./imagenes/practica7-1.png)

### Práctica 8. Círculos dinámicos

Parto de un escenario vacío. Un botón añade un círculo con un color generado; otros dos botones alternan `wrap`/`nowrap` y `row`/`column`. Los tres controles son `TouchableOpacity` personalizados. Para que ningún canal RGB pase de 255 limito el cálculo con `Math.min(255, valor)`.

![](./imagenes/practica8.png)

---

### `justifyContent`, `alignItems`, `TextInput` e `Image`

- `justifyContent` reparte los elementos por el **eje principal** (el que marca `flexDirection`).
- `alignItems` los alinea en el **eje transversal**.

Ejemplo con columna: `space-around` reparte el espacio en vertical y `center` los centra en horizontal.

`TextInput` se controla con `value`, `onChangeText`, `placeholder` y `style`, y su valor sale de un estado. Antes de usar lo escrito como `justifyContent` hay que comprobar que es un valor permitido; en TypeScript lo mejor es definir un tipo unión con esos valores.

![](./imagenes/practica8-1.png)

### Contenedores anidados e imágenes

Cada contenedor puede tener su propia dirección. Por ejemplo, un `View` en columna puede contener otro en fila para una hilera de botones.

`Image` carga:

- imágenes **remotas** con `source={{ uri: '...' }}`;
- imágenes **locales** con `require('ruta')`. La ruta tiene que ser fija: no se puede construir con una variable, porque el empaquetador necesita conocer los archivos al compilar.

Comprobé las rutas con los nombres reales de mis archivos, y para las remotas evito enlaces que puedan caducar.

![](./imagenes/practica8-2.png)

![](./imagenes/practica8-3.png)

![](./imagenes/practica8-3-2.png)

### Práctica 9. Distribución, alineación e imágenes

Una pantalla con un campo de texto para escribir un valor válido de `justifyContent`, botones para cambiar `alignItems` y tres imágenes (al menos una cargada con `require`). Uso `flexWrap: 'nowrap'` para ver bien el efecto de las alineaciones y muestro en pantalla cuál está activa.

![](./imagenes/practica9.png)

![](./imagenes/practica9-1.png)

---

### Elegir una imagen local desde una colección

Para elegir imágenes locales de forma dinámica, guardo en una lista objetos cuyo `source` ya lleva el `require` escrito. Así el índice seleccionado (guardado en un estado) decide cuál se muestra. Los archivos de la lista tienen que existir antes de ejecutar.

![](./imagenes/practica9-2.png)

### Práctica 9.1. Imagen aleatoria

Con una colección de imágenes locales, un botón elige una al azar con `Math.floor(Math.random() * imagenes.length)` y guarda el índice con `useState`.

### Áreas seguras

Para que el contenido no quede debajo de la barra de estado de Android uso `SafeAreaView` importado de **`react-native-safe-area-context`**, no el de `react-native`, que está obsoleto.

![](./imagenes/practica9.1.png)

---

### Más propiedades de layout

Otras propiedades que he visto: `gap`, `rowGap` y `columnGap` para separar elementos; `alignContent` para repartir líneas con `wrap`; `position` (`relative` o `absolute`); y en `Text`, `adjustsFontSizeToFit` y `numberOfLines` para que un resultado largo quepa en el ancho disponible.

![](./imagenes/practica9.1-1.png)

### Práctica 10. Calculadora

Una calculadora con pantalla de resultado y filas de teclas numéricas y de operaciones, distribuidas con Flexbox. El resultado se guarda en un estado. Cada tecla es un componente reutilizable (`TeclaCalculadora.tsx`) basado en `TouchableOpacity`, y la interfaz está en `CalculadoraScreen.tsx`. No uso `eval` para calcular.

![](./imagenes/practica10.png)

---

## Estructura de carpetas

Después de las primeras prácticas organizo el proyecto de esta manera, y solo creo carpetas cuando las necesito:

```text
src/
├── app/
│   ├── _layout.tsx
│   ├── index.tsx                # Índice general de prácticas
│   ├── practica01.tsx
│   ├── practica02.tsx
│   └── ...
├── screens/                     # Pantallas con la implementación
├── components/                  # Componentes reutilizables
├── hooks/                       # Hooks personalizados
├── context/                     # Estados compartidos
├── api/                         # Peticiones HTTP
├── db/                          # SQLite y consultas
├── navigation/                  # Ayudas de navegación
└── theme/                       # Estilos, colores y constantes
assets/                          # Imágenes y recursos
```

Los archivos de `src/app/` son **rutas de Expo Router**. Cada uno exporta una pantalla que está implementada en `src/screens/`, por ejemplo:

```tsx
export { default } from '../screens/InicioScreen';
```

Para ejercicios con varias pantallas (Stack, Drawer o Tabs) crearé una carpeta de rutas propia con su `_layout.tsx`.

### Índice de prácticas

Para no perder las prácticas 1–10, `src/app/index.tsx` es ahora un índice con un enlace a cada ejercicio:

```tsx
import { Link } from 'expo-router';
import { ScrollView, Text } from 'react-native';

export default function Index() {
  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }}>
      <Text>Prácticas de React Native con Expo</Text>
      <Link href="/practica01">Práctica 1</Link>
      <Link href="/practica02">Práctica 2</Link>
    </ScrollView>
  );
}
```

Cada enlace apunta a un archivo real (por ejemplo, `src/app/practica01.tsx` exporta `HolaMundoScreen`) y voy ampliando la lista con cada práctica nueva. No dejo componentes auxiliares sueltos dentro de `src/app/`, porque Expo Router los interpretaría como rutas.

![](./imagenes/practica10-1.png)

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


## Formularios, Switch, Alert/Prompt

### Alertas

`Alert.alert()` muestra un diálogo nativo para informar al usuario o pedirle una confirmación. Recibe un título, un mensaje y una lista de botones con sus funciones. Para probarlo lo uso en el botón **AC** de la calculadora: antes de borrar pide confirmación.

```tsx
import { Alert } from 'react-native';
Alert.alert('Cambiar color', '¿Aplicar el nuevo fondo?', [
  { text: 'Cancelar', style: 'cancel' },
  { text: 'Aceptar', onPress: () => setFondo(colorPropuesto) },
]);
```

El cambio solo se hace al pulsar «Aceptar»; si cancelo, el estado no se toca.

![](./imagenes/practica11-1.png)

---

### Práctica 12. Color aleatorio con confirmación

Una pantalla con el botón «Cambiar de color». Guardo una lista de siete colores y, al pulsar, elijo uno al azar con `Math.random()`. Una alerta me dice cuál se propone: si acepto, cambia el fondo (el estado `colorPreferido` empieza en verde); si cancelo, se queda el anterior.

Quería también pedir el color escribiéndolo, pero `Alert.prompt()` solo existe en iOS, así que en Android no me sirve. Lo resuelvo con un componente propio que funciona en Expo sin instalar ningún paquete nativo.

![](./imagenes/practica12.png)

![](./imagenes/practica12-1.png)

---


### Solicitar texto mediante `Modal` y `TextInput`

Para pedir un texto en Android e iOS por igual monto el diálogo con un `Modal`, un `TextInput` y dos botones, uno para cancelar y otro para aceptar.

```tsx
const [visible, setVisible] = useState(false);
const [colorEscrito, setColorEscrito] = useState('lightblue');
// ...
<Modal visible={visible} transparent animationType="fade" onRequestClose={() => setVisible(false)}>
  <View style={{ flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#0008' }}>
    <View style={{ padding: 20, backgroundColor: 'white', borderRadius: 12 }}>
      <TextInput value={colorEscrito} onChangeText={setColorEscrito} placeholder="Color CSS" />
      <Button title="Cancelar" onPress={() => setVisible(false)} />
      <Button title="Aceptar" onPress={() => { setFondo(colorEscrito); setVisible(false); }} />
    </View>
  </View>
</Modal>
```

> Este ejemplo solo enseña la estructura del diálogo. El estado `fondo` se declara en la pantalla, igual que en la práctica 12, y el color escrito se valida en la práctica siguiente.

![](./imagenes/practica12-2.png)

![](./imagenes/practica12-3.png)

---

### Práctica 13. Introducir el color

Repito la práctica 12, pero ahora el color lo escribo yo en el diálogo. Antes de aplicarlo compruebo que sea válido: o está en mi lista de nombres permitidos, o es un código hexadecimal de 3 o 6 cifras (lo compruebo con una expresión regular). Si no lo es, salta una alerta «Color no válido» y el diálogo se queda abierto. Si cancelo, no cambio nada.

### `Switch`

`Switch` es un control booleano. Se conecta con `value` y `onValueChange`, y con `thumbColor` cambio el color del indicador.

```tsx
<Switch value={activo} onValueChange={setActivo} thumbColor={activo ? 'orange' : 'brown'} />
```

![](./imagenes/practica13.png)

---

### Práctica 14. Borde activado por Switch

Reproduzco el control de referencia: el indicador es marrón cuando está desactivado y naranja cuando está activado. Al activarlo aparece un borde rojo alrededor de la pantalla, y al desactivarlo desaparece. Lo consigo con un estilo condicional en el contenedor (`activo && styles.bordeActivo`) y un texto que dice si está «Activado» o «Desactivado».

![](./imagenes/practica14.png)

---


### Formularios

En React Native no existe la etiqueta HTML `<form>`. Con `TextInput`, `Switch` y `Button` monto formularios controlados con `useState`.

Para el formulario de persona uso los campos `nombre`, `edad`, `casado` y `jubilado`:

```tsx
type DatosPersona = {
  nombre: string;
  edad: string; // TextInput siempre devuelve texto
  casado: boolean;
  jubilado: boolean;
};
const [datos, setDatos] = useState<DatosPersona>({
  nombre: '', edad: '', casado: false, jubilado: false,
});
```

La edad la dejo como texto y la convierto a número al validar (`Number(datos.edad)`). Así no me da problemas cuando borro o edito los caracteres del campo.

![](./imagenes/practica14-1.png)


---


### Actualizar un campo del formulario

En vez de una función por campo escribo una sola, con el nombre del campo tipado. `keyof DatosPersona` hace que solo se acepten campos que existen en el formulario.

```tsx
function cambiarCampo<K extends keyof DatosPersona>(campo: K, valor: DatosPersona[K]) {
  setDatos(actual => ({ ...actual, [campo]: valor }));
}
// <TextInput value={datos.nombre} onChangeText={v => cambiarCampo('nombre', v)} />
// <Switch value={datos.jubilado} onValueChange={v => cambiarCampo('jubilado', v)} />
```

Al enviar el formulario compruebo que el nombre no esté vacío y que la edad sea un número válido, y muestro los datos en una alerta.

![](./imagenes/practica14-2.png)

---

### Práctica 15. Completar el formulario

Reproduzco el ejemplo de persona (nombre, edad y jubilación) y **añado el `Switch` del campo `casado`**. Al enviar valido el nombre y que la edad sea un entero no negativo; si algo falla, sale una alerta de error, y si todo está bien, otra alerta resume los cuatro campos.

![](./imagenes/practica15.png)

![](./imagenes/practica15-1.png)

---


## Listas

React Native trae `ScrollView`, `FlatList` y `SectionList`. `ScrollView` me sirve con pocos elementos porque renderiza todo su contenido de golpe. **`FlatList` virtualiza las listas largas**: pinta sobre todo los elementos cercanos a la zona visible. `SectionList` agrupa los elementos por secciones.

![](./imagenes/practica15-2.png)

### `FlatList`

Las propiedades fundamentales son `data`, `renderItem` y `keyExtractor`. Además uso `ListHeaderComponent`, y existen `ItemSeparatorComponent` y `ListEmptyComponent`.

```tsx
import { FlatList, Text, View } from 'react-native';
const personas = [{ id: '1', nombre: 'Ana' }, { id: '2', nombre: 'Luis' }];
<FlatList
  data={personas}
  keyExtractor={item => item.id}
  renderItem={({ item, index }) => (
    <View style={{ padding: 12, backgroundColor: index % 2 ? '#eee' : '#fff' }}>
      <Text>{item.nombre}</Text>
    </View>
  )}
  ListHeaderComponent={<Text>Lista de personas</Text>}
/>
```

![](./imagenes/practica15-3.png)

---

### Práctica 16. Lista de productos

Sustituyo la lista de personas por una de ocho productos. Cada elemento muestra **nombre, precio y stock**. No pongo separador entre elementos; en su lugar uso `index` dentro de `renderItem` para alternar el color de fondo entre posiciones pares e impares. La cabecera dice «Lista Productos», está centrada y tiene un tamaño de letra mayor.

![](./imagenes/practica16.png)

---

### Práctica 17. Tarjetas para calcular el IMC

Creo el componente `CardPersona.tsx`, que recibe un `id` y guarda en estado local el nombre, la altura y el peso. Calcula el IMC (peso en kg dividido entre la altura en metros al cuadrado). Acepto la coma como separador decimal y, si falta un dato o es cero o negativo, muestra `--`, así que nunca divido entre cero.

La pantalla contenedora tiene un botón «+» que añade tarjetas. **Cómo lo he planteado:** la pantalla guarda un array de identificadores en estado y pinta una tarjeta por cada uno con una clave estable (`keyExtractor`). Cada tarjeta lleva sus propios campos, y para eliminarla llama a una función que recibe por props (`onEliminar`) y que filtra ese id del array del padre.

![](./imagenes/practica17.png)

---


## Iconos

**Con Expo uso `@expo/vector-icons`**, que trae familias como Ionicons, MaterialIcons o FontAwesome sin tener que tocar Gradle a mano.

```tsx
import { Ionicons } from '@expo/vector-icons';
<Ionicons name="car-outline" size={40} color="blue" />
```

Los nombres de los iconos los busco en https://icons.expo.fyi/. El nombre tiene que existir en la familia elegida, y los tipos de TypeScript me avisan si lo escribo mal.

![](./imagenes/practica17-1.png)

---


### Elegir la familia correcta de iconos

Cada familia tiene su propio catálogo. El icono `car-outline`, por ejemplo, es de Ionicons y lo importo como `{ Ionicons }` de `@expo/vector-icons`. Las propiedades que más uso son `name`, `size` y `color`. Para probarlo hice dos variantes de la tarjeta del IMC con iconos: `CardPersonaIconos` y `CardPersonaFamilia`.

En Expo **no hay que instalar las fuentes de los iconos con Gradle**; comprobé que los iconos se ven bien tanto en la práctica como en el emulador.

![](./imagenes/practica17-2.png)

---

### Práctica 18. Diario de emociones

Una pantalla con un `TextInput`, un botón y una zona donde se van mostrando las entradas del diario. Cada entrada guarda el texto escrito, la fecha y la hora (con segundos) y un icono de emoción: si el texto incluye `:-)` sale un icono sonriente, si incluye `:-(` uno triste, y si no incluye ninguno, un icono neutro. Las entradas viven en un array de estado, y añado la nueva al principio para que las anteriores no desaparezcan. Si el campo está vacío no añado nada, y al guardar cierro el teclado.

![](./imagenes/practica18.png)

---

### Práctica 19. Insertar emoticonos en el texto

Otra pantalla con cuatro iconos de emociones encima de un `TextInput`. Al pulsar uno, añado su secuencia de texto (`:-)`, `:-(`, `:-D` o `:-O`) al final del contenido con ``setTexto(actual => `${actual} ${secuencia}`)``, y así el campo sigue siendo controlado. Añadí además un botón para borrar todo el texto.

![](./imagenes/practica19.png)

---


## Navegación en React Native

En aplicaciones móviles se usan sobre todo tres patrones: **Stack**, donde una pantalla abre otra y se puede volver; **Drawer**, un menú lateral; y **Tabs**, pestañas para cambiar entre apartados.

En mi proyecto Expo uso **Expo Router**, que navega a partir de los archivos y permite definir estos patrones sin crear un `NavigationContainer` en `App.tsx`.

La ruta `src/app/practica01` corresponde a `/practica01`. Para navegar uso `<Link href="/practica01">...</Link>` o `router.push('/practica01')`. Cuando una práctica necesita varias pantallas, le creo una carpeta propia con un archivo por ruta.

**Regla que me pongo en el dossier:** `src/app/index.tsx` se mantiene como índice de prácticas. Las navegaciones de cada ejercicio no lo sustituyen ni modifican las rutas de los demás.

---


### Estructura de navegación

La práctica 20 la organizo así:

```text
src/app/
├── _layout.tsx
├── index.tsx
└── stack/
    └── p20/
        ├── _layout.tsx
        ├── index.tsx
        ├── Profile.tsx
        ├── CambiarPantalla.tsx
        └── Tipado.tsx
```

`_layout.tsx` define el navegador que comparten las pantallas de esa carpeta. En la raíz uso un `Stack` con el título del índice y una entrada por práctica con la cabecera oculta, porque cada ejercicio tiene la suya:

```tsx
// src/app/_layout.tsx
<Stack>
  <Stack.Screen name="index" options={{ title: 'Índice de Prácticas' }} />
  <Stack.Screen name="practica01" options={{ headerShown: false }} />
  {/* ... una por práctica ... */}
  <Stack.Screen name="stack/p20" options={{ headerShown: false }} />
</Stack>
```

No hace falta tocar `MainActivity.java`, el `AndroidManifest.xml` ni Gradle para ver estas pantallas en Expo Go.

---


### Stack Navigation

Un navegador Stack mantiene una pila de pantallas. Al abrir otra con `router.push`, esta se coloca encima de la anterior, y con `router.back()` vuelvo si hay una pantalla previa. En Expo Router configuro este comportamiento con `Stack`.

```tsx
// src/app/stack/p20/_layout.tsx
import { Stack } from 'expo-router';
export default function P20StackLayout() {
  return (
    <Stack screenOptions={{ headerStyle: { backgroundColor: '#198754' }, headerTintColor: '#ffffff' }}>
      <Stack.Screen name="index" options={{ title: 'Inicio - Primer Stack' }} />
      <Stack.Screen name="Profile" options={{ title: 'Segunda Pantalla' }} />
    </Stack>
  );
}
```

En `index.tsx` pongo un `<Link href="/stack/p20/Profile">` para ir a la segunda pantalla, y en `Profile.tsx` un botón con `router.back()` para regresar. Todo forma parte del mismo proyecto Expo.

---

### Práctica 20. Primer Stack

Creo una pantalla **HomeScreen** que permite navegar a una segunda pantalla (`Profile`) y volver. Las dos están en `src/app/stack/p20/`, y desde el índice general añadí un enlace a `/stack/p20`.

**Lo que comprobé:** al abrir el ejercicio, la cabecera muestra el título que elegí; al pulsar el botón se abre la siguiente pantalla; y la acción de volver regresa al origen. No convertí `src/app/index.tsx` en HomeScreen para no romper el índice.


![](./imagenes/practica20-1.png)

![](./imagenes/practica20.png)

---


### Cambiar de pantalla y pasar parámetros

Con Expo Router navego con `router.push` y paso parámetros en el objeto `params`. En la HomeScreen envío un nombre de usuario a la pantalla `CambiarPantalla`:

```tsx
import { router } from 'expo-router';
router.push({ pathname: '/stack/p20/CambiarPantalla', params: { username: 'Atteneri' } });
```

En la pantalla de destino recupero el dato con `useLocalSearchParams`:

```tsx
import { useLocalSearchParams } from 'expo-router';
const { username } = useLocalSearchParams<{ username?: string }>();
// <Text>Hola, {username ?? 'invitado'}</Text>
```

Los parámetros de ruta llegan como texto; si necesito un número, lo convierto yo de forma explícita.

![](./imagenes/practica20-2.png)

![](./imagenes/practica20-3.png)

---


### Tipado de rutas y pantallas

TypeScript ayuda a detectar errores al escribir rutas y parámetros. Como en `app.json` tengo activado `"typedRoutes": true`, Expo Router genera los tipos de las rutas del proyecto, y por eso no necesito definir un `RootStackParamList` a mano. Esta parte la pruebo en la pantalla `Tipado` de la práctica 20.

Para la siguiente práctica creo su propia carpeta, `src/app/practica21/`, con las pantallas `index.tsx`, `Segunda.tsx`, `Tercera.tsx` y `Cuarta.tsx` y un `_layout.tsx` de Stack. En la tercera pantalla muestro el valor `usuario` que recibe.

![](./imagenes/practica20-4.png)

![](./imagenes/practica20-5.png)

---

### Práctica 21. Stack con tres pantallas

Monto tres pantallas con botones para navegar entre ellas. En la primera escribo un nombre de usuario y puedo abrir la segunda o la tercera; al ir a la tercera le envío ese nombre con `router.push()` y ella lo recupera con `useLocalSearchParams()` y lo muestra. Añadí una cuarta pantalla para probar las opciones de la cabecera. También probé el botón de regreso de Android y la cabecera del navegador. El ejercicio anterior se queda en su propia carpeta.

![](./imagenes/practica21.png)

![](./imagenes/practica21-1.png)

![](./imagenes/practica21-2.png)

![](./imagenes/practica21-3.png)

---


### Opciones de Stack Navigation

Las opciones de la cabecera se configuran con `options` o `screenOptions` en `<Stack.Screen />`. En la cuarta pantalla de la práctica 21 uso:

```tsx
<Stack.Screen name="Cuarta" options={{
  title: 'Mi nombre', headerTitleAlign: 'center',
  headerStyle: { backgroundColor: '#216c76' },
  headerTintColor: '#fff',
  headerBackVisible: false,
}} />
```

Ojo: `headerBackVisible: false` solo oculta la flecha de retroceso; **no desactiva necesariamente los gestos ni la navegación del sistema**. Para cambiar el comportamiento completo existen más opciones, pero no las necesito para este ejercicio.

![](./imagenes/practica21-4.png)

![](./imagenes/practica21-5.png)

---

### Práctica 22. Personalizar la cabecera

Creo un Stack de dos pantallas y personalizo la cabecera: fondo `#216c76`, título en blanco y centrado, mi nombre como título y el botón visual de regreso oculto. Además le puse a la derecha un botón «saludo» que lanza una alerta. Después comparo qué pasa al volver: sin flecha, sigo pudiendo regresar con el botón de la pantalla (`router.back()`) o con el gesto de Android.

![](./imagenes/practica22.png)

![](./imagenes/practica22-1.png)

![](./imagenes/practica22-2.png)

---


## Contexto con React Native y navegación

`Context` sirve para compartir información entre componentes sin pasarla por todas las capas con props. Un proveedor envuelve las pantallas que necesitan ese estado, y en Expo Router lo coloco dentro del `_layout.tsx` del ejercicio.

```tsx
import { createContext, useContext, useState } from 'react';
type Tarea = { id: number; texto: string; completada: boolean };
type TareasContexto = { tareas: Tarea[]; setTareas: React.Dispatch<React.SetStateAction<Tarea[]>> };
const TareasContext = createContext<TareasContexto | null>(null);
export function useTareas() {
  const valor = useContext(TareasContext);
  if (!valor) throw new Error('Falta el proveedor de tareas');
  return valor;
}
```

El proveedor lleva el `useState` del listado, así los cambios que hago en una pantalla se ven en la otra.

![](./imagenes/practica22-3.png)

![](./imagenes/practica22-4.png)

---


### Práctica 23. Lista de tareas

Construyo dos pantallas: el listado (`FlatList`) y la de edición/creación. Se pueden **añadir, marcar como completadas, editar y eliminar** tareas. Las completadas se ven con el texto tachado y un icono distinto (✅ en lugar de ⬜). Para editar paso el `id` de la tarea como parámetro de ruta; si entro desde «Nueva Tarea» no hay `id` y la pantalla crea una tarea con el siguiente identificador libre. Si el texto está vacío, no guardo.

El estado vive en un Context en el `_layout.tsx` de la práctica 23, así no se pierde al moverme entre las dos pantallas.

![](./imagenes/practica23.png)

![](./imagenes/practica23-1.png)

![](./imagenes/practica23-2.png)

![](./imagenes/practica23-3.png)

![](./imagenes/practica23-4.png)


---


## Drawer Navigation

Un navegador Drawer muestra un menú lateral. En Expo Router uso el Drawer compatible con el SDK del proyecto. **Antes de instalar nada consulté la documentación de mi versión:** https://docs.expo.dev/router/advanced/drawer/ .

En las versiones actuales de Expo Router, el Drawer en Android necesita las bibliotecas de animación y gestos, que instalo con:

```bash
npx expo install react-native-reanimated react-native-worklets react-native-gesture-handler
```

No instalo bibliotecas que obliguen a cambiar Gradle a mano en estas prácticas.

---


### Layout Drawer en Expo Router

Una carpeta con su propio `_layout.tsx` define sus opciones de menú:

```tsx
// src/app/practica23/drawer/_layout.tsx
import { Drawer } from 'expo-router/drawer';
export default function Layout() {
  return (
    <Drawer>
      <Drawer.Screen name="index" options={{ title: 'Inicio', drawerLabel: 'Inicio' }} />
      <Drawer.Screen name="about" options={{ title: 'Acerca de', drawerLabel: 'Acerca de' }} />
    </Drawer>
  );
}
```

Los archivos `index.tsx` y `About.tsx` tienen que existir dentro de esa carpeta. Este Drawer se abre desde la pantalla principal de la práctica 23.

![](./imagenes/practica23-5.png)

![](./imagenes/practica23-6.png)

---


### Combinar Drawer con Stack

Un elemento del Drawer puede abrir un conjunto de pantallas gestionadas por un Stack. Para mantener los patrones separados creo subcarpetas con sus propios layouts: así conviven el menú lateral y la navegación a las pantallas de detalle. Como el Drawer oculta su cabecera para la opción «Tareas» (`headerShown: false`), el Stack pone la suya y le añado un botón de menú que abre el Drawer con `navigation.toggleDrawer()`.

![](./imagenes/practica23-7.png)

---

### Práctica 24. Drawer con tareas y «About»

El Drawer tiene una opción que lleva a un Stack con la pantalla de tareas y su edición, y otra opción **About** con mi información personal (nombre y curso). Reutilizo el contexto y la interfaz de la práctica 23 sin borrar aquella práctica: la pantalla de la lista mira en qué ruta está (`practica23` o `practica24`) para saber a qué carpeta navegar.

![](./imagenes/practica24.png)

![](./imagenes/practica24-1.png)

![](./imagenes/practica24-2.png)

#### Que la app gire con el teléfono

Al probar el Drawer quise girar el emulador y la app no se movía. En Expo, si `app.json` tiene `"orientation": "portrait"`, la app ignora el giro físico del teléfono, y la plantilla lo trae así.

1. Abro el archivo `app.json` en la raíz de mi proyecto.
2. Busco la línea `"orientation": "portrait"` y la cambio por `"default"`:

```json
"orientation": "default",
```

3. Guardo y recargo la app (si no lo coge, paro el servidor y vuelvo a lanzar `npx expo start`) y giro el emulador otra vez.

Con `"default"` la app admite tanto vertical como horizontal; si quisiera fijarla en un solo modo usaría `"portrait"` o `"landscape"`. En el layout de esta práctica el Drawer cambia de tipo según el ancho (`drawerType: width >= 768 ? 'permanent' : 'front'`), así que en pantallas anchas el menú se queda fijo en vez de ocultarse.

---


### Opciones de Drawer Navigation

Las opciones de `Drawer` se configuran con `screenOptions` y `options`. Así puedo cambiar el ancho, el fondo, la cabecera, el texto de las opciones y el elemento seleccionado. En mi práctica 24 uso un ancho de 250 y un fondo claro verdoso:

```tsx
<Drawer screenOptions={{
  drawerStyle: { width: 250, backgroundColor: '#f3f8f7' },
  drawerActiveTintColor: '#00776a',
  headerTintColor: '#fff',
  headerStyle: { backgroundColor: '#00776a' },
}} />
```

Cuando necesito una personalización que no sale aquí, miro el nombre de la propiedad en la documentación actual de React Navigation.

![](./imagenes/practica24-3.png)

![](./imagenes/practica24-4.png)

---

### Práctica 25. Personalización y orientación del Drawer

Parto del ejemplo anterior y **giro el emulador de Android Studio** para ver si el menú sigue visible al cambiar la orientación. Cambio el color de fondo del menú lateral (`#e0f2f1`) y fijo la anchura en **200** con `drawerStyle: { width: 200 }`.

Después pruebo la opción `drawerContent` y comparo el menú con y sin ella. **Lo que observo:** en cuanto sustituyo el contenido predeterminado por uno mío, el Drawer deja de generar solo la lista de enlaces a las pantallas, y lo único que aparece es lo que dibujo yo. Por eso añado cada enlace a mano con `props.navigation.navigate(...)`: «Tareas», «About» y un «← Volver a Práctica 24». Si prefiriera conservar los enlaces automáticos, tendría que pintar `DrawerItemList` con las propiedades que recibe `drawerContent`.

Esta versión la guardo en `src/app/practica25/` sin eliminar la práctica 24.

![](./imagenes/practica25.png)

---

### Práctica 26. Aplicación de mascotas

Reproducid el ejercicio de mascotas utilizando Drawer y una lista. La pantalla de listado mostrará mascotas; al pulsar una, se abrirá su ficha de detalle con los datos correspondientes. Organizar las rutas de detalle mediante identificadores evita crear un archivo distinto por cada mascota.

Podéis crear `src/app/drawer/p26/` para esta práctica y aprovechar componentes `MascotaCard` o `MascotaDetalle` definidos en `src/components/`. El ejercicio debe permanecer accesible desde el índice general.

![](./imagenes/practica26.png)

![](./imagenes/practica26-1.png)

![](./imagenes/practica26-2.png)

![](./imagenes/practica26-3.png)

---


## Tab Navigation

Las pestañas permiten cambiar entre pantallas principales sin tener que volver constantemente a un menú anterior. Con Expo Router se define un layout `Tabs` en la carpeta de rutas del ejercicio:

```tsx
import { Tabs } from 'expo-router';
export default function Layout() {
  return <Tabs>
    <Tabs.Screen name="index" options={{ title: 'Inicio' }} />
    <Tabs.Screen name="perfil" options={{ title: 'Perfil' }} />
  </Tabs>;
}
```

Cada nombre se corresponde con un archivo existente, `index.tsx` y `perfil.tsx`. Podéis añadir iconos a las pestañas mediante `tabBarIcon` y `@expo/vector-icons`.

![](./imagenes/practica26-4.png)

![](./imagenes/practica26-5.png)

---

### Práctica 27. Tabs combinadas con Stack

Implementad una combinación de pestañas y navegación Stack. Al pulsar una pestaña se abrirá su sección; desde una pantalla de la sección podréis entrar en un detalle y volver sin modificar el resto de pestañas.

Organizad el conjunto dentro de una carpeta del propio ejercicio (por ejemplo, `src/app/tabs/p27/`), utilizando layouts anidados cuando sea necesario.

![](./imagenes/practica27.png)

![](./imagenes/practica27-1.png)

![](./imagenes/practica27-2.png)


## Accediendo a APIs

Una API web permite solicitar datos a un servidor. En React Native con Expo utilizamos `fetch` con `async/await`; normalmente convertimos la respuesta a JSON. Comprobad `response.ok` y tratad los errores:

```tsx
async function cargarPokemon() {
  const respuesta = await fetch('https://pokeapi.co/api/v2/pokemon/pikachu');
  if (!respuesta.ok) throw new Error('No se pudieron obtener los datos');
  const pokemon = await respuesta.json();
  return pokemon;
}
```

Una petición debe mostrar estados de carga, error y resultado. Para representar listas extensas es adecuado `FlatList`.

---

### Práctica 28. Aplicación Pokémon

Desarrollad una aplicación Pokémon utilizando datos de **PokeAPI**. Mostrad una lista de Pokémon con su nombre y, cuando sea posible, imagen; al seleccionar uno, mostrad una pantalla de detalle con información obtenida de la API. La pantalla debe manejar los estados de carga, ausencia de resultados y error de conexión.

**Sugerencia de organización:** `src/api/pokemon.ts` para funciones HTTP, un componente de tarjeta reutilizable y las pantallas de lista y detalle dentro de una carpeta de rutas de la práctica 28. No es necesario instalar Axios: `fetch` ya está disponible.

![](./imagenes/practica28.png)

![](./imagenes/practica28-1.png)

---

## Permisos

Las aplicaciones móviles deben solicitar autorización para determinadas funciones del dispositivo. Expo proporciona bibliotecas específicas, por ejemplo `expo-location` para geolocalización.

```bash
npx expo install expo-location
```

En Android la aplicación puede consultar el permiso en tiempo de ejecución. El usuario puede aceptarlo o rechazarlo; el código debe manejar ambos resultados. No pidáis permisos innecesarios antes de que la funcionalidad se utilice.


---


### Solicitar la ubicación actual

```tsx
import * as Location from 'expo-location';

async function leerUbicacion() {
  const permiso = await Location.requestForegroundPermissionsAsync();
  if (permiso.status !== 'granted') return null;
  return await Location.getCurrentPositionAsync({});
}
```

La respuesta incluye coordenadas en `coords.latitude` y `coords.longitude`. El permiso en primer plano es suficiente para el ejercicio; **no necesitamos ubicación permanente en segundo plano**. Añadid un mensaje comprensible cuando el usuario rechace el permiso.


---


### Ubicación simulada con Android Studio

El emulador permite probar el comportamiento sin desplazarse físicamente. Desde los controles ampliados del emulador, en el apartado de ubicación, podéis definir una posición simulada.

### Práctica 29. Localización del dispositivo

Cread una pantalla con un botón para solicitar el permiso de ubicación y otro para obtener las coordenadas actuales. Mostrad latitud y longitud en pantalla. Si el permiso se rechaza, informad al usuario; si el dispositivo no puede obtener la posición, mostrad un error. Comprobad el ejercicio con la posición simulada de Android Studio.

![](./imagenes/practica29.png)

![](./imagenes/practica29-1.png)

![](./imagenes/practica29-2.png)

![](./imagenes/practica29-3.png)

---

## Async Storage y WebView

**AsyncStorage** permite almacenar pares clave/valor de forma persistente entre ejecuciones. No es una base de datos relacional ni está concebido para guardar secretos. Lo instalamos con:

```bash
npx expo install @react-native-async-storage/async-storage
```

```tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
await AsyncStorage.setItem('usuario', JSON.stringify({ nombre: 'Ana' }));
const texto = await AsyncStorage.getItem('usuario');
const usuario = texto ? JSON.parse(texto) : null;
```

Como `getItem` y `setItem` son asíncronos, utilizad `await` y controlad posibles errores. Para objetos, convertid a JSON con `JSON.stringify` y recuperad con `JSON.parse`.

### Práctica 30. Historial de ubicaciones

**Ampliad la práctica 29** (permisos y localización). El botón de obtener ubicación deberá solicitar el permiso cuando sea necesario y guardar en AsyncStorage **latitud, longitud y timestamp**. Mostrad en un `Text` un mensaje que confirme qué posición se ha guardado.

Añadid otro botón llamado **«Historial»**. Al pulsarlo, leed el array completo de posiciones almacenadas en AsyncStorage y mostradlo en pantalla. Recuperad el array existente con `getItem`, convertidlo con `JSON.parse`, añadid una nueva posición y guardad de nuevo la lista con `setItem`. No sustituyáis todo el historial por la última ubicación.

**Comprobación:** guardad al menos dos posiciones simuladas desde Android Studio, cerrad y volved a abrir la aplicación, y comprobad que ambas continúan apareciendo en el historial.

![](./imagenes/practica30.png)

---

### WebView

`WebView` permite mostrar contenido web dentro de una pantalla nativa. En Expo se instala mediante:

```bash
npx expo install react-native-webview
```

```tsx
import { WebView } from 'react-native-webview';
export default function PaginaWebScreen() {
  return <WebView source={{ uri: 'https://reactnative.dev/' }} style={{ flex: 1 }} />;
}
```

Para mostrar HTML local puede emplearse `source={{ html: '<h1>Hola</h1>' }}`. Si obtenéis una fuente RSS o Atom, recordad que es XML: hay que **obtenerla y procesarla** antes de mostrar una lista de noticias. Una WebView no convierte automáticamente el XML en tarjetas.

---

### Práctica 31. Contenido web y noticias

Reproducid el ejercicio del dossier relacionado con WebView y noticias RSS. Cargad una página web en una pantalla y, para la parte RSS, obtened una fuente válida, procesad sus elementos y mostrad títulos y enlaces en una lista. Al pulsar una noticia podéis mostrar su página utilizando WebView.

Si la fuente RSS elegida no responde o bloquea las peticiones, elegid otra fuente RSS pública e indicadlo en el README. Para transformar XML en objetos JavaScript podéis utilizar una biblioteca compatible con Expo, instalada según la documentación de su versión.

![](./imagenes/practica31-1.png)

![](./imagenes/practica31.png)

![](./imagenes/practica31-2.png)

---

## Bases de datos: SQLite y TypeORM

Para realizar las prácticas de bases de datos utilizaremos **`expo-sqlite` y SQL**, compatibles con el proyecto Expo. Trabajaremos con tablas, operaciones CRUD, claves externas, relaciones y transacciones.

---


### Preparación de SQLite en Expo

```bash
npx expo install expo-sqlite
```

SQLite guarda tablas y registros de manera local. Crearemos la base al iniciar la aplicación o al entrar en el primer ejercicio de persistencia. Usad nombres de tablas distintos para los bloques de personas, tienda y propietarios/casas.

```tsx
import * as SQLite from 'expo-sqlite';
const db = await SQLite.openDatabaseAsync('dossier.db');
await db.execAsync(`
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS personas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL
  );
`);
```

`execAsync` resulta útil para sentencias SQL estáticas de preparación. **Los datos del usuario deben incluirse con parámetros en `runAsync`, `getFirstAsync` o `getAllAsync`**, no concatenando cadenas SQL.

---


### Crear registros con SQLite

`runAsync` ejecuta operaciones como `INSERT`, `UPDATE` y `DELETE`. Podemos recuperar el último identificador insertado desde el resultado:

```tsx
const resultado = await db.runAsync(
  'INSERT INTO personas (nombre) VALUES (?)', 'Alicia'
);
console.log(resultado.lastInsertRowId);
```

El equivalente de crear y guardar una entidad de TypeORM es construir el registro mediante una sentencia `INSERT` y sus parámetros. El código de persistencia debería ubicarse en `src/db/` para separarlo de la pantalla.

---


### Consultar y mostrar registros

`getAllAsync` devuelve todos los registros de una consulta y `getFirstAsync` devuelve el primero o `null`. Las respuestas pueden tiparse con TypeScript:

```tsx
type Persona = { id: number; nombre: string };
const personas = await db.getAllAsync<Persona>('SELECT id, nombre FROM personas ORDER BY id');
```

Mostrad los datos con `FlatList` y utilizad el identificador como `keyExtractor`. Después de guardar un registro, volved a consultar la base o actualizad el estado local para reflejar el cambio.

---


### Práctica 32. Guardar personas

Implementad el alta de personas. Preparad la tabla, cread un formulario y almacenad los registros con `runAsync`. Comprobad que aparecen en la base de datos y que no se duplican tablas al volver a entrar en la pantalla.

![](./imagenes/practica32.png)

---

### Práctica 33. Recuperar personas

Ampliad el trabajo anterior para recuperar y listar los registros guardados. Utilizad `getAllAsync`, `FlatList` y una función de actualización tras insertar nuevos datos. Ambas prácticas deberán seguir siendo accesibles desde el índice general.

![](./imagenes/practica33.png)

---

### Búsquedas: equivalencia con `find`

El método `find` de TypeORM se sustituye por una consulta `SELECT`. Para buscar una única fila por identificador:

```tsx
const persona = await db.getFirstAsync<{ id: number; nombre: string }>(
  'SELECT id, nombre FROM personas WHERE id = ?', 1
);
```

Con `WHERE` filtramos; con `ORDER BY` ordenamos; y con `LIMIT` restringimos el número de resultados. Utilizad **parámetros** para valores de búsqueda como nombres o precios. Los nombres de columnas y el sentido de ordenación deben elegirse a partir de opciones controladas por el programa, no interpolarse directamente desde un `TextInput`.


---


### Entidades, columnas y tipos de datos

En TypeORM se describen entidades mediante decoradores. En Expo SQLite creamos tablas SQL con sus columnas y restricciones. Tipos comunes: `INTEGER`, `REAL`, `TEXT` y `BLOB`. Los booleanos se representan habitualmente como `0` y `1`.

```sql
CREATE TABLE IF NOT EXISTS productos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  precio REAL NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  descontinuado INTEGER NOT NULL DEFAULT 0
);
```

### Práctica 34. Tienda de productos

Cread una aplicación de tienda dentro del ejercicio con pestañas: en una pestaña se introducen productos alimentarios (`nombre`, `precio`, `stock` y `descontinuado`); en la otra se consulta la lista aplicando filtros de subcadena del nombre, precio mínimo y máximo, y un `Switch` para ordenar por nombre de forma ascendente. Guardad los productos en SQLite y consultadlos con `SELECT` parametrizados.

![](./imagenes/practica34.png)

![](./imagenes/practica34-1.png)

![](./imagenes/practica34-2.png)

![](./imagenes/practica34-3.png)

---

## Relaciones

### Relación 1:N y N:1

Una categoría puede tener muchos productos, pero un producto pertenece a una categoría. En SQL se representa guardando el identificador de la categoría en cada producto:

```sql
CREATE TABLE IF NOT EXISTS categorias (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL UNIQUE
);
-- Si la tabla productos se crea desde cero, añadid:
-- categoria_id INTEGER REFERENCES categorias(id)
```

**Atención:** si ya creasteis `productos` en la práctica 34, no la eliminéis para continuar: incorporad `categoria_id` mediante una migración controlada (`ALTER TABLE` cuando proceda) o preparad la estructura definitiva antes de comenzar estas prácticas. Activad `PRAGMA foreign_keys = ON` en la conexión.

---


### Guardar relaciones 1:N

En un formulario de producto, mostrad un selector con categorías almacenadas y guardad el identificador elegido en `productos.categoria_id`. Al recuperar productos, un `JOIN` puede obtener también el nombre de la categoría.

---

### Práctica 35. Crear categorías

Ampliad la tienda añadiendo una pestaña para registrar categorías. Guardadlas en la tabla `categorias` y comprobad que se pueden recuperar.

![](./imagenes/practica35.png)

---

### Práctica 36. Asignar categorías a productos

Modificad el formulario de creación de productos para seleccionar una categoría existente y almacenar su referencia. Comprobad que el producto queda asociado correctamente. Mantened las pestañas y funciones de la práctica 34.

![](./imagenes/practica36.png)

![](./imagenes/practica36-1.png)

---

### Consultar categorías con sus productos

Podéis recuperar una categoría y los productos asociados con una sentencia de este tipo:

```sql
SELECT p.id, p.nombre, p.precio, c.nombre AS categoria
FROM productos AS p
JOIN categorias AS c ON c.id = p.categoria_id
ORDER BY c.nombre, p.nombre;
```

### Práctica 37. Mostrar las categorías

Añadid una pestaña que presente todas las categorías en una `FlatList`. Debajo de cada una, mostrad los productos relacionados; para comprobar los datos durante el desarrollo, podéis utilizar `JSON.stringify()` para representar temporalmente sus datos. No cambiéis el diseño de los formularios anteriores para resolver esta práctica.

![](./imagenes/practica37.png)

![](./imagenes/practica37-1.png)

---


### Relaciones N:M (equivalencia con `@ManyToMany`)

Una persona propietaria puede tener varias casas y una casa puede pertenecer a varias personas. En SQLite se necesita una tabla intermedia con las claves de ambas entidades:

```sql
CREATE TABLE IF NOT EXISTS propietarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS casas (
  referencia_catastral TEXT PRIMARY KEY,
  direccion TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS propietarios_casas (
  propietario_id INTEGER NOT NULL,
  casa_ref TEXT NOT NULL,
  PRIMARY KEY (propietario_id, casa_ref),
  FOREIGN KEY (propietario_id) REFERENCES propietarios(id),
  FOREIGN KEY (casa_ref) REFERENCES casas(referencia_catastral)
);
```

La clave primaria compuesta evita guardar dos veces una misma asociación.


---


### ¿Cómo se utiliza una tabla intermedia?

Primero creamos personas propietarias y casas. Después relacionamos ambas insertando una fila con `propietario_id` y `casa_ref`. No guardamos una lista de casas dentro de una única celda de propietarios: cada asociación es una fila independiente.

```tsx
await db.runAsync(
  'INSERT INTO propietarios_casas (propietario_id, casa_ref) VALUES (?, ?)',
  propietarioId, referencia
);
```

Al utilizar claves externas, insertad primero los registros referenciados. Si una relación no existe, la aplicación debe ofrecer un mensaje adecuado y no guardar datos inválidos.

---


### Recuperar una relación N:M

Para obtener las casas asociadas a una persona propietaria se utiliza una consulta `JOIN`:

```sql
SELECT c.*
FROM casas AS c
JOIN propietarios_casas AS pc
  ON pc.casa_ref = c.referencia_catastral
WHERE pc.propietario_id = ?;
```

Podéis integrar esta consulta en una función `obtenerCasasDePropietario(id: number)`. Devolved un array de objetos tipados para que la pantalla los muestre sin incluir sentencias SQL dentro del JSX.


---


### Práctica 38. Propietarios y casas

Reproducid el ejercicio del dossier con pestañas para dar de alta personas propietarias, registrar casas y establecer asociaciones entre ambos. Añadid una lista de propietarios con sus casas, mostrando la información relacionada mediante `FlatList` y `JSON.stringify()` o una presentación equivalente. Todas las acciones deben guardarse en SQLite.

![](./imagenes/practica38.png)

![](./imagenes/practica38-1.png)

![](./imagenes/practica38-2.png)

![](./imagenes/practica38-3.png)

![](./imagenes/practica38-4.png)

---

### Práctica 39. Eliminar asociaciones

Añadid una pestaña con un campo para el identificador de propietario y otro para la referencia catastral de la casa. Al pulsar el botón de eliminación, borrad **solo la fila correspondiente de `propietarios_casas`**, sin borrar los datos de las entidades principales.

```tsx
await db.runAsync(
  'DELETE FROM propietarios_casas WHERE propietario_id = ? AND casa_ref = ?',
  propietarioId, referencia
);
```

Comprobad que las demás asociaciones permanecen intactas.

![](./imagenes/practica39.png)

![](./imagenes/practica39-1.png)

---


## Transacciones

Una transacción agrupa varias operaciones sobre la base de datos. Si una de ellas falla, deben revertirse todas para que no quede información guardada a medias.

Para las operaciones de escritura relacionadas, Expo SQLite dispone de `withExclusiveTransactionAsync`, que proporciona un objeto `tx` para ejecutar todas las sentencias de la transacción:

```tsx
await db.withExclusiveTransactionAsync(async tx => {
  for (const casa of casas) {
    await tx.runAsync(
      'INSERT INTO casas (referencia_catastral, direccion) VALUES (?, ?)',
      casa.referencia_catastral, casa.direccion
    );
  }
});
```

Si se produce un error durante el bucle, la transacción no se confirma. Comprobad cómo se manejan los registros repetidos (clave primaria) para mostrar al usuario un mensaje claro.

### Práctica 40. Guardado transaccional

Partiendo del ejercicio de propietarios y casas, implementad una función de acceso a datos denominada **`saveAtOnce(casas: Casa[])`**. Debe guardar un array de casas en una única transacción: o se guardan todas, o no se guarda ninguna. Preparad un caso correcto y otro que produzca un error controlado; verificad después el estado de la base de datos.

![](./imagenes/practica40.png)

![](./imagenes/practica40-1.png)

---

## Comprobación final y entrega del dossier

Antes de la entrega definitiva, abrid el proyecto en el emulador de Android Studio y comprobad, desde el índice de prácticas, que los resultados anteriores siguen siendo accesibles. Revisad los errores de consola, la navegación, los formularios, los permisos y la persistencia de las bases de datos. Si una funcionalidad depende de una conexión o permiso, indicadlo en el `README.md`.

**Repositorio único:** entregad el enlace al repositorio actualizado, junto con la documentación de todas las prácticas. Las entregas parciales, los commits descriptivos con fecha y el plazo definitivo son los publicados en el Aula Virtual.

## Documentación oficial de consulta

- [Expo: crear un proyecto](https://docs.expo.dev/get-started/create-a-project/)
- [Expo: configurar el entorno Android](https://docs.expo.dev/get-started/set-up-your-environment/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [Expo Router: Drawer](https://docs.expo.dev/router/advanced/drawer/)
- [Expo SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/)
- [React Native: componentes y estilos](https://reactnative.dev/docs/components-and-apis)