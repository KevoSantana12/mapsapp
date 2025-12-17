import { PermissionStatus } from '@/infrastructure/interfaces/location';
import { router } from 'expo-router';
import React, { PropsWithChildren, useEffect } from 'react';
import { AppState } from 'react-native';
import { usePermissionStore } from '../store/usePermissions';

const PermissionsCheckerProvider = ({ children }: PropsWithChildren) => {

    const { locationStatus, checkLocationPermission } = usePermissionStore();

    useEffect(() => {
        if (locationStatus === PermissionStatus.GRANTED) {
            router.push('/map');
        } else if (locationStatus !== PermissionStatus.CHECKING) {
            router.replace('/permissions');
        }
    }, [locationStatus]);


    useEffect(() => {
        checkLocationPermission();
    }, [])


    useEffect(() => {
        const subcription = AppState.addEventListener('change', (nextAppState) => {
            if (nextAppState === 'active') {
                checkLocationPermission();
            };
        });

        return () => {
            subcription.remove()
        };
    }, []);



    return <>{children}</>
};

export default PermissionsCheckerProvider