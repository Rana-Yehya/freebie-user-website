export type CrmEntry = { id: string; text: string; date: string };
export type CustomerDetails = {
  addresses: CrmEntry[]; channels: CrmEntry[]; conversations: CrmEntry[]; notes: CrmEntry[]; tasks: CrmEntry[]; rewards: CrmEntry[]; consents: CrmEntry[];
  tags: string[]; assignee: string; firstTouch: string; registrationSource: string; utmCampaign: string; preferences: string; occasions: string;
};
export const emptyDetails = (): CustomerDetails => ({ addresses: [], channels: [], conversations: [], notes: [], tasks: [], rewards: [], consents: [], tags: [], assignee: '', firstTouch: '', registrationSource: '', utmCampaign: '', preferences: '', occasions: '' });
export const stages = ['New', 'Contacted', 'Qualified', 'Proposal', 'Won', 'Lost'] as const;
export type Lead = { id: string; name: string; email: string; phone: string; source: string; stage: typeof stages[number]; value: number; assignee: string; followUp: string; notes: string; lostReason: string; customerId: string };
export type Quote = { id: string; leadId: string; description: string; amount: number; status: 'Draft' | 'Sent' | 'Accepted' | 'Declined'; date: string };
