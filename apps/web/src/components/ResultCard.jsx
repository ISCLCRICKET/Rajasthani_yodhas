
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

function ResultCard({ result }) {
  const isWinner = result.winner === 'Rajasthani Yodhas';

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
      <div className={`h-1 ${isWinner ? 'bg-green-500' : 'bg-red-500'}`} />
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold mb-2 text-balance">
              Rajasthani Yodhas vs {result.opponent}
            </h3>
            <p className="text-sm text-muted-foreground">
              {new Date(result.date).toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
          {isWinner && (
            <Trophy className="h-8 w-8 text-secondary" />
          )}
        </div>

        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className={`p-4 rounded-lg ${isWinner ? 'bg-green-50 border border-green-200' : 'bg-muted'}`}>
            <div className="text-sm text-muted-foreground mb-1">Rajasthani Yodhas</div>
            <div className="text-3xl font-bold text-primary">{result.ryScore}</div>
          </div>
          <div className={`p-4 rounded-lg ${!isWinner ? 'bg-green-50 border border-green-200' : 'bg-muted'}`}>
            <div className="text-sm text-muted-foreground mb-1">{result.opponent}</div>
            <div className="text-3xl font-bold text-primary">{result.opponentScore}</div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-secondary/10 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Award className="h-5 w-5 text-secondary" />
              <span className="font-semibold">Player of the Match</span>
            </div>
            <p className="text-sm">{result.playerOfMatch}</p>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Match Summary</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {result.summary}
            </p>
          </div>

          <Button variant="outline" className="w-full">
            View Highlights
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default ResultCard;
