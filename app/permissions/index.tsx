
import ThemedPressable from '@/presentation/shared/themed-pressable';
import { usePermissionStore } from '@/presentation/store/usePermissions';
import React from 'react';
import { Text, View } from 'react-native';

const PermissionsScreen = () => {
    const { locationStatus, requestLocationPermission } = usePermissionStore();

    return (
        <View
            style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center'
            }}
        >
            <ThemedPressable onPress={requestLocationPermission}>
                Habilitar ubicacion
            </ThemedPressable>
            <Text>Estado actual: {locationStatus}</Text>
        </View>
    )
}

export default PermissionsScreen