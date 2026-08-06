import React, { useState, useEffect } from 'react';
import { View, ScrollView, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { ChevronRight, Star } from 'lucide-react-native';
import Typography from '@/common/components/Typography';
import { SalonHero } from '../components/SalonHero';
import { SalonInfo } from '../components/SalonInfo';
import { ServiceItem } from '../components/ServiceItem';

// import { API } from '@/core/url'; // commented out for demo build
import { getImageUrl } from '@/core/imageUrl';
import { Professional } from '../types/explore';
import { formatAvailabilityMessage } from '../utils/availability';
import { useExploreWizardStore } from '../store/useExploreWizardStore';
import { BookingConfirmationBottomSheet } from '../components/BookingConfirmationBottomSheet';
import { FreelancerDetail } from '../components/FreelancerDetail';
import { SalonTabs } from '../components/salon/SalonTabs';
import { SalonPortfolioTab } from '../components/salon/SalonPortfolioTab';
import { SalonReviewTab } from '../components/salon/SalonReviewTab';


import { useAuthStore } from '@/features/auth/store/useAuthStore';
import { LoginPromptModal } from '@/common/components/LoginPromptModal';
import { useFavoriteStore } from '@/features/favorites/store/useFavoriteStore';

export const SalonDetailScreen = () => {
  const {
    locationType,
    selectedShop,
    selectedDate,
    selectedTimes,
    specialRequests,
    isBookingConfirmationOpen,
    setIsBookingConfirmationOpen,
    address,
    selectedServiceIds,
    setSelectedServiceIds,
    serviceType
  } = useExploreWizardStore();
  const { isAuthenticated } = useAuthStore();
  const { toggleFavorite, fetchFavoriteIds, favoriteIds } = useFavoriteStore();
  const saved = isAuthenticated && (selectedShop ? favoriteIds.includes(selectedShop.id) : false);
  
  const [isLoginPromptOpen, setIsLoginPromptOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Services');
  const [userReview, setUserReview] = useState<any>(null);
  // const [isDetailLoading, setIsDetailLoading] = useState(false); // unused in demo build

  // fetchFullShopDetails commented out for demo build — dummy userReview used instead
  // const fetchFullShopDetails = async () => {
  //   if (!selectedShop?.id) return;
  //   try {
  //     setIsDetailLoading(true);
  //     const response = await API.get(`/shops/details/${selectedShop.id}`);
  //     if (response.data.success) {
  //       setUserReview(response.data.userReview);
  //     }
  //   } catch (error) {
  //     console.error("[FETCH_FULL_SHOP_DETAILS_ERROR]:", error);
  //   } finally {
  //     setIsDetailLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   fetchFullShopDetails();
  // }, [selectedShop?.id]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchFavoriteIds();
    }
  }, [isAuthenticated]);

  const handleToggleSave = () => {
    if (isAuthenticated && selectedShop) {
      toggleFavorite(selectedShop.id);
    } else {
      setIsLoginPromptOpen(true);
    }
  };

  const [selectionError, setSelectionError] = useState(false);

  if (!selectedShop) return null;

  const toggleService = (id: string) => {
    setSelectionError(false);
    setSelectedServiceIds(
      selectedServiceIds.includes(id)
        ? selectedServiceIds.filter((item) => item !== id)
        : [...selectedServiceIds, id]
    );
  };

  const isHome = locationType === 'home';
  const tags = selectedShop.categories?.map(c => c.name) || [];
  
  // Map and group services by category
  const servicesData = selectedShop.services || [];
  const groupedServices: { [key: string]: any[] } = {};

  // Mapping from wizard serviceType to actual category names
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
      duration: `${s.duration} min`,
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
  
  // Auto-select first service of the prioritized category when the shop details or prioritized category changes
  useEffect(() => {
    if (serviceType && sortedCategoryNames.length > 0) {
      const firstCategory = sortedCategoryNames[0];
      const firstService = groupedServices[firstCategory]?.[0];
      if (firstService) {
        setSelectedServiceIds([firstService.id]);
      }
    }
  }, [selectedShop?.id, serviceType]);

  const selectedServices = allServices.filter(s => selectedServiceIds.includes(s.id));
  const totalAmount = selectedServices.reduce((sum, s) => sum + s.numericPrice, 0);
  const selectedCount = selectedServiceIds.length;

  const availabilityMessage = formatAvailabilityMessage(selectedShop.availabilities);

  // Format time display: e.g. "morning, afternoon" -> "Morning, Afternoon"
  const formattedTime = selectedTimes
    .map(t => t.charAt(0).toUpperCase() + t.slice(1))
    .join(', ');

  const handleBook = () => {
    if (selectedCount === 0) {
      setSelectionError(true);
      return;
    }
    setIsBookingConfirmationOpen(true);
  };

  if (isHome) {
    return (
      <>
        <FreelancerDetail
          professional={selectedShop}
          onBook={handleBook}
          isSaved={saved}
          onToggleSave={handleToggleSave}
          selectionError={selectionError}
        />
        <BookingConfirmationBottomSheet
          open={isBookingConfirmationOpen}
          onClose={() => setIsBookingConfirmationOpen(false)}
          salonName={selectedShop.name}
          totalPrice={selectedCount > 0 ? `CHF ${totalAmount}` : "Calculated on next step"}
          date={selectedDate}
          time={formattedTime}
          specialRequests={specialRequests}
          shopId={selectedShop.id}
          serviceIds={selectedServiceIds}
          locationType={locationType}
          address={address}
        />
      </>
    );
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Services':
        return (
          <View className="px-6 bg-white flex-1 min-h-[400px] pt-4">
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

            {/* Stryk Points card commented out for demo build */}
            {/* <View className="flex-row items-center justify-between px-5 py-4 rounded-2xl bg-white border border-[#F0DDCB] mb-8">
              <View>
                <Typography variant="semibold" size={12} className="text-[#A85A21] uppercase tracking-wider mb-1">
                  Stryk Points
                </Typography>
                <Typography variant="bold" size={18} className="text-black">
                  +{selectedCount > 0 ? selectedCount * 75 : 75} pts
                </Typography>
              </View>
              <View className="w-10 h-10 bg-[#FAF2EB] rounded-full items-center justify-center">
                <ChevronRight size={20} color="#A85A21" />
              </View>
            </View> */}
          </View>
        );
      case 'Images':
        return <SalonPortfolioTab images={selectedShop.images?.map((img: string) => getImageUrl(img).uri)} />;
      case 'Reviews':
        return <SalonReviewTab shopId={selectedShop.id} userReview={userReview} />;
      default:
        return null;
    }
  };

  return (
    <View className="flex-1 bg-[#F7F4F2]">
      <StatusBar style="light" />

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
        bounces={false}
      >
        <SalonHero
          name={selectedShop.name}
          image={getImageUrl(selectedShop.images?.[0]).uri}
          isSaved={saved}
          onToggleSave={handleToggleSave}
        />

        {/* Content Card - Overlapping Hero Image */}
        <View className="bg-white -mt-10 rounded-t-[32px] flex-1 overflow-hidden">
          <SalonInfo
            name={selectedShop.name}
            rating={selectedShop.rating || 4.5}
            reviews={selectedShop.totalReviews || 0}
            hours="Open until 19:00"
            address={selectedShop.location}
            tags={tags}
            availability={availabilityMessage}
          />

          <SalonTabs
            tabs={['Services', 'Images', 'Reviews']}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />

          {renderTabContent()}
        </View>
      </ScrollView>

      {/* Floating Bottom Button */}
      <View className="absolute bottom-0 left-0 right-0 p-6 bg-white border-t border-[#E5E5E5]">
        {selectionError && (
          <Typography variant="medium" size={12} color="#E24B4A" className="mb-3 text-center">
            Please select min one service to proceed
          </Typography>
        )}
        <TouchableOpacity
          onPress={handleBook}
          className="w-full bg-[#0B0B0B] py-4 rounded-2xl items-center justify-center"
          activeOpacity={0.8}
        >
          <Typography variant="bold" size={16} color="#FFFFFF">
            {selectedCount > 0
              ? `Book ${selectedCount} ${selectedCount === 1 ? 'service' : 'services'} • CHF ${totalAmount}`
              : 'Book appointment'}
          </Typography>
        </TouchableOpacity>
      </View>

      <BookingConfirmationBottomSheet
        open={isBookingConfirmationOpen}
        onClose={() => setIsBookingConfirmationOpen(false)}
        salonName={selectedShop.name}
        totalPrice={selectedCount > 0 ? `CHF ${totalAmount}` : "Select a service"}
        date={selectedDate}
        time={formattedTime}
        specialRequests={specialRequests}
        shopId={selectedShop.id}
        serviceIds={selectedServiceIds}
        locationType={locationType}
        address={address}
      />
      <LoginPromptModal
        open={isLoginPromptOpen}
        onClose={() => setIsLoginPromptOpen(false)}
        title="Save your favorites"
        message="Sign in to save your favorite professionals and access them anytime from your profile."
      />
    </View>
  );
};


export default SalonDetailScreen;