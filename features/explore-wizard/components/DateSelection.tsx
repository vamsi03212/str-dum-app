import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ScrollView, TouchableOpacity, View, Platform } from 'react-native';
import Typography from '@/common/components/Typography';
import { useExploreWizardStore } from '../store/useExploreWizardStore';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Calendar } from 'lucide-react-native';

const formatDate = (date: Date) => {
  return `${date.getDate()} ${date.toLocaleDateString('en-GB', { month: 'short' })}`;
};

const getInitialDates = () => {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(today.getDate() + i);
    const top = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-GB', { weekday: 'short' });
    const bottom = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    const value = formatDate(d);
    dates.push({ id: value, top, bottom, dateObj: d });
  }
  return dates;
};

export const DateSelection = () => {
  const { selectedDate, setSelectedDate } = useExploreWizardStore();
  const [showPicker, setShowPicker] = useState(false);
  const scrollRef = useRef<ScrollView>(null);
  
  // Keep track of the dates list, including potential custom selections
  const [dates, setDates] = useState(getInitialDates());

  const handleDateChange = (event: any, date?: Date) => {
    setShowPicker(Platform.OS === 'ios');
    if (date) {
      const value = formatDate(date);
      
      // Check if date already exists in list
      const existingIndex = dates.findIndex(d => d.id === value);
      
      if (existingIndex === -1) {
        // Add new custom date to the list
        const newDate = {
          id: value,
          top: date.toLocaleDateString('en-GB', { weekday: 'short' }),
          bottom: date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
          dateObj: date
        };
        // Insert it in chronological order or just at the end? 
        // User said "add at the end"
        setDates(prev => [...prev, newDate]);
      }
      
      setSelectedDate(value);
    }
  };

  // Scroll to selected date when it changes or when it's added
  useEffect(() => {
    const index = dates.findIndex(d => d.id === selectedDate);
    if (index !== -1 && scrollRef.current) {
      // Approximate width of item (80px + 12px gap)
      const offset = index * 92;
      setTimeout(() => {
        scrollRef.current?.scrollTo({ x: offset, animated: true });
      }, 100);
    }
  }, [selectedDate, dates]);

  return (
    <View className="mb-8">
      <View className="flex-row items-center justify-between mb-4">
        <Typography variant="semibold" size={15} className="text-black">
          Choose date
        </Typography>
        <TouchableOpacity 
          onPress={() => setShowPicker(true)}
          className="w-10 h-10 items-center justify-center rounded-full bg-white border border-border-color"
        >
          <Calendar size={20} color="#6B6B6B" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        ref={scrollRef}
        horizontal 
        showsHorizontalScrollIndicator={false} 
        contentContainerStyle={{ gap: 12, paddingRight: 24 }}
        className="flex-row"
      >
        {dates.map((date) => {
          const isSelected = selectedDate === date.id;
          return (
            <TouchableOpacity
              key={date.id}
              onPress={() => setSelectedDate(date.id)}
              className={`items-center justify-center px-4 py-3 rounded-xl border min-w-[80px] ${
                isSelected ? 'bg-[#FAF2EB] border-[#F0DDCB]' : 'bg-white border-border-color'
              }`}
            >
              <Typography
                variant={isSelected ? 'semibold' : 'medium'}
                size={13}
                className="text-black"
              >
                {date.top}
              </Typography>
              <Typography
                variant="medium"
                size={12}
                className={`mt-1 ${isSelected ? 'text-[#7A5A43]' : 'text-text-secondary'}`}
              >
                {date.bottom}
              </Typography>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {showPicker && (
        <DateTimePicker
          value={new Date()}
          mode="date"
          display="default"
          minimumDate={new Date()}
          maximumDate={(() => {
            const max = new Date();
            max.setDate(max.getDate() + 15);
            return max;
          })()}
          onChange={handleDateChange}
        />
      )}
    </View>
  );
};
