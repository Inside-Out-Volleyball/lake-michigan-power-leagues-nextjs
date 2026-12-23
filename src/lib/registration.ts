interface RegistrationInfo {
  registrationLink?: string | null;
  scheduleLink?: string | null;
  entryDeadline?: string | null;
}

// A home page registration card is hidden only once the league's schedule is posted AND
// its entry deadline has passed (end of day, Michigan time). Leagues missing
// either one keep showing the card until the link is removed in Sanity.
export function showRegistration(
  league: RegistrationInfo,
  now: Date = new Date()
): boolean {
  if (!league.registrationLink) return false;
  if (!league.scheduleLink || !league.entryDeadline) return true;

  // en-CA formats as YYYY-MM-DD, matching Sanity's date fields
  const today = now.toLocaleDateString("en-CA", {
    timeZone: "America/Detroit",
  });
  return today <= league.entryDeadline;
}
