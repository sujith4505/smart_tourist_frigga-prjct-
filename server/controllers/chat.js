const rules = [
  [/sos|emergency|help|danger/i, 'Press the red EMERGENCY ALERT button. Call 112 (national emergency) or 1363 (tourist helpline) right away.'],
  [/police/i, 'Dial 100 for police, or check "Find Nearby Help" for the closest station.'],
  [/hospital|ambulance|medical/i, 'Dial 108 for an ambulance. Update your Health status on the dashboard so contacts know.'],
  [/share|location|family/i, 'Add trusted contacts in "Share Location", then start sharing so they can follow your trip.'],
  [/scam|cheat|fraud/i, 'Use registered taxis and guides, agree prices upfront, and never share OTPs.'],
];
exports.reply = (req, res) => res.json({ reply: (rules.find(([r]) => r.test(req.body.message)) || [, 'I can help with emergencies, nearby help, health and location sharing. Try asking about one of them.'])[1] });
