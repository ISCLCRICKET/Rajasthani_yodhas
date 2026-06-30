
import React from 'react';
import { Card } from '@/components/ui/card';

function SponsorLogo({ sponsor }) {
  return (
    <Card className="p-8 flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-white">
      <div className="text-center">
        <div className="w-32 h-32 bg-muted rounded-xl flex items-center justify-center mb-4 mx-auto">
          <span className="text-4xl font-bold text-primary">{sponsor.initials}</span>
        </div>
        <h3 className="font-semibold text-lg mb-1">{sponsor.name}</h3>
        <p className="text-sm text-muted-foreground">{sponsor.category}</p>
      </div>
    </Card>
  );
}

export default SponsorLogo;
