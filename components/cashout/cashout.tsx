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
  'Internacional',
  'https://content001.bet365.com/SoccerSilks/Internacional_Home_Front_2026.svg',
);

const away_1 = team(
  't26',
  'Bragantino',
  'https://content001.bet365.com/SoccerSilks/Red%20Bull%20Bragantino_Home_25_26.svg',
);

const home_2 = team(
  't27',
  'Mirassol',
  'https://content001.bet365.com/SoccerSilks/Mirassol_HomeFront_25_26.svg',
);

const away_2 = team(
  't28',
  'Athletico Paranaense',
  'https://content001.bet365.com/SoccerSilks/Athletico%20Paranaense_Front_Home_25.svg',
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
      status: 'won',
      selections: [
        selection(
          's1',
          `Internacional 1-0`,
          8,
          'won',
          fixture('f1', home_1, away_1, 'Sun 29 Nov', '16:30', 'finished', [1, 0]),
        ),
        selection(
          's2',
          `${`Mirassol 3-0`}`,
          11,
          'won',
          fixture('f2', home_2, away_2, 'Sun 29 Nov', '16:30', 'finished', [3, 0]),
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
