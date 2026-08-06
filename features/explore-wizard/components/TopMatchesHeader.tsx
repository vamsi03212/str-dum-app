import React from 'react';
import { useRouter } from 'expo-router';
import ScreenHeader from '@/common/components/ScreenHeader';
import { useExploreWizardStore } from '../store/useExploreWizardStore';

export const TopMatchesHeader = () => {
  const router = useRouter();
  const { locationType } = useExploreWizardStore();

  const title = locationType === 'home' ? 'Top professionals' : 'Top matches for you';
  const subtitle = locationType === 'home'
    ? 'Verified freelancers near you'
    : 'Based on your preferences';

  return (
    <ScreenHeader
      title={title}
      subtitle={subtitle}
      onBack={() => router.navigate('/explore')}
      useSafeArea={false}
      centerTitle={false}
    />
  );
};
