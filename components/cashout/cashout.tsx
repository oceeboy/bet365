'use client';
import { BetTicketCard } from '@/components/bet';
import { ControlHeaderUi } from '@/components/shared';
import type { BetData } from '@/constants/bet';
import { fixture, selection, team } from '@/constants/bet-data';
import { useState } from 'react';

type TabType = 'Open' | 'Live' | 'Settled';

const cashout_offers: Record<string, number> = {
  'bet-1': 250.0,
  'bet-2': 41.5,
  'bet-7': 18.2,
};

// 13.11.

const home_1 = team(
  't25',
  'Bragantino',
  'https://content001.bet365.com/SoccerSilks/Red%20Bull%20Bragantino_Home_25_26.svg',
);

const away_1 = team(
  't26',
  'Fluminense',
  'https://content001.bet365.com/SoccerSilks/Fluminense_Home_Front_2026.svg',
);

const home_2 = team(
  't27',
  'Cruzeiro',
  'https://content001.bet365.com/SoccerSilks/Cruzeiro_Home_Front_26.svg',
);

const away_2 = team(
  't28',
  'Internacional',
  'https://content001.bet365.com/SoccerSilks/Internacional_Home_Front_2026.svg',
);

export function CashoutPage({ word }: { word?: string }) {
  const [activeTab, setActiveTab] = useState<TabType>('Open');

  const bet_data: BetData =
    // 1. every leg pending, match not started -> PENDING
    {
      id: 'bet-1',
      type: 'double',
      stake: 250,
      returns: 250 * 11 * 8,
      status: 'pending',
      selections: [
        selection(
          's1',
          `Draw 1-1`,
          8,
          'pending',
          fixture('f1', home_1, away_1, 'Wed 02 Dec', '19:30', 'pending', [1, 0]),
        ),
        selection(
          's2',
          `${`Draw 3-3`}`,
          11,
          'pending',
          fixture('f2', home_2, away_2, 'Wed 02 Dec', '19:30', 'pending', [3, 0]),
        ),
      ],
    };

  return (
    <section className="  text-white">
      {/* Pass state handlers to ControlHeaderUi */}
      <ControlHeaderUi activeTab={activeTab} setActiveTab={setActiveTab} />
      <div>
        <div className="px-2.5 flex flex-col pb-[200px]">
          <BetTicketCard bet={bet_data} cashoutValue={cashout_offers[bet_data.id]} />
        </div>
      </div>
    </section>
  );
}
