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
  `O'Higgins`,
  `https://content001.bet365.com/SoccerSilks/O'higgins_Home_Front_2026.svg`,
);

const away_1 = team(
  't26',
  'Coquimbo Unido',
  'https://content001.bet365.com/SoccerSilks/Coquimbo_Unido_Home_Front_2026.svg',
);

const home_2 = team(
  't27',
  'Universidad de Chile',
  'https://content001.bet365.com/SoccerSilks/UniversidadChile_Home_Front_2026.svg',
);

const away_2 = team(
  't28',
  'Union La Calera',
  'https://content001.bet365.com/SoccerSilks/Union%20La%20Calera%20Home%20Front%202026.svg',
);

export function CashoutPage({ word }: { word?: string }) {
  const [activeTab, setActiveTab] = useState<TabType>('Open');

  const bet_data: BetData =
    // 1. every leg pending, match not started -> PENDING
    {
      id: 'bet-1',
      type: 'double',
      stake: 300,
      returns: 300 * 13 * 8.3,
      status: 'won',
      selections: [
        selection(
          's1',
          `O'Higgins 2-1`,
          8.3,
          'won',
          fixture('f1', home_1, away_1, 'Sun 06 Dec', '16:00', 'finished', [2, 1]),
        ),
        selection(
          's2',
          `${`Union La Calera 1-0`}`,
          13,
          'won',
          fixture('f2', home_2, away_2, 'Sun 06 Dec', '16:00', 'finished', [0, 1]),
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
