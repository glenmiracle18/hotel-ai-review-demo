'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { ChevronDown, MapPin } from 'lucide-react';

interface HotelSelectorProps {
  selectedHotels: string[];
  onSelectionChange: (hotels: string[]) => void;
}

const AVAILABLE_HOTELS = [
  { id: 'all', name: 'All Hotels', reviewCount: 2847 },
  { id: 'grand-palace', name: 'Grand Palace Hotel', reviewCount: 892 },
  { id: 'ocean-view', name: 'Ocean View Resort', reviewCount: 654 },
  { id: 'city-center', name: 'City Center Inn', reviewCount: 445 },
  { id: 'mountain-lodge', name: 'Mountain Lodge', reviewCount: 389 },
  { id: 'riverside', name: 'Riverside Boutique', reviewCount: 234 },
  { id: 'downtown', name: 'Downtown Suites', reviewCount: 233 },
];

export function HotelSelector({ selectedHotels, onSelectionChange }: HotelSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelectionChange = (hotelId: string, checked: boolean) => {
    if (hotelId === 'all') {
      onSelectionChange(checked ? ['all'] : []);
      return;
    }

    let newSelection = [...selectedHotels];
    
    // Remove 'all' if selecting specific hotels
    if (checked && newSelection.includes('all')) {
      newSelection = newSelection.filter(id => id !== 'all');
    }

    if (checked) {
      newSelection.push(hotelId);
    } else {
      newSelection = newSelection.filter(id => id !== hotelId);
    }

    // If no hotels selected, default to 'all'
    if (newSelection.length === 0) {
      newSelection = ['all'];
    }

    onSelectionChange(newSelection);
  };

  const getSelectedCount = () => {
    if (selectedHotels.includes('all')) {
      return AVAILABLE_HOTELS[0].reviewCount;
    }
    return AVAILABLE_HOTELS
      .filter(hotel => selectedHotels.includes(hotel.id))
      .reduce((sum, hotel) => sum + hotel.reviewCount, 0);
  };

  const getDisplayText = () => {
    if (selectedHotels.includes('all')) {
      return 'All Hotels';
    }
    if (selectedHotels.length === 1) {
      const hotel = AVAILABLE_HOTELS.find(h => h.id === selectedHotels[0]);
      return hotel?.name || 'Select Hotels';
    }
    return `${selectedHotels.length} Hotels`;
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2">
          <MapPin className="w-4 h-4" />
          <span>{getDisplayText()}</span>
          <Badge variant="secondary" className="ml-1">
            {getSelectedCount().toLocaleString()}
          </Badge>
          <ChevronDown className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64" align="end">
        <DropdownMenuLabel>Select Hotels</DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        {AVAILABLE_HOTELS.map((hotel) => (
          <DropdownMenuCheckboxItem
            key={hotel.id}
            checked={selectedHotels.includes(hotel.id)}
            onCheckedChange={(checked) => handleSelectionChange(hotel.id, checked)}
            className="flex items-center justify-between"
          >
            <div className="flex-1">
              <div className="font-medium">{hotel.name}</div>
              <div className="text-xs text-muted-foreground">
                {hotel.reviewCount.toLocaleString()} reviews
              </div>
            </div>
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}