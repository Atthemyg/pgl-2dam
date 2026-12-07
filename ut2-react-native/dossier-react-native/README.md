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

### Práctica 2. Contador con dos botones

He ampliado el contador anterior con un segundo botón que resta 1. Ambos comparten el mismo estado `contador`: uno llama a `setContador(n => n + 1)` y el otro a `setContador(n => n - 1)`. Además he cambiado el color del borde y del fondo y he redondeado las esquinas con `borderRadius`. Esos estilos van en el `View` contenedor, porque el `Button` nativo no deja personalizarse de esa forma.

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

Una pantalla `PrincipalScreen` con el texto «Contenedor Principal» y un `View` escenario con `flex: 1`. Dentro coloco tres `Caja` de 100 × 100, cada una con un color distinto pasado por props.

![](./imagenes/practica4.png)

---

### Práctica 5. Modificar `flex` dinámicamente

Cada caja tiene su propio estado `valorFlex` y dos botones (+ y −). El valor se muestra en la caja y se aplica como `flex` en su contenedor, así que el espacio se reorganiza al pulsar. Al restar uso `Math.max(0, n - 1)` para que nunca baje de cero.

```tsx
const [valorFlex, setValorFlex] = useState(0);
// +: setValorFlex(n => n + 1)
// −: setValorFlex(n => Math.max(0, n - 1))
```

![](./imagenes/practica5.png)

---

### Práctica 6. Sustituir los botones

En la práctica 5 cambié los botones. El de `flex + 1` es un `TouchableHighlight` que muestra una alerta y sube el valor; el de `flex - 1` es un `TouchableOpacity` que lo baja. A ambos les di un aspecto propio con estilos.

![](./imagenes/practica6.png)

---

### Práctica 7. Nombre y estilos personalizados

Cada caja muestra su nombre (Caja A, B y C) y acepta estilos por props. La Caja B tiene las esquinas redondeadas y un borde distinto al resto.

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

### Práctica 12. Color aleatorio con confirmación

Una pantalla con el botón «Cambiar de color». Guardo una lista de siete colores y, al pulsar, elijo uno al azar con `Math.random()`. Una alerta me dice cuál se propone: si acepto, cambia el fondo (el estado `colorPreferido` empieza en verde); si cancelo, se queda el anterior.

Quería también pedir el color escribiéndolo, pero `Alert.prompt()` solo existe en iOS, así que en Android no me sirve. Lo resuelvo con un componente propio que funciona en Expo sin instalar ningún paquete nativo.

![](./imagenes/practica12.png)

![](./imagenes/practica12-1.png)

---

### Práctica 13. Introducir el color

Repito la práctica 12, pero ahora el color lo escribo yo en el diálogo. Antes de aplicarlo compruebo que sea válido: o está en mi lista de nombres permitidos, o es un código hexadecimal de 3 o 6 cifras (lo compruebo con una expresión regular). Si no lo es, salta una alerta «Color no válido» y el diálogo se queda abierto. Si cancelo, no cambio nada.

![](./imagenes/practica13.png)

![](./imagenes/practica13-1.png)

![](./imagenes/practica13-2.png)

### `Switch`

`Switch` es un control booleano. Se conecta con `value` y `onValueChange`, y con `thumbColor` cambio el color del indicador.

```tsx
<Switch value={activo} onValueChange={setActivo} thumbColor={activo ? 'orange' : 'brown'} />
```

---

### Práctica 14. Borde activado por Switch

Reproduzco el control de referencia: el indicador es marrón cuando está desactivado y naranja cuando está activado. Al activarlo aparece un borde rojo alrededor de la pantalla, y al desactivarlo desaparece. Lo consigo con un estilo condicional en el contenedor (`activo && styles.bordeActivo`) y un texto que dice si está «Activado» o «Desactivado».

![](./imagenes/practica14.png)

![](./imagenes/practica14-1.png)

---

### Práctica 15. Completar el formulario

Reproduzco el ejemplo de persona (nombre, edad y jubilación) y **añado el `Switch` del campo `casado`**. Al enviar valido el nombre y que la edad sea un entero no negativo; si algo falla, sale una alerta de error, y si todo está bien, otra alerta resume los cuatro campos.

![](./imagenes/practica15.png)

![](./imagenes/practica15-1.png)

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

### Práctica 18. Diario de emociones

Una pantalla con un `TextInput`, un botón y una zona donde se van mostrando las entradas del diario. Cada entrada guarda el texto escrito, la fecha y la hora (con segundos) y un icono de emoción: si el texto incluye `:-)` sale un icono sonriente, si incluye `:-(` uno triste, y si no incluye ninguno, un icono neutro. Las entradas viven en un array de estado, y añado la nueva al principio para que las anteriores no desaparezcan. Si el campo está vacío no añado nada, y al guardar cierro el teclado.

![](./imagenes/practica18.png)

---

### Práctica 19. Insertar emoticonos en el texto

Otra pantalla con cuatro iconos de emociones encima de un `TextInput`. Al pulsar uno, añado su secuencia de texto (`:-)`, `:-(`, `:-D` o `:-O`) al final del contenido con ``setTexto(actual => `${actual} ${secuencia}`)``, y así el campo sigue siendo controlado. Añadí además un botón para borrar todo el texto.

![](./imagenes/practica19.png)

---

### Práctica 20. Primer Stack

Creo una pantalla **HomeScreen** que permite navegar a una segunda pantalla (`Profile`) y volver. Las dos están en `src/app/stack/p20/`, y desde el índice general añadí un enlace a `/stack/p20`.

**Lo que comprobé:** al abrir el ejercicio, la cabecera muestra el título que elegí; al pulsar el botón se abre la siguiente pantalla; y la acción de volver regresa al origen. No convertí `src/app/index.tsx` en HomeScreen para no romper el índice.


![](./imagenes/practica20-1.png)

![](./imagenes/practica20.png)

---

### Práctica 21. Stack con tres pantallas

Monto tres pantallas con botones para navegar entre ellas. En la primera escribo un nombre de usuario y puedo abrir la segunda o la tercera; al ir a la tercera le envío ese nombre con `router.push()` y ella lo recupera con `useLocalSearchParams()` y lo muestra. Añadí una cuarta pantalla para probar las opciones de la cabecera. También probé el botón de regreso de Android y la cabecera del navegador. El ejercicio anterior se queda en su propia carpeta.

![](./imagenes/practica21.png)

![](./imagenes/practica21-1.png)

![](./imagenes/practica21-2.png)

![](./imagenes/practica21-3.png)

---

### Práctica 22. Personalizar la cabecera

Creo un Stack de dos pantallas y personalizo la cabecera: fondo `#216c76`, título en blanco y centrado, mi nombre como título y el botón visual de regreso oculto. Además le puse a la derecha un botón «saludo» que lanza una alerta. Después comparo qué pasa al volver: sin flecha, sigo pudiendo regresar con el botón de la pantalla (`router.back()`) o con el gesto de Android.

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

El Drawer tiene una opción que lleva a un Stack con la pantalla de tareas y su edición, y otra opción **About** con mi información personal (nombre y curso). Reutilizo el contexto y la interfaz de la práctica 23 sin borrar aquella práctica: la pantalla de la lista mira en qué ruta está (`practica23` o `practica24`) para saber a qué carpeta navegar.

![](./imagenes/practica24.png)

![](./imagenes/practica24-1.png)

![](./imagenes/practica24-2.png)

---

### Práctica 25. Personalización y orientación del Drawer

Parto del ejemplo anterior y **giro el emulador de Android Studio** para ver si el menú sigue visible al cambiar la orientación. Cambio el color de fondo del menú lateral (`#e0f2f1`) y fijo la anchura en **200** con `drawerStyle: { width: 200 }`.

Después pruebo la opción `drawerContent` y comparo el menú con y sin ella. **Lo que observo:** en cuanto sustituyo el contenido predeterminado por uno mío, el Drawer deja de generar solo la lista de enlaces a las pantallas, y lo único que aparece es lo que dibujo yo. Por eso añado cada enlace a mano con `props.navigation.navigate(...)`: «Tareas», «About» y un «← Volver a Práctica 24». Si prefiriera conservar los enlaces automáticos, tendría que pintar `DrawerItemList` con las propiedades que recibe `drawerContent`.

Esta versión la guardo en `src/app/practica25/` sin eliminar la práctica 24.

---

#### Que la app gire con el teléfono

Al probar el Drawer quise girar el emulador y la app no se movía. En Expo, si `app.json` tiene `"orientation": "portrait"`, la app ignora el giro físico del teléfono, y la plantilla lo trae así.

1. Abro el archivo `app.json` en la raíz de mi proyecto.
2. Busco la línea `"orientation": "portrait"` y la cambio por `"default"`:

```json
"orientation": "default",
```

3. Guardo y recargo la app (si no lo coge, paro el servidor y vuelvo a lanzar `npx expo start`) y giro el emulador otra vez.

Con `"default"` la app admite tanto vertical como horizontal; si quisiera fijarla en un solo modo usaría `"portrait"` o `"landscape"`. En el layout de esta práctica el Drawer cambia de tipo según el ancho (`drawerType: width >= 768 ? 'permanent' : 'front'`), así que en pantallas anchas el menú se queda fijo en vez de ocultarse.


![](./imagenes/practica25.png)

![](./imagenes/practica25-1.png)

---

### Práctica 26. Aplicación de mascotas

Reproducid el ejercicio de mascotas utilizando Drawer y una lista. La pantalla de listado mostrará mascotas; al pulsar una, se abrirá su ficha de detalle con los datos correspondientes. Organizar las rutas de detalle mediante identificadores evita crear un archivo distinto por cada mascota.

Podéis crear `src/app/drawer/p26/` para esta práctica y aprovechar componentes `MascotaCard` o `MascotaDetalle` definidos en `src/components/`. El ejercicio debe permanecer accesible desde el índice general.

![](./imagenes/practica26.png)

![](./imagenes/practica26-1.png)

![](./imagenes/practica26-2.png)

![](./imagenes/practica26-3.png)

---

### Práctica 27. Tabs combinadas con Stack

Implementad una combinación de pestañas y navegación Stack. Al pulsar una pestaña se abrirá su sección; desde una pantalla de la sección podréis entrar en un detalle y volver sin modificar el resto de pestañas.

Organizad el conjunto dentro de una carpeta del propio ejercicio (por ejemplo, `src/app/tabs/p27/`), utilizando layouts anidados cuando sea necesario.

![](./imagenes/practica27.png)

![](./imagenes/practica27-1.png)

![](./imagenes/practica27-2.png)

---

### Práctica 28. Aplicación Pokémon

Desarrollad una aplicación Pokémon utilizando datos de **PokeAPI**. Mostrad una lista de Pokémon con su nombre y, cuando sea posible, imagen; al seleccionar uno, mostrad una pantalla de detalle con información obtenida de la API. La pantalla debe manejar los estados de carga, ausencia de resultados y error de conexión.

**Sugerencia de organización:** `src/api/pokemon.ts` para funciones HTTP, un componente de tarjeta reutilizable y las pantallas de lista y detalle dentro de una carpeta de rutas de la práctica 28. No es necesario instalar Axios: `fetch` ya está disponible.

![](./imagenes/practica28.png)

![](./imagenes/practica28-1.png)

---

### Práctica 29. Localización del dispositivo

Cread una pantalla con un botón para solicitar el permiso de ubicación y otro para obtener las coordenadas actuales. Mostrad latitud y longitud en pantalla. Si el permiso se rechaza, informad al usuario; si el dispositivo no puede obtener la posición, mostrad un error. Comprobad el ejercicio con la posición simulada de Android Studio.

![](./imagenes/practica29.png)

![](./imagenes/practica29-1.png)

![](./imagenes/practica29-2.png)

![](./imagenes/practica29-3.png)

---

### Práctica 30. Historial de ubicaciones

**Ampliad la práctica 29** (permisos y localización). El botón de obtener ubicación deberá solicitar el permiso cuando sea necesario y guardar en AsyncStorage **latitud, longitud y timestamp**. Mostrad en un `Text` un mensaje que confirme qué posición se ha guardado.

Añadid otro botón llamado **«Historial»**. Al pulsarlo, leed el array completo de posiciones almacenadas en AsyncStorage y mostradlo en pantalla. Recuperad el array existente con `getItem`, convertidlo con `JSON.parse`, añadid una nueva posición y guardad de nuevo la lista con `setItem`. No sustituyáis todo el historial por la última ubicación.

**Comprobación:** guardad al menos dos posiciones simuladas desde Android Studio, cerrad y volved a abrir la aplicación, y comprobad que ambas continúan apareciendo en el historial.

![](./imagenes/practica30.png)

---

### Práctica 31. Contenido web y noticias

Reproducid el ejercicio del dossier relacionado con WebView y noticias RSS. Cargad una página web en una pantalla y, para la parte RSS, obtened una fuente válida, procesad sus elementos y mostrad títulos y enlaces en una lista. Al pulsar una noticia podéis mostrar su página utilizando WebView.

Si la fuente RSS elegida no responde o bloquea las peticiones, elegid otra fuente RSS pública e indicadlo en el README. Para transformar XML en objetos JavaScript podéis utilizar una biblioteca compatible con Expo, instalada según la documentación de su versión.

![](./imagenes/practica31-1.png)

![](./imagenes/practica31.png)

![](./imagenes/practica31-2.png)

---

### Práctica 32. Guardar personas

Implementad el alta de personas. Preparad la tabla, cread un formulario y almacenad los registros con `runAsync`. Comprobad que aparecen en la base de datos y que no se duplican tablas al volver a entrar en la pantalla.

![](./imagenes/practica32.png)

---

### Práctica 33. Recuperar personas

Ampliad el trabajo anterior para recuperar y listar los registros guardados. Utilizad `getAllAsync`, `FlatList` y una función de actualización tras insertar nuevos datos. Ambas prácticas deberán seguir siendo accesibles desde el índice general.

![](./imagenes/practica33.png)

---

### Práctica 34. Tienda de productos

Cread una aplicación de tienda dentro del ejercicio con pestañas: en una pestaña se introducen productos alimentarios (`nombre`, `precio`, `stock` y `descontinuado`); en la otra se consulta la lista aplicando filtros de subcadena del nombre, precio mínimo y máximo, y un `Switch` para ordenar por nombre de forma ascendente. Guardad los productos en SQLite y consultadlos con `SELECT` parametrizados.

![](./imagenes/practica34.png)

![](./imagenes/practica34-1.png)

![](./imagenes/practica34-2.png)

![](./imagenes/practica34-3.png)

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

### Práctica 37. Mostrar las categorías

Añadid una pestaña que presente todas las categorías en una `FlatList`. Debajo de cada una, mostrad los productos relacionados; para comprobar los datos durante el desarrollo, podéis utilizar `JSON.stringify()` para representar temporalmente sus datos. No cambiéis el diseño de los formularios anteriores para resolver esta práctica.

![](./imagenes/practica37.png)

![](./imagenes/practica37-1.png)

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