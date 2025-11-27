import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function ProductsScreen({ navigation }) {
    const [products, setProducts] = useState([
        // Productos iniciales (pueden ser vacíos, pero así probás rápido)
        { id: '12345', nombre: 'Coca-Cola', precio: '1500' },
        { id: '67890', nombre: 'Alfajor Jorgito', precio: '800' },
    ]);

    const [nombre, setNombre] = useState('');
    const [codigo, setCodigo] = useState('');
    const [precio, setPrecio] = useState('');
    const [editando, setEditando] = useState(null); // Guarda el ID si estamos editando

    // ---------------------- AGREGAR ----------------------
    const agregarProducto = () => {
        if (!nombre || !codigo || !precio) {
            return Alert.alert('Error', 'Todos los campos son obligatorios.');
        }

        // Comprobar si ya existe
        if (products.some((p) => p.id === codigo)) {
            return Alert.alert('Error', 'Ese código ya está registrado.');
        }

        const nuevo = { id: codigo, nombre, precio };
        setProducts([...products, nuevo]);
        limpiarFormulario();

        Alert.alert('Éxito', 'Producto agregado.');
    };

    // ---------------------- EDITAR ----------------------
    const editarProducto = () => {
        setProducts(
            products.map((p) =>
                p.id === editando
                    ? { ...p, nombre, precio } // ← NO cambiamos el código (id)
                    : p
            )
        );

        Alert.alert('Éxito', 'Producto modificado.');
        limpiarFormulario();
    };


    // ---------------------- ELIMINAR ----------------------
    const eliminarProducto = (id) => {
        Alert.alert(
            'Confirmar',
            '¿Seguro que querés eliminar este producto?',
            [
                { text: 'Cancelar' },
                {
                    text: 'Eliminar',
                    onPress: () => {
                        setProducts(products.filter((p) => p.id !== id));
                        Alert.alert('Eliminado', 'Producto eliminado.');
                    },
                    style: 'destructive',
                },
            ]
        );
    };

    // ---------------------- SCANEAR CÓDIGO ----------------------
    const scanearCodigo = () => {
        navigation.navigate('Scanner', {
            onScan: (cod) => setCodigo(cod),
        });
    };

    // ---------------------- LIMPIAR FORMULARIO ----------------------
    const limpiarFormulario = () => {
        setNombre('');
        setCodigo('');
        setPrecio('');
        setEditando(null);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>📦 Gestión de Productos</Text>

            {/* FORMULARIO */}
            <View style={styles.form}>
                <TextInput
                    placeholder="Código"
                    style={styles.input}
                    value={codigo}
                    onChangeText={setCodigo}
                />

                <TouchableOpacity style={styles.btnScan} onPress={scanearCodigo}>
                    <MaterialCommunityIcons name="qrcode-scan" size={28} color="white" />
                    <Text style={styles.btnScanText}>Escanear</Text>
                </TouchableOpacity>

                <TextInput
                    placeholder="Nombre"
                    style={styles.input}
                    value={nombre}
                    onChangeText={setNombre}
                />

                <TextInput
                    placeholder="Precio"
                    style={styles.input}
                    keyboardType="numeric"
                    value={precio}
                    onChangeText={setPrecio}
                />

                <TouchableOpacity
                    style={styles.btnGuardar}
                    onPress={editando ? editarProducto : agregarProducto}
                >
                    <Text style={styles.btnGuardarText}>
                        {editando ? 'Guardar Cambios' : 'Agregar Producto'}
                    </Text>
                </TouchableOpacity>
            </View>

            {/* LISTA */}
            <FlatList
                data={products}
                keyExtractor={(item) => item.id}
                style={{ marginTop: 20 }}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <View>
                            <Text style={styles.itemNombre}>{item.nombre}</Text>
                            <Text style={styles.itemCodigo}>Código: {item.id}</Text>
                            <Text style={styles.itemPrecio}>${item.precio}</Text>
                        </View>

                        <View style={styles.acciones}>
                            <TouchableOpacity
                                onPress={() => {
                                    setNombre(item.nombre);
                                    setCodigo(item.id);
                                    setPrecio(item.precio);
                                    setEditando(item.id);
                                }}
                            >
                                <MaterialCommunityIcons name="pencil" size={28} color="#219ebc" />
                            </TouchableOpacity>

                            <TouchableOpacity onPress={() => eliminarProducto(item.id)}>
                                <MaterialCommunityIcons name="trash-can" size={28} color="#d00000" />
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            />
        </View>
    );
}

// ---------------------- ESTILOS ----------------------
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff6e6',
        padding: 20,
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#e76f51',
        textAlign: 'center',
        marginBottom: 20,
    },
    form: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 12,
        elevation: 3,
    },
    input: {
        backgroundColor: '#ffeedd',
        padding: 10,
        borderRadius: 8,
        marginBottom: 10,
    },
    btnGuardar: {
        backgroundColor: '#e76f51',
        padding: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 10,
    },
    btnGuardarText: {
        color: 'white',
        fontWeight: 'bold',
    },
    btnScan: {
        flexDirection: 'row',
        backgroundColor: '#457b9d',
        padding: 10,
        borderRadius: 8,
        alignItems: 'center',
        gap: 8,
        marginBottom: 10,
    },
    btnScanText: {
        color: 'white',
        fontWeight: 'bold',
    },
    item: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    itemNombre: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    itemCodigo: {
        color: '#555',
    },
    itemPrecio: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#008000',
    },
    acciones: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
    },
});

