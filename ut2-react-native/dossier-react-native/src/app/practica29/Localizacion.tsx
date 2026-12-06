import React, { useState } from 'react';
import * as Location from 'expo-location';
import LocalizacionScreen, { Coordenadas } from '../../screens/LocalizacionScreen';

export default function Localizacion() {
  const [permiso, setPermiso] = useState<boolean | null>(null);
  const [coordenadas, setCoordenadas] = useState<Coordenadas | null>(null);
  const [mensaje, setMensaje] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [cargando, setCargando] = useState<boolean>(false);

  const pedirPermiso = async (): Promise<boolean> => {
    setError('');
    try {
      const respuesta = await Location.requestForegroundPermissionsAsync();
      const concedido = respuesta.status === 'granted';
      setPermiso(concedido);

      if (concedido) {
        setMensaje('Permiso de ubicación concedido.');
      } else {
        setMensaje('');
        setError('Permiso de ubicación rechazado. No se puede obtener la posición.');
      }
      return concedido;
    } catch {
      setPermiso(false);
      setError('No se pudo solicitar el permiso de ubicación.');
      return false;
    }
  };

  const obtenerUbicacion = async () => {
    setError('');
    setMensaje('');

    const concedido = permiso === true ? true : await pedirPermiso();
    if (!concedido) return;

    setCargando(true);
    try {
      const posicion = await Location.getCurrentPositionAsync({});
      setCoordenadas({
        latitud: posicion.coords.latitude,
        longitud: posicion.coords.longitude,
      });
      setMensaje('Ubicación obtenida correctamente.');
    } catch {
      setCoordenadas(null);
      setError('No se pudo obtener la posición del dispositivo. Revisa que el GPS esté activado.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <LocalizacionScreen
      coordenadas={coordenadas}
      mensaje={mensaje}
      error={error}
      cargando={cargando}
      onPedirPermiso={pedirPermiso}
      onObtenerUbicacion={obtenerUbicacion}
    />
  );
}