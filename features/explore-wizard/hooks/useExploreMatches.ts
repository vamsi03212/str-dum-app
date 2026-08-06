import { useState, useCallback } from 'react';
import exploreService from '../services/explore.service';
import { useExploreWizardStore } from '../store/useExploreWizardStore';

export const useExploreMatches = () => {
  const {
    locationType,
    serviceType,
    selectedDate,
    selectedTimes,
    setShops,
    setIsLoadingShops,
    latitude,
    longitude
  } = useExploreWizardStore();

  const fetchMatches = useCallback(async (limit?: number) => {
    setIsLoadingShops(true);
    try {
      // Use the first selected time slot for the API call
      const timeSlot = selectedTimes.length > 0 ? selectedTimes[0] : 'flexible';

      const response = await exploreService.exploreMatches({
        locationType,
        serviceType,
        date: selectedDate,
        timeSlot: timeSlot.toLowerCase(),
        latitude,
        longitude,
        limit,
      });

      if (response.status && response.data) {
        setShops(response.data.shops || []);
        return { success: true, shops: response.data.shops };
      } else {
        return { success: false, message: response.message };
      }
    } catch (error) {
      return { success: false, message: "An unexpected error occurred." };
    } finally {
      setIsLoadingShops(false);
    }
  }, [locationType, serviceType, selectedDate, selectedTimes, setShops, setIsLoadingShops, latitude, longitude]);

  const fetchDiscovery = useCallback(async (options: { 
    limit?: number; 
    page?: number; 
    search?: string;
    rating?: number;
    maxDistance?: number;
    locationType?: 'salon' | 'home' | 'any';
  } = {}) => {
    setIsLoadingShops(true);
    try {
      const timeSlot = selectedTimes.length > 0 ? selectedTimes[0] : 'flexible';
      const activeLocationType = options.locationType !== undefined ? options.locationType : locationType;

      const response = await exploreService.discoveryMatches({
        locationType: activeLocationType === 'any' ? null : activeLocationType as any,
        serviceType,
        date: selectedDate,
        timeSlot: timeSlot.toLowerCase(),
        latitude,
        longitude,
        limit: options.limit,
        page: options.page,
        search: options.search,
        rating: options.rating,
        maxDistance: options.maxDistance,
      });

      if (response.status && response.data) {
        return { 
          success: true, 
          shops: response.data.shops,
          total: response.data.total,
          totalPages: response.data.totalPages,
          page: response.data.page
        };
      } else {
        return { success: false, message: response.message };
      }
    } catch (error) {
      return { success: false, message: "An unexpected error occurred." };
    } finally {
      setIsLoadingShops(false);
    }
  }, [locationType, serviceType, selectedDate, selectedTimes, setIsLoadingShops, latitude, longitude]);

  return {
    fetchMatches,
    fetchDiscovery,
  };
};
