import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function ScannerScreen({ navigation, route }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  // Si no dio permisos → pedirlos
  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, []);

  // ----- NUEVO: función de error -----
  const mostrarError = () => {
    Alert.alert(
      "Error al escanear",
      "No se pudo leer el código. Intentá nuevamente.",
      [{ text: "OK", onPress: () => setScanned(false) }]
    );
  };

  const handleBarCodeScanned = ({ data }) => {
    if (scanned) return;

    setScanned(true);

    if (!data) {
      // ---- NUEVO: alerta de error ----
      mostrarError();
      return;
    }

    // Si se escaneó bien → volver con el código
    route.params?.onScan(data);
    navigation.goBack();
  };

  if (!permission?.granted) {
    return (
      <View style={styles.center}>
        <Text>Necesitamos permiso para usar la cámara.</Text>
        <TouchableOpacity onPress={requestPermission}>
          <Text style={{ color: 'blue', marginTop: 10 }}>Dar permiso</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        style={{ flex: 1 }}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
      />

      {/* Botón por si quiere cancelar */}
      <TouchableOpacity
        style={styles.cancelBtn}
        onPress={() => {
          Alert.alert("Cancelado", "No se escaneó ningún código.");
          navigation.goBack();
        }}
      >
        <Text style={styles.cancelText}>Cancelar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  cancelBtn: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    backgroundColor: '#000000aa',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  cancelText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});
