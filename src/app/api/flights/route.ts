import { NextResponse } from 'next/server';

const OPENSKY_API = 'https://opensky-network.org/api';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const icao24 = searchParams.get('icao24');
  const bbox = searchParams.get('bbox');

  try {
    let url: string;
    
    if (icao24) {
      url = `${OPENSKY_API}/states/all?icao24=${icao24}`;
    } else if (bbox) {
      const [lamin, lomin, lamax, lomax] = bbox.split(',');
      url = `${OPENSKY_API}/states/all?lamin=${lamin}&lomin=${lomin}&lamax=${lamax}&lomax=${lomax}`;
    } else {
      url = `${OPENSKY_API}/states/all`;
    }

    const response = await fetch(url, {
      headers: {
        'User-Agent': 'CelebrityCarbonTracker/1.0',
      },
    });

    if (!response.ok) {
      throw new Error(`OpenSky API error: ${response.status}`);
    }

    const data = await response.json();
    
    const flights = (data.states || []).map((state: (string | number | boolean | null)[]) => ({
      icao24: state[0] as string,
      callsign: (state[1] as string)?.trim() || 'N/A',
      originCountry: state[2] as string,
      longitude: state[5] as number,
      latitude: state[6] as number,
      altitude: state[7] as number || state[13] as number || 0,
      velocity: state[9] as number || 0,
      heading: state[10] as number || 0,
      verticalRate: state[11] as number || 0,
      lastContact: state[4] as number,
      onGround: state[8] as boolean,
    }));

    return NextResponse.json({ flights, time: data.time });
  } catch (error) {
    console.error('OpenSky API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch flight data' },
      { status: 500 }
    );
  }
}