'use client';
import { BetTicketCard } from '@/components/bet';
import { ControlHeaderUi } from '@/components/shared';
import type { BetData } from '@/constants/bet';
import { fixture, selection, team } from '@/constants/bet-data';
import { useState } from 'react';

type TabType = 'Open' | 'Live' | 'Settled';

const cashout_offers: Record<string, number> = {
  'bet-1': 300.0,
  'bet-2': 41.5,
  'bet-7': 18.2,
};

// 13.11.

const home_1 = team(
  't25',
  'Arminia Bielefeld',
  'https://content001.bet365.com/SoccerSilks/ArminiaBielfeld_Home_Front_2026.svg',
);

const away_1 = team(
  't26',
  'Dynamo Dresden',
  'https://content001.bet365.com/SoccerSilks/Dyanmo_Dresden_Home_Front_26_27.svg',
);

const home_2 = team(
  't27',
  'Cottbus',
  'https://content001.bet365.com/SoccerSilks/Energie_Cottbus_Home_Front_2627.svg',
);

const away_2 = team(
  't28',
  'VfL Osnabruck',
  'https://content001.bet365.com/SoccerSilks/VFL_Osnabruck_Home_26_27_front.svg',
);

export function CashoutPage({ word }: { word?: string }) {
  const [activeTab, setActiveTab] = useState<TabType>('Open');

  const bet_data: BetData =
    // 1. every leg pending, match not started -> PENDING
    {
      id: 'bet-1',
      type: 'double',
      stake: 300,
      returns: 300 * 15 * 8,
      status: 'pending',
      selections: [
        selection(
          's1',
          `Arminia Bielefeld 2-1`,
          8,
          'pending',
          fixture('f1', home_1, away_1, 'Fri 04 Dec', '12:30', 'pending', [2, 1]),
        ),
        selection(
          's2',
          `${`Draw 3-3`}`,
          15,
          'pending',
          fixture('f2', home_2, away_2, 'Fri 04 Dec', '12:30', 'pending', [3, 2]),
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
