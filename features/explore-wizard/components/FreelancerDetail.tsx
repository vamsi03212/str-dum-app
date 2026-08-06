import React, { useState, useEffect } from 'react';
import { View, ScrollView, TouchableOpacity, Image } from 'react-native';
import { ChevronLeft, Heart, ChevronRight } from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Typography from '@/common/components/Typography';
import { getImageUrl } from '@/core/imageUrl';
import { FreelancerProfileHeader } from './freelancer/FreelancerProfileHeader';
import { FreelancerTabs } from './freelancer/FreelancerTabs';
import { FreelancerReviewList } from './freelancer/FreelancerReviewList';
import { FreelancerInfoTab } from './freelancer/FreelancerInfoTab';
import { useExploreWizardStore } from '../store/useExploreWizardStore';
import { formatAvailabilityMessage } from '../utils/availability';
import { ServiceItem } from './ServiceItem';

interface FreelancerDetailProps {
  professional: any;
  onBook: () => void;
  isSaved: boolean;
  onToggleSave: () => void;
  selectionError?: boolean;
}

export const FreelancerDetail = ({
  professional,
  onBook,
  isSaved,
  onToggleSave,
  selectionError
}: FreelancerDetailProps) => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const backTo = params.backTo as string;
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('Services');

  const { selectedServiceIds, setSelectedServiceIds, serviceType } = useExploreWizardStore();

  // Map real services from shop data and group by category
  const servicesData = professional?.services || [];
  const groupedServices: { [key: string]: any[] } = {};

  const wizardCategoryMapping: { [key: string]: string } = {
    'hair': 'Hair & Styling',
    'skin': 'Skincare & Facial',
    'makeup': 'Makeup Artist',
    'spa': 'Spa & Wellness',
    'nails': 'Nail Art',
    'grooming': 'Grooming'
  };

  const targetCategoryName = serviceType ? (wizardCategoryMapping[serviceType] || serviceType) : null;

  servicesData.forEach((s: any) => {
    const catName = s.category?.name || 'Other';
    if (!groupedServices[catName]) {
      groupedServices[catName] = [];
    }

    const currentPrice = s.discountPrice || s.originalPrice;
    groupedServices[catName].push({
      id: s.id,
      name: s.name,
      duration: `${s.duration || 45} min`,
      price: `CHF ${currentPrice}`,
      originalPrice: s.isOfferEnabled ? `CHF ${s.originalPrice}` : undefined,
      hasOffer: s.isOfferEnabled,
      numericPrice: Number(currentPrice),
      image: s.images?.[0],
      categoryName: catName
    });
  });

  // Sort categories to put the target category first
  const sortedCategoryNames = Object.keys(groupedServices).sort((a, b) => {
    if (targetCategoryName) {
      if (a.toLowerCase() === targetCategoryName.toLowerCase()) return -1;
      if (b.toLowerCase() === targetCategoryName.toLowerCase()) return 1;
    }
    return a.localeCompare(b);
  });

  const allServices = Object.values(groupedServices).flat();

  // Auto-select first service of the prioritized category when the professional details or prioritized category changes
  useEffect(() => {
    if (serviceType && sortedCategoryNames.length > 0) {
      const firstCategory = sortedCategoryNames[0];
      const firstService = groupedServices[firstCategory]?.[0];
      if (firstService) {
        setSelectedServiceIds([firstService.id]);
      }
    }
  }, [professional?.id, serviceType]);

  const selectedServices = allServices.filter((s: any) => selectedServiceIds.includes(s.id));
  const totalAmount = selectedServices.reduce((sum: number, s: any) => sum + s.numericPrice, 0);
  const selectedCount = selectedServiceIds.length;

  const availabilityMessage = formatAvailabilityMessage(professional?.availabilities);

  const toggleService = (id: string) => {
    setSelectedServiceIds(
      selectedServiceIds.includes(id)
        ? selectedServiceIds.filter((i: string) => i !== id)
        : [...selectedServiceIds, id]
    );
  };

  // Real gallery from shop images
  const gallery: string[] = professional?.images || [];

  const renderContent = () => {
    switch (activeTab) {
      case 'Services':
        return (
          <View className="px-6 bg-[#F7F4F2] flex-1 min-h-[400px] pt-4">
            {sortedCategoryNames.length > 0 ? (
              sortedCategoryNames.map((categoryName) => (
                <View key={categoryName} className="mb-6">
                  <Typography variant="semibold" size={16} className="text-black mb-3">
                    {categoryName}
                  </Typography>
                  {groupedServices[categoryName].map((service) => (
                    <ServiceItem
                      key={service.id}
                      service={service}
                      isSelected={selectedServiceIds.includes(service.id)}
                      onPress={() => toggleService(service.id)}
                    />
                  ))}
                </View>
              ))
            ) : (
              <View className="mb-6">
                <Typography variant="medium" size={14} className="text-text-secondary">
                  No services listed yet.
                </Typography>
              </View>
            )}
          </View>
        );
      case 'Reviews':
        return (
          <View className="px-6 bg-[#F7F4F2] flex-1 min-h-[300px] pt-4">
            <FreelancerReviewList reviews={[]} />
          </View>
        );
      case 'Info':
        return (
          <View className="px-6 bg-[#F7F4F2] flex-1 min-h-[300px] pt-4">
            <FreelancerInfoTab
              location={professional?.location}
              availabilities={professional?.availabilities}
            />
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View className="flex-1 bg-[#F7F4F2]">
      {/* Header Actions */}
      <View style={{ paddingTop: insets.top }} className="px-4 pb-2 flex-row items-center justify-between bg-white">
        <TouchableOpacity
          onPress={() => {
            if (backTo === 'favorites') {
              router.replace('/(root)/(drawer)/favorites');
            } else {
              router.back();
            }
          }}
          className="w-10 h-10 bg-white rounded-full items-center justify-center border border-border-color"
        >
          <ChevronLeft size={20} color="#0B0B0B" />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onToggleSave}
          className="w-10 h-10 bg-white rounded-full items-center justify-center border border-border-color"
        >
          <Heart size={20} color={isSaved ? '#E24B4A' : '#0B0B0B'} fill={isSaved ? '#E24B4A' : 'transparent'} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Profile Info */}
        <FreelancerProfileHeader
          name={professional?.name || 'Professional'}
          rating={professional?.rating || 4.5}
          reviewsCount={professional?.totalReviews || 0}
          distance={''}
          isVerified={professional?.isVerified ?? true}
          image={getImageUrl(professional?.images?.[0]).uri}
        />

        {/* Tabs */}
        <FreelancerTabs
          tabs={['Services', 'Reviews']}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        {/* Tab Content */}
        {renderContent()}

        {/* About Section (Only on Services tab) */}

      </ScrollView>

      {/* Floating Bottom Button */}
      <View className="absolute bottom-0 left-0 right-0 p-6 bg-white border-t border-border-color">
        {selectionError && (
          <Typography variant="medium" size={12} color="#E24B4A" className="mb-3 text-center">
            Please select min one service to proceed
          </Typography>
        )}
        <TouchableOpacity
          onPress={onBook}
          className="w-full bg-[#0B0B0B] py-4 rounded-2xl items-center justify-center"
          activeOpacity={0.8}
        >
          <Typography variant="semibold" size={16} color="#FFFFFF">
            {selectedCount > 0
              ? `Request ${selectedCount} ${selectedCount === 1 ? 'service' : 'services'} • CHF ${totalAmount}`
              : 'Request booking'}
          </Typography>
        </TouchableOpacity>
      </View>
    </View>
  );
};
