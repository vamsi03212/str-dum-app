import React, { useState } from 'react';
import { View, ScrollView, TouchableOpacity } from 'react-native';
import Typography from '@/common/components/Typography';
import { useExploreMatches } from '../hooks/useExploreMatches';

const FILTERS = ['Top rated', 'Nearest', 'Best available'];

export const TopMatchesFilters = () => {
  const { fetchMatches } = useExploreMatches();
  const [activeQuickFilter, setActiveQuickFilter] = useState<string | null>(null);

  const toggleQuickFilter = (filter: string) => {
    const newFilter = activeQuickFilter === filter ? null : filter;
    setActiveQuickFilter(newFilter);
    // Refresh matches when quick filter changed
    fetchMatches(20);
  };

  return (
    <View className="flex-row items-center mb-6">
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-1">
        {FILTERS.map((filter, index) => {
          const isActive = activeQuickFilter === filter;
          return (
            <TouchableOpacity
              key={index}
              onPress={() => toggleQuickFilter(filter)}
              className={`border rounded-full px-5 py-3 mr-3 ${isActive ? 'bg-[#0B0B0B] border-[#0B0B0B]' : 'bg-white border-border-color'
                }`}
            >
              <Typography
                variant="medium"
                size={13}
                className={isActive ? 'text-white' : 'text-black'}
              >
                {filter}
              </Typography>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};
