import { client } from '@/src/sanity/client';
import { showRegistration } from '@/src/lib/registration';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const query = `*[_type == "powerLeague"] | order(startDate desc){
      title,
      registrationLink,
      entryDeadline,
      scheduleLink
    }`;
    
    const data: {
      title: string;
      registrationLink?: string;
      entryDeadline?: string;
      scheduleLink?: string;
    }[] = await client.fetch(query);

    const openLeagues = (data || []).filter((league) =>
      showRegistration(league)
    );
    return NextResponse.json(openLeagues);
  } catch (error) {
    console.error("Error fetching leagues from Sanity:", error);
    return NextResponse.json([], { status: 500 });
  }
}
