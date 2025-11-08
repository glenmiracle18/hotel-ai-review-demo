'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { BrandVoice } from '@/lib/types';
import { brandVoices } from '@/lib/brandVoices';

const BrandVoiceIcon = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="16" 
    height="16" 
    viewBox="0 0 18 18"
  >
    <path 
      fillRule="evenodd" 
      clipRule="evenodd" 
      d="M0.0375177 15.7711C0.660669 13.8755 2.44447 12.5053 4.55101 12.5053C6.65755 12.5053 8.44134 13.8755 9.06449 15.7711C9.13961 15.9996 9.10058 16.2503 8.95953 16.4451C8.81848 16.6399 8.59254 16.7553 8.35201 16.7553H0.750006C0.50947 16.7553 0.28353 16.6399 0.142483 16.4451C0.00143576 16.2503 -0.0376012 15.9996 0.0375177 15.7711Z" 
      fill="currentColor"
    />
    <path 
      fillRule="evenodd" 
      clipRule="evenodd" 
      d="M8.50002 5.25C8.50002 2.62679 10.6268 0.5 13.25 0.5C15.8732 0.5 18 2.62679 18 5.25C18 7.87321 15.8732 10 13.25 10C12.9504 10 12.6569 9.97146 12.3732 9.91805C11.9285 9.83386 11.5534 9.69659 11.2585 9.55974C11.0459 9.65699 10.8082 9.74421 10.5682 9.81409C10.1583 9.93347 9.66926 10.0236 9.20986 9.99892C8.91424 9.98307 8.6556 9.7948 8.54967 9.51835C8.44375 9.2419 8.51035 8.92901 8.71969 8.71967C8.85342 8.58594 8.99502 8.32864 9.07254 8.03372C9.10948 7.89317 9.12479 7.7697 9.12454 7.67743C9.1244 7.62628 9.11962 7.59732 9.11732 7.58574C8.72676 6.89681 8.50002 6.1008 8.50002 5.25Z" 
      fill="currentColor" 
      opacity="0.4"
    />
    <path 
      d="M4.55103 11.5053C5.7937 11.5053 6.80103 10.4984 6.80103 9.2553C6.80103 8.01218 5.7937 7.0053 4.55103 7.0053C3.30835 7.0053 2.30103 8.01218 2.30103 9.2553C2.30103 10.4984 3.30846 11.5053 4.55103 11.5053Z" 
      fill="currentColor"
    />
  </svg>
);

interface BrandVoiceSelectorProps {
  selectedVoice: BrandVoice;
  onVoiceChange: (voice: BrandVoice) => void;
}

export function BrandVoiceSelector({ selectedVoice, onVoiceChange }: BrandVoiceSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [previewVoice, setPreviewVoice] = useState<BrandVoice>(selectedVoice);

  const handleApply = () => {
    onVoiceChange(previewVoice);
    setIsOpen(false);
  };

  const handleCancel = () => {
    setPreviewVoice(selectedVoice);
    setIsOpen(false);
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button 
          variant="outline" 
          size="sm"
          className="gap-2 text-xs"
        >
          <BrandVoiceIcon />
          {selectedVoice.name}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-96 p-0" align="end">
        <Card className="border-0">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Brand Voice Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-xs text-neutral-600 mb-2 block">
                Select Voice
              </label>
              <Select 
                value={previewVoice.id} 
                onValueChange={(value) => {
                  const voice = brandVoices.find(v => v.id === value);
                  if (voice) setPreviewVoice(voice);
                }}
              >
                <SelectTrigger className="text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {brandVoices.map((voice) => (
                    <SelectItem key={voice.id} value={voice.id}>
                      <div className="flex items-center gap-2">
                        <span>{voice.name}</span>
                        {voice.id === selectedVoice.id && (
                          <Check className="w-3 h-3 text-emerald-600" />
                        )}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Voice Preview */}
            <motion.div
              key={previewVoice.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div>
                <p className="text-xs text-neutral-600 mb-1">Description</p>
                <p className="text-sm text-neutral-800">{previewVoice.description}</p>
              </div>
              
              <div>
                <p className="text-xs text-neutral-600 mb-2">Characteristics</p>
                <div className="flex flex-wrap gap-1">
                  {previewVoice.adjectives.map((adj, index) => (
                    <Badge 
                      key={index}
                      variant="secondary" 
                      className="text-xs"
                    >
                      {adj}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <p className="text-xs text-neutral-600 mb-1">Sample Response</p>
                <div className="text-xs text-neutral-700 bg-neutral-50 rounded-md p-2 border">
                  "{previewVoice.sampleResponse}"
                </div>
              </div>
            </motion.div>

            <div className="flex gap-2 pt-2">
              <Button 
                size="sm" 
                className="flex-1 text-xs"
                onClick={handleApply}
                disabled={previewVoice.id === selectedVoice.id}
              >
                Apply Voice
              </Button>
              <Button 
                size="sm" 
                variant="outline" 
                onClick={handleCancel}
                className="text-xs"
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      </PopoverContent>
    </Popover>
  );
}