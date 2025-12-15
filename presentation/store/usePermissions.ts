import { PermissionStatus } from '@/infrastructure/interfaces/location';
import * as Location from 'expo-location';
import { create } from 'zustand';

interface PermissionState {
    locationStatus: PermissionStatus;

    requestLocationPermission: () => Promise<PermissionStatus>;
    checkLocationPermission: () => Promise<PermissionStatus>;
}

export const usePermissionStore = create<PermissionState>()((set) => ({
    locationStatus: PermissionStatus.CHECKING,

    requestLocationPermission: async () => {
        const { status } = await Location.requestForegroundPermissionsAsync();

        set({ locationStatus: status as PermissionStatus });
        return status as PermissionStatus;
    },

    checkLocationPermission: async () => {
        const { status } = await Location.getForegroundPermissionsAsync();

        set({ locationStatus: status as PermissionStatus });
        return status as PermissionStatus;
    },
}));
