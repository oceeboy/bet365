'use client';
import { BetTicketCard } from '@/components/bet';
import { ControlHeaderUi } from '@/components/shared';
import type { BetData } from '@/constants/bet';
import { fixture, selection, team } from '@/constants/bet-data';
import { useState } from 'react';

type TabType = 'Open' | 'Live' | 'Settled';

const cashout_offers: Record<string, number> = {
  'bet-1': 200.0,
  'bet-2': 41.5,
  'bet-7': 18.2,
};

// 13.11.

const home_1 = team(
  't25',
  `Monopoli`,
  `https://content001.bet365.com/SoccerSilks/Soccer_Generic_Solid_Green_Front.svg`,
);

const away_1 = team(
  't26',
  'AZ Picerno ASD',
  'https://content001.bet365.com/SoccerSilks/Soccer_Generic_Solid_Red_Front.svg',
);

const home_2 = team(
  't27',
  'Scafatese',
  'https://content001.bet365.com/SoccerSilks/Soccer_Generic_Hoops_Black_Blue_Front.svg',
);

const away_2 = team(
  't28',
  'AC Savoia 1908',
  'https://content001.bet365.com/SoccerSilks/Savoia_Away_Front_2627.svg',
);

export function CashoutPage({ word }: { word?: string }) {
  const [activeTab, setActiveTab] = useState<TabType>('Open');

  const bet_data: BetData =
    // 1. every leg pending, match not started -> PENDING
    {
      id: 'bet-1',
      type: 'double',
      stake: 200,
      returns: 200 * 13 * 8.3,
      status: 'pending',
      selections: [
        selection(
          's1',
          `Draw 2-2`,
          8.3,
          'pending',
          fixture('f1', home_1, away_1, 'Fri 18 Dec', '14:30', 'pending', [2, 1]),
        ),
        selection(
          's2',
          `${`Draw 1-1`}`,
          13,
          'pending',
          fixture('f2', home_2, away_2, 'Fri 18 Dec', '14:30', 'pending', [0, 1]),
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
