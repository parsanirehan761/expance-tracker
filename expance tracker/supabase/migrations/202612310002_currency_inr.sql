alter table public.transactions
  add column if not exists currency text not null default 'INR'
  check (currency = 'INR');

alter table public.budgets
  add column if not exists currency text not null default 'INR'
  check (currency = 'INR');

alter table public.goals
  add column if not exists currency text not null default 'INR'
  check (currency = 'INR');

alter table public.recurring_subscriptions
  add column if not exists currency text not null default 'INR'
  check (currency = 'INR');
