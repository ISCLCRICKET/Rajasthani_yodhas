
import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Clock } from 'lucide-react';

function FixtureCard({ fixture }) {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    if (fixture.status === 'Upcoming') {
      const calculateTimeLeft = () => {
        const matchDate = new Date(fixture.date);
        const now = new Date();
        const difference = matchDate - now;

        if (difference > 0) {
          const days = Math.floor(difference / (1000 * 60 * 60 * 24));
          const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
          const minutes = Math.floor((difference / 1000 / 60) % 60);
          const seconds = Math.floor((difference / 1000) % 60);

          setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`);
        } else {
          setTimeLeft('Match started');
        }
      };

      calculateTimeLeft();
      const timer = setInterval(calculateTimeLeft, 1000);
      return () => clearInterval(timer);
    }
  }, [fixture.date, fixture.status]);

  const getStatusColor = () => {
    switch (fixture.status) {
      case 'Upcoming':
        return 'bg-blue-500';
      case 'Live':
        return 'bg-green-500';
      case 'Completed':
        return 'bg-gray-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
      <div className={`h-1 ${getStatusColor()}`} />
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold mb-1 text-balance">
              Rajasthani Yodhas vs {fixture.opponent}
            </h3>
            <Badge variant="outline" className="font-medium">
              {fixture.status}
            </Badge>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4 text-primary" />
            <span>{new Date(fixture.date).toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" />
            <span>{fixture.venue}</span>
          </div>
          {fixture.status === 'Upcoming' && timeLeft && (
            <div className="flex items-center gap-3 text-sm">
              <Clock className="h-4 w-4 text-secondary" />
              <span className="font-semibold text-secondary">{timeLeft}</span>
            </div>
          )}
        </div>

        {fixture.status === 'Live' && (
          <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm font-semibold text-green-700">Match in progress</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default FixtureCard;
