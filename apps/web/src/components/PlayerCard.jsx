
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

function PlayerCard({ player, onClick }) {
  return (
    <Card
      className="group cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
      onClick={onClick}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <img
          src={player.photo}
          alt={player.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <Badge className="bg-primary text-primary-foreground font-bold text-lg px-3 py-1">
            #{player.jerseyNumber}
          </Badge>
          {player.isCaptain && (
            <Badge className="bg-secondary text-secondary-foreground font-semibold">
              Captain
            </Badge>
          )}
        </div>
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-bold mb-2 text-balance">{player.name}</h3>
        <p className="text-sm text-muted-foreground mb-4">{player.role}</p>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Nationality</span>
            <span className="font-medium">{player.nationality}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Batting</span>
            <span className="font-medium">{player.battingStyle}</span>
          </div>
          {player.bowlingStyle && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Bowling</span>
              <span className="font-medium">{player.bowlingStyle}</span>
            </div>
          )}
        </div>
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{player.stats.matches}</div>
            <div className="text-xs text-muted-foreground mt-1">Matches</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{player.stats.runs}</div>
            <div className="text-xs text-muted-foreground mt-1">Runs</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{player.stats.wickets}</div>
            <div className="text-xs text-muted-foreground mt-1">Wickets</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default PlayerCard;
