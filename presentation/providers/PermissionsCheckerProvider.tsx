import { PermissionStatus } from '@/infrastructure/interfaces/location';
import { router } from 'expo-router';
import React, { PropsWithChildren, useEffect } from 'react';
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


    return <>{children}</>
};

export default PermissionsCheckerProvider